/**
 * Trenning — Quiz / Assessment Controller
 * State machine for question navigation, selection, timer, drag-drop
 */
(function () {
  'use strict';

  // ── State ─────────────────────────────────────────────────
  const questions = document.querySelectorAll('.question-container');
  const totalQuestions = questions.length;
  let currentIndex = 0;
  const answers = {};

  // ── DOM ───────────────────────────────────────────────────
  const prevBtn = document.getElementById('quizPrev');
  const nextBtn = document.getElementById('quizNext');
  const closeBtn = document.getElementById('quizClose');
  const unsureCheckbox = document.getElementById('quizUnsure');

  // ── Timer ─────────────────────────────────────────────────
  let timerSeconds = 5 * 60; // 5 minutes
  const timerHH = document.getElementById('timerHH');
  const timerMM = document.getElementById('timerMM');
  const timerSS = document.getElementById('timerSS');

  function updateTimerDisplay() {
    const h = Math.floor(timerSeconds / 3600);
    const m = Math.floor((timerSeconds % 3600) / 60);
    const s = timerSeconds % 60;
    timerHH.textContent = String(h).padStart(2, '0');
    timerMM.textContent = String(m).padStart(2, '0');
    timerSS.textContent = String(s).padStart(2, '0');
  }

  const timerInterval = setInterval(() => {
    if (timerSeconds > 0) {
      timerSeconds--;
      updateTimerDisplay();
    } else {
      clearInterval(timerInterval);
    }
  }, 1000);

  updateTimerDisplay();

  // ── Navigation ────────────────────────────────────────────
  function showQuestion(index) {
    questions.forEach((q, i) => {
      q.classList.remove('is-active');
      if (i === index) {
        q.classList.add('is-active');
      }
    });
    currentIndex = index;

    // Restore unsure state
    if (unsureCheckbox) {
      unsureCheckbox.checked = !!answers[index + '_unsure'];
    }

    // Update prev button state
    if (prevBtn) {
      prevBtn.style.opacity = index === 0 ? '0.5' : '1';
    }

    // Scroll body to top
    const body = document.querySelector('.quiz-body');
    if (body) body.scrollTop = 0;
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      if (currentIndex < totalQuestions - 1) {
        showQuestion(currentIndex + 1);
      }
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      if (currentIndex > 0) {
        showQuestion(currentIndex - 1);
      }
    });
  }

  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      if (window.opener || document.referrer) {
        window.history.back();
      } else {
        window.location.href = '/r53';
      }
    });
  }

  // Save unsure state
  if (unsureCheckbox) {
    unsureCheckbox.addEventListener('change', () => {
      answers[currentIndex + '_unsure'] = unsureCheckbox.checked;
    });
  }

  // ── MCQ Grid Selection (multi-select) ─────────────────────
  document.querySelectorAll('.quiz-option-card').forEach(card => {
    card.addEventListener('click', () => {
      card.classList.toggle('is-selected');
      saveGridAnswers();
    });
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        card.click();
      }
    });
  });

  function saveGridAnswers() {
    const container = questions[currentIndex];
    if (!container) return;
    const selected = container.querySelectorAll('.quiz-option-card.is-selected');
    answers[currentIndex] = Array.from(selected).map(c => c.dataset.value);
  }

  // ── MCQ Radio Selection (single-select) ───────────────────
  document.querySelectorAll('.quiz-radio-option').forEach(option => {
    option.addEventListener('click', () => {
      const list = option.closest('.quiz-radio-list');
      list.querySelectorAll('.quiz-radio-option').forEach(o => o.classList.remove('is-selected'));
      option.classList.add('is-selected');
      answers[currentIndex] = [option.dataset.value];
    });
    option.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        option.click();
      }
    });
  });

  // ── Fill-in-the-Blank (click to place) ────────────────────
  let activeSlot = 0;
  const blanks = document.querySelectorAll('.fill-blank');

  // Click blank to select it as target
  blanks.forEach((blank, i) => {
    blank.addEventListener('click', () => {
      blanks.forEach(b => b.style.outline = '');
      blank.style.outline = '2px solid var(--color-primary)';
      activeSlot = i;
    });
  });

  // Click tile to place in active slot
  document.querySelectorAll('.quiz-drag-tile').forEach(tile => {
    tile.addEventListener('click', () => {
      if (tile.classList.contains('is-used')) return;

      const blank = blanks[activeSlot];
      if (!blank) return;

      // If blank already has a value, free the old tile
      const oldValue = blank.dataset.currentTile;
      if (oldValue) {
        const oldTile = document.querySelector(`.quiz-drag-tile[data-tile="${oldValue}"]`);
        if (oldTile) oldTile.classList.remove('is-used');
      }

      // Place tile value
      blank.textContent = tile.dataset.tile;
      blank.dataset.currentTile = tile.dataset.tile;
      blank.classList.add('has-value');
      tile.classList.add('is-used');

      // Move to next empty slot
      for (let i = 0; i < blanks.length; i++) {
        if (!blanks[i].dataset.currentTile) {
          activeSlot = i;
          blanks.forEach(b => b.style.outline = '');
          blanks[i].style.outline = '2px solid var(--color-primary)';
          break;
        }
      }

      // Save answers
      answers[currentIndex] = Array.from(blanks).map(b => b.dataset.currentTile || '');
    });

    tile.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        tile.click();
      }
    });
  });

  // Click filled blank to clear it
  blanks.forEach((blank, i) => {
    blank.addEventListener('dblclick', () => {
      const value = blank.dataset.currentTile;
      if (value) {
        const tile = document.querySelector(`.quiz-drag-tile[data-tile="${value}"]`);
        if (tile) tile.classList.remove('is-used');
        blank.textContent = '';
        blank.dataset.currentTile = '';
        blank.classList.remove('has-value');
        activeSlot = i;
      }
    });
  });

  // ── Keyboard Shortcuts ────────────────────────────────────
  document.addEventListener('keydown', (e) => {
    // Cmd/Ctrl + Enter → Continue
    if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
      e.preventDefault();
      if (nextBtn) nextBtn.click();
    }

    // Escape → Close
    if (e.key === 'Escape') {
      if (closeBtn) closeBtn.click();
    }
  });

  // ── Init ──────────────────────────────────────────────────
  showQuestion(0);

})();
