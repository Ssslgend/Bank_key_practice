//! 纯逻辑核心：队列生成、代码校验、评分、时间格式化、资料键匹配。
//! 对应前端 practice-core.js，所有函数可独立单元测试。

use crate::data::{Field, Question};
use rand::seq::SliceRandom;

/// 练习模式。
#[derive(Clone, Copy, Debug, PartialEq, Eq)]
pub enum Mode {
    Random,
    Sequential,
    Category,
    Wrong,
    Exam,
}

impl Mode {
    #[allow(dead_code)]
    pub fn from_str(s: &str) -> Mode {
        match s {
            "sequential" => Mode::Sequential,
            "category" => Mode::Category,
            "wrong" => Mode::Wrong,
            "exam" => Mode::Exam,
            _ => Mode::Random,
        }
    }

    #[allow(dead_code)]
    pub fn as_str(&self) -> &'static str {
        match self {
            Mode::Random => "random",
            Mode::Sequential => "sequential",
            Mode::Category => "category",
            Mode::Wrong => "wrong",
            Mode::Exam => "exam",
        }
    }

    pub fn label(&self) -> &'static str {
        match self {
            Mode::Random => "随机练习",
            Mode::Sequential => "顺序练习",
            Mode::Category => "分类练习",
            Mode::Wrong => "错题复练",
            Mode::Exam => "限时考核",
        }
    }
}

/// 时长格式化 HH:MM:SS（对应前端 formatElapsed）。
pub fn format_elapsed(total_seconds: i64) -> String {
    let seconds = total_seconds.max(0);
    let h = seconds / 3600;
    let m = (seconds % 3600) / 60;
    let s = seconds % 60;
    format!("{:02}:{:02}:{:02}", h, m, s)
}

/// 构建题目队列，返回题库索引列表。
/// - Sequential: 全量顺序
/// - Category: 过滤分类（无分类时取第一个分类）
/// - Wrong: 错题代码过滤，无错题时回退随机
/// - Exam: 洗牌后取前 limit（默认 80）
/// - Random: 全量洗牌
pub fn build_question_queue(
    questions: &[Question],
    mode: Mode,
    category: &str,
    wrong_codes: &[String],
    limit: usize,
    rng: &mut impl rand::Rng,
) -> Vec<usize> {
    match mode {
        Mode::Sequential => (0..questions.len()).collect(),
        Mode::Category => {
            let cat = if category.is_empty() {
                questions.first().map(|q| q.category.as_str()).unwrap_or("")
            } else {
                category
            };
            questions
                .iter()
                .enumerate()
                .filter(|(_, q)| q.category == cat)
                .map(|(i, _)| i)
                .collect()
        }
        Mode::Wrong => {
            let set: std::collections::HashSet<&str> =
                wrong_codes.iter().map(|s| s.as_str()).collect();
            let wrong: Vec<usize> = questions
                .iter()
                .enumerate()
                .filter(|(_, q)| set.contains(q.business_code.as_str()))
                .map(|(i, _)| i)
                .collect();
            if wrong.is_empty() {
                shuffle_indices(questions.len(), rng)
            } else {
                wrong
            }
        }
        Mode::Exam => {
            let mut idx = shuffle_indices(questions.len(), rng);
            idx.truncate(limit.min(idx.len()));
            idx
        }
        Mode::Random => shuffle_indices(questions.len(), rng),
    }
}

fn shuffle_indices(len: usize, rng: &mut impl rand::Rng) -> Vec<usize> {
    let mut idx: Vec<usize> = (0..len).collect();
    idx.shuffle(rng);
    idx
}

/// 代码尝试结果（对应前端 evaluateCodeAttempt）。
#[derive(Clone, Copy, Debug, PartialEq, Eq)]
pub struct AttemptResult {
    pub checked: bool,
    pub is_correct: bool,
    pub unlocked: bool,
    pub reveal_correct_code: bool,
    pub wrong_count: u32,
}

/// 校验 5 位业务代码。
pub fn evaluate_code_attempt(input: &str, correct_code: &str, wrong_count: u32) -> AttemptResult {
    if input.len() != 5 {
        return AttemptResult {
            checked: false,
            is_correct: false,
            unlocked: false,
            reveal_correct_code: false,
            wrong_count,
        };
    }
    let is_correct = input == correct_code;
    AttemptResult {
        checked: true,
        is_correct,
        unlocked: is_correct,
        reveal_correct_code: !is_correct,
        wrong_count: if is_correct { wrong_count } else { wrong_count + 1 },
    }
}

/// 字段得分（对应前端 fieldScore）：select 1 分；文本按字符长度分级。
pub fn field_score(field: &Field) -> u32 {
    if field.is_select() {
        return 1;
    }
    let len = field.value.len();
    if len <= 6 {
        1
    } else if len <= 12 {
        2
    } else if len <= 18 {
        3
    } else {
        4
    }
}

/// 字段聚焦时匹配资料键（对应前端 resolveReferenceKey）：
/// 优先按值精确匹配 reference 中第一个相等的键。
pub fn resolve_reference_key<'a>(field: &Field, reference: &'a [(String, String)]) -> Option<&'a str> {
    reference
        .iter()
        .find(|(_, v)| *v == field.value)
        .map(|(k, _)| k.as_str())
}

#[cfg(test)]
mod tests {
    use super::*;

    fn q(code: &str, category: &str) -> Question {
        Question {
            id: code.to_string(),
            business_code: code.to_string(),
            business_name: "测试".into(),
            category: category.to_string(),
            difficulty: "高级".into(),
            description: String::new(),
            reference: vec![],
            fields: vec![],
        }
    }

    fn field(name: &str, value: &str, kind: &str) -> Field {
        Field {
            name: name.into(),
            kind: kind.into(),
            value: value.into(),
            options: vec![],
        }
    }

    #[test]
    fn formats_elapsed_time() {
        assert_eq!(format_elapsed(0), "00:00:00");
        assert_eq!(format_elapsed(3661), "01:01:01");
        assert_eq!(format_elapsed(-5), "00:00:00");
    }

    #[test]
    fn sequential_queue_is_full_order() {
        let bank = vec![q("10001", "查询类业务"), q("20001", "存取款业务"), q("30001", "转账汇款业务")];
        let mut rng = rand::rng();
        let queue = build_question_queue(&bank, Mode::Sequential, "", &[], 80, &mut rng);
        assert_eq!(queue, vec![0, 1, 2]);
    }

    #[test]
    fn category_queue_filters_and_defaults() {
        let bank = vec![q("10001", "查询类业务"), q("20001", "存取款业务"), q("10002", "查询类业务")];
        let mut rng = rand::rng();
        let queue = build_question_queue(&bank, Mode::Category, "查询类业务", &[], 80, &mut rng);
        assert_eq!(queue, vec![0, 2]);
        // 空分类时取第一个分类
        let queue2 = build_question_queue(&bank, Mode::Category, "", &[], 80, &mut rng);
        assert_eq!(queue2, vec![0, 2]);
    }

    #[test]
    fn wrong_mode_falls_back_when_empty() {
        let bank = vec![q("10001", "查询类业务"), q("20001", "存取款业务")];
        let mut rng = rand::rng();
        let queue = build_question_queue(&bank, Mode::Wrong, "", &[], 80, &mut rng);
        assert_eq!(queue.len(), 2);
        // 有错题时只含错题
        let queue2 = build_question_queue(&bank, Mode::Wrong, "", &["20001".to_string()], 80, &mut rng);
        assert_eq!(queue2, vec![1]);
    }

    #[test]
    fn exam_queue_caps_at_limit() {
        let bank: Vec<Question> = (0..200).map(|i| q(&format!("{:05}", 10000 + i), "查询类业务")).collect();
        let mut rng = rand::rng();
        let queue = build_question_queue(&bank, Mode::Exam, "", &[], 80, &mut rng);
        assert_eq!(queue.len(), 80);
    }

    #[test]
    fn code_attempt_gates_unlock() {
        assert!(!evaluate_code_attempt("100", "10001", 0).checked);
        let wrong = evaluate_code_attempt("99999", "10001", 0);
        assert!(wrong.checked && !wrong.unlocked && wrong.reveal_correct_code && wrong.wrong_count == 1);
        let ok = evaluate_code_attempt("10001", "10001", 1);
        assert!(ok.checked && ok.unlocked && !ok.reveal_correct_code && ok.wrong_count == 1);
    }

    #[test]
    fn field_score_scales_with_length() {
        assert_eq!(field_score(&field("金额", "12345", "text")), 1);
        assert_eq!(field_score(&field("账号", "12345678", "text")), 2);
        assert_eq!(field_score(&field("账号", "12345678901234", "text")), 3);
        assert_eq!(field_score(&field("卡号", "6222020200112233445", "text")), 4);
        assert_eq!(field_score(&field("币种", "人民币", "select")), 1);
    }

    #[test]
    fn reference_key_matches_by_value() {
        let reference = vec![("accountNumber".to_string(), "62220001".to_string())];
        assert_eq!(
            resolve_reference_key(&field("账号", "62220001", "text"), &reference),
            Some("accountNumber")
        );
        assert_eq!(
            resolve_reference_key(&field("备注", "不存在", "text"), &reference),
            None
        );
    }
}
