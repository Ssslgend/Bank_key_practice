//! 题库数据结构：与前端 app.js 的 QUESTIONS 完全对应。

use serde::{Deserialize, Serialize};

/// 一个录入字段。
#[derive(Clone, Debug, Serialize, Deserialize)]
pub struct Field {
    pub name: String,
    /// "text" 或 "select"
    pub kind: String,
    pub value: String,
    /// select 时的选项列表
    #[serde(default)]
    pub options: Vec<String>,
}

impl Field {
    pub fn is_select(&self) -> bool {
        self.kind == "select"
    }
}

/// 一道业务题。
#[derive(Clone, Debug, Serialize, Deserialize)]
pub struct Question {
    pub id: String,
    pub business_code: String,
    pub business_name: String,
    pub category: String,
    pub difficulty: String,
    pub description: String,
    /// 右侧业务资料，键值对（保持顺序，与前端 reference 对象一致）
    pub reference: Vec<(String, String)>,
    pub fields: Vec<Field>,
}

impl Question {
    /// 按值查找 reference 中第一个匹配的键（对应前端 resolveReferenceKey 的按值匹配）。
    #[allow(dead_code)]
    pub fn find_reference_key(&self, value: &str) -> Option<&str> {
        self.reference
            .iter()
            .find(|(_, v)| v == value)
            .map(|(k, _)| k.as_str())
    }

    /// 该题的长数字字段数量（≥16 位纯数字）。
    #[allow(dead_code)]
    pub fn long_digit_field_count(&self) -> usize {
        self.fields
            .iter()
            .filter(|f| f.value.chars().all(|c| c.is_ascii_digit()) && f.value.len() >= 16)
            .count()
    }
}
