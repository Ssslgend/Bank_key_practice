//! 本地持久化：练习记录与错题统计（JSON 文件，对应前端 localStorage）。

use std::collections::HashMap;
use std::path::PathBuf;

use serde::{Deserialize, Serialize};

/// 一次提交记录（对应前端 record 对象）。
#[derive(Clone, Debug, Serialize, Deserialize)]
pub struct Record {
    pub id: String,
    pub business_code: String,
    pub business_name: String,
    pub category: String,
    pub code_first_try_correct: bool,
    pub code_wrong_count: u32,
    pub total_fields: usize,
    pub correct_fields: usize,
    pub accuracy: u32,
    pub duration_seconds: u64,
    pub score: u32,
    pub max_score: u32,
    pub created_at: String,
}

/// 错题信息。
#[derive(Clone, Debug, Serialize, Deserialize)]
pub struct WrongInfo {
    pub count: u32,
    pub last_time: String,
}

pub struct Storage {
    dir: PathBuf,
    records_path: PathBuf,
    wrong_path: PathBuf,
}

const MAX_RECORDS: usize = 200;

impl Storage {
    pub fn new() -> Storage {
        let dir = directories::ProjectDirs::from("com", "ssslgend", "bank-numpad-rs")
            .map(|d| d.data_dir().to_path_buf())
            .unwrap_or_else(|| PathBuf::from("."));
        let records_path = dir.join("records.json");
        let wrong_path = dir.join("wrong.json");
        Storage { dir, records_path, wrong_path }
    }

    fn ensure_dir(&self) {
        let _ = std::fs::create_dir_all(&self.dir);
    }

    pub fn load_records(&self) -> Vec<Record> {
        self.read_json(&self.records_path).unwrap_or_default()
    }

    /// 新记录插到最前，最多保留 200 条。
    pub fn save_record(&self, record: Record) {
        self.ensure_dir();
        let mut records = self.load_records();
        records.insert(0, record);
        records.truncate(MAX_RECORDS);
        self.write_json(&self.records_path, &records);
    }

    pub fn load_wrong(&self) -> HashMap<String, WrongInfo> {
        self.read_json(&self.wrong_path).unwrap_or_default()
    }

    #[allow(dead_code)]
    pub fn save_wrong(&self, wrong: &HashMap<String, WrongInfo>) {
        self.ensure_dir();
        self.write_json(&self.wrong_path, wrong);
    }

    /// 记录一次答错：count +1、更新 last_time。
    pub fn add_wrong(&self, wrong: &mut HashMap<String, WrongInfo>, code: &str) {
        let entry = wrong.entry(code.to_string()).or_insert(WrongInfo {
            count: 0,
            last_time: String::new(),
        });
        entry.count += 1;
        entry.last_time = now_string();
    }

    fn read_json<T: for<'de> Deserialize<'de>>(&self, path: &PathBuf) -> Option<T> {
        std::fs::read_to_string(path).ok().and_then(|s| serde_json::from_str(&s).ok())
    }

    fn write_json<T: Serialize>(&self, path: &PathBuf, value: &T) {
        if let Ok(json) = serde_json::to_string_pretty(value) {
            let _ = std::fs::write(path, json);
        }
    }
}

pub fn now_string() -> String {
    // 本地时间 YYYY-MM-DD HH:MM:SS（与前端 formatTime 一致）
    chrono::Local::now().format("%Y-%m-%d %H:%M:%S").to_string()
}

/// 记录 id：YYYYMMDDHHMMSS（与前端 generateId 一致）。
pub fn generate_id() -> String {
    chrono::Local::now().format("%Y%m%d%H%M%S").to_string()
}
