'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');

const html = fs.readFileSync('index.html', 'utf8');
const app = fs.readFileSync('app.js', 'utf8');
const css = fs.readFileSync('style.css', 'utf8');

test('loads practice core before the application', () => {
  const corePosition = html.indexOf('practice-core.js');
  const appPosition = html.indexOf('app.js');
  assert.ok(corePosition >= 0 && corePosition < appPosition);
});

test('contains every unified workbench region', () => {
  for (const id of [
    'practiceWorkbench',
    'codeInput',
    'codeFeedback',
    'businessLock',
    'entryWorkspace',
    'entryForm',
    'submitBtn',
    'sessionTimer',
    'referencePanel',
    'resultScreen',
    'statsPanel'
  ]) {
    assert.match(html, new RegExp(`id=["']${id}["']`), `missing #${id}`);
  }
});

test('statistics follow the result screen instead of the answer workbench', () => {
  const resultPosition = html.indexOf('id="resultScreen"');
  const statsPosition = html.indexOf('id="statsPanel"');
  assert.ok(resultPosition >= 0 && statsPosition > resultPosition);
});

test('application wires the session timer and safe core queue', () => {
  assert.match(app, /function startSessionTimer\(\)/);
  assert.match(app, /PracticeCore\.formatElapsed/);
  assert.match(app, /PracticeCore\.buildQuestionQueue/);
});

test('application gates the workspace through the tested core transition', () => {
  assert.match(app, /PracticeCore\.evaluateCodeAttempt/);
  assert.match(app, /function unlockBusinessWorkspace\(\)/);
});

test('application highlights a keyed reference row when a field receives focus', () => {
  assert.match(app, /function highlightReferenceForField\(/);
  assert.match(app, /PracticeCore\.resolveReferenceKey/);
  assert.match(app, /dataset\.refKey/);
});

test('reference and result renderers do not inject dynamic values with innerHTML', () => {
  const referenceRenderer = app.slice(
    app.indexOf('function renderReference()'),
    app.indexOf('function formatRefKey')
  );
  const resultRenderer = app.slice(
    app.indexOf('function showResult('),
    app.indexOf('function nextQuestion')
  );
  assert.doesNotMatch(referenceRenderer, /innerHTML\s*=/);
  assert.doesNotMatch(resultRenderer, /innerHTML\s*=/);
});

test('styles define the unified desktop and responsive workbench', () => {
  assert.match(css, /\.practice-workbench\s*\{/);
  assert.match(css, /\.workbench-grid\s*\{/);
  assert.match(css, /\.ref-item\.active\s*\{/);
  assert.match(css, /\.result-screen \.stats-panel\s*\{/);
  assert.match(css, /@media \(max-width: 900px\)/);
});
