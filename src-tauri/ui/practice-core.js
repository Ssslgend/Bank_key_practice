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
    var remainingSeconds = seconds % 60;

    return [hours, minutes, remainingSeconds].map(function(value) {
      return String(value).padStart(2, '0');
    }).join(':');
  }

  function shuffle(items, randomFn) {
    var result = items.slice();
    var random = randomFn || Math.random;

    for (var i = result.length - 1; i > 0; i--) {
      var j = Math.floor(random() * (i + 1));
      var temporary = result[i];
      result[i] = result[j];
      result[j] = temporary;
    }

    return result;
  }

  function buildQuestionQueue(questions, mode, options) {
    var source = Array.isArray(questions) ? questions : [];
    var settings = options || {};

    if (mode === 'sequential') return source.slice();

    if (mode === 'category') {
      var category = settings.category || (source[0] && source[0].category) || '';
      return source.filter(function(question) {
        return question.category === category;
      });
    }

    if (mode === 'wrong') {
      var wrongCodes = new Set(settings.wrongCodes || []);
      var wrongQueue = source.filter(function(question) {
        return wrongCodes.has(question.businessCode);
      });
      return wrongQueue.length > 0 ? wrongQueue : shuffle(source, settings.randomFn);
    }

    if (mode === 'exam') {
      return shuffle(source, settings.randomFn).slice(0, settings.limit || 80);
    }

    return shuffle(source, settings.randomFn);
  }

  function fieldScore(field) {
    if (!field) return 0;
    if (field.type === 'select') return 1;
    var value = String(field.value == null ? '' : field.value);
    var length = value.length;
    if (length <= 6) return 1;
    if (length <= 12) return 2;
    if (length <= 18) return 3;
    return 4;
  }

  function evaluateCodeAttempt(input, correctCode, wrongCount) {
    var count = Number(wrongCount) || 0;

    if (String(input).length !== 5) {
      return {
        checked: false,
        isCorrect: false,
        unlocked: false,
        revealCorrectCode: false,
        wrongCount: count
      };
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

    if (!field) return null;

    var expected = String(field.value == null ? '' : field.value);
    var keys = Object.keys(ref);
    for (var i = 0; i < keys.length; i++) {
      if (String(ref[keys[i]]) === expected) return keys[i];
    }

    return null;
  }

  return {
    formatElapsed: formatElapsed,
    buildQuestionQueue: buildQuestionQueue,
    evaluateCodeAttempt: evaluateCodeAttempt,
    resolveReferenceKey: resolveReferenceKey,
    fieldScore: fieldScore
  };
});
