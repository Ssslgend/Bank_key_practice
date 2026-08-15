'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const {
  formatElapsed,
  buildQuestionQueue,
  evaluateCodeAttempt,
  resolveReferenceKey,
  fieldScore
} = require('../practice-core');

const questions = [
  { businessCode: '10001', category: '查询类业务' },
  { businessCode: '20001', category: '存取款业务' }
];

test('formats elapsed session time as HH:MM:SS', () => {
  assert.equal(formatElapsed(0), '00:00:00');
  assert.equal(formatElapsed(3661), '01:01:01');
});

test('category mode uses the first category when no filter was initialized', () => {
  const queue = buildQuestionQueue(questions, 'category', { category: '' });
  assert.deepEqual(queue.map(question => question.businessCode), ['10001']);
});

test('wrong mode falls back to a usable queue when there are no wrong records', () => {
  const queue = buildQuestionQueue(questions, 'wrong', {
    wrongCodes: [],
    randomFn: () => 0.9
  });
  assert.equal(queue.length, 2);
});

test('wrong code reveals the answer but keeps the form locked', () => {
  assert.deepEqual(evaluateCodeAttempt('99999', '10001', 0), {
    checked: true,
    isCorrect: false,
    unlocked: false,
    revealCorrectCode: true,
    wrongCount: 1
  });
});

test('correct code unlocks the business form', () => {
  assert.deepEqual(evaluateCodeAttempt('10001', '10001', 1), {
    checked: true,
    isCorrect: true,
    unlocked: true,
    revealCorrectCode: false,
    wrongCount: 1
  });
});

test('incomplete code neither reveals the answer nor unlocks the form', () => {
  assert.deepEqual(evaluateCodeAttempt('100', '10001', 0), {
    checked: false,
    isCorrect: false,
    unlocked: false,
    revealCorrectCode: false,
    wrongCount: 0
  });
});

test('reference matching prefers explicit key and otherwise matches the field value', () => {
  const reference = { accountNumber: '62220001', amount: '5000' };
  assert.equal(resolveReferenceKey({ referenceKey: 'amount', value: '5000' }, reference), 'amount');
  assert.equal(resolveReferenceKey({ name: '账号', value: '62220001' }, reference), 'accountNumber');
  assert.equal(resolveReferenceKey({ name: '备注', value: '不存在' }, reference), null);
});

test('explicit reference key resolves duplicate values deterministically', () => {
  const reference = { currentType: '一类户', newType: '一类户' };
  assert.equal(resolveReferenceKey({ referenceKey: 'newType', value: '一类户' }, reference), 'newType');
});

test('exam mode shuffles the source and caps the queue at the limit', () => {
  const big = Array.from({ length: 200 }, (_, i) => ({ businessCode: String(10000 + i) }));
  const queue = buildQuestionQueue(big, 'exam', { limit: 80, randomFn: () => 0.1 });
  assert.equal(queue.length, 80);
  for (const question of big) assert.ok(queue.includes(question), `missing ${question.businessCode}`);
});

test('exam mode defaults to 80 questions when no limit is given', () => {
  const big = Array.from({ length: 120 }, (_, i) => ({ businessCode: String(10000 + i) }));
  const queue = buildQuestionQueue(big, 'exam', { randomFn: () => 0.5 });
  assert.equal(queue.length, 80);
});

test('field score rises with input digit length', () => {
  assert.equal(fieldScore({ type: 'text', value: '12345' }), 1);
  assert.equal(fieldScore({ type: 'text', value: '12345678' }), 2);
  assert.equal(fieldScore({ type: 'text', value: '12345678901234' }), 3);
  assert.equal(fieldScore({ type: 'text', value: '6222020200112233445' }), 4);
  assert.equal(fieldScore({ type: 'select', value: '人民币', options: [] }), 1);
  assert.equal(fieldScore(null), 0);
});
