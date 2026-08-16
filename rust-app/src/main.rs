//! 银行小键盘业务练习系统 - Rust 原生版入口。

mod app;
mod bank;
mod core;
mod data;
mod storage;

use eframe::egui;

/// 加载系统中文字体（微软雅黑等），egui 默认字体不含中文。
fn setup_fonts(ctx: &egui::Context) {
    let candidates = [
        "C:\\Windows\\Fonts\\msyh.ttc",   // 微软雅黑
        "C:\\Windows\\Fonts\\msyhbd.ttc", // 微软雅黑 Bold
        "C:\\Windows\\Fonts\\simhei.ttf", // 黑体
        "C:\\Windows\\Fonts\\simsun.ttc", // 宋体
        "C:\\Windows\\Fonts\\Deng.ttf",   // 等线
    ];
    let mut fonts = egui::FontDefinitions::default();
    let mut loaded = 0usize;
    for path in candidates {
        if let Ok(bytes) = std::fs::read(path) {
            let name = format!("system_cjk_{}", loaded);
            fonts.font_data.insert(
                name.clone(),
                std::sync::Arc::new(egui::FontData::from_owned(bytes)),
            );
            for family in [egui::FontFamily::Proportional, egui::FontFamily::Monospace] {
                fonts
                    .families
                    .entry(family)
                    .or_default()
                    .push(name.clone());
            }
            loaded += 1;
            if loaded >= 2 {
                break;
            }
        }
    }
    ctx.set_fonts(fonts);
}

fn main() -> eframe::Result<()> {
    let options = eframe::NativeOptions {
        viewport: egui::ViewportBuilder::default()
            .with_inner_size([1280.0, 880.0])
            .with_min_inner_size([900.0, 640.0])
            .with_title("银行小键盘业务练习"),
        ..Default::default()
    };
    eframe::run_native(
        "bank-numpad-rs",
        options,
        Box::new(|cc| {
            setup_fonts(&cc.egui_ctx);
            Ok(Box::new(app::BankApp::new(cc)))
        }),
    )
}
