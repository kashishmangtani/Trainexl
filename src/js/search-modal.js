/**
 * Trenning — Search / Ask AI Modal Controller
 * Full workflow: R49 (search) → R50 (AI query loading) → R51 (cards) → R52 (RAG text)
 */
(function () {
  'use strict';

  // ── DOM References ────────────────────────────────────────
  const overlay        = document.getElementById('searchOverlay');
  const modal          = overlay ? overlay.querySelector('.search-modal') : null;
  const searchInput    = document.getElementById('searchInput');
  const searchTrigger  = document.getElementById('searchTrigger');
  const askAiBtn       = document.getElementById('askAiBtn');
  const aiToggle       = document.getElementById('aiToggle');
  const spinner        = document.getElementById('searchSpinner');
  const resultsList    = document.getElementById('searchResults');
  const aiResponseCards= document.getElementById('aiResponseCards');
  const aiResponseRAG  = document.getElementById('aiResponseRAG');

  if (!overlay || !searchInput) return;

  let focusedIndex = -1;
  let resultItems  = [];
  let isOpen       = false;
  let currentState = 'search'; // 'search' | 'ai-loading' | 'ai-cards' | 'ai-rag'

  // ── State Machine ─────────────────────────────────────────
  // R49: search     → normal search results visible
  // R50: ai-loading → spinner, no results, AI info bar
  // R51: ai-cards   → AI assigned content cards
  // R52: ai-rag     → AI detailed text response

  function setState(newState) {
    currentState = newState;

    // Reset all
    if (resultsList) resultsList.style.display = '';
    if (aiResponseCards) aiResponseCards.style.display = 'none';
    if (aiResponseRAG) aiResponseRAG.style.display = 'none';
    if (spinner) spinner.classList.remove('is-loading');
    if (aiToggle) aiToggle.style.display = '';
    if (modal) modal.classList.remove('is-ai-loading');

    switch (newState) {
      case 'search':
        // R49: show search results
        if (searchInput) {
          searchInput.style.display = '';
          searchInput.placeholder = 'Search or ask AI...';
          searchInput.value = '';
          searchInput.readOnly = false;
        }
        break;

      case 'ai-loading':
        // R50: show spinner, hide results, show query text
        if (modal) modal.classList.add('is-ai-loading');
        if (spinner) spinner.classList.add('is-loading');
        if (resultsList) resultsList.style.display = 'none';
        if (aiToggle) aiToggle.style.display = 'none';
        if (searchInput) {
          searchInput.readOnly = true;
        }
        break;

      case 'ai-cards':
        // R51: show AI assigned content cards
        if (resultsList) resultsList.style.display = 'none';
        if (aiResponseCards) aiResponseCards.style.display = '';
        if (aiToggle) aiToggle.style.display = 'none';
        if (spinner) spinner.classList.add('is-loading');
        if (searchInput) {
          searchInput.value = '';
          searchInput.placeholder = 'Ask AI to find out what are you looking for...';
          searchInput.readOnly = false;
        }
        break;

      case 'ai-rag':
        // R52: show AI RAG text response
        if (resultsList) resultsList.style.display = 'none';
        if (aiResponseRAG) aiResponseRAG.style.display = '';
        if (aiToggle) aiToggle.style.display = 'none';
        if (spinner) spinner.classList.add('is-loading');
        if (searchInput) {
          searchInput.value = '';
          searchInput.placeholder = 'Ask AI to find out what are you looking for...';
          searchInput.readOnly = false;
        }
        break;
    }
  }

  // ── Open Modal ────────────────────────────────────────────
  function openSearch(startState) {
    if (isOpen) return;
    isOpen = true;
    overlay.classList.remove('is-closing');
    overlay.classList.add('is-open');
    document.body.style.overflow = 'hidden';

    setState(startState || 'search');

    requestAnimationFrame(() => {
      if (currentState === 'search') {
        searchInput.focus();
      }
    });

    if (currentState === 'search') {
      refreshResultItems();
      animateResultsIn();
    }
  }

  // ── Close Modal ───────────────────────────────────────────
  function closeSearch() {
    if (!isOpen) return;
    isOpen = false;
    overlay.classList.add('is-closing');

    setTimeout(() => {
      overlay.classList.remove('is-open', 'is-closing');
      document.body.style.overflow = '';
      setState('search');
      focusedIndex = -1;
      clearFocus();
    }, 220);
  }

  // ── AI Flow: triggered when user submits a question ───────
  function handleAISubmit() {
    const query = searchInput.value.trim();
    if (!query) return;

    // Step 1: Show loading state (R50)
    setState('ai-loading');

    // Step 2: After delay, show AI response (R51 or R52)
    setTimeout(() => {
      // Decide which response to show based on query content
      if (query.toLowerCase().includes('assigned') ||
          query.toLowerCase().includes('content') ||
          query.toLowerCase().includes('last')) {
        setState('ai-cards');
      } else {
        setState('ai-rag');
      }
    }, 2000);
  }

  // ── Keyboard Navigation ───────────────────────────────────
  function handleKeyDown(e) {
    if (!isOpen) {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        openSearch('search');
      }
      return;
    }

    switch (e.key) {
      case 'Escape':
        e.preventDefault();
        closeSearch();
        break;

      case 'ArrowDown':
        if (currentState === 'search') {
          e.preventDefault();
          moveFocus(1);
        }
        break;

      case 'ArrowUp':
        if (currentState === 'search') {
          e.preventDefault();
          moveFocus(-1);
        }
        break;

      case 'Enter':
        e.preventDefault();
        if (currentState === 'search') {
          // If AI toggle is active or input looks like a question, trigger AI flow
          const query = searchInput.value.trim();
          if (aiToggle && aiToggle.classList.contains('is-active') && query) {
            handleAISubmit();
          } else if (query && query.includes('?')) {
            handleAISubmit();
          } else if (focusedIndex >= 0 && resultItems[focusedIndex]) {
            activateResult(resultItems[focusedIndex]);
          } else if (query) {
            handleAISubmit();
          }
        }
        break;
    }
  }

  function moveFocus(direction) {
    refreshResultItems();
    if (resultItems.length === 0) return;

    clearFocus();
    focusedIndex += direction;

    if (focusedIndex < 0) focusedIndex = resultItems.length - 1;
    if (focusedIndex >= resultItems.length) focusedIndex = 0;

    resultItems[focusedIndex].classList.add('is-focused');
    resultItems[focusedIndex].scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }

  function clearFocus() {
    resultItems.forEach(item => item.classList.remove('is-focused'));
  }

  function activateResult(item) {
    item.style.backgroundColor = 'var(--color-primary-light)';
    setTimeout(() => {
      item.style.backgroundColor = '';
      closeSearch();
    }, 200);
  }

  // ── Result Item Animations ────────────────────────────────
  function refreshResultItems() {
    if (resultsList) {
      resultItems = Array.from(resultsList.querySelectorAll('.search-result-item'));
    }
  }

  function animateResultsIn() {
    resultItems.forEach((item, i) => {
      item.style.opacity = '0';
      item.style.transform = 'translateY(6px)';
      setTimeout(() => {
        item.style.transition = 'opacity 200ms ease, transform 200ms ease';
        item.style.opacity = '1';
        item.style.transform = 'translateY(0)';
      }, 60 + i * 40);
    });
  }

  // ── Search Filtering (R49 state only) ─────────────────────
  function handleSearchInput() {
    if (currentState !== 'search') return;

    const query = searchInput.value.toLowerCase().trim();

    if (query.length > 0) {
      spinner.classList.add('is-loading');
      setTimeout(() => {
        if (currentState === 'search') spinner.classList.remove('is-loading');
      }, 400);
    }

    refreshResultItems();
    const groups = resultsList.querySelectorAll('.results-group-header');

    resultItems.forEach(item => {
      const title = item.querySelector('.result-title').textContent.toLowerCase();
      const matches = query.length === 0 || title.includes(query);
      item.style.display = matches ? '' : 'none';
    });

    groups.forEach(header => {
      let next = header.nextElementSibling;
      let hasVisible = false;
      while (next && !next.classList.contains('results-group-header')) {
        if (next.classList.contains('search-result-item') && next.style.display !== 'none') {
          hasVisible = true;
        }
        next = next.nextElementSibling;
      }
      header.style.display = hasVisible ? '' : 'none';
    });

    focusedIndex = -1;
    clearFocus();
  }

  // ── AI Toggle ─────────────────────────────────────────────
  function toggleAI() {
    if (!aiToggle) return;
    const active = aiToggle.classList.toggle('is-active');
    aiToggle.setAttribute('aria-pressed', active);
    if (active) {
      searchInput.placeholder = 'Ask AI anything about your courses...';
    } else {
      searchInput.placeholder = 'Search or ask AI...';
    }
    searchInput.focus();
  }

  // ── Filter Dropdowns ──────────────────────────────────────
  function handleFilterClick(e) {
    const btn = e.target.closest('.filter-dropdown');
    if (!btn) return;
    btn.classList.toggle('is-active');
    const siblings = btn.parentElement.querySelectorAll('.filter-dropdown');
    siblings.forEach(s => { if (s !== btn) s.classList.remove('is-active'); });
  }

  // ── Backdrop Click ────────────────────────────────────────
  function handleOverlayClick(e) {
    if (e.target === overlay) {
      closeSearch();
    }
  }

  // ── Result Hover ──────────────────────────────────────────
  function handleResultHover(e) {
    const item = e.target.closest('.search-result-item');
    if (!item) return;
    clearFocus();
    focusedIndex = parseInt(item.dataset.index, 10) || 0;
    item.classList.add('is-focused');
  }

  // ── Event Bindings ────────────────────────────────────────
  document.addEventListener('keydown', handleKeyDown);

  if (searchTrigger) {
    searchTrigger.addEventListener('click', () => openSearch('search'));
  }

  if (askAiBtn) {
    askAiBtn.addEventListener('click', () => {
      openSearch('search');
      // Auto-activate AI mode
      if (aiToggle && !aiToggle.classList.contains('is-active')) {
        toggleAI();
      }
    });
  }

  overlay.addEventListener('click', handleOverlayClick);
  searchInput.addEventListener('input', handleSearchInput);

  if (aiToggle) {
    aiToggle.addEventListener('click', toggleAI);
  }

  const filterBar = overlay.querySelector('.search-filters');
  if (filterBar) {
    filterBar.addEventListener('click', handleFilterClick);
  }

  if (resultsList) {
    resultsList.addEventListener('mouseover', handleResultHover);
    resultsList.addEventListener('mouseleave', () => {
      clearFocus();
      focusedIndex = -1;
    });
  }

})();
