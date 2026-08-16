//! UI 冒烟测试：用 egui_kittest 模拟真实点击/键盘交互。
//! 覆盖：模式切换、限时考核、提前交卷、汇总、完成考核返回、键盘答题流程。

use bank_numpad_rs::app::BankApp;
use bank_numpad_rs::bank::QUESTIONS;
use egui_kittest::kittest::Queryable;
use egui_kittest::Harness;

fn harness() -> Harness<'static, BankApp> {
    Harness::new_eframe(|ctx| BankApp::new(ctx))
}

/// 渲染并处理排队事件（应用有 250ms 定时重绘，须用 run_steps）。
fn step(h: &mut Harness<'static, BankApp>) {
    h.run_steps(2);
}

/// 通过 RawInput 注入文本输入事件（egui_kittest 0.35 无 key_type API）。
fn type_text(h: &mut Harness<'static, BankApp>, text: &str) {
    h.input_mut().events.push(egui::Event::Text(text.to_string()));
    step(h);
}

#[test]
fn header_has_all_mode_buttons() {
    let mut h = harness();
    step(&mut h);
    for label in ["随机练习", "顺序练习", "分类练习", "错题复练", "限时考核"] {
        h.get_by_label(label);
    }
}

#[test]
fn exam_early_submit_flow() {
    let mut h = harness();
    step(&mut h);
    // 进入限时考核
    h.get_by_label("限时考核").click();
    step(&mut h);
    // 提前交卷（未答题时直接汇总）
    h.get_by_label("提交本次练习").click();
    step(&mut h);
    // 汇总页出现"完成考核"
    h.get_by_label("完成考核").click();
    step(&mut h);
    // 回到随机模式
    h.get_by_label("随机练习").click();
    step(&mut h);
}

#[test]
fn switch_modes_roundtrip() {
    let mut h = harness();
    step(&mut h);
    for label in ["顺序练习", "分类练习", "错题复练", "随机练习"] {
        h.get_by_label(label).click();
        step(&mut h);
    }
}

#[test]
fn session_timer_ticks() {
    let mut h = harness();
    step(&mut h);
    // 渲染后计时仍在运行，不崩溃即通过
    std::thread::sleep(std::time::Duration::from_millis(600));
    step(&mut h);
    h.get_by_label("随机练习");
}

/// 键盘答题流程：顺序模式第一题（B001）输入代码解锁 → 填字段 → 提交 → 结果页。
/// 代码输入框启动即聚焦（与前端一致），直接注入文本即可。
#[test]
fn code_gate_and_submit_flow() {
    let mut h = harness();
    step(&mut h);
    assert!(!h.state().is_code_unlocked(), "初始应锁定");
    h.get_by_label("顺序练习").click();
    step(&mut h);

    let q0 = &QUESTIONS[0];
    type_text(&mut h, &q0.business_code);
    h.key_press(egui::Key::Enter);
    step(&mut h);
    assert!(h.state().is_code_unlocked(), "输入正确业务代码后应解锁");

    // 解锁后焦点在第一个字段，逐字段输入（Enter 确认前进）
    for field in &q0.fields {
        type_text(&mut h, &field.value);
        h.key_press(egui::Key::Enter);
        step(&mut h);
    }
    // 点击提交按钮提交本题
    h.get_by_label("提交（Enter）").click();
    step(&mut h);

    assert!(h.state().screen_is_result(), "提交后应显示结果页");
    h.get_by_label("练习结果");
    h.get_by_label("下一题");
}

/// 限时考核：默认 20 分钟，界面显示倒计时与交卷按钮。
#[test]
fn exam_defaults_and_ui() {
    let mut h = harness();
    step(&mut h);
    h.get_by_label("限时考核").click();
    step(&mut h);
    assert_eq!(h.state().exam_minutes_value(), 20);
    h.get_by_label("考核剩余时间");
    h.get_by_label("提交本次练习");
}

/// 焦点验证①：答错后输入框清空并重新聚焦。
/// 若未清空，接着输入的正确代码会拼在错误代码后（超 5 位被截断），无法解锁。
#[test]
fn wrong_code_clears_and_refocuses() {
    let mut h = harness();
    step(&mut h);
    h.get_by_label("顺序练习").click();
    step(&mut h);

    // 输入错误代码
    type_text(&mut h, "99999");
    h.key_press(egui::Key::Enter);
    step(&mut h);
    assert!(!h.state().is_code_unlocked(), "错误代码不应解锁");

    // 焦点应在代码输入框（且已清空），直接输入正确代码即可解锁
    type_text(&mut h, &QUESTIONS[0].business_code);
    h.key_press(egui::Key::Enter);
    step(&mut h);
    assert!(
        h.state().is_code_unlocked(),
        "答错清空+回焦后输入正确代码应解锁（若失败说明未清空或未回焦）"
    );
}

/// 焦点验证②：Tab 提交本题并跳下一题，下一题代码输入框自动聚焦。
#[test]
fn tab_submits_and_refocuses() {
    let mut h = harness();
    step(&mut h);
    h.get_by_label("顺序练习").click();
    step(&mut h);

    let q0 = &QUESTIONS[0];
    type_text(&mut h, &q0.business_code);
    h.key_press(egui::Key::Enter);
    step(&mut h);
    for field in &q0.fields {
        type_text(&mut h, &field.value);
        h.key_press(egui::Key::Enter);
        step(&mut h);
    }

    // Tab：提交本题并跳到下一题
    h.key_press(egui::Key::Tab);
    step(&mut h);

    // 下一题（B002）代码输入框应已聚焦，直接输入其代码即可解锁
    let q1 = &QUESTIONS[1];
    type_text(&mut h, &q1.business_code);
    h.key_press(egui::Key::Enter);
    step(&mut h);
    assert!(
        h.state().is_code_unlocked(),
        "Tab 后应进入下一题且代码输入框自动聚焦"
    );
}

/// 焦点验证③：模式切换后代码输入框自动聚焦。
#[test]
fn mode_switch_refocuses() {
    let mut h = harness();
    step(&mut h);
    h.get_by_label("分类练习").click();
    step(&mut h);

    // 分类模式第一题（查询类 B001）代码输入框聚焦，直接输入代码可解锁
    let q0 = &QUESTIONS[0];
    type_text(&mut h, &q0.business_code);
    h.key_press(egui::Key::Enter);
    step(&mut h);
    assert!(h.state().is_code_unlocked(), "切换模式后代码输入框应自动聚焦");
}
