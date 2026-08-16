'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const { chromium } = require('playwright');

const source = fs.readFileSync('app.js', 'utf8');
const questionsStart = source.indexOf('var QUESTIONS = [') + 'var QUESTIONS = '.length;
const questionsEnd = source.indexOf('];', questionsStart) + 1;
const questions = Function(`return ${source.slice(questionsStart, questionsEnd)}`)();

test('unified workbench completes the intended answer flow', async () => {
  const browser = await chromium.launch({
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    headless: true
  });

  try {
    const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
    const consoleErrors = [];
    const failedResponses = [];
    const failedRequests = [];
    page.on('console', message => {
      if (message.type() === 'error') consoleErrors.push(message.text());
    });
    page.on('pageerror', error => consoleErrors.push(error.message));
    page.on('response', response => {
      if (response.status() >= 400) failedResponses.push(`${response.status()} ${response.url()}`);
    });
    page.on('requestfailed', request => {
      failedRequests.push(`${request.failure()?.errorText || 'failed'} ${request.url()}`);
    });

    await page.goto('http://127.0.0.1:8000', { waitUntil: 'networkidle' });

    await page.waitForTimeout(1200);
    assert.notEqual(await page.locator('#sessionTimer').innerText(), '00:00:00');
    assert.equal(await page.locator('#businessLock').isVisible(), true);
    assert.equal(await page.locator('#entryWorkspace').isVisible(), false);
    assert.equal(await page.locator('#resultScreen').isVisible(), false);
    assert.ok(await page.locator('.ref-item').count() > 0);
    assert.doesNotMatch(await page.locator('#codeFeedback').innerText(), /正确业务代码/);

    const businessName = await page.locator('#businessName').innerText();
    const question = questions.find(item => item.businessName === businessName);
    assert.ok(question, `question not found for ${businessName}`);

    const wrongCode = question.businessCode === '99999' ? '88888' : '99999';
    await page.locator('#codeInput').fill(wrongCode);
    await page.locator('#codeInput').press('Enter');
    assert.match(await page.locator('#codeFeedback').innerText(), new RegExp(question.businessCode));
    assert.equal(await page.locator('#businessLock').isVisible(), true);

    await page.locator('#codeInput').fill(question.businessCode);
    await page.locator('#codeInput').press('Enter');
    assert.equal(await page.locator('#businessLock').isVisible(), false);
    assert.equal(await page.locator('#entryWorkspace').isVisible(), true);
    assert.equal(await page.locator('#codeInput').getAttribute('readonly'), '');

    const firstField = page.locator('[data-field="0"]');
    await firstField.focus();
    assert.equal(await page.locator('.ref-item.active').count(), 1);

    for (let index = 0; index < question.fields.length; index += 1) {
      const field = question.fields[index];
      const control = page.locator(`[data-field="${index}"]`);
      if (field.type === 'select') await control.selectOption(field.value);
      else await control.fill(field.value);
      assert.equal(
        await control.inputValue(),
        field.value,
        `${question.businessCode} ${field.name} changed during input filtering`
      );
    }

    await page.locator('#submitBtn').click();
    assert.equal(await page.locator('#resultScreen').isVisible(), true);
    assert.equal(await page.locator('#statsPanel').isVisible(), true);
    assert.match(await page.locator('#resultSummary').innerText(), /100%/);

    await page.locator('#nextBtn').click();
    assert.equal(await page.locator('#practiceWorkbench').isVisible(), true);
    assert.equal(await page.locator('#resultScreen').isVisible(), false);
    assert.equal(await page.locator('#businessLock').isVisible(), true);

    await page.getByRole('button', { name: '分类练习' }).click();
    assert.equal(await page.locator('#categorySelect').isVisible(), true);
    assert.notEqual(await page.locator('#businessName').innerText(), '暂无可练习题目');

    await page.getByRole('button', { name: '顺序练习' }).click();
    for (let questionIndex = 0; questionIndex < questions.length; questionIndex += 1) {
      const sequentialQuestion = questions[questionIndex];
      assert.equal(await page.locator('#businessName').innerText(), sequentialQuestion.businessName);
      await page.locator('#codeInput').fill(sequentialQuestion.businessCode);
      await page.locator('#codeInput').press('Enter');

      for (let fieldIndex = 0; fieldIndex < sequentialQuestion.fields.length; fieldIndex += 1) {
        const field = sequentialQuestion.fields[fieldIndex];
        const control = page.locator(`[data-field="${fieldIndex}"]`);
        if (field.type === 'select') await control.selectOption(field.value);
        else await control.fill(field.value);
        const actualValue = await control.inputValue();
        if (actualValue !== field.value) {
          const diagnostic = await page.evaluate(({ fieldIndex }) => {
            const element = document.querySelector(`[data-field="${fieldIndex}"]`);
            return {
              businessName: document.querySelector('#businessName')?.textContent,
              feedback: document.querySelector('#codeFeedback')?.textContent,
              activeTag: document.activeElement?.tagName,
              activeField: document.activeElement?.dataset?.field,
              element: element?.outerHTML
            };
          }, { fieldIndex });
          assert.fail(
            `${sequentialQuestion.businessCode} ${field.name} changed during input filtering: ` +
            JSON.stringify({ expected: field.value, actual: actualValue, diagnostic })
          );
        }
      }

      await page.locator('#submitBtn').click();
      assert.match(
        await page.locator('#resultSummary').innerText(),
        /100%/,
        `${sequentialQuestion.businessCode} did not score 100% with configured answers`
      );
      if (questionIndex < questions.length - 1) await page.locator('#nextBtn').click();
    }

    // Enter is a confirm key: moves focus to the submit button, pressing Enter there submits
    await page.locator('#nextBtn').click(); // from the last result, queue regenerates to B001
    const first = questions[0];
    await page.locator('#codeInput').fill(first.businessCode);
    await page.locator('#codeInput').press('Enter');
    await page.locator('[data-field="0"]').fill(first.fields[0].value);
    await page.locator('[data-field="0"]').press('Enter');
    assert.equal(await page.evaluate(() => document.activeElement?.id), 'submitBtn');
    await page.locator('#submitBtn').press('Enter');
    assert.equal(await page.locator('#resultScreen').isVisible(), true);
    assert.match(await page.locator('#resultSummary').innerText(), /100%/);

    // arrow keys move between fields on the next question; Tab submits and advances
    await page.locator('#nextBtn').click();
    const second = questions[1];
    await page.locator('#codeInput').fill(second.businessCode);
    await page.locator('#codeInput').press('Enter');
    if (second.fields.length > 1) {
      await page.locator('[data-field="0"]').focus();
      await page.locator('[data-field="0"]').press('ArrowDown');
      assert.equal(await page.evaluate(() => document.activeElement?.dataset?.field), '1');
      await page.locator('[data-field="1"]').press('ArrowUp');
      assert.equal(await page.evaluate(() => document.activeElement?.dataset?.field), '0');
      for (let i = 0; i < second.fields.length; i += 1) {
        const control = page.locator(`[data-field="${i}"]`);
        if (second.fields[i].type === 'select') await control.selectOption(second.fields[i].value);
        else await control.fill(second.fields[i].value);
      }
      await page.locator('[data-field="0"]').press('Tab');
      assert.equal(await page.locator('#practiceWorkbench').isVisible(), true);
      assert.equal(await page.locator('#resultScreen').isVisible(), false);
    }

    // select dropdowns: Enter enters selection, ArrowDown picks an option,
    // Enter again confirms and moves to the next field
    await page.evaluate(() => { HTMLSelectElement.prototype.showPicker = function() {}; });
    const selectQuestionIndex = questions.findIndex(q => q.fields.some(f => f.type === 'select'));
    for (let i = 2; i < selectQuestionIndex; i += 1) {
      const q = questions[i];
      await page.locator('#codeInput').fill(q.businessCode);
      await page.locator('#codeInput').press('Enter');
      await page.locator('[data-field="0"]').press('Tab');
    }
    const selectQuestion = questions[selectQuestionIndex];
    await page.locator('#codeInput').fill(selectQuestion.businessCode);
    await page.locator('#codeInput').press('Enter');
    const selectFieldIndex = selectQuestion.fields.findIndex(f => f.type === 'select');
    const selectControl = page.locator(`[data-field="${selectFieldIndex}"]`);
    await selectControl.focus();
    await selectControl.press('Enter'); // enter selection mode
    const before = await selectControl.inputValue();
    await selectControl.press('ArrowDown');
    const after = await selectControl.inputValue();
    assert.notEqual(after, before, 'ArrowDown should pick the next option');
    await selectControl.press('Enter'); // confirm and advance
    assert.equal(await page.evaluate(() => document.activeElement?.dataset?.field), String(selectFieldIndex + 1));

    // timed exam: duration selector, submit button ends the exam early
    await page.getByRole('button', { name: '限时考核' }).click();
    assert.equal(await page.locator('#examSubmitBtn').isVisible(), true);
    assert.equal(await page.locator('#examTimeSelect').isVisible(), true);
    assert.match(await page.locator('#sessionTimer').innerText(), /^\d{2}:\d{2}:\d{2}$/);
    await page.locator('#examTimeSelect').selectOption('3');
    assert.match(await page.locator('#sessionTimer').innerText(), /^00:03:/);
    assert.match(await page.locator('.timer-caption').innerText(), /3 分钟/);
    await page.locator('#examSubmitBtn').click();
    assert.equal(await page.locator('#resultScreen').isVisible(), true);
    assert.match(await page.locator('#resultSummary').innerText(), /总得分/);
    await page.locator('#nextBtn').click();
    assert.equal(await page.locator('#practiceWorkbench').isVisible(), true);
    assert.equal(await page.locator('#examSubmitBtn').isVisible(), false);

    assert.deepEqual(
      { consoleErrors, failedResponses, failedRequests },
      { consoleErrors: [], failedResponses: [], failedRequests: [] }
    );
  } finally {
    await browser.close();
  }
});
