//! 应用主体：状态机 + egui 界面，完整复刻前端功能。

use std::collections::HashMap;
use std::time::Instant;

use eframe::egui;
use egui::{Align, Color32, ComboBox, Key, Layout, Modifiers, RichText, ScrollArea, TextEdit};

use crate::bank::QUESTIONS;
use crate::core::{self, Mode};
use crate::data::{Field, Question};
use crate::storage::{self, Record, Storage, WrongInfo};

const EXAM_QUESTION_LIMIT: usize = 80;

#[derive(Clone, Copy, PartialEq, Eq)]
enum Screen {
    Workbench,
    Result,
    ExamSummary,
}

struct FieldResult {
    name: String,
    user: String,
    correct: String,
    ok: bool,
    score: u32,
}

pub struct BankApp {
    storage: Storage,
    mode: Mode,
    category_filter: String,
    exam_minutes: u32,
    queue: Vec<usize>,
    queue_index: usize,
    screen: Screen,
    // 当前题
    current: Option<usize>,
    code_input: String,
    code_wrong_count: u32,
    code_unlocked: bool,
    code_feedback: String,
    code_error: bool,
    field_values: Vec<String>,
    question_started_at: Option<Instant>,
    last_focused_field: usize,
    pending_focus: std::cell::Cell<Option<usize>>,
    pending_submit_focus: std::cell::Cell<bool>,
    pending_code_focus: std::cell::Cell<bool>,
    request_focus_on_first_field: std::cell::Cell<bool>,
    // 计时
    session_start: Instant,
    exam_deadline: Option<Instant>,
    exam_started_at: Option<Instant>,
    exam_score: u32,
    exam_max_score: u32,
    exam_results: Vec<Record>,
    summary_shown: bool,
    submit_requested: bool,
    // 数据
    records: Vec<Record>,
    wrong: HashMap<String, WrongInfo>,
    // 单题结果
    last_record: Option<Record>,
    last_results: Vec<FieldResult>,
}

fn field_id(i: usize) -> egui::Id {
    egui::Id::new(("bank_field", i))
}

fn code_input_id() -> egui::Id {
    egui::Id::new("bank_code_input")
}

impl BankApp {
    pub fn new(_cc: &eframe::CreationContext<'_>) -> Self {
        let storage = Storage::new();
        let records = storage.load_records();
        let wrong = storage.load_wrong();
        let mut app = BankApp {
            storage,
            mode: Mode::Random,
            category_filter: String::new(),
            exam_minutes: 20,
            queue: Vec::new(),
            queue_index: 0,
            screen: Screen::Workbench,
            current: None,
            code_input: String::new(),
            code_wrong_count: 0,
            code_unlocked: false,
            code_feedback: String::new(),
            code_error: false,
            field_values: Vec::new(),
            question_started_at: None,
            last_focused_field: 0,
            pending_focus: std::cell::Cell::new(None),
            pending_submit_focus: std::cell::Cell::new(false),
            pending_code_focus: std::cell::Cell::new(true), // 启动即聚焦代码输入框（对应前端 codeInput.focus()）
            request_focus_on_first_field: std::cell::Cell::new(false),
            session_start: Instant::now(),
            exam_deadline: None,
            exam_started_at: None,
            exam_score: 0,
            exam_max_score: 0,
            exam_results: Vec::new(),
            summary_shown: false,
            submit_requested: false,
            records,
            wrong,
            last_record: None,
            last_results: Vec::new(),
        };
        app.generate_queue();
        app.show_code_input_screen();
        app
    }

    // ---------- 队列与题目 ----------

    fn generate_queue(&mut self) {
        let wrong_codes: Vec<String> = self.wrong.keys().cloned().collect();
        let mut rng = rand::rng();
        self.queue = core::build_question_queue(
            &QUESTIONS,
            self.mode,
            &self.category_filter,
            &wrong_codes,
            EXAM_QUESTION_LIMIT,
            &mut rng,
        );
        self.queue_index = 0;
    }

    fn set_mode(&mut self, mode: Mode) {
        self.mode = mode;
        self.stop_exam_countdown();
        self.summary_shown = false;
        self.submit_requested = false;
        if mode == Mode::Exam {
            self.exam_minutes = self.exam_minutes.max(3);
        }
        self.generate_queue();
        self.show_code_input_screen();
    }

    fn next_question(&mut self) {
        if self.mode == Mode::Exam {
            if self.summary_shown {
                self.set_mode(Mode::Random);
                return;
            }
            if self.exam_ended() {
                self.show_exam_summary();
                return;
            }
        }
        self.show_code_input_screen();
    }

    fn show_code_input_screen(&mut self) {
        self.current = self.get_next_question();
        self.code_wrong_count = 0;
        self.code_unlocked = false;
        self.code_input.clear();
        self.code_feedback.clear();
        self.code_error = false;
        self.field_values.clear();
        self.question_started_at = None;
        self.screen = Screen::Workbench;
        self.pending_code_focus.set(true); // 每题开始自动聚焦代码输入框（对应前端 codeInput.focus()）
    }

    fn get_next_question(&mut self) -> Option<usize> {
        if self.queue_index >= self.queue.len() {
            if self.mode == Mode::Exam {
                return None; // 考核结束，不重新生成
            }
            self.generate_queue();
        }
        if self.queue.is_empty() {
            return None;
        }
        let idx = self.queue[self.queue_index];
        self.queue_index += 1;
        Some(idx)
    }

    fn current_question(&self) -> Option<&Question> {
        self.current.and_then(|i| QUESTIONS.get(i))
    }

    fn is_running(&self) -> bool {
        self.code_unlocked && self.screen == Screen::Workbench && self.current.is_some()
    }

    // ---------- 代码门控 ----------

    fn check_code(&mut self) {
        let (correct_code, field_count) = match self.current_question() {
            Some(q) => (q.business_code.clone(), q.fields.len()),
            None => return,
        };
        if self.code_unlocked {
            return;
        }
        let attempt = core::evaluate_code_attempt(&self.code_input, &correct_code, self.code_wrong_count);
        if !attempt.checked {
            return;
        }
        self.code_wrong_count = attempt.wrong_count;
        if !attempt.is_correct {
            self.code_error = true;
            self.code_feedback = format!("代码错误，正确业务代码：{}", correct_code);
            self.code_input.clear();
            self.pending_code_focus.set(true); // 答错清空后重新聚焦（对应前端）
            return;
        }
        self.code_unlocked = true;
        self.code_feedback = "代码正确，业务界面已解锁".to_string();
        self.field_values = vec![String::new(); field_count];
        self.question_started_at = Some(Instant::now());
        self.request_focus_on_first_field.set(true);
    }

    // ---------- 输入过滤（对应前端 applyInputFilter） ----------

    fn filter_field_value(field: &Field, input: &str) -> String {
        match field.name.as_str() {
            "账号" | "卡号" | "转出账号" | "转入账号" | "收款账号" | "贷款账号" | "定期账号"
            | "扣款账号" | "储蓄卡号" | "信用卡号" | "企业账号" | "缴税账号" | "原卡号"
            | "被继承人账号" | "金额" | "贷款金额" | "申购金额" | "赎回份额" | "购买金额"
            | "还款金额" | "冻结金额" | "月存金额" | "美元金额" | "人民币金额" | "基本额度"
            | "新日限额" | "新单笔限额" | "发放人数" | "发放总额" | "缴费金额" | "税款金额"
            | "总笔数" | "总金额" | "交易金额" => {
                if field.value.chars().any(|c| c.is_ascii_alphabetic()) {
                    input
                        .chars()
                        .filter(|c| c.is_ascii_alphanumeric())
                        .collect::<String>()
                        .to_uppercase()
                } else {
                    input.chars().filter(|c| c.is_ascii_digit()).collect()
                }
            }
            "身份证号" | "新身份证号" | "继承人身份证" | "证件号码" => input
                .chars()
                .filter(|c| c.is_ascii_digit() || *c == 'X' || *c == 'x')
                .collect::<String>()
                .to_uppercase(),
            "手机号" | "新手机号" | "收款手机" => {
                let digits: String = input.chars().filter(|c| c.is_ascii_digit()).collect();
                digits.chars().take(11).collect()
            }
            "开始日期" | "结束日期" | "日期" | "执行日期" | "有效期" | "缴费月份" | "税期"
            | "账单月份" => {
                let digits: String = input.chars().filter(|c| c.is_ascii_digit()).collect();
                digits.chars().take(8).collect()
            }
            "SWIFT代码" => input
                .chars()
                .filter(|c| c.is_ascii_alphanumeric())
                .collect::<String>()
                .to_uppercase(),
            _ => input.to_string(),
        }
    }

    // ---------- 提交与判分 ----------

    fn submit_entry(&mut self) {
        if !self.is_running() {
            return;
        }
        let question = match self.current_question() {
            Some(q) => q.clone(),
            None => return,
        };
        self.code_unlocked = false;

        let duration = self
            .question_started_at
            .map(|s| s.elapsed().as_secs().max(1))
            .unwrap_or(1);

        let mut results = Vec::new();
        let mut correct_count = 0usize;
        let mut score = 0u32;
        let mut max_score = 0u32;
        for (i, field) in question.fields.iter().enumerate() {
            let user = self.field_values.get(i).cloned().unwrap_or_default();
            let user_trimmed = user.trim().to_string();
            let ok = user_trimmed == field.value;
            if ok {
                correct_count += 1;
            }
            let fs = core::field_score(field);
            max_score += fs;
            if ok {
                score += fs;
            }
            results.push(FieldResult {
                name: field.name.clone(),
                user: if user_trimmed.is_empty() {
                    "(空)".to_string()
                } else {
                    user_trimmed.clone()
                },
                correct: field.value.clone(),
                ok,
                score: fs,
            });
        }
        let accuracy = if question.fields.is_empty() {
            0
        } else {
            (correct_count as f64 / question.fields.len() as f64 * 100.0).round() as u32
        };

        let record = Record {
            id: storage::generate_id(),
            business_code: question.business_code.clone(),
            business_name: question.business_name.clone(),
            category: question.category.clone(),
            code_first_try_correct: self.code_wrong_count == 0,
            code_wrong_count: self.code_wrong_count,
            total_fields: question.fields.len(),
            correct_fields: correct_count,
            accuracy,
            duration_seconds: duration,
            score,
            max_score,
            created_at: storage::now_string(),
        };

        self.storage.save_record(record.clone());
        self.records = self.storage.load_records();
        if correct_count < question.fields.len() {
            self.storage.add_wrong(&mut self.wrong, &question.business_code);
        }

        if self.mode == Mode::Exam {
            self.exam_score += score;
            self.exam_max_score += max_score;
            self.exam_results.push(record);
            if self.submit_requested || self.exam_ended() {
                self.show_exam_summary();
            } else {
                self.next_question();
            }
            return;
        }

        self.last_record = Some(record);
        self.last_results = results;
        self.screen = Screen::Result;
    }

    fn exam_ended(&self) -> bool {
        self.exam_time_left() <= 0 || self.queue_index >= self.queue.len()
    }

    fn exam_time_left(&self) -> i64 {
        match self.exam_deadline {
            Some(deadline) => {
                let left = deadline.saturating_duration_since(Instant::now()).as_secs() as i64;
                left.max(0)
            }
            None => 0,
        }
    }

    fn start_exam_countdown(&mut self) {
        self.stop_exam_countdown();
        self.exam_deadline =
            Some(Instant::now() + std::time::Duration::from_secs((self.exam_minutes * 60) as u64));
        self.exam_started_at = Some(Instant::now());
        self.exam_score = 0;
        self.exam_max_score = 0;
        self.exam_results.clear();
        self.summary_shown = false;
        self.submit_requested = false;
    }

    fn stop_exam_countdown(&mut self) {
        self.exam_deadline = None;
    }

    fn submit_exam(&mut self) {
        if self.mode != Mode::Exam {
            return;
        }
        self.submit_requested = true;
        if self.is_running() {
            self.submit_entry();
        } else {
            self.show_exam_summary();
        }
    }

    fn show_exam_summary(&mut self) {
        self.code_unlocked = false;
        self.stop_exam_countdown();
        self.summary_shown = true;
        self.screen = Screen::ExamSummary;
    }

    // ---------- 快捷键 ----------

    fn handle_global_keys(&mut self, ctx: &egui::Context) {
        if ctx.input_mut(|i| i.consume_key(Modifiers::NONE, Key::Tab)) {
            if self.is_running() {
                let was_exam = self.mode == Mode::Exam;
                self.submit_entry();
                if !was_exam {
                    self.next_question();
                }
            }
        }
    }

    // ---------- 统计 ----------

    /// 测试/调试用的只读状态访问器。
    #[allow(dead_code)]
    pub fn is_code_unlocked(&self) -> bool {
        self.code_unlocked
    }

    #[allow(dead_code)]
    pub fn screen_is_result(&self) -> bool {
        self.screen == Screen::Result
    }

    #[allow(dead_code)]
    pub fn screen_is_summary(&self) -> bool {
        self.screen == Screen::ExamSummary
    }

    #[allow(dead_code)]
    pub fn exam_minutes_value(&self) -> u32 {
        self.exam_minutes
    }

    #[allow(dead_code)]
    pub fn current_mode(&self) -> Mode {
        self.mode
    }

    fn stats(&self) -> (usize, u32, u32, u64) {
        let total = self.records.len();
        let mut code_correct = 0usize;
        let mut total_fields = 0usize;
        let mut correct_fields = 0usize;
        let mut total_time = 0u64;
        for r in &self.records {
            if r.code_first_try_correct {
                code_correct += 1;
            }
            total_fields += r.total_fields;
            correct_fields += r.correct_fields;
            total_time += r.duration_seconds;
        }
        let code_acc = if total == 0 {
            0
        } else {
            (code_correct as f64 / total as f64 * 100.0).round() as u32
        };
        let field_acc = if total_fields == 0 {
            0
        } else {
            (correct_fields as f64 / total_fields as f64 * 100.0).round() as u32
        };
        let avg_time = if total == 0 { 0 } else { total_time / total as u64 };
        (total, code_acc, field_acc, avg_time)
    }
}

// ================= UI =================

impl eframe::App for BankApp {
    fn ui(&mut self, ui: &mut egui::Ui, _frame: &mut eframe::Frame) {
        let ctx = ui.ctx().clone();
        self.handle_global_keys(&ctx);

        // 考核倒计时：时间到自动收卷
        if self.mode == Mode::Exam && self.is_running() && self.exam_time_left() <= 0 {
            self.submit_entry();
        }

        // 进入考试模式时启动倒计时（在首次进入本帧检测）
        if self.mode == Mode::Exam && self.exam_deadline.is_none() && !self.summary_shown {
            self.start_exam_countdown();
        }

        egui::Panel::top("header").show(ui, |ui| self.ui_header_content(ui));
        egui::CentralPanel::default().show(ui, |ui| match self.screen {
            Screen::Workbench => self.ui_workbench(ui),
            Screen::Result => self.ui_result(ui),
            Screen::ExamSummary => self.ui_exam_summary(ui),
        });

        // 帧末处理焦点请求（render-time requests happen inside widgets）
        if let Some(i) = self.pending_focus.take() {
            ctx.memory_mut(|m| m.request_focus(field_id(i)));
        }

        ctx.request_repaint_after(std::time::Duration::from_millis(250));
    }
}

impl BankApp {
    fn ui_header_content(&mut self, ui: &mut egui::Ui) {
        ui.add_space(4.0);
        ui.horizontal(|ui| {
            for mode in [
                Mode::Random,
                Mode::Sequential,
                Mode::Category,
                Mode::Wrong,
                Mode::Exam,
            ] {
                if ui.selectable_label(self.mode == mode, mode.label()).clicked() {
                    self.set_mode(mode);
                }
            }
        });
        ui.horizontal(|ui| {
            if self.mode == Mode::Category {
                ComboBox::from_id_salt("category")
                    .selected_text(if self.category_filter.is_empty() {
                        "选择分类".to_string()
                    } else {
                        self.category_filter.clone()
                    })
                    .show_ui(ui, |ui| {
                        let mut cats: Vec<String> = QUESTIONS
                            .iter()
                            .map(|q| q.category.clone())
                            .collect::<std::collections::HashSet<_>>()
                            .into_iter()
                            .collect();
                        cats.sort();
                        for cat in cats {
                            if ui
                                .selectable_label(self.category_filter == cat, &cat)
                                .clicked()
                            {
                                self.category_filter = cat;
                                self.generate_queue();
                                self.show_code_input_screen();
                            }
                        }
                    });
            }
            if self.mode == Mode::Exam {
                ComboBox::from_id_salt("exam_time")
                    .selected_text(format!("{} 分钟", self.exam_minutes))
                    .show_ui(ui, |ui| {
                        for m in [3u32, 5, 10, 15, 20] {
                            if ui
                                .selectable_label(self.exam_minutes == m, format!("{} 分钟", m))
                                .clicked()
                            {
                                self.exam_minutes = m;
                                if self.exam_deadline.is_some() && !self.summary_shown {
                                    self.start_exam_countdown();
                                }
                            }
                        }
                    });
            }
            ui.with_layout(Layout::right_to_left(Align::Center), |ui| {
                let (label, text) = if self.mode == Mode::Exam && !self.summary_shown {
                    let left = self.exam_time_left();
                    // 最后 60 秒红色警示（对应前端 exam-warning）
                    let mut rt = RichText::new(core::format_elapsed(left)).monospace().size(20.0);
                    if left <= 60 {
                        rt = rt.color(Color32::from_rgb(255, 107, 120));
                    }
                    ("考核剩余时间".to_string(), rt)
                } else {
                    let elapsed = self.session_start.elapsed().as_secs();
                    (
                        "系统练习时间".to_string(),
                        RichText::new(core::format_elapsed(elapsed as i64)).monospace().size(20.0),
                    )
                };
                ui.vertical(|ui| {
                    ui.label(RichText::new(label).size(12.0).weak());
                    ui.label(text);
                });
            });
        });
        ui.add_space(4.0);
    }

    // ---------- 答题工作台 ----------

    fn ui_workbench(&mut self, ui: &mut egui::Ui) {
        let Some(question_idx) = self.current else {
            ui.label(
                RichText::new(if self.mode == Mode::Exam {
                    "考核完成，点击其他模式开始新的练习"
                } else {
                    "当前模式暂无可练习题目，请切换练习模式"
                })
                .size(18.0),
            );
            return;
        };
        let question = &QUESTIONS[question_idx];

        // 顶部代码栏
        egui::Frame::group(ui.style()).show(ui, |ui| {
            ui.horizontal(|ui| {
                ui.vertical(|ui| {
                    ui.label(RichText::new("业务代码").size(12.0).weak());
                    ui.label(RichText::new(&question.business_name).strong().size(16.0));
                    ui.label(RichText::new(&question.description).weak().size(12.0));
                });
                ui.with_layout(Layout::right_to_left(Align::Center), |ui| {
                    let resp = ui.add(
                        TextEdit::singleline(&mut self.code_input)
                            .id(code_input_id())
                            .desired_width(180.0)
                            .hint_text("输入5位数字")
                            .font(egui::TextStyle::Monospace)
                            .char_limit(5)
                            .interactive(!self.code_unlocked),
                    );
                    if resp.changed() {
                        // 只允许数字（对应前端 input 过滤）
                        let filtered: String = self
                            .code_input
                            .chars()
                            .filter(|c| c.is_ascii_digit())
                            .take(5)
                            .collect();
                        if filtered != self.code_input {
                            self.code_input = filtered;
                        }
                    }
                    if self.pending_code_focus.get() {
                        self.pending_code_focus.set(false);
                        ui.ctx().memory_mut(|m| m.request_focus(resp.id));
                    }
                    if resp.lost_focus() && ui.input(|i| i.key_pressed(Key::Enter)) {
                        self.check_code();
                    }
                    if self.mode == Mode::Exam {
                        ui.add_space(8.0);
                        if ui.button(RichText::new("提交本次练习").color(Color32::from_rgb(255, 217, 221))).clicked() {
                            self.submit_exam();
                        }
                    }
                });
            });
            if !self.code_feedback.is_empty() {
                let color = if self.code_error { Color32::from_rgb(255, 107, 120) } else { Color32::from_rgb(24, 199, 156) };
                ui.label(RichText::new(&self.code_feedback).color(color));
            }
        });

        ui.add_space(8.0);
        ui.horizontal(|ui| {
            let number_text = if self.mode == Mode::Exam {
                format!("第 {} / {} 题", self.queue_index, self.queue.len())
            } else {
                format!("第 {} 题", self.queue_index)
            };
            ui.label(number_text);
            ui.separator();
            ui.label(&question.category);
            ui.separator();
            ui.label(&question.difficulty);
        });
        ui.add_space(8.0);

        if !self.code_unlocked {
            ui.vertical_centered(|ui| {
                ui.add_space(60.0);
                ui.label(RichText::new("🔒 业务操作区尚未解锁").size(20.0));
                ui.label(RichText::new("请输入正确的业务代码进入对应业务界面").weak());
                ui.add_space(60.0);
            });
            // 右侧资料仍展示
            self.ui_reference_panel(ui, question, None);
            return;
        }

        // 左右布局：表单 + 资料
        ui.horizontal_top(|ui| {
            let available = ui.available_width();
            let right_w = (available * 0.30).clamp(220.0, 340.0);
            ui.allocate_ui_with_layout(
                egui::vec2(available - right_w - 12.0, ui.available_height()),
                Layout::top_down(Align::Min),
                |ui| {
                    self.ui_entry_form(ui, question);
                },
            );
            ui.separator();
            ui.allocate_ui_with_layout(egui::vec2(right_w, ui.available_height()), Layout::top_down(Align::Min), |ui| {
                self.ui_reference_panel(ui, question, self.focused_field_key(question));
            });
        });
    }

    /// 当前聚焦字段匹配到的资料键。
    fn focused_field_key(&self, question: &Question) -> Option<String> {
        let focused = self.focused_field_index();
        let field = question.fields.get(focused)?;
        core::resolve_reference_key(field, &question.reference).map(|s| s.to_string())
    }

    fn focused_field_index(&self) -> usize {
        // egui 焦点查询在渲染时无法直接得到，用渲染期记录
        self.last_focused_field
    }

    fn ui_entry_form(&mut self, ui: &mut egui::Ui, question: &Question) {
        ScrollArea::vertical().show(ui, |ui| {
            let field_count = question.fields.len();
            let mut action: Option<FormAction> = None;
            for (i, field) in question.fields.iter().enumerate() {
                ui.horizontal(|ui| {
                    ui.label(RichText::new(&field.name).strong().size(14.0));
                    ui.with_layout(Layout::right_to_left(Align::Center), |ui| {
                        if field.is_select() {
                            let selected = self.field_values.get(i).cloned().unwrap_or_default();
                            let text = if selected.is_empty() {
                                "请选择".to_string()
                            } else {
                                selected.clone()
                            };
                            let resp = ComboBox::from_id_salt(("field_sel", i))
                                .selected_text(text)
                                .width(200.0)
                                .show_ui(ui, |ui| {
                                    ui.selectable_value(&mut self.field_values[i], String::new(), "请选择");
                                    for opt in &field.options {
                                        ui.selectable_value(&mut self.field_values[i], opt.clone(), opt);
                                    }
                                })
                                .response;
                                            if self.pending_focus.get() == Some(i) {
                    self.pending_focus.set(None);
                    ui.ctx().memory_mut(|m| m.request_focus(resp.id));
                }
                if self.request_focus_on_first_field.get() && i == 0 {
                    self.request_focus_on_first_field.set(false);
                    ui.ctx().memory_mut(|m| m.request_focus(resp.id));
                }
                            if resp.has_focus() {
                                self.last_focused_field = i;
                                if ui.input(|inp| inp.key_pressed(Key::ArrowDown)) {
                                    ui.input_mut(|inp| inp.consume_key(Modifiers::NONE, Key::ArrowDown));
                                    self.cycle_select(i, field, 1);
                                }
                                if ui.input(|inp| inp.key_pressed(Key::ArrowUp)) {
                                    ui.input_mut(|inp| inp.consume_key(Modifiers::NONE, Key::ArrowUp));
                                    self.cycle_select(i, field, -1);
                                }
                                if resp.lost_focus() && ui.input(|inp| inp.key_pressed(Key::Enter)) {
                                    action = Some(self.enter_on_field(i, field_count));
                                }
                            }
                        } else {
                            let value = self.field_values.get_mut(i).unwrap();
                            let resp = ui.add(
                                TextEdit::singleline(value)
                                    .desired_width(200.0)
                                    .font(egui::TextStyle::Monospace),
                            );
                                            if self.pending_focus.get() == Some(i) {
                    self.pending_focus.set(None);
                    ui.ctx().memory_mut(|m| m.request_focus(resp.id));
                }
                if self.request_focus_on_first_field.get() && i == 0 {
                    self.request_focus_on_first_field.set(false);
                    ui.ctx().memory_mut(|m| m.request_focus(resp.id));
                }
                            if resp.changed() {
                                let filtered = Self::filter_field_value(field, value);
                                if filtered != *value {
                                    *value = filtered;
                                }
                            }
                            if resp.has_focus() {
                                self.last_focused_field = i;
                                if ui.input(|inp| inp.key_pressed(Key::ArrowDown)) {
                                    ui.input_mut(|inp| inp.consume_key(Modifiers::NONE, Key::ArrowDown));
                                    self.move_focus_to(i + 1, field_count);
                                }
                                if ui.input(|inp| inp.key_pressed(Key::ArrowUp)) {
                                    ui.input_mut(|inp| inp.consume_key(Modifiers::NONE, Key::ArrowUp));
                                    if i > 0 {
                                        self.move_focus_to(i - 1, field_count);
                                    }
                                }
                                if resp.lost_focus() && ui.input(|inp| inp.key_pressed(Key::Enter)) {
                                    action = Some(self.enter_on_field(i, field_count));
                                }
                            }
                        }
                    });
                });
                ui.add_space(4.0);
            }
            ui.add_space(10.0);
            let submit = ui.add_sized(
                [160.0, 34.0],
                egui::Button::new(RichText::new("提交（Enter）").size(14.0)),
            );
            if self.pending_submit_focus.get() {
                self.pending_submit_focus.set(false);
                ui.ctx().memory_mut(|m| m.request_focus(submit.id));
            }
            if submit.has_focus() {
                if ui.input(|inp| inp.key_pressed(Key::ArrowUp)) {
                    ui.input_mut(|inp| inp.consume_key(Modifiers::NONE, Key::ArrowUp));
                    if field_count > 0 {
                        self.pending_focus.set(Some(field_count - 1));
                    }
                }
            }
            if submit.clicked() {
                self.submit_entry();
            }

            if let Some(a) = action {
                match a {
                    FormAction::FocusNext => {
                        // Enter 在字段上：非最后字段时已通过 enter_on_field 移动焦点
                    }
                    FormAction::Submit => {
                        self.submit_entry();
                    }
                }
            }
        });
    }

    fn enter_on_field(&mut self, i: usize, field_count: usize) -> FormAction {
        if i + 1 < field_count {
            self.pending_focus.set(Some(i + 1));
            FormAction::FocusNext
        } else {
            self.pending_submit_focus.set(true);
            FormAction::Submit
        }
    }

    fn move_focus_to(&mut self, i: usize, _field_count: usize) {
        self.pending_focus.set(Some(i));
    }


    fn cycle_select(&mut self, i: usize, field: &Field, delta: i32) {
        let current = self.field_values.get(i).cloned().unwrap_or_default();
        let mut idx = field.options.iter().position(|o| *o == current).map(|p| p as i32).unwrap_or(-1);
        idx = (idx + delta).clamp(-1, field.options.len() as i32 - 1);
        let new_val = if idx < 0 { String::new() } else { field.options[idx as usize].clone() };
        if let Some(v) = self.field_values.get_mut(i) {
            *v = new_val;
        }
    }

    // ---------- 资料栏 ----------

    fn ui_reference_panel(&mut self, ui: &mut egui::Ui, question: &Question, active_key: Option<String>) {
        ui.label(RichText::new("业务资料").strong());
        ui.separator();
        ScrollArea::vertical().show(ui, |ui| {
            for (key, value) in &question.reference {
                let is_active = active_key.as_deref() == Some(key.as_str());
                let label = format_ref_key(key);
                if is_active {
                    ui.label(
                        RichText::new(format!("▶ {}：{}", label, value))
                            .color(Color32::from_rgb(77, 163, 255)),
                    );
                } else {
                    ui.label(format!("{}：{}", label, value));
                }
                ui.add_space(2.0);
            }
        });
    }

    // ---------- 单题结果页 ----------

    fn ui_result(&mut self, ui: &mut egui::Ui) {
        let Some(record) = self.last_record.clone() else {
            ui.label("暂无结果");
            return;
        };
        ui.heading("练习结果");
        ui.horizontal_wrapped(|ui| {
            self.summary_item(ui, &format!("{}/{} 分", record.score, record.max_score), "本题得分");
            self.summary_item(ui, &format!("{}s", record.duration_seconds), "本题用时");
            self.summary_item(ui, &format!("{}/{}", record.correct_fields, record.total_fields), "正确字段");
            self.summary_item(ui, &format!("{}%", record.accuracy), "准确率");
            self.summary_item(
                ui,
                if record.code_first_try_correct { "是" } else { "否" },
                "代码一次正确",
            );
        });
        ui.separator();
        ScrollArea::vertical().show(ui, |ui| {
            for r in &self.last_results {
                ui.horizontal(|ui| {
                    let color = if r.ok { Color32::from_rgb(24, 199, 156) } else { Color32::from_rgb(255, 107, 120) };
                    ui.label(RichText::new(&r.name).strong());
                    ui.label(format!("你输入：{}", r.user));
                    ui.label(format!("正确：{}", r.correct));
                    ui.label(
                        RichText::new(if r.ok { format!("✅ {} 分", r.score) } else { "❌".to_string() })
                            .color(color),
                    );
                });
                ui.add_space(4.0);
            }
        });
        ui.separator();
        ui.horizontal(|ui| {
            if ui.button("下一题").clicked() {
                self.next_question();
            }
            if ui.button("错题复练").clicked() {
                self.set_mode(Mode::Wrong);
            }
        });
        ui.separator();
        self.ui_stats_panel(ui);
    }

    fn summary_item(&self, ui: &mut egui::Ui, value: &str, label: &str) {
        ui.vertical(|ui| {
            ui.label(RichText::new(value).strong().size(16.0));
            ui.label(RichText::new(label).weak().size(11.0));
        });
        ui.add_space(16.0);
    }

    // ---------- 考核汇总页 ----------

    fn ui_exam_summary(&mut self, ui: &mut egui::Ui) {
        ui.heading("考核结果");
        let used = self
            .exam_started_at
            .map(|t| t.elapsed().as_secs() as i64)
            .unwrap_or(0);
        let correct_questions = self
            .exam_results
            .iter()
            .filter(|r| r.accuracy == 100)
            .count();
        ui.horizontal_wrapped(|ui| {
            self.summary_item(ui, &format!("{}/{} 分", self.exam_score, self.exam_max_score), "总得分");
            self.summary_item(ui, &format!("{} 题", self.exam_results.len()), "完成题数");
            self.summary_item(ui, &format!("{} 题", correct_questions), "全对题数");
            self.summary_item(ui, &core::format_elapsed(used), "考核用时");
        });
        ui.separator();
        ScrollArea::vertical().show(ui, |ui| {
            for (i, rec) in self.exam_results.iter().enumerate() {
                let color = if rec.accuracy == 100 {
                    Color32::from_rgb(24, 199, 156)
                } else {
                    Color32::from_rgb(255, 107, 120)
                };
                ui.horizontal(|ui| {
                    ui.label(format!("第 {} 题 · {}", i + 1, rec.business_name));
                    let code_text = if rec.code_first_try_correct {
                        "代码一次过".to_string()
                    } else {
                        format!("代码错 {} 次", rec.code_wrong_count)
                    };
                    ui.label(RichText::new(code_text).weak());
                    ui.label(RichText::new(format!("{}%", rec.accuracy)).color(color));
                    ui.label(format!("{}/{} 分", rec.score, rec.max_score));
                });
                ui.add_space(3.0);
            }
        });
        ui.separator();
        if ui.button("完成考核").clicked() {
            self.next_question();
        }
        ui.separator();
        self.ui_stats_panel(ui);
    }

    // ---------- 统计面板 ----------

    fn ui_stats_panel(&mut self, ui: &mut egui::Ui) {
        let (total, code_acc, field_acc, avg_time) = self.stats();
        ui.heading("练习统计");
        ui.horizontal_wrapped(|ui| {
            self.summary_item(ui, &total.to_string(), "总练习次数");
            self.summary_item(ui, &format!("{}%", code_acc), "代码一次正确率");
            self.summary_item(ui, &format!("{}%", field_acc), "字段准确率");
            self.summary_item(ui, &format!("{}s", avg_time), "平均用时");
        });
        ui.separator();
        ui.horizontal(|ui| {
            ui.vertical(|ui| {
                ui.label(RichText::new("最近记录").strong());
                ui.separator();
                if self.records.is_empty() {
                    ui.label("暂无记录");
                } else {
                    for r in self.records.iter().take(10) {
                        ui.label(format!("{}  {}%  {}", r.business_code, r.accuracy, r.business_name));
                    }
                }
            });
            ui.separator();
            ui.vertical(|ui| {
                ui.label(RichText::new("常错业务").strong());
                ui.separator();
                if self.wrong.is_empty() {
                    ui.label("暂无错题");
                } else {
                    let mut list: Vec<(&String, &WrongInfo)> = self.wrong.iter().collect();
                    list.sort_by(|a, b| b.1.count.cmp(&a.1.count));
                    for (code, info) in list.iter().take(10) {
                        let name = QUESTIONS
                            .iter()
                            .find(|q| &q.business_code == *code)
                            .map(|q| q.business_name.as_str())
                            .unwrap_or("未知");
                        ui.label(format!("{}  {}次  {}", code, info.count, name));
                    }
                }
            });
        });
    }
}

// 渲染期辅助状态：放在 BankApp 结构里由渲染逻辑写入
enum FormAction {
    FocusNext,
    Submit,
}

// ================= 资料键中文映射 =================

pub fn format_ref_key(key: &str) -> String {
    const MAP: &[(&str, &str)] = &[
        ("customerName", "客户姓名"),
        ("accountName", "账户姓名"),
        ("borrower", "借款人"),
        ("companyName", "企业名称"),
        ("deceasedName", "被继承人"),
        ("heirName", "继承人"),
        ("accountNumber", "账号"),
        ("cardNumber", "卡号"),
        ("debitCard", "储蓄卡"),
        ("creditCard", "信用卡"),
        ("fromAccount", "转出账号"),
        ("toAccount", "转入账号"),
        ("depositAccount", "定期账号"),
        ("loanAccount", "贷款账号"),
        ("oldCardNumber", "原卡号"),
        ("deceasedAccount", "被继承人账号"),
        ("companyAccount", "企业账号"),
        ("amount", "金额"),
        ("principal", "本金"),
        ("balance", "余额"),
        ("remainingPrincipal", "剩余本金"),
        ("repayAmount", "还款金额"),
        ("share", "份额"),
        ("totalAmount", "总金额"),
        ("monthlyAmount", "月存金额"),
        ("fee", "手续费"),
        ("rate", "利率"),
        ("term", "期限"),
        ("interest", "利息"),
        ("penalty", "违约金"),
        ("idType", "证件类型"),
        ("idNumber", "身份证号"),
        ("newIdNumber", "新身份证号"),
        ("heirIdNumber", "继承人身份证"),
        ("phone", "手机号"),
        ("newPhone", "新手机号"),
        ("toPhone", "收款手机"),
        ("address", "地址"),
        ("newAddress", "新地址"),
        ("oldAddress", "旧地址"),
        ("oldPhone", "旧手机号"),
        ("toName", "收款人"),
        ("toBank", "收款银行"),
        ("payeeName", "收款人"),
        ("payeeAccount", "收款账号"),
        ("payeeBank", "收款银行"),
        ("beneficiaryName", "收款人"),
        ("beneficiaryBank", "收款银行"),
        ("swiftCode", "SWIFT代码"),
        ("usdAmount", "美元金额"),
        ("cnyAmount", "人民币金额"),
        ("purpose", "用途"),
        ("remark", "摘要"),
        ("transferType", "转账类型"),
        ("channel", "渠道"),
        ("depositType", "存款类型"),
        ("productName", "产品名称"),
        ("productCode", "产品代码"),
        ("fundCode", "基金代码"),
        ("fundName", "基金名称"),
        ("serviceType", "服务类型"),
        ("customerNo", "客户编号"),
        ("services", "签约服务"),
        ("securityTool", "安全工具"),
        ("batchId", "批次号"),
        ("totalCount", "总笔数"),
        ("period", "期数"),
        ("notifyType", "通知类型"),
        ("agreementRate", "协定利率"),
        ("basicAmount", "基本额度"),
        ("studentName", "学生姓名"),
        ("school", "学校"),
        ("denomination", "面额"),
        ("condition", "残缺程度"),
        ("exchangeAmount", "兑换金额"),
        ("maturityDate", "到期日"),
        ("signType", "签约类型"),
        ("signDate", "签约日期"),
        ("passwordStatus", "密码状态"),
        ("lastChangeDate", "上次修改日期"),
        ("branch", "开户行"),
        ("branchCode", "行号"),
        ("status", "状态"),
        ("openDate", "开户日期"),
        ("transactionId", "交易流水号"),
        ("transactionCount", "交易笔数"),
        ("transactionDate", "交易日期"),
        ("transactionAmount", "交易金额"),
        ("startDate", "开始日期"),
        ("endDate", "结束日期"),
        ("effectiveDate", "生效日期"),
        ("validUntil", "有效期至"),
        ("expiryDate", "有效期"),
        ("billMonth", "账单月份"),
        ("minPayment", "最低还款"),
        ("dueDate", "还款日"),
        ("reportDate", "报告日期"),
        ("queryReason", "查询原因"),
        ("points", "积分"),
        ("level", "等级"),
        ("currentLevel", "当前等级"),
        ("newLevel", "新等级"),
        ("reason", "原因"),
        ("lostDate", "挂失日期"),
        ("lostType", "挂失类型"),
        ("currentType", "当前类型"),
        ("newType", "新类型"),
        ("resetType", "密码类型"),
        ("freezeAmount", "冻结金额"),
        ("freezeReason", "冻结原因"),
        ("courtOrder", "文号"),
        ("unfreezeDate", "解冻日期"),
        ("newDailyLimit", "新日限额"),
        ("newSingleLimit", "新单笔限额"),
        ("currentDailyLimit", "当前日限额"),
        ("dailyLimit", "日限额"),
        ("singleLimit", "单笔限额"),
        ("expectedReturn", "预期收益"),
        ("riskLevel", "风险等级"),
        ("minAmount", "起购金额"),
        ("autoRenew", "自动转存"),
        ("direction", "方向"),
        ("suspendType", "挂失类型"),
        ("suspendDate", "挂失日期"),
        ("deathCertificate", "死亡证明"),
        ("suspiciousType", "可疑类型"),
        ("voucherNo", "凭证号"),
        ("billNumber", "汇票号码"),
        ("checkNumber", "支票号码"),
        ("draftNumber", "本票号码"),
        ("receiptNumber", "回单编号"),
        ("payerAccount", "付款账号"),
        ("acceptorAccount", "承兑人账号"),
        ("socialSecurityNo", "社保号"),
        ("taxPeriod", "税期"),
        ("letterCreditNo", "信用证号"),
        ("collectionNo", "托收号"),
        ("guaranteeNo", "保函编号"),
        ("bondNo", "债券托管号"),
        ("repoNo", "回购编号"),
        ("transferNo", "划款流水号"),
        ("settleNo", "结算流水号"),
        ("sellNo", "售汇流水号"),
        ("paymentNo", "支付流水号"),
        ("exchangeNo", "交换流水号"),
        ("remitNo", "汇款流水号"),
        ("fundPoolNo", "归集流水号"),
        ("borrowingNo", "拆借流水号"),
        ("purchaseNo", "申购流水号"),
        ("assignNo", "转让编号"),
        ("deductNo", "扣划文号"),
        ("stopPayNo", "止付编号"),
        ("suspenseNo", "挂账流水号"),
        ("writeoffNo", "核销凭证号"),
        ("beneficiaryAccount", "受益人账号"),
        ("applicantAccount", "申请人账号"),
        ("discounterAccount", "贴现账号"),
        ("pledgeAccount", "质押账号"),
        ("issuingAccount", "开证账号"),
        ("receivingAccount", "收汇账号"),
        ("payingAccount", "付汇账号"),
        ("settlementAccount", "结算账号"),
        ("budgetAccount", "预算单位账号"),
        ("groupAccount", "集团账号"),
        ("subAccount", "下挂账号"),
        ("overdraftAccount", "透支账号"),
        ("interbankAccount", "同业账号"),
        ("custodianAccount", "托管账号"),
        ("fundAccount", "资金账号"),
        ("trustAccount", "信托账号"),
        ("marginAccount", "保证金账号"),
        ("frozenAccount", "冻结账号"),
        ("deductAccount", "扣款账号"),
        ("assigneeAccount", "受让账号"),
        ("swapNo", "远期编号"),
        ("optionNo", "期权编号"),
        ("transferAccount", "划款账号"),
        ("overdraftLimit", "透支额度"),
        ("institutionCode", "机构代码"),
        ("accountType", "账户类型"),
        ("currency", "币种"),
        ("loanType", "贷款类型"),
        ("nextPaymentDate", "下次还款日"),
        ("buyRate", "买入价"),
        ("sellRate", "卖出价"),
        ("middleRate", "中间价"),
        ("date", "日期"),
        ("depositCount", "存款笔数"),
        ("type", "类型"),
        ("monthlyInterest", "月利息"),
        ("source", "现金来源"),
        ("appointmentId", "预约编号"),
        ("monthlyWithdraw", "月取金额"),
        ("taxYear", "税年"),
        ("interestIncome", "利息收入"),
        ("taxAmount", "税额"),
        ("toCompany", "收款企业"),
        ("executeDate", "执行日期"),
        ("taxType", "税种"),
        ("taxNo", "税号"),
        ("oldIdNumber", "原身份证号"),
        ("cardType", "卡类型"),
        ("checkAccount", "复核账号"),
        ("bookAccount", "记账账号"),
        ("authAccount", "授权账号"),
        ("counterpartAccount", "对端账号"),
        ("relatedAccount", "关联账号"),
        ("currentAccount", "往来账号"),
        ("assistAccount", "协办账号"),
        ("auditAccount", "核查账号"),
        ("compareAccount", "对照账号"),
        ("handleAccount", "经办账号"),
        ("mainAccount", "主账户"),
        ("poolAccount", "归集账户"),
        ("memberAccount", "成员账户"),
        ("memberAccount2", "成员账户二"),
        ("accountNumber2", "账户二"),
        ("accountNumber3", "账户三"),
        ("relatedAccount2", "关联账户二"),
        ("toAccount2", "转入账户二"),
        ("staffAccount", "员工账户"),
        ("staffAccount2", "员工账户二"),
        ("deductAccount2", "扣款账户二"),
        ("deductAccount3", "扣款账户三"),
        ("cardNumber2", "卡二"),
        ("cardNumber3", "卡三"),
        ("mergedAccount", "被合并账户"),
        ("mergedAccount2", "被合并账户二"),
        ("authNo", "授权编号"),
        ("joinAccount", "联名账户"),
        ("targetAccount", "目标账户"),
        ("targetAccount2", "目标账户二"),
        ("frozenAccount2", "冻结账户二"),
        ("subAccount2", "副账户二"),
        ("remitAccount", "下拨账户"),
        ("remitAccount2", "下拨账户二"),
        ("usdAccount", "美元账户"),
        ("eurAccount", "欧元账户"),
        ("marginAccount2", "保证金账户二"),
        ("pledgeAccount2", "质押账户二"),
        ("fromAccount2", "迁出账户二"),
    ];
    MAP.iter()
        .find(|(k, _)| *k == key)
        .map(|(_, v)| v.to_string())
        .unwrap_or_else(|| key.to_string())
}
