(function() {
  'use strict';

  var STORAGE_KEY = 'bank_keypad_records';
  var COURSE_KEY = 'bank_keypad_course';
  var TIME_PER_QUESTION = 20;

  var Sound = {
    ctx: null,
    muted: false,

    init: function() {
      try {
        this.ctx = new (window.AudioContext || window.webkitAudioContext)();
      } catch(e) {
        this.ctx = null;
      }
      this.muted = localStorage.getItem('bank_keypad_muted') === 'true';
      this.updateToggle();
    },

    play: function(type) {
      if (this.muted || !this.ctx) return;
      try {
        var ctx = this.ctx;
        var oscillator = ctx.createOscillator();
        var gainNode = ctx.createGain();
        oscillator.connect(gainNode);
        gainNode.connect(ctx.destination);

        var now = ctx.currentTime;

        switch(type) {
          case 'keypress':
            oscillator.type = 'sine';
            oscillator.frequency.setValueAtTime(800, now);
            gainNode.gain.setValueAtTime(0.08, now);
            gainNode.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
            oscillator.start(now);
            oscillator.stop(now + 0.08);
            break;

          case 'correct':
            oscillator.type = 'sine';
            oscillator.frequency.setValueAtTime(523, now);
            oscillator.frequency.setValueAtTime(659, now + 0.1);
            oscillator.frequency.setValueAtTime(784, now + 0.2);
            gainNode.gain.setValueAtTime(0.12, now);
            gainNode.gain.exponentialRampToValueAtTime(0.001, now + 0.35);
            oscillator.start(now);
            oscillator.stop(now + 0.35);
            break;

          case 'wrong':
            oscillator.type = 'square';
            oscillator.frequency.setValueAtTime(200, now);
            oscillator.frequency.setValueAtTime(150, now + 0.1);
            gainNode.gain.setValueAtTime(0.08, now);
            gainNode.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
            oscillator.start(now);
            oscillator.stop(now + 0.25);
            break;

          case 'timeout':
            oscillator.type = 'sawtooth';
            oscillator.frequency.setValueAtTime(400, now);
            oscillator.frequency.linearRampToValueAtTime(200, now + 0.3);
            gainNode.gain.setValueAtTime(0.06, now);
            gainNode.gain.exponentialRampToValueAtTime(0.001, now + 0.35);
            oscillator.start(now);
            oscillator.stop(now + 0.35);
            break;

          case 'complete':
            oscillator.type = 'sine';
            oscillator.frequency.setValueAtTime(523, now);
            oscillator.frequency.setValueAtTime(659, now + 0.15);
            oscillator.frequency.setValueAtTime(784, now + 0.3);
            oscillator.frequency.setValueAtTime(1047, now + 0.45);
            gainNode.gain.setValueAtTime(0.15, now);
            gainNode.gain.exponentialRampToValueAtTime(0.001, now + 0.7);
            oscillator.start(now);
            oscillator.stop(now + 0.7);
            break;

          case 'levelup':
            oscillator.type = 'sine';
            oscillator.frequency.setValueAtTime(784, now);
            oscillator.frequency.setValueAtTime(988, now + 0.1);
            oscillator.frequency.setValueAtTime(1175, now + 0.2);
            oscillator.frequency.setValueAtTime(1568, now + 0.3);
            gainNode.gain.setValueAtTime(0.15, now);
            gainNode.gain.exponentialRampToValueAtTime(0.001, now + 0.5);
            oscillator.start(now);
            oscillator.stop(now + 0.5);
            break;
        }
      } catch(e) {}
    },

    toggle: function() {
      this.muted = !this.muted;
      localStorage.setItem('bank_keypad_muted', this.muted);
      this.updateToggle();
    },

    updateToggle: function() {
      var el = document.getElementById('soundToggle');
      if (el) {
        var icon = el.querySelector('.sound-icon');
        if (icon) {
          icon.textContent = this.muted ? '🔇' : '🔊';
        }
        el.classList.toggle('muted', this.muted);
      }
    },

    resume: function() {
      if (this.ctx && this.ctx.state === 'suspended') {
        this.ctx.resume();
      }
    }
  };

  var Reward = {
    popupTimeout: null,

    showPopup: function(text, type) {
      var overlay = document.getElementById('rewardOverlay');
      if (!overlay) return;

      var popup = document.createElement('div');
      popup.className = 'reward-popup ' + type;
      popup.textContent = text;
      overlay.appendChild(popup);

      requestAnimationFrame(function() {
        popup.classList.add('show');
      });

      setTimeout(function() {
        if (popup.parentNode) popup.parentNode.removeChild(popup);
      }, 900);
    },

    spawnParticles: function(count, color) {
      var container = document.getElementById('particlesContainer');
      if (!container) return;

      for (var i = 0; i < count; i++) {
        var p = document.createElement('div');
        p.className = 'particle';
        p.style.left = (40 + Math.random() * 20) + '%';
        p.style.top = (40 + Math.random() * 20) + '%';
        p.style.background = color;
        p.style.setProperty('--tx', (Math.random() - 0.5) * 200 + 'px');
        p.style.setProperty('--ty', (Math.random() - 0.5) * 200 + 'px');
        p.style.animationDelay = (Math.random() * 0.15) + 's';
        container.appendChild(p);

        (function(el) {
          setTimeout(function() {
            if (el.parentNode) el.parentNode.removeChild(el);
          }, 1000);
        })(p);
      }
    },

    flashGameCard: function() {
      var card = document.querySelector('.game-card');
      if (!card) return;
      var flash = document.createElement('div');
      flash.className = 'perfect-flash';
      card.appendChild(flash);
      setTimeout(function() {
        if (flash.parentNode) flash.parentNode.removeChild(flash);
      }, 500);
    },

    updateComboUI: function(combo) {
      var chip = document.getElementById('comboChip');
      var val = document.getElementById('statCombo');
      if (!chip || !val) return;

      if (combo >= 2) {
        chip.style.display = 'flex';
        val.textContent = combo + 'x';
        var card = document.querySelector('.game-card');
        if (card) card.classList.add('combo-active');
      } else {
        chip.style.display = 'none';
        var card = document.querySelector('.game-card');
        if (card) card.classList.remove('combo-active');
      }
    },

    updateScoreUI: function(score) {
      var el = document.getElementById('statScore');
      if (el) el.textContent = score;
    },

    onCorrect: function(combo, score, timeMs) {
      var baseScore = 10;
      var comboBonus = Math.min(combo, 10) * 5;
      var speedBonus = 0;
      var speedLabel = '';

      if (timeMs < 1500) {
        speedBonus = 20;
        speedLabel = '⚡极快';
        this.showPopup('⚡ 极速 +' + (baseScore + comboBonus + speedBonus), 'fast');
        this.spawnParticles(12, '#74b9ff');
      } else if (timeMs < 3000) {
        speedBonus = 10;
        speedLabel = '🔥很快';
        this.showPopup('🔥 快速 +' + (baseScore + comboBonus + speedBonus), 'fast');
        this.spawnParticles(8, '#74b9ff');
      }

      if (combo >= 5) {
        this.showPopup('🔥 ' + combo + '连击！', 'combo');
        this.spawnParticles(15, '#fdcb6e');
        Sound.play('levelup');
      } else if (combo >= 3) {
        this.showPopup('✨ ' + combo + '连击', 'combo');
        this.spawnParticles(6, '#fdcb6e');
      }

      if (!speedLabel && combo < 3) {
        if (comboBonus > 0) {
          this.showPopup('+' + (baseScore + comboBonus), 'score');
        }
      }

      this.updateComboUI(combo);
      this.updateScoreUI(score);
      this.flashGameCard();

      return { base: baseScore, combo: comboBonus, speed: speedBonus, speedLabel: speedLabel };
    },

    onWrong: function() {
      this.updateComboUI(0);
      var card = document.querySelector('.game-card');
      if (card) card.classList.remove('combo-active');
    },

    onPerfect: function() {
      this.showPopup('🏆 完美通关！', 'perfect');
      this.spawnParticles(25, '#55efc4');
      this.flashGameCard();
      Sound.play('levelup');
    },

    reset: function() {
      this.updateComboUI(0);
      this.updateScoreUI(0);
      var card = document.querySelector('.game-card');
      if (card) card.classList.remove('combo-active');
    }
  };

  var COURSES = [
    { id: 1, phase: '基础入门', title: '第一关：4位数字', desc: '纯数字 4位', type: 'number', numLength: 4, count: 10, mode: 'practice', goal: '练习，熟悉数字键盘', passAccuracy: 0, passSpeed: 0 },
    { id: 2, phase: '基础入门', title: '第二关：6位数字', desc: '纯数字 6位', type: 'number', numLength: 6, count: 15, mode: 'practice', goal: '练习，提升输入流畅度', passAccuracy: 0, passSpeed: 0 },
    { id: 3, phase: '基础入门', title: '第三关：数字考核', desc: '纯数字 4-12位 | 考核20题', type: 'number', numLength: 0, count: 20, mode: 'exam', goal: '目标：准确率≥90%，速度≥80CPM', passAccuracy: 90, passSpeed: 80 },
    { id: 4, phase: '格式进阶', title: '第四关：小金额', desc: '小金额 0.xx格式', type: 'small', numLength: 0, count: 15, mode: 'practice', goal: '练习小数点输入', passAccuracy: 0, passSpeed: 0 },
    { id: 5, phase: '格式进阶', title: '第五关：金额格式', desc: '金额 x,xxx.xx格式', type: 'amount', numLength: 0, count: 15, mode: 'practice', goal: '练习逗号分隔金额', passAccuracy: 0, passSpeed: 0 },
    { id: 6, phase: '格式进阶', title: '第六关：金额考核', desc: '混合金额 | 考核20题', type: 'amount', numLength: 0, count: 20, mode: 'exam', goal: '目标：准确率≥85%，速度≥70CPM', passAccuracy: 85, passSpeed: 70 },
    { id: 7, phase: '银行专项', title: '第七关：银行卡号', desc: '银行卡号 16/19位', type: 'card', numLength: 0, count: 10, mode: 'practice', goal: '练习空格分隔的长数字', passAccuracy: 0, passSpeed: 0 },
    { id: 8, phase: '银行专项', title: '第八关：银行卡考核', desc: '银行卡号 | 考核15题', type: 'card', numLength: 0, count: 15, mode: 'exam', goal: '目标：准确率≥80%，速度≥60CPM', passAccuracy: 80, passSpeed: 60 },
    { id: 9, phase: '综合考核', title: '第九关：混合练习', desc: '混合题型 | 练习20题', type: 'mixed', numLength: 0, count: 20, mode: 'practice', goal: '综合练习所有题型', passAccuracy: 0, passSpeed: 0 },
    { id: 10, phase: '综合考核', title: '第十关：终极考核', desc: '混合题型 | 考核50题', type: 'mixed', numLength: 0, count: 50, mode: 'exam', goal: '目标：准确率≥90%，速度≥100CPM', passAccuracy: 90, passSpeed: 100 }
  ];

  var state = {
    mode: 'practice',
    questionType: 'number',
    totalQuestions: 20,
    questions: [],
    currentIndex: 0,
    userInput: '',
    correctCount: 0,
    wrongCount: 0,
    totalChars: 0,
    startTime: null,
    isRunning: false,
    timer: null,
    questionTimeLeft: 0,
    questionTimer: null,
    wrongThisQuestion: false,
    wrongQuestions: [],
    totalElapsed: 0,
    lastConfig: null,
    courseId: null,
    coursePassAccuracy: 0,
    coursePassSpeed: 0,
    courseNumLength: 0,
    waitingForNext: false,
    combo: 0,
    maxCombo: 0,
    score: 0,
    questionStartTime: 0
  };

  function init() {
    Sound.init();
    bindEvents();
    renderLeaderboard();
    renderSummary();
    renderRecent();
    renderCourseList();
  }

  function bindEvents() {
    var modeBtns = document.querySelectorAll('[data-mode]');
    for (var i = 0; i < modeBtns.length; i++) {
      modeBtns[i].addEventListener('click', function() {
        setMode(this.dataset.mode);
      });
    }

    var typeBtns = document.querySelectorAll('[data-type]');
    for (var j = 0; j < typeBtns.length; j++) {
      typeBtns[j].addEventListener('click', function() {
        setType(this.dataset.type);
      });
    }

    var countBtns = document.querySelectorAll('[data-count]');
    for (var k = 0; k < countBtns.length; k++) {
      countBtns[k].addEventListener('click', function() {
        setCount(parseInt(this.dataset.count));
      });
    }

    document.getElementById('startBtn').addEventListener('click', startGame);
    document.getElementById('stopBtn').addEventListener('click', function() { endGame(); });
    document.getElementById('retryBtn').addEventListener('click', retryGame);
    document.getElementById('backBtn').addEventListener('click', goBack);
    document.getElementById('clearBtn').addEventListener('click', clearRecords);
    document.getElementById('skipBtn').addEventListener('click', skipCurrent);
    document.getElementById('resetBtn').addEventListener('click', resetInput);
    document.getElementById('endPracticeBtn').addEventListener('click', function() { endGame(); });

    document.getElementById('sortField').addEventListener('change', function() {
      renderLeaderboard(this.value, document.getElementById('filterType').value);
    });

    document.getElementById('filterType').addEventListener('change', function() {
      renderLeaderboard(document.getElementById('sortField').value, this.value);
    });

    var gameCard = document.querySelector('.game-card');
    if (gameCard) {
      gameCard.addEventListener('click', function() {
        if (state.isRunning) {
          document.getElementById('hiddenInput').focus();
        }
        Sound.resume();
      });
    }

    document.getElementById('soundToggle').addEventListener('click', function() {
      Sound.toggle();
    });
  }

  function setMode(mode) {
    state.mode = mode;
    var btns = document.querySelectorAll('[data-mode]');
    for (var i = 0; i < btns.length; i++) {
      btns[i].classList.toggle('active', btns[i].dataset.mode === mode);
    }

    var typeSection = document.getElementById('typeSection');
    var examConfig = document.getElementById('examConfig');
    var coursePanel = document.getElementById('coursePanel');
    var startBtn = document.getElementById('startBtn');

    if (mode === 'course') {
      if (typeSection) typeSection.style.display = 'none';
      if (examConfig) examConfig.style.display = 'none';
      if (coursePanel) coursePanel.style.display = 'block';
      startBtn.style.display = 'none';
      renderCourseList();
    } else {
      if (typeSection) typeSection.style.display = 'block';
      if (examConfig) examConfig.style.display = 'block';
      if (coursePanel) coursePanel.style.display = 'none';
      startBtn.style.display = 'flex';
      startBtn.innerHTML = '<span class="btn-icon">▶</span> ' + (mode === 'exam' ? '开始考核' : '开始练习');
    }
  }

  function setType(type) {
    state.questionType = type;
    var btns = document.querySelectorAll('[data-type]');
    for (var i = 0; i < btns.length; i++) {
      btns[i].classList.toggle('active', btns[i].dataset.type === type);
    }
  }

  function setCount(count) {
    state.totalQuestions = count;
    var btns = document.querySelectorAll('[data-count]');
    for (var i = 0; i < btns.length; i++) {
      btns[i].classList.toggle('active', parseInt(btns[i].dataset.count) === count);
    }
  }

  function getEffectiveMode() {
    if (state.mode === 'course' && state.courseId) {
      for (var i = 0; i < COURSES.length; i++) {
        if (COURSES[i].id === state.courseId) {
          return COURSES[i].mode;
        }
      }
    }
    return state.mode;
  }

  function getCourseById(id) {
    for (var i = 0; i < COURSES.length; i++) {
      if (COURSES[i].id === id) return COURSES[i];
    }
    return null;
  }

  function startGame() {
    document.getElementById('resultPanel').style.display = 'none';
    document.getElementById('statsPanel').style.display = 'flex';

    if (state.mode !== 'course') {
      state.courseId = null;
      state.coursePassAccuracy = 0;
      state.coursePassSpeed = 0;
      state.courseNumLength = 0;
    }

    var effectiveMode = getEffectiveMode();
    var startBtn = document.getElementById('startBtn');
    var stopBtn = document.getElementById('stopBtn');

    startBtn.style.display = 'none';

    if (effectiveMode === 'exam') {
      stopBtn.innerHTML = '<span class="btn-icon">⏹</span> 结束考核';
      stopBtn.style.display = 'flex';
      document.getElementById('practiceActions').style.display = 'none';
    } else {
      stopBtn.style.display = 'none';
      document.getElementById('practiceActions').style.display = 'flex';
    }

    state.questions = generateQuestions(state.questionType, state.totalQuestions);
    state.currentIndex = 0;
    state.userInput = '';
    state.correctCount = 0;
    state.wrongCount = 0;
    state.totalChars = 0;
    state.startTime = Date.now();
    state.isRunning = true;
    state.wrongThisQuestion = false;
    state.wrongQuestions = [];
    state.totalElapsed = 0;
    state.waitingForNext = false;
    state.combo = 0;
    state.maxCombo = 0;
    state.score = 0;
    state.questionStartTime = Date.now();
    Reward.reset();
    state.lastConfig = {
      mode: state.mode,
      questionType: state.questionType,
      totalQuestions: state.totalQuestions
    };

    startElapsedTimer();
    showQuestion();
    focusInput();
  }

  function retryGame() {
    if (state.lastConfig) {
      state.mode = state.lastConfig.mode;
      state.questionType = state.lastConfig.questionType;
      state.totalQuestions = state.lastConfig.totalQuestions;
    }
    startGame();
  }

  function goBack() {
    state.isRunning = false;
    state.waitingForNext = false;
    clearInterval(state.timer);
    clearInterval(state.questionTimer);
    document.getElementById('resultPanel').style.display = 'none';
    document.getElementById('statsPanel').style.display = 'none';
    document.getElementById('stopBtn').style.display = 'none';
    document.getElementById('practiceActions').style.display = 'none';
    document.getElementById('startBtn').style.display = 'flex';
    document.getElementById('targetDisplay').textContent = '点击开始按钮';
    document.getElementById('inputDisplay').innerHTML = '';
    document.getElementById('hiddenInput').onkeydown = null;
    clearKeyHighlight();
    removeWrongReview();
  }

  function skipCurrent() {
    if (!state.isRunning || state.waitingForNext) return;
    var target = state.questions[state.currentIndex];
    var targetClean = target.replace(/,/g, '');
    state.totalChars += targetClean.length;
    state.wrongCount++;
    state.wrongQuestions.push({
      question: target,
      userAnswer: state.userInput || '(跳过)',
      reason: '跳过'
    });
    nextQuestion();
  }

  function resetInput() {
    if (!state.isRunning || state.waitingForNext) return;
    state.userInput = '';
    state.wrongThisQuestion = false;
    var input = document.getElementById('hiddenInput');
    input.value = '';
    updateInputDisplay();
    var target = state.questions[state.currentIndex];
    highlightKey(target, 0);
    input.focus();
  }

  function startElapsedTimer() {
    clearInterval(state.timer);
    state.timer = setInterval(function() {
      if (!state.isRunning) return;
      state.totalElapsed = (Date.now() - state.startTime) / 1000;
      updateTimeStat();
    }, 100);
  }

  function startQuestionTimer() {
    clearInterval(state.questionTimer);
    var effectiveMode = getEffectiveMode();
    if (effectiveMode !== 'exam') return;

    state.questionTimeLeft = TIME_PER_QUESTION;
    updateQuestionTime();

    state.questionTimer = setInterval(function() {
      if (!state.isRunning) return;
      state.questionTimeLeft -= 0.1;
      if (state.questionTimeLeft <= 0) {
        state.questionTimeLeft = 0;
        skipQuestion();
        return;
      }
      updateQuestionTime();
    }, 100);
  }

  function updateQuestionTime() {
    var el = document.getElementById('statQuestionTime');
    if (!el) return;
    el.textContent = state.questionTimeLeft.toFixed(1);
    el.classList.toggle('warning', state.questionTimeLeft <= 5);
  }

  function skipQuestion() {
    clearInterval(state.questionTimer);
    if (state.waitingForNext) return;
    state.waitingForNext = true;
    var target = state.questions[state.currentIndex];
    var targetClean = target.replace(/,/g, '');
    state.totalChars += targetClean.length;
    state.wrongCount++;
    Sound.play('timeout');
    state.wrongQuestions.push({
      question: target,
      userAnswer: state.userInput || '(超时)',
      reason: '超时'
    });
    showSkipFeedback('超时');
    setTimeout(function() {
      state.waitingForNext = false;
      nextQuestion();
    }, 400);
  }

  function showSkipFeedback(reason) {
    var el = document.getElementById('inputDisplay');
    el.innerHTML = '<span class="ch err" style="font-size:20px">' + reason + '</span>';
  }

  function updateTimeStat() {
    var el = document.getElementById('statTime');
    var effectiveMode = getEffectiveMode();
    if (effectiveMode === 'exam') {
      el.textContent = state.questionTimeLeft.toFixed(1);
    } else {
      el.textContent = state.totalElapsed.toFixed(1);
    }
  }

  function showQuestion() {
    var q = state.questions[state.currentIndex];
    document.getElementById('targetDisplay').textContent = q;
    state.userInput = '';
    state.wrongThisQuestion = false;
    state.waitingForNext = false;
    state.questionStartTime = Date.now();
    updateInputDisplay();
    updateProgress();
    highlightKey(q, 0);
    bindInput();

    var effectiveMode = getEffectiveMode();

    if (effectiveMode === 'exam') {
      document.getElementById('questionTimePanel').style.display = 'flex';
      startQuestionTimer();
    } else {
      document.getElementById('questionTimePanel').style.display = 'none';
    }
  }

  function bindInput() {
    var input = document.getElementById('hiddenInput');
    input.value = '';
    input.onkeydown = function(e) {
      handleKeyDown(e);
    };
    input.oninput = function() {
      input.value = state.userInput;
    };
  }

  function animateKey(key) {
    var el = document.querySelector('.key-3d[data-k="' + key + '"]');
    if (el) {
      el.classList.add('pressed');
      setTimeout(function() { el.classList.remove('pressed'); }, 100);
    }
  }

  function flashKey(key, type) {
    var el = document.querySelector('.key-3d[data-k="' + key + '"]');
    if (el) {
      el.classList.add(type === 'correct' ? 'correct-flash' : 'wrong-flash');
      setTimeout(function() {
        el.classList.remove('correct-flash', 'wrong-flash');
      }, 300);
    }
  }

  function handleKeyDown(e) {
    if (!state.isRunning || state.waitingForNext) return;

    var effectiveMode = getEffectiveMode();
    Sound.resume();

    if (e.key === 'Backspace') {
      e.preventDefault();
      Sound.play('keypress');
      if (effectiveMode === 'exam' && state.wrongThisQuestion) return;
      state.userInput = state.userInput.slice(0, -1);
      if (state.userInput.length === 0) state.wrongThisQuestion = false;
      updateInputDisplay();
      var target = state.questions[state.currentIndex];
      highlightKey(target, state.userInput.length);
      return;
    }

    var allowed = ['0','1','2','3','4','5','6','7','8','9','.',' '];
    if (allowed.indexOf(e.key) !== -1) {
      e.preventDefault();
      animateKey(e.key);
      Sound.play('keypress');
      var target = state.questions[state.currentIndex];
      var targetClean = target.replace(/,/g, '');
      if (state.userInput.length < targetClean.length) {
        state.userInput += e.key;
        var pos = state.userInput.length - 1;
        var isCorrect = state.userInput[pos] === targetClean[pos];

        flashKey(e.key, isCorrect ? 'correct' : 'wrong');

        if (effectiveMode === 'exam' && !isCorrect) {
          state.wrongThisQuestion = true;
          state.waitingForNext = true;
          clearInterval(state.questionTimer);
           state.totalChars += targetClean.length;
          state.wrongCount++;
          state.combo = 0;
          state.wrongQuestions.push({
            question: target,
            userAnswer: state.userInput,
            reason: '输入错误'
          });
          Sound.play('wrong');
          Reward.onWrong();
          showSkipFeedback('输入错误');
          setTimeout(function() {
            state.waitingForNext = false;
            nextQuestion();
          }, 400);
          return;
        }

        updateInputDisplay();
        highlightKey(target, state.userInput.length);
        checkAnswer();
      }
    }
  }

  function checkAnswer() {
    var target = state.questions[state.currentIndex];
    var targetClean = target.replace(/,/g, '');
    var input = state.userInput;

    if (input.length === targetClean.length) {
      clearInterval(state.questionTimer);
      state.totalChars += targetClean.length;
      var timeMs = Date.now() - state.questionStartTime;

      if (input === targetClean) {
        state.correctCount++;
        state.combo++;
        if (state.combo > state.maxCombo) state.maxCombo = state.combo;

        var baseScore = 10;
        var comboBonus = Math.min(state.combo, 10) * 5;
        var speedBonus = timeMs < 1500 ? 20 : (timeMs < 3000 ? 10 : 0);
        state.score += baseScore + comboBonus + speedBonus;

        Sound.play('correct');
        Reward.onCorrect(state.combo, state.score, timeMs);
      } else {
        state.wrongCount++;
        state.combo = 0;
        Sound.play('wrong');
        Reward.onWrong();
        state.wrongQuestions.push({
          question: target,
          userAnswer: input,
          reason: '输入错误'
        });
      }
      nextQuestion();
    }
  }

  function nextQuestion() {
    state.currentIndex++;
    if (state.currentIndex >= state.questions.length) {
      endGame();
    } else {
      showQuestion();
    }
  }

  function updateInputDisplay() {
    var target = state.questions[state.currentIndex];
    var targetClean = target.replace(/,/g, '');
    var input = state.userInput;
    var html = '';

    for (var i = 0; i < target.length; i++) {
      if (target[i] === ',') {
        var inputIdx = 0;
        for (var k = 0; k < i; k++) {
          if (target[k] !== ',') inputIdx++;
        }
        if (inputIdx < input.length) {
          html += '<span class="ch ok">,</span>';
        } else {
          html += '<span class="ch">,</span>';
        }
      } else {
        var cleanIdx = 0;
        for (var m = 0; m < i; m++) {
          if (target[m] !== ',') cleanIdx++;
        }
        if (cleanIdx < input.length) {
          var cls = input[cleanIdx] === target[i] ? 'ok' : 'err';
          html += '<span class="ch ' + cls + '">' + target[i] + '</span>';
        } else {
          html += '<span class="ch">' + target[i] + '</span>';
        }
      }
    }

    if (input.length < targetClean.length) {
      html += '<span class="cursor"></span>';
    }

    document.getElementById('inputDisplay').innerHTML = html;
    updateStats();
  }

  function updateStats() {
    var elapsed = state.totalElapsed || ((Date.now() - state.startTime) / 1000);
    var minutes = elapsed / 60;
    var cpm = minutes > 0 ? Math.round(state.totalChars / minutes) : 0;
    var answered = state.correctCount + state.wrongCount;
    var accuracy = answered > 0 ? Math.round(state.correctCount / answered * 100) : 100;

    document.getElementById('statSpeed').textContent = cpm;
    document.getElementById('statAccuracy').textContent = accuracy + '%';
  }

  function updateProgress() {
    document.getElementById('statProgress').textContent =
      (state.currentIndex + 1) + '/' + state.questions.length;
  }

  function highlightKey(target, inputLen) {
    clearKeyHighlight();
    var cleanIdx = 0;
    for (var i = 0; i < target.length; i++) {
      if (target[i] === ',') continue;
      if (cleanIdx === inputLen) {
        var ch = target[i];
        var key = document.querySelector('.key-3d[data-k="' + ch + '"]');
        if (key) key.classList.add('hl');
        return;
      }
      cleanIdx++;
    }
  }

  function clearKeyHighlight() {
    var keys = document.querySelectorAll('.key-3d');
    for (var i = 0; i < keys.length; i++) {
      keys[i].classList.remove('hl');
    }
  }

  function focusInput() {
    setTimeout(function() {
      document.getElementById('hiddenInput').focus();
    }, 50);
  }

  function removeWrongReview() {
    var items = document.querySelectorAll('.wrong-review');
    for (var i = 0; i < items.length; i++) {
      items[i].remove();
    }
  }

  function endGame() {
    state.isRunning = false;
    state.waitingForNext = false;
    clearInterval(state.timer);
    clearInterval(state.questionTimer);
    document.getElementById('hiddenInput').onkeydown = null;
    clearKeyHighlight();

    var elapsed = (Date.now() - state.startTime) / 1000;
    var minutes = elapsed / 60;
    var cpm = minutes > 0 ? Math.round(state.totalChars / minutes) : 0;
    var answered = state.correctCount + state.wrongCount;
    var accuracy = answered > 0 ? Math.round(state.correctCount / answered * 100) : 100;

    var effectiveMode = getEffectiveMode();

    var record = {
      id: generateId(),
      mode: effectiveMode,
      questionType: state.questionType,
      totalQuestions: state.questions.length,
      correctCount: state.correctCount,
      wrongCount: state.wrongCount,
      accuracy: accuracy,
      charsPerMinute: cpm,
      durationSeconds: Math.round(elapsed),
      score: state.score,
      maxCombo: state.maxCombo,
      createdAt: formatTime(new Date())
    };

    if (state.wrongCount === 0 && state.correctCount > 0) {
      setTimeout(function() { Reward.onPerfect(); }, 500);
    }

    Sound.play('complete');
    saveRecord(record);
    showResult(record);
  }

  function showResult(record) {
    document.getElementById('statsPanel').style.display = 'none';
    document.getElementById('stopBtn').style.display = 'none';
    document.getElementById('practiceActions').style.display = 'none';
    document.getElementById('resultPanel').style.display = 'block';

    var title = record.mode === 'exam' ? '考核结果' : '练习结果';
    if (state.courseId) {
      title = '课程关卡结果';
    }
    var titleEl = document.getElementById('resultTitle');
    if (titleEl) titleEl.textContent = title;

    var grid = document.getElementById('resultGrid');
    grid.innerHTML =
      '<div class="item"><div class="val">' + record.durationSeconds + 's</div><div class="lbl">总用时</div></div>' +
      '<div class="item"><div class="val">' + record.correctCount + '/' + record.totalQuestions + '</div><div class="lbl">正确题数</div></div>' +
      '<div class="item"><div class="val">' + record.wrongCount + '</div><div class="lbl">错误题数</div></div>' +
      '<div class="item"><div class="val">' + record.accuracy + '%</div><div class="lbl">准确率</div></div>' +
      '<div class="item"><div class="val">' + record.charsPerMinute + '</div><div class="lbl">字符/分钟</div></div>' +
      '<div class="item"><div class="val">' + (record.score || 0) + '</div><div class="lbl">总得分</div></div>' +
      '<div class="item"><div class="val">' + (record.maxCombo || 0) + 'x</div><div class="lbl">最大连击</div></div>';

    removeWrongReview();

    if (state.courseId) {
      var passed = checkCoursePass(record);
      var course = getCourseById(state.courseId);

      var passHtml = '<div class="wrong-review" style="text-align:center">';
      if (passed) {
        Sound.play('levelup');
        passHtml += '<h3 style="color:var(--success);font-size:18px">🎉 恭喜通过！</h3>';
        if (state.courseId < COURSES.length) {
          var nextCourse = getCourseById(state.courseId + 1);
          if (nextCourse) {
            passHtml += '<p style="margin-top:8px">下一关已解锁：' + nextCourse.title + '</p>';
          }
        } else {
          passHtml += '<p style="margin-top:8px">你已完成所有课程！</p>';
        }
      } else {
        passHtml += '<h3 style="color:var(--error);font-size:18px">未达标</h3>';
        if (course) {
          passHtml += '<p style="margin-top:8px">要求：' + course.goal.replace('目标：', '') + '</p>';
        }
        passHtml += '<p style="margin-top:4px">继续练习后再挑战</p>';
      }
      passHtml += '</div>';
      grid.insertAdjacentHTML('afterend', passHtml);
      renderCourseList();
    }

    if (state.wrongQuestions.length > 0) {
      var wrongHtml = '<div class="wrong-review"><h3>错题回顾</h3><table class="wrong-table"><thead><tr><th>#</th><th>题目</th><th>你的输入</th><th>原因</th></tr></thead><tbody>';
      for (var j = 0; j < state.wrongQuestions.length; j++) {
        var w = state.wrongQuestions[j];
        wrongHtml += '<tr><td>' + (j + 1) + '</td><td>' + w.question + '</td><td>' + w.userAnswer + '</td><td>' + w.reason + '</td></tr>';
      }
      wrongHtml += '</tbody></table></div>';
      var existingPass = document.querySelector('.wrong-review');
      if (existingPass) {
        existingPass.insertAdjacentHTML('afterend', wrongHtml);
      } else {
        grid.insertAdjacentHTML('afterend', wrongHtml);
      }
    }

    renderSummary();
    renderRecent();
    renderLeaderboard();
  }

  function generateQuestions(type, count) {
    var questions = [];
    var numLength = state.courseNumLength || 0;
    for (var i = 0; i < count; i++) {
      questions.push(generateOne(type, numLength));
    }
    return questions;
  }

  function generateOne(type, numLength) {
    if (type === 'mixed') {
      var types = ['number', 'amount', 'card', 'small', 'large'];
      type = types[Math.floor(Math.random() * types.length)];
    }
    switch (type) {
      case 'number': return genNumber(numLength);
      case 'amount': return genAmount();
      case 'card': return genCard();
      case 'small': return genSmall();
      case 'large': return genLarge();
      default: return genNumber(numLength);
    }
  }

  function genNumber(length) {
    var len = length || (5 + Math.floor(Math.random() * 8));
    var s = '';
    for (var i = 0; i < len; i++) {
      s += Math.floor(Math.random() * 10);
    }
    return s;
  }

  function genAmount() {
    var intPart = Math.floor(Math.random() * 99999) + 1;
    var dec = Math.floor(Math.random() * 100);
    return formatNum(intPart) + '.' + String(dec).padStart(2, '0');
  }

  function genCard() {
    var is19 = Math.random() > 0.5;
    var digits = '';
    var len = is19 ? 19 : 16;
    for (var i = 0; i < len; i++) {
      digits += Math.floor(Math.random() * 10);
    }
    if (is19) {
      return digits.slice(0, 4) + ' ' + digits.slice(4, 8) + ' ' + digits.slice(8, 12) + ' ' + digits.slice(12, 16) + ' ' + digits.slice(16);
    }
    return digits.slice(0, 4) + ' ' + digits.slice(4, 8) + ' ' + digits.slice(8, 12) + ' ' + digits.slice(12);
  }

  function genSmall() {
    var intPart = Math.floor(Math.random() * 10);
    var dec = Math.floor(Math.random() * 100);
    return intPart + '.' + String(dec).padStart(2, '0');
  }

  function genLarge() {
    var intPart = Math.floor(Math.random() * 99999999) + 1000000;
    var dec = Math.floor(Math.random() * 100);
    return formatNum(intPart) + '.' + String(dec).padStart(2, '0');
  }

  function formatNum(n) {
    return n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  }

  function generateId() {
    var now = new Date();
    var base = now.getFullYear() +
      String(now.getMonth() + 1).padStart(2, '0') +
      String(now.getDate()).padStart(2, '0') +
      String(now.getHours()).padStart(2, '0') +
      String(now.getMinutes()).padStart(2, '0') +
      String(now.getSeconds()).padStart(2, '0');
    return base + '-' + String(Math.floor(Math.random() * 10000)).padStart(4, '0');
  }

  function formatTime(d) {
    return d.getFullYear() + '-' +
      String(d.getMonth() + 1).padStart(2, '0') + '-' +
      String(d.getDate()).padStart(2, '0') + ' ' +
      String(d.getHours()).padStart(2, '0') + ':' +
      String(d.getMinutes()).padStart(2, '0') + ':' +
      String(d.getSeconds()).padStart(2, '0');
  }

  function saveRecord(record) {
    try {
      var records = getRecords();
      records.unshift(record);
      if (records.length > 200) records.length = 200;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
    } catch (e) {
      try {
        var fallback = getRecords();
        if (fallback.length > 100) fallback.length = 100;
        fallback.unshift(record);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(fallback));
      } catch (e2) {}
    }
  }

  function getRecords() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    } catch (e) {
      return [];
    }
  }

  function clearRecords() {
    if (confirm('确定要清空所有成绩记录吗？')) {
      localStorage.removeItem(STORAGE_KEY);
      renderLeaderboard();
      renderSummary();
      renderRecent();
    }
  }

  function getCourseProgress() {
    try {
      return JSON.parse(localStorage.getItem(COURSE_KEY)) || { currentLevel: 1, completed: [] };
    } catch (e) {
      return { currentLevel: 1, completed: [] };
    }
  }

  function saveCourseProgress(progress) {
    localStorage.setItem(COURSE_KEY, JSON.stringify(progress));
  }

  function renderCourseList() {
    var progress = getCourseProgress();
    var container = document.getElementById('courseList');
    if (!container) return;
    var html = '';
    var currentPhase = '';

    for (var i = 0; i < COURSES.length; i++) {
      var course = COURSES[i];
      var isCompleted = progress.completed.indexOf(course.id) !== -1;
      var isCurrent = course.id === progress.currentLevel;
      var isLocked = course.id > progress.currentLevel && !isCompleted;

      if (course.phase !== currentPhase) {
        currentPhase = course.phase;
        html += '<div style="font-size:12px;color:var(--text-secondary);margin-top:8px;margin-bottom:4px;font-weight:600;">' + currentPhase + '</div>';
      }

      var statusClass = isCompleted ? 'completed' : (isCurrent ? 'active' : (isLocked ? 'locked' : ''));
      var statusText = isCompleted ? '✓ 已通过' : (isCurrent ? '当前' : (isLocked ? '🔒' : ''));

      html += '<div class="course-item ' + statusClass + '" data-course-id="' + course.id + '" ' + (isLocked ? '' : 'onclick="startCourseLevel(' + course.id + ')"') + '>';
      html += '<div class="course-title">' + course.title;
      if (statusText) html += '<span class="course-status ' + (isCompleted ? 'done' : 'current') + '">' + statusText + '</span>';
      html += '</div>';
      html += '<div class="course-desc">' + course.desc + '</div>';
      html += '<div class="course-goal">' + course.goal + '</div>';
      html += '</div>';
    }

    container.innerHTML = html;
  }

  function startCourseLevel(levelId) {
    var course = getCourseById(levelId);
    if (!course) return;

    var progress = getCourseProgress();
    if (levelId > progress.currentLevel) return;

    state.mode = 'course';
    state.questionType = course.type;
    state.totalQuestions = course.count;
    state.courseId = course.id;
    state.coursePassAccuracy = course.passAccuracy;
    state.coursePassSpeed = course.passSpeed;
    state.courseNumLength = course.numLength || 0;

    startGame();
  }

  function checkCoursePass(record) {
    if (!state.courseId) return false;

    var passed = true;
    if (state.coursePassAccuracy > 0 && record.accuracy < state.coursePassAccuracy) {
      passed = false;
    }
    if (state.coursePassSpeed > 0 && record.charsPerMinute < state.coursePassSpeed) {
      passed = false;
    }

    if (passed) {
      var progress = getCourseProgress();
      if (progress.completed.indexOf(state.courseId) === -1) {
        progress.completed.push(state.courseId);
      }
      if (state.courseId < COURSES.length) {
        progress.currentLevel = Math.max(progress.currentLevel, state.courseId + 1);
      }
      saveCourseProgress(progress);
    }

    return passed;
  }

  function renderLeaderboard(sortField, filterType) {
    sortField = sortField || 'accuracy';
    filterType = filterType || 'all';
    var records = getRecords();
    var tbody = document.getElementById('leaderboardBody');
    if (!tbody) return;

    var filtered = records;

    if (filterType && filterType !== 'all') {
      filtered = filtered.filter(function(r) { return r.questionType === filterType; });
    }

    if (!filtered.length) {
      tbody.innerHTML = '<tr><td colspan="10">暂无记录</td></tr>';
      return;
    }

    filtered.sort(function(a, b) {
      if (sortField === 'accuracy') {
        if (b.accuracy !== a.accuracy) return b.accuracy - a.accuracy;
        return b.charsPerMinute - a.charsPerMinute;
      }
      if (sortField === 'charsPerMinute') return b.charsPerMinute - a.charsPerMinute;
      if (sortField === 'durationSeconds') return a.durationSeconds - b.durationSeconds;
      return 0;
    });

    var html = '';
    var limit = Math.min(filtered.length, 50);
    for (var i = 0; i < limit; i++) {
      var r = filtered[i];
      var modeLabel = '练习';
      if (r.mode === 'exam') modeLabel = '考核';
      else if (r.mode === 'course') modeLabel = '课程';

      html += '<tr>' +
        '<td>' + (i + 1) + '</td>' +
        '<td>' + modeLabel + '</td>' +
        '<td>' + typeLabel(r.questionType) + '</td>' +
        '<td>' + r.totalQuestions + '</td>' +
        '<td>' + r.correctCount + '</td>' +
        '<td>' + r.wrongCount + '</td>' +
        '<td>' + r.accuracy + '%</td>' +
        '<td>' + r.charsPerMinute + '</td>' +
        '<td>' + r.durationSeconds + 's</td>' +
        '<td>' + r.createdAt + '</td>' +
        '</tr>';
    }
    tbody.innerHTML = html;
  }

  function renderSummary() {
    var records = getRecords();
    var el = document.getElementById('summaryStats');
    if (!el) return;

    if (!records.length) {
      el.innerHTML = '<p>暂无记录</p>';
      return;
    }

    var totalSpeed = 0;
    var maxSpeed = 0;
    var maxAccuracy = 0;

    for (var i = 0; i < records.length; i++) {
      totalSpeed += records[i].charsPerMinute;
      if (records[i].charsPerMinute > maxSpeed) maxSpeed = records[i].charsPerMinute;
      if (records[i].accuracy > maxAccuracy) maxAccuracy = records[i].accuracy;
    }

    var avgSpeed = Math.round(totalSpeed / records.length);

    el.innerHTML =
      '<p>平均速度：<strong>' + avgSpeed + '</strong> CPM</p>' +
      '<p>最高速度：<strong>' + maxSpeed + '</strong> CPM</p>' +
      '<p>最高准确率：<strong>' + maxAccuracy + '%</strong></p>' +
      '<p>总次数：<strong>' + records.length + '</strong></p>';
  }

  function renderRecent() {
    var records = getRecords();
    var el = document.getElementById('recentRecords');
    if (!el) return;

    var recent = records.slice(0, 10);

    if (!recent.length) {
      el.innerHTML = '<p>暂无记录</p>';
      return;
    }

    var html = '';
    for (var i = 0; i < recent.length; i++) {
      var r = recent[i];
      var modeLabel = '练习';
      if (r.mode === 'exam') modeLabel = '考核';
      else if (r.mode === 'course') modeLabel = '课程';

      html += '<div class="record-item">' +
        modeLabel + ' | ' +
        r.createdAt + ' | ' +
        r.charsPerMinute + ' CPM | ' +
        r.accuracy + '%' +
        '</div>';
    }
    el.innerHTML = html;
  }

  function typeLabel(type) {
    var labels = {
      number: '纯数字',
      amount: '金额',
      card: '银行卡',
      small: '小金额',
      large: '大金额',
      mixed: '混合'
    };
    return labels[type] || type;
  }

  document.addEventListener('DOMContentLoaded', init);

  window.startCourseLevel = startCourseLevel;
})();
