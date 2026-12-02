(() => {
  const steps = [
    {
      tab: 'arrangement',
      title: 'Arrange your badges',
      description: 'Open the Badge Selector and choose the badges you’ve earned. Arrangement shows where they go on your uniform. Summary shows your badge totals and rank progress.',
      highlight: '#tab-arrangement .badge-progress-nav',
    },
    {
      tab: 'journey',
      title: 'See what you still need for the award',
      description: 'Journey to President’s Award checks your selected badges against 13 criteria. Read each card for your progress, or tap the question mark for the award syllabus.',
      highlight: '.journey-hero',
    },
    {
      hash: '#academy',
      title: 'Find a badge to study',
      description: 'Use Courses to find lessons and practice questions. Open Requirements to check what the Senior Member’s Handbook says you need to earn a badge.',
      highlight: '#badge-academy > .academy-header .academy-nav',
    },
    {
      hash: '#academy/library',
      title: 'Listen, read and practise drill',
      description: 'Resources brings together the Library and Drill Studio. Listen to songs and bugle calls, preview the manuals, or practise drill commands with the 3D demonstrations.',
      highlight: '.academy-resource-nav',
    },
    {
      tab: 'games',
      title: 'Try a mini game',
      description: 'Play Badge Match to get familiar with badge designs, or try one of the other games. You can reopen this tour from the top of any page.',
      highlight: '.game-sel-grid',
    },
  ];

  const storageKey = 'j2pb-site-tour-seen';
  const panel = document.getElementById('site-tour');
  const title = document.getElementById('site-tour-title');
  const description = document.getElementById('site-tour-description');
  const progress = document.getElementById('site-tour-progress');
  const count = document.getElementById('site-tour-count');
  const back = document.getElementById('site-tour-back');
  const next = document.getElementById('site-tour-next');
  let step = -1;
  let trigger;
  let highlight;
  let seen = false;
  try { seen = localStorage.getItem(storageKey) === 'yes'; } catch (_) {}

  function invite(button) {
    trigger = button;
    title.textContent = 'New to Journey to President’s Badge?';
    description.textContent = 'Take a quick tour to see how to track your badges, check your progress toward the award, and find study resources.';
    panel.hidden = false;
    if (button) title.focus();
  }

  function closeTour(restoreFocus) {
    seen = true;
    try { localStorage.setItem(storageKey, 'yes'); } catch (_) {}
    panel.hidden = true;
    highlight?.classList.remove('site-tour-highlight');
    highlight = null;
    step = -1;
    progress.parentElement.hidden = true;
    back.hidden = true;
    next.textContent = 'Start tour';

    if (restoreFocus) {
      const visibleTrigger = [...document.querySelectorAll('[data-site-tour]')].find(button => button.getClientRects().length);
      (trigger?.getClientRects().length ? trigger : visibleTrigger)?.focus({ preventScroll: true });
    }
    trigger = null;
  }

  function showStep(index) {
    step = index;
    const item = steps[index];
    const url = new URL(location.href);
    url.hash = item.hash || '';
    history.replaceState(history.state, '', url);
    if (item.hash) window.dispatchEvent(new Event('hashchange'));
    else document.querySelector(`.tab-btn[data-tab="${item.tab}"]`).click();

    highlight?.classList.remove('site-tour-highlight');
    highlight = document.querySelector(item.highlight);
    highlight?.classList.add('site-tour-highlight');

    title.textContent = item.title;
    description.textContent = item.description;
    progress.parentElement.hidden = false;
    progress.max = steps.length;
    progress.value = index + 1;
    count.textContent = `${index + 1} of ${steps.length}`;
    back.hidden = index === 0;
    next.textContent = index === steps.length - 1 ? 'Finish tour' : 'Next';
    title.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  for (const button of document.querySelectorAll('[data-site-tour]')) {
    button.addEventListener('click', () => {
      if (panel.hidden) invite(button);
      else title.focus();
    });
  }
  document.getElementById('site-tour-skip').addEventListener('click', () => closeTour(true));
  back.addEventListener('click', () => showStep(step - 1));
  next.addEventListener('click', () => {
    if (step === steps.length - 1) closeTour(true);
    else showStep(step + 1);
  });
  panel.addEventListener('keydown', event => {
    if (event.key === 'Escape') closeTour(true);
  });
  document.addEventListener('click', event => {
    if (step >= 0 && event.isTrusted && event.target.closest('.tab-btn, .bottom-nav-item')) closeTour(false);
  });

  function offerFirstVisitTour() {
    if (!seen && !location.hash && document.body.dataset.activeTab === 'arrangement' && panel.hidden) invite();
  }

  if (document.querySelector('.site-intro')) document.addEventListener('siteintroend', offerFirstVisitTour, { once: true });
  else offerFirstVisitTour();
})();
