// One-shot converter: app.js QUESTIONS -> rust-app/src/bank.rs
'use strict';

const fs = require('fs');

const src = fs.readFileSync('../app.js', 'utf8');
const start = src.indexOf('var QUESTIONS = [') + 'var QUESTIONS = '.length;
const end = src.indexOf('];', start) + 1;
const questions = Function('return ' + src.slice(start, end))();

function esc(s) {
  return String(s).replace(/\\/g, '\\\\').replace(/"/g, '\\"').replace(/\n/g, '\\n');
}

const lines = [];
lines.push('// 由 scripts/convert-bank-to-rust.js 自动生成，请勿手改。');
lines.push('use crate::data::{Field, Question};');
lines.push('use std::sync::LazyLock;');
lines.push('');
lines.push('pub static QUESTIONS: LazyLock<Vec<Question>> = LazyLock::new(|| {');
lines.push('    vec![');
for (const q of questions) {
  const refs = q.reference ? Object.entries(q.reference).map(([k, v]) => `("${esc(k)}".to_string(), "${esc(v)}".to_string())`).join(', ') : '';
  const fields = q.fields.map(f => {
    const opts = f.type === 'select' && f.options ? f.options.map(o => `"${esc(o)}".to_string()`).join(', ') : '';
    return `        Field { name: "${esc(f.name)}".to_string(), kind: "${f.type === 'select' ? 'select' : 'text'}".to_string(), value: "${esc(f.value)}".to_string(), options: vec![${opts}] }`;
  }).join(',\n');
  lines.push('        Question {');
  lines.push(`            id: "${esc(q.id)}".to_string(),`);
  lines.push(`            business_code: "${esc(q.businessCode)}".to_string(),`);
  lines.push(`            business_name: "${esc(q.businessName)}".to_string(),`);
  lines.push(`            category: "${esc(q.category)}".to_string(),`);
  lines.push(`            difficulty: "${esc(q.difficulty)}".to_string(),`);
  lines.push(`            description: "${esc(q.description)}".to_string(),`);
  lines.push(`            reference: vec![${refs}],`);
  lines.push('            fields: vec![');
  lines.push(fields);
  lines.push('            ],');
  lines.push('        },');
}
lines.push('    ]');
lines.push('});');
lines.push('');

fs.writeFileSync('src/bank.rs', lines.join('\n'), 'utf8');
console.log('生成 bank.rs:', questions.length, '道题');
