# Unified Practice Workbench Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a single answer workbench that shows complete reference data immediately, unlocks the business form only after the correct code, highlights matching reference rows on field focus, runs a session timer, and shows statistics only after submission.

**Architecture:** Add a small UMD-style `practice-core.js` module for deterministic queue, timer, code-attempt, and reference-matching logic so the same code can run in the browser and Node tests. Keep the 80-question data and application orchestration in `app.js`, but replace the two-screen code/form flow with one DOM workbench. Use Node's built-in test runner and one static DOM contract test; no third-party packages are required.

**Tech Stack:** HTML5, CSS3, browser JavaScript, Web Storage, Node.js `node:test`.

---

## File Map

- Create `practice-core.js`: pure reusable logic with browser global `PracticeCore` and CommonJS export.
- Create `tests/practice-core.test.js`: behavior tests for queue selection, timer formatting, code gating, and reference matching.
- Create `tests/workbench-contract.test.js`: verifies required DOM regions and script loading order.
- Modify `index.html`: replace separate code and entry screens with the unified workbench; move statistics inside the result screen.
- Modify `app.js`: wire the unified workbench, global timer, code gate, form rendering, focus-driven reference highlighting, and result transition.
- Modify `style.css`: implement the desktop and narrow-screen layout, locked state, feedback states, and reference-row highlight.

### Task 1: Add the Testable Practice Core

**Files:**
- Create: `tests/practice-core.test.js`
- Create: `practice-core.js`

- [ ] **Step 1: Create the failing core behavior test**

Create `tests/practice-core.test.js` with these concrete expectations:

```js
'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const {
  formatElapsed,
  buildQuestionQueue,
  evaluateCodeAttempt,
  resolveReferenceKey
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
  assert.deepEqual(queue.map(q => q.businessCode), ['10001']);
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

test('reference matching prefers explicit key and otherwise matches the field value', () => {
  const reference = { accountNumber: '62220001', amount: '5000' };
  assert.equal(resolveReferenceKey({ referenceKey: 'amount', value: '5000' }, reference), 'amount');
  assert.equal(resolveReferenceKey({ name: '账号', value: '62220001' }, reference), 'accountNumber');
  assert.equal(resolveReferenceKey({ name: '备注', value: '不存在' }, reference), null);
});
```

- [ ] **Step 2: Run the test and verify the missing module failure**

Run:

```powershell
node --test tests/practice-core.test.js
```

Expected: FAIL with `Cannot find module '../practice-core'`.

- [ ] **Step 3: Implement the minimal core module**

Create `practice-core.js`:

```js
(function(root, factory) {
  'use strict';
  var api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  if (root) root.PracticeCore = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function() {
  'use strict';

  function formatElapsed(totalSeconds) {
    var seconds = Math.max(0, Math.floor(Number(totalSeconds) || 0));
    var hours = Math.floor(seconds / 3600);
    var minutes = Math.floor((seconds % 3600) / 60);
    var rest = seconds % 60;
    return [hours, minutes, rest].map(function(value) {
      return String(value).padStart(2, '0');
    }).join(':');
  }

  function shuffle(items, randomFn) {
    var result = items.slice();
    var random = randomFn || Math.random;
    for (var i = result.length - 1; i > 0; i--) {
      var j = Math.floor(random() * (i + 1));
      var temp = result[i];
      result[i] = result[j];
      result[j] = temp;
    }
    return result;
  }

  function buildQuestionQueue(questions, mode, options) {
    var source = Array.isArray(questions) ? questions : [];
    var settings = options || {};
    if (mode === 'sequential') return source.slice();
    if (mode === 'category') {
      var category = settings.category || (source[0] && source[0].category) || '';
      return source.filter(function(question) { return question.category === category; });
    }
    if (mode === 'wrong') {
      var wrongCodes = new Set(settings.wrongCodes || []);
      var wrongQueue = source.filter(function(question) {
        return wrongCodes.has(question.businessCode);
      });
      return wrongQueue.length ? wrongQueue : shuffle(source, settings.randomFn);
    }
    return shuffle(source, settings.randomFn);
  }

  function evaluateCodeAttempt(input, correctCode, wrongCount) {
    var count = Number(wrongCount) || 0;
    if (String(input).length !== 5) {
      return { checked: false, isCorrect: false, unlocked: false,
        revealCorrectCode: false, wrongCount: count };
    }
    var isCorrect = String(input) === String(correctCode);
    return {
      checked: true,
      isCorrect: isCorrect,
      unlocked: isCorrect,
      revealCorrectCode: !isCorrect,
      wrongCount: isCorrect ? count : count + 1
    };
  }

  function resolveReferenceKey(field, reference) {
    var ref = reference || {};
    if (field && field.referenceKey && Object.prototype.hasOwnProperty.call(ref, field.referenceKey)) {
      return field.referenceKey;
    }
    if (field) {
      var expected = String(field.value == null ? '' : field.value);
      var keys = Object.keys(ref);
      for (var i = 0; i < keys.length; i++) {
        if (String(ref[keys[i]]) === expected) return keys[i];
      }
    }
    return null;
  }

  return {
    formatElapsed: formatElapsed,
    buildQuestionQueue: buildQuestionQueue,
    evaluateCodeAttempt: evaluateCodeAttempt,
    resolveReferenceKey: resolveReferenceKey
  };
});
```

- [ ] **Step 4: Run the core tests and verify green**

Run `node --test tests/practice-core.test.js`.

Expected: 5 tests pass, 0 fail.

### Task 2: Define the Unified Workbench DOM

**Files:**
- Create: `tests/workbench-contract.test.js`
- Modify: `index.html`

- [ ] **Step 1: Write a failing DOM contract test**

Create `tests/workbench-contract.test.js`:

```js
'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');

const html = fs.readFileSync('index.html', 'utf8');

test('loads practice core before the application', () => {
  assert.ok(html.indexOf('practice-core.js') < html.indexOf('app.js'));
});

test('contains every unified workbench region', () => {
  for (const id of [
    'practiceWorkbench', 'codeInput', 'codeFeedback', 'businessLock',
    'entryWorkspace', 'entryForm', 'submitBtn', 'sessionTimer',
    'referencePanel', 'resultScreen', 'statsPanel'
  ]) {
    assert.match(html, new RegExp(`id=["']${id}["']`), `missing #${id}`);
  }
});

test('statistics are nested inside the result screen', () => {
  const resultStart = html.indexOf('id="resultScreen"');
  const statsStart = html.indexOf('id="statsPanel"');
  assert.ok(resultStart >= 0 && statsStart > resultStart);
});
```

- [ ] **Step 2: Run the contract test and verify red**

Run `node --test tests/workbench-contract.test.js`.

Expected: FAIL because `practiceWorkbench`, `codeFeedback`, `businessLock`, `entryWorkspace`, and `sessionTimer` do not yet exist and `practice-core.js` is not loaded.

- [ ] **Step 3: Replace the two answer screens with one workbench**

In `index.html`, load the core module before `app.js`:

```html
<script src="practice-core.js"></script>
<script src="app.js"></script>
```

Replace the current `codeInputScreen` and `entryScreen` blocks with this structure while preserving the existing header and result-field markup:

```html
<section class="practice-workbench" id="practiceWorkbench">
  <div class="code-bar">
    <div class="code-bar-copy">
      <span class="code-label">业务代码</span>
      <strong id="businessName">业务名称</strong>
      <span id="businessDesc">业务说明</span>
    </div>
    <input type="text" id="codeInput" class="code-input" maxlength="5"
      inputmode="numeric" placeholder="输入5位数字" autocomplete="off">
    <div class="code-feedback" id="codeFeedback" aria-live="polite"></div>
  </div>

  <div class="workbench-grid">
    <main class="business-workspace">
      <div class="workspace-meta">
        <span id="questionNumber">第 1 题</span>
        <span id="infoCategory">-</span>
        <span id="infoDifficulty">-</span>
      </div>
      <div class="business-lock" id="businessLock">
        <strong>业务操作区尚未解锁</strong>
        <span>请输入正确的业务代码进入对应业务界面</span>
      </div>
      <div class="entry-workspace hidden" id="entryWorkspace">
        <div class="entry-form" id="entryForm"></div>
        <button class="submit-btn" id="submitBtn">提交（Enter）</button>
      </div>
    </main>

    <aside class="answer-sidebar">
      <section class="timer-card">
        <span>系统练习时间</span>
        <strong id="sessionTimer">00:00:00</strong>
      </section>
      <section class="reference-panel" id="referencePanel"></section>
    </aside>
  </div>
</section>
```

Move the existing `statsPanel` block inside `resultScreen`, immediately after the result card. Keep all existing statistics IDs unchanged.

- [ ] **Step 4: Run the DOM contract test and verify green**

Run `node --test tests/workbench-contract.test.js`.

Expected: 3 tests pass, 0 fail.

### Task 3: Wire Session Time and Safe Question Initialization

**Files:**
- Modify: `app.js:97-230`
- Test: `tests/practice-core.test.js`

- [ ] **Step 1: Add the incomplete-code test before changing application behavior**

Append to `tests/practice-core.test.js`:

```js
test('incomplete code neither reveals the answer nor unlocks the form', () => {
  assert.deepEqual(evaluateCodeAttempt('100', '10001', 0), {
    checked: false,
    isCorrect: false,
    unlocked: false,
    revealCorrectCode: false,
    wrongCount: 0
  });
});
```

- [ ] **Step 2: Run the new test and confirm it passes against the core contract**

Run `node --test tests/practice-core.test.js`.

Expected: 6 tests pass. This step locks the required behavior before wiring the DOM.

- [ ] **Step 3: Initialize the timer exactly once**

Extend `state` in `app.js` with:

```js
sessionStartTime: null,
timerId: null,
codeUnlocked: false
```

Add these functions near `init()`:

```js
function startSessionTimer() {
  if (state.timerId !== null) return;
  state.sessionStartTime = Date.now();
  updateSessionTimer();
  state.timerId = setInterval(updateSessionTimer, 1000);
}

function updateSessionTimer() {
  var elapsed = Math.floor((Date.now() - state.sessionStartTime) / 1000);
  document.getElementById('sessionTimer').textContent = PracticeCore.formatElapsed(elapsed);
}

function stopSessionTimer() {
  if (state.timerId !== null) clearInterval(state.timerId);
  state.timerId = null;
}
```

Call `startSessionTimer()` once from `init()` and bind `window.addEventListener('beforeunload', stopSessionTimer)` in `bindEvents()`.

- [ ] **Step 4: Make queue generation use the safe core helper**

At the start of `init()`, synchronize the visible category:

```js
state.categoryFilter = document.getElementById('categorySelect').value;
```

Replace `generateQueue()` with:

```js
function generateQueue() {
  var wrongCodes = getWrongRecords().map(function(record) {
    return record.businessCode;
  });
  state.questionQueue = PracticeCore.buildQuestionQueue(QUESTIONS, state.practiceMode, {
    category: state.categoryFilter,
    wrongCodes: wrongCodes
  });
  state.queueIndex = 0;
}
```

Guard `getNextQuestion()` after regeneration:

```js
if (state.questionQueue.length === 0) return null;
```

In the question initializer, handle a null question by displaying `当前模式暂无可练习题目` in `codeFeedback` and leaving the workspace locked.

- [ ] **Step 5: Run all current tests and syntax check**

Run:

```powershell
node --test tests/practice-core.test.js tests/workbench-contract.test.js
node --check app.js
```

Expected: 9 tests pass; syntax check exits 0.

### Task 4: Implement the Code Gate and Inline Form Unlock

**Files:**
- Modify: `app.js:192-286`
- Modify: `app.js:511-600`

- [ ] **Step 1: Reset the unified workbench for every question**

Replace the old screen-switching work in `showCodeInputScreen()` with state and DOM resets:

```js
state.currentQuestion = getNextQuestion();
state.codeWrongCount = 0;
state.codeUnlocked = false;
state.isRunning = false;
document.getElementById('practiceWorkbench').classList.remove('hidden');
document.getElementById('resultScreen').classList.add('hidden');
document.getElementById('businessLock').classList.remove('hidden');
document.getElementById('entryWorkspace').classList.add('hidden');
document.getElementById('codeFeedback').textContent = '';

var codeInput = document.getElementById('codeInput');
codeInput.readOnly = false;
codeInput.value = '';
codeInput.classList.remove('correct', 'error');
```

After updating the question metadata, call `renderReference()` immediately so reference values are visible before code entry.

- [ ] **Step 2: Replace direct code comparison with the core gate**

Implement `checkBusinessCode()` around `PracticeCore.evaluateCodeAttempt`:

```js
function checkBusinessCode() {
  if (!state.currentQuestion || state.codeUnlocked) return;
  var codeInput = document.getElementById('codeInput');
  var attempt = PracticeCore.evaluateCodeAttempt(
    codeInput.value,
    state.currentQuestion.businessCode,
    state.codeWrongCount
  );
  if (!attempt.checked) return;

  state.codeWrongCount = attempt.wrongCount;
  if (!attempt.isCorrect) {
    codeInput.classList.add('error');
    document.getElementById('codeFeedback').textContent =
      '代码错误，正确业务代码：' + state.currentQuestion.businessCode;
    return;
  }

  state.codeUnlocked = true;
  state.startTime = Date.now();
  codeInput.readOnly = true;
  codeInput.classList.remove('error');
  codeInput.classList.add('correct');
  document.getElementById('codeFeedback').textContent = '代码正确，业务界面已解锁';
  unlockBusinessWorkspace();
}
```

- [ ] **Step 3: Render the form in place instead of switching screens**

Replace `showEntryScreen()` with:

```js
function unlockBusinessWorkspace() {
  state.currentFieldIndex = 0;
  state.userInput = {};
  state.isRunning = true;
  document.getElementById('businessLock').classList.add('hidden');
  document.getElementById('entryWorkspace').classList.remove('hidden');
  renderForm();
  focusFirstField();
}
```

Update `showResult()` to hide `practiceWorkbench` rather than the removed code and entry screens. Update `nextQuestion()` to call the question initializer and thereby hide results/statistics again.

- [ ] **Step 4: Verify the gate and screen references**

Run:

```powershell
rg -n "codeInputScreen|entryScreen|showEntryScreen" app.js index.html
node --check app.js
node --test tests/practice-core.test.js tests/workbench-contract.test.js
```

Expected: `rg` returns no obsolete screen references; syntax exits 0; all 9 tests pass.

### Task 5: Highlight the Matching Reference Row

**Files:**
- Modify: `app.js:249-448`
- Test: `tests/practice-core.test.js`

- [ ] **Step 1: Add a duplicate-value precedence test**

Append to `tests/practice-core.test.js`:

```js
test('explicit referenceKey resolves duplicate reference values deterministically', () => {
  const reference = { currentType: '一类户', newType: '一类户' };
  assert.equal(
    resolveReferenceKey({ referenceKey: 'newType', value: '一类户' }, reference),
    'newType'
  );
});
```

- [ ] **Step 2: Run the focused test and verify green**

Run `node --test tests/practice-core.test.js`.

Expected: 7 tests pass. The existing core implementation already satisfies explicit-key precedence.

- [ ] **Step 3: Add focus handlers to generated fields**

Inside the existing loop that binds form inputs, add:

```js
inputs[k].addEventListener('focus', function() {
  highlightReferenceForField(parseInt(this.dataset.field, 10));
});
```

Add the highlighter:

```js
function highlightReferenceForField(fieldIndex) {
  var rows = document.querySelectorAll('.ref-item[data-ref-key]');
  for (var i = 0; i < rows.length; i++) rows[i].classList.remove('active');

  var field = state.currentQuestion.fields[fieldIndex];
  var key = PracticeCore.resolveReferenceKey(field, state.currentQuestion.reference);
  if (!key) return;

  var active = document.querySelector('.ref-item[data-ref-key="' + key + '"]');
  if (!active) return;
  active.classList.add('active');
  active.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
}
```

- [ ] **Step 4: Render reference rows with stable keys and text nodes**

Retain the current section grouping logic, but replace string concatenation for each reference row with DOM creation:

```js
var card = document.createElement('section');
card.className = 'ref-card';
var heading = document.createElement('div');
heading.className = 'ref-header';
heading.textContent = section.title;
card.appendChild(heading);

items.forEach(function(item) {
  var row = document.createElement('div');
  row.className = 'ref-item';
  row.dataset.refKey = item.key;
  var label = document.createElement('span');
  label.className = 'ref-label';
  label.textContent = formatRefKey(item.key);
  var value = document.createElement('span');
  value.className = 'ref-value';
  value.textContent = item.value;
  row.appendChild(label);
  row.appendChild(value);
  card.appendChild(row);
});

panel.appendChild(card);
```

Start `renderReference()` with `panel.replaceChildren()` and append each completed card. Do not assign reference values through `innerHTML`.

- [ ] **Step 5: Run automated checks**

Run:

```powershell
node --test tests/practice-core.test.js tests/workbench-contract.test.js
node --check app.js
```

Expected: 10 tests pass; syntax exits 0.

### Task 6: Style the Workbench and Result-Only Statistics

**Files:**
- Modify: `style.css:107-405`
- Modify: `style.css:624-636`

- [ ] **Step 1: Add desktop layout styles**

Add these layout rules, reusing the existing color variables:

```css
.main-content { display: block; }

.practice-workbench {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.code-bar {
  display: grid;
  grid-template-columns: minmax(220px, 1fr) 260px minmax(260px, auto);
  align-items: center;
  gap: 18px;
  padding: 16px 20px;
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
}

.code-bar-copy { display: flex; flex-direction: column; gap: 4px; }
.code-feedback { min-height: 24px; color: var(--warning); }
.code-input.correct { border-color: var(--success); }

.workbench-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 320px;
  gap: 16px;
  min-height: 560px;
}

.business-workspace,
.timer-card,
.reference-panel {
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
}

.business-workspace { padding: 28px; }
.answer-sidebar { display: grid; grid-template-rows: auto minmax(0, 1fr); gap: 16px; }
.timer-card { padding: 24px; text-align: center; }
.timer-card strong { display: block; margin-top: 8px; font: 700 30px var(--mono); color: var(--primary); }
.reference-panel { padding: 16px; overflow-y: auto; }

.business-lock {
  min-height: 430px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 10px;
  color: var(--text-secondary);
  border: 1px dashed var(--border);
  border-radius: var(--radius-lg);
}

.ref-item {
  transition: border-color .18s, background .18s, transform .18s;
  border-left: 3px solid transparent;
  padding-left: 10px;
}

.ref-item.active {
  border-left-color: var(--primary);
  background: rgba(74, 158, 255, .14);
  transform: translateX(3px);
}

.result-screen .stats-panel {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  margin-top: 16px;
}
```

- [ ] **Step 2: Add narrow-screen behavior**

Inside the existing media queries add:

```css
@media (max-width: 900px) {
  .code-bar { grid-template-columns: 1fr; }
  .workbench-grid { grid-template-columns: 1fr; }
  .answer-sidebar { grid-template-rows: auto auto; }
  .timer-card { order: 0; }
  .reference-panel { order: 1; max-height: 420px; }
  .result-screen .stats-panel { grid-template-columns: 1fr; }
}
```

Remove or override obsolete `.code-input-screen`, `.screen-left`, `.screen-right`, `.entry-screen`, `.entry-left`, and `.entry-right` layout rules after confirming those classes no longer exist in `index.html`.

- [ ] **Step 3: Run static verification**

Run:

```powershell
node --test tests/practice-core.test.js tests/workbench-contract.test.js
node --check practice-core.js
node --check app.js
rg -n "code-input-screen|entry-screen|screen-left|screen-right" index.html app.js
```

Expected: 10 tests pass; both syntax checks exit 0; obsolete selectors are absent from HTML and JavaScript.

### Task 7: Browser Smoke Test and Final Regression Check

**Files:**
- Verify: `index.html`
- Verify: `style.css`
- Verify: `app.js`
- Verify: `practice-core.js`

- [ ] **Step 1: Start a local static server**

Run from `F:\mimo\bank-numpad-practice`:

```powershell
python -m http.server 8000
```

Expected: server listens on `http://localhost:8000` without file errors.

- [ ] **Step 2: Verify the initial locked state**

Open `http://localhost:8000` and confirm:

- timer starts immediately and increments once per second;
- complete reference values are visible;
- correct business code is absent;
- left business workspace is locked;
- statistics are absent from the answer workbench.

- [ ] **Step 3: Verify wrong and correct code transitions**

For the displayed question, enter one incorrect five-digit code and confirm the correct code is revealed while the workspace stays locked. Enter the revealed code and confirm the workspace unlocks in place, the code input becomes read-only, and the first field receives focus.

- [ ] **Step 4: Verify reference highlighting and keyboard flow**

Focus each generated input/select and confirm the matching right-side row highlights without hiding other rows. Press Enter through all fields, submit, and confirm the result plus all three statistics cards appear.

- [ ] **Step 5: Verify next question, modes, and responsive layout**

Click the next-question action and confirm statistics disappear, the code gate resets, and reference values change to the new question. Exercise random, sequential, category, and wrong modes. Resize below 900px and confirm the order is code, timer, reference data, then business workspace.

- [ ] **Step 6: Run the final automated verification**

Run:

```powershell
node --test tests/practice-core.test.js tests/workbench-contract.test.js
node --check practice-core.js
node --check app.js
```

Expected: 10 tests pass, 0 fail; both JavaScript syntax checks exit 0.

## Repository Note

The current workspace is not a Git repository, so this plan does not include commands that would fail by attempting commits. If version control is initialized before execution, create one commit after each task using the task title as the commit subject.
