(() => {
  const academy = document.getElementById('badge-academy');
  const search = document.getElementById('academy-search');
  const filters = document.getElementById('academy-filters');
  const categoryPicker = document.getElementById('academy-category');
  const grid = document.getElementById('academy-class-grid');
  const courseContent = document.getElementById('academy-course-content');
  const courses = { ...ACADEMY_GENERAL_COURSES, ...ACADEMY_MATERIAL_COURSES, ...ACADEMY_COURSES };
  const serviceIds = ['one_year', 'three_year', 'long_year', 'junior_section', 'link'];
  const groups = [
    { id: 'compulsory', label: 'Compulsory', badges: COMPULSORY },
    { id: 'interest', label: 'Group A · Interest', badges: GROUP_A },
    { id: 'adventure', label: 'Group B · Adventure', badges: GROUP_B },
    { id: 'community', label: 'Group C · Community', badges: GROUP_C },
    { id: 'physical', label: 'Group D · Physical', badges: GROUP_D },
    { id: 'service', label: 'Service', badges: serviceIds.map(id => ({ id })) },
    { id: 'special', label: 'Special', badges: Object.keys(LEFT_IMAGES).filter(id => !serviceIds.includes(id)).map(id => ({ id })) },
  ];
  const badges = groups.flatMap(group => group.badges.map(({ id }) => ({
    id,
    group,
    course: courses[id],
    image: RIGHT_IMAGES[id] || LEFT_IMAGES[id],
  })));
  const badgesById = new Map(badges.map(badge => [badge.id, badge]));
  const studyProgress = new Map();
  let activeCategory = 'all';
  let selectedBadge;

  const markup = value => String(value).replace(/[&<>"']/g, character => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[character]);

  function getStudyProgress(badge) {
    if (studyProgress.has(badge.id)) return studyProgress.get(badge.id);
    const lessons = badge.course.modules.flatMap(group => group.lessons);
    const ids = new Set(lessons.map(lesson => lesson.id));
    let saved;
    try {
      saved = JSON.parse(localStorage.getItem(`bbm-academy-course-${badge.id}`));
    } catch (_) {
      // Study progress remains available in memory.
    }
    const state = {
      visited: ids.has(saved?.lastLesson),
      completed: new Set(Array.isArray(saved?.completed) ? saved.completed.filter(id => ids.has(id)) : []),
      lastLesson: ids.has(saved?.lastLesson) ? saved.lastLesson : lessons[0].id,
      bestScore: Number.isInteger(saved?.bestScore) && saved.bestScore >= 0 && saved.bestScore <= (badge.course.questions?.length ?? 0)
        ? saved.bestScore : null,
    };
    studyProgress.set(badge.id, state);
    return state;
  }

  function saveStudyProgress(badge, state) {
    try {
      const { completed, lastLesson, bestScore } = state;
      localStorage.setItem(`bbm-academy-course-${badge.id}`, JSON.stringify({ completed: [...completed], lastLesson, bestScore }));
    } catch (_) {
      // Study progress remains available in memory.
    }
  }

  function badgeImage(badge, size = 72) {
    return `<img src="${markup(encodeURI(badge.image))}" width="${size}" height="${size}" loading="lazy" alt="">`;
  }

  function renderClassroom() {
    const normalize = value => value.toLowerCase().replace(/\band\b/g, '&');
    const query = normalize(search.value.trim());
    const matches = badges.filter(badge =>
      (activeCategory === 'all' || badge.group.id === activeCategory) &&
      normalize(`${badge.course.title} ${badge.group.label}`).includes(query));
    document.getElementById('academy-count').textContent = `${matches.length} ${matches.length === 1 ? 'badge' : 'badges'}`;
    grid.innerHTML = matches.length ? matches.map(badge => {
      const { course, group } = badge;
      const total = course.modules.reduce((sum, module) => sum + module.lessons.length, 0);
      const { completed } = getStudyProgress(badge);
      const progress = completed.size ? `${completed.size}/${total} complete` : `${total} ${total === 1 ? 'lesson' : 'lessons'}`;
      return `
        <button type="button" class="academy-class-card" data-academy-view="course" data-course="${badge.id}" data-group="${group.id}" aria-label="Open ${markup(course.title)}">
          <span class="academy-class-cover">
            <span>${group.label}</span>
            ${badgeImage(badge)}
          </span>
          <span class="academy-class-copy">
            <strong>${markup(course.title)}</strong>
            <span>${markup(course.description)}</span>
          </span>
          <span class="academy-class-footer">
            <span>${progress}${course.general ? ' · General study' : ''}</span>
            <i class="fa-solid fa-arrow-right" aria-hidden="true"></i>
          </span>
        </button>`;
    }).join('') : '<p class="academy-empty">No badges match. Try another search or choose All badges.</p>';
  }

  function renderLesson(lesson) {
    return `
      <article class="academy-study-lesson" aria-labelledby="lesson-${lesson.id}" id="study-${lesson.id}">
        <h3 id="lesson-${lesson.id}" tabindex="-1">${markup(lesson.title)}</h3>
        <p>${markup(lesson.intro)}</p>
        ${lesson.points?.length ? `<ul class="academy-study-points">${lesson.points.map(point => `<li>${markup(point)}</li>`).join('')}</ul>` : ''}
        ${lesson.image ? `<figure class="academy-study-figure">
          <img src="${markup(lesson.image.url)}" alt="${markup(lesson.image.alt)}" loading="lazy">
          <figcaption>${markup(lesson.image.caption)}</figcaption>
        </figure>` : ''}
        ${lesson.audio?.length ? `<div class="academy-study-audio">${lesson.audio.map(audio => `
          <div><strong>${markup(audio.label)}</strong>${ACADEMY_AUDIO_PLAYER.render(audio.src, audio.label, audio.duration)}</div>`).join('')}</div>` : ''}
        ${lesson.practice ? `<p class="academy-study-practice"><strong>Try it</strong> ${markup(lesson.practice)}</p>` : ''}
        <div class="academy-lesson-actions">
          <button class="academy-secondary" type="button" data-complete-lesson="${lesson.id}" aria-pressed="false">
            <i class="fa-solid fa-check" aria-hidden="true" hidden></i> Mark complete
          </button>
        </div>
      </article>`;
  }

  function renderQuiz(questions) {
    if (!questions?.length) return '';
    return `
      <details class="academy-study-quiz">
        <summary>Practice check <span id="academy-study-score"></span></summary>
        <form data-study-quiz>
          <p>Review with ${questions.length} practice questions. Your Company runs the written test.</p>
          ${questions.map((question, index) => `
            <fieldset>
              <legend>${index + 1}. ${markup(question.prompt)}</legend>
              ${question.options.map((option, value) => `
                <label><input type="radio" name="question-${index}" value="${value}" required> ${markup(option)}</label>`).join('')}
              <p class="academy-study-answer" hidden></p>
            </fieldset>`).join('')}
          <p class="academy-study-result" role="status" tabindex="-1" hidden></p>
          <div class="academy-actions">
            <button class="academy-primary" type="submit">Check answers</button>
            <button class="academy-secondary" type="reset" hidden>Try again</button>
          </div>
        </form>
      </details>`;
  }

  function renderCourse(badge) {
    const { course, group } = badge;
    const state = getStudyProgress(badge);
    const total = course.modules.reduce((sum, module) => sum + module.lessons.length, 0);
    courseContent.innerHTML = `
      <button type="button" class="academy-back-link" data-academy-view="classroom">
        <i class="fa-solid fa-arrow-left" aria-hidden="true"></i> All badges
      </button>
      <div class="academy-course-banner" data-group="${group.id}">
        <div>
          <h1 id="academy-course-title" tabindex="-1">${markup(course.title)}</h1>
          <p class="academy-course-group">${group.label}${course.general ? ' · General study' : ''}</p>
          <p>${markup(course.description)}</p>
          <div class="academy-actions">
            <button type="button" class="academy-primary" data-study-lesson="${state.lastLesson}">
              ${state.visited ? 'Resume lesson' : 'Start first lesson'}
            </button>
            ${course.questions?.length ? '<button type="button" class="academy-secondary" data-open-study-quiz>Practice check</button>' : ''}
          </div>
        </div>
        ${badgeImage(badge, 130)}
      </div>
      ${course.general ? '<p class="academy-course-note">Use this introduction to learn the concepts. Ask your Officer about your Company’s award requirements.</p>' : ''}
      ${course.requirements?.length ? `<details class="academy-study-requirements">
        <summary>How to earn the badge</summary>
        <div>
          <ul>${course.requirements.map(item => `<li>${markup(item)}</li>`).join('')}</ul>
        </div>
      </details>` : ''}
      <div class="academy-course-layout">
        <aside class="academy-course-outline" aria-labelledby="academy-outline-title">
          <div class="academy-study-progress">
            <label for="academy-study-progress">Your study progress</label>
            <progress id="academy-study-progress" max="${total}" value="${state.completed.size}"></progress>
            <p id="academy-study-count" aria-live="polite"></p>
          </div>
          <details class="academy-outline-details" open>
            <summary id="academy-outline-title">On this course</summary>
            ${course.modules.map(module => `
              <p class="academy-outline-group">${markup(module.title)}</p>
              <ul>${module.lessons.map(lesson => `<li><button type="button" data-study-lesson="${lesson.id}">
                <i class="fa-solid fa-circle-check" hidden aria-hidden="true"></i><span>${markup(lesson.title)}</span>
              </button></li>`).join('')}</ul>`).join('')}
          </details>
        </aside>
        <div class="academy-course-stream">
          ${course.modules.map((module, index) => `<section aria-labelledby="module-${index}">
            <h2 id="module-${index}">${markup(module.title)}</h2>
            ${module.lessons.map(lesson => renderLesson(lesson)).join('')}
          </section>`).join('')}
          ${renderQuiz(course.questions)}
        </div>
      </div>`;
    courseContent.querySelectorAll('.library-player').forEach(ACADEMY_AUDIO_PLAYER.bind);
    // Leave the course outline open on desktop. On mobile, keep the lesson stream in view.
    courseContent.querySelector('.academy-outline-details').open = !matchMedia('(max-width: 750px)').matches;
    updateStudyProgress(badge, state);
  }

  function updateStudyProgress(badge, state) {
    const meter = document.getElementById('academy-study-progress');
    meter.value = state.completed.size;
    document.getElementById('academy-study-count').textContent = `${state.completed.size} of ${meter.max} lessons complete`;
    const score = document.getElementById('academy-study-score');
    if (score) score.textContent = state.bestScore === null ? '' : `Best score ${state.bestScore}/${badge.course.questions.length}`;

    courseContent.querySelectorAll('.academy-course-outline [data-study-lesson]').forEach(button => {
      const id = button.dataset.studyLesson;
      const completed = state.completed.has(id);
      button.firstElementChild.hidden = !completed;
      button.setAttribute('aria-label', `${button.lastElementChild.textContent}${completed ? ' (completed)' : ''}`);
      if (id === state.lastLesson && state.visited) button.setAttribute('aria-current', 'step');
      else button.removeAttribute('aria-current');
    });
    courseContent.querySelectorAll('[data-complete-lesson]').forEach(button => {
      const completed = state.completed.has(button.dataset.completeLesson);
      button.setAttribute('aria-pressed', String(completed));
      button.firstElementChild.hidden = !completed;
    });
    const resume = courseContent.querySelector('.academy-course-banner [data-study-lesson]');
    resume.dataset.studyLesson = state.lastLesson;
    resume.textContent = state.visited ? 'Resume lesson' : 'Start first lesson';
  }

  function gradeStudyQuiz(form) {
    const badge = selectedBadge;
    const state = getStudyProgress(badge);
    const data = new FormData(form);
    const feedback = form.querySelectorAll('.academy-study-answer');
    const questions = form.querySelectorAll('fieldset');
    let score = 0;
    badge.course.questions.forEach((question, index) => {
      const correct = data.get(`question-${index}`) === String(question.answer);
      if (correct) score += 1;
      feedback[index].textContent = `${correct ? 'Correct.' : 'Review this.'} ${question.feedback}`;
      feedback[index].classList.toggle('is-incorrect', !correct);
      feedback[index].hidden = false;
      questions[index].disabled = true;
    });
    state.bestScore = Math.max(score, state.bestScore ?? 0);
    saveStudyProgress(badge, state);
    updateStudyProgress(badge, state);
    const result = form.querySelector('.academy-study-result');
    result.textContent = `You got ${score} of ${questions.length} correct. Review the feedback with each answer.`;
    result.hidden = false;
    form.querySelector('[type="submit"]').hidden = true;
    form.querySelector('[type="reset"]').hidden = false;
    result.focus();
  }

  function pauseAcademyAudio(except) {
    academy.querySelectorAll('audio').forEach(player => {
      if (player !== except && !player.paused) player.pause();
    });
  }

  function showView(view, badgeId) {
    pauseAcademyAudio();
    if (view === 'course') {
      selectedBadge = badgesById.get(badgeId);
      renderCourse(selectedBadge);
    }
    if (view === 'classroom') renderClassroom();
    const resources = view === 'studio' || view === 'library';
    academy.querySelectorAll('.academy-view').forEach(panel => { panel.hidden = panel.id !== `academy-${resources ? 'resources' : view}`; });
    academy.querySelectorAll('.academy-resource-view').forEach(panel => { panel.hidden = panel.id !== `academy-${view}`; });
    academy.querySelectorAll('.academy-nav button').forEach(button => {
      const current = button.closest('.academy-resource-nav') ? view : resources ? 'library' : view === 'course' ? 'classroom' : view;
      if (button.dataset.academyView === current) button.setAttribute('aria-current', 'page');
      else button.removeAttribute('aria-current');
    });
    if (view === 'studio') window.BBMDrillStudio.open();
    else window.BBMDrillStudio.pause();
    document.getElementById(`academy-${view}-title`).focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }

  function navigate(view, id) {
    const routes = { classroom: '#academy', requirements: '#academy/requirements', library: '#academy/library', studio: '#drill-studio' };
    const hash = view === 'course' ? `#academy/${id}` : routes[view];
    if (location.hash === hash) showView(view, id);
    else location.hash = hash;
  }

  function setCategory(category) {
    activeCategory = category;
    categoryPicker.value = category;
    filters.querySelectorAll('button').forEach(filter => {
      filter.setAttribute('aria-pressed', String(filter.dataset.category === category));
    });
  }

  const categories = [{ id: 'all', label: 'All badges' }, ...groups];
  filters.innerHTML = categories.map(group => `
    <button type="button" data-category="${group.id}" aria-pressed="${group.id === activeCategory}">${group.label}</button>`).join('');
  categoryPicker.innerHTML = categories.map(group => `<option value="${group.id}">${group.label}</option>`).join('');
  categoryPicker.addEventListener('change', () => {
    setCategory(categoryPicker.value);
    renderClassroom();
  });
  renderClassroom();
  search.addEventListener('input', renderClassroom);
  academy.addEventListener('play', event => pauseAcademyAudio(event.target), true);

  academy.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button || button.disabled) return;
    const { academyView, course, category, studyLesson, completeLesson } = button.dataset;
    if (academyView === 'classroom' && button.closest('.academy-nav')) {
      search.value = '';
      setCategory('all');
    }
    if (academyView) navigate(academyView, course);
    if (category) {
      setCategory(category);
      renderClassroom();
    }
    if (studyLesson || completeLesson) {
      const state = getStudyProgress(selectedBadge);
      state.lastLesson = studyLesson || completeLesson;
      state.visited = true;
      if (completeLesson && !state.completed.delete(completeLesson)) state.completed.add(completeLesson);
      saveStudyProgress(selectedBadge, state);
      updateStudyProgress(selectedBadge, state);
      if (studyLesson) document.getElementById(`lesson-${studyLesson}`).focus();
    }
    if (button.hasAttribute('data-open-study-quiz')) {
      const quiz = courseContent.querySelector('.academy-study-quiz');
      quiz.open = true;
      quiz.querySelector('summary').focus();
    }
  });

  courseContent.addEventListener('submit', event => {
    if (!event.target.matches('[data-study-quiz]')) return;
    event.preventDefault();
    gradeStudyQuiz(event.target);
  });

  courseContent.addEventListener('reset', event => {
    if (!event.target.matches('[data-study-quiz]')) return;
    const form = event.target;
    form.querySelectorAll('.academy-study-answer, .academy-study-result, [type="reset"]').forEach(element => {
      element.hidden = true;
    });
    form.querySelectorAll('fieldset').forEach(question => { question.disabled = false; });
    form.querySelector('[type="submit"]').hidden = false;
    form.querySelector('input[type="radio"]').focus();
  });

  document.querySelectorAll('.tab-btn, .bottom-nav-item').forEach(button => {
    if (button.dataset.tab !== 'academy') {
      button.addEventListener('click', () => pauseAcademyAudio());
    } else {
      button.addEventListener('click', () => {
        if (!/^#(?:academy(?:\/|$)|target-badge$|drill-studio$|requirements$)/.test(location.hash)) navigate('classroom');
      });
    }
  });

  function openLinkedAcademy() {
    const hash = location.hash;
    if (!/^#(?:academy(?:\/|$)|target-badge$|drill-studio$|requirements$)/.test(hash)) return;
    if (document.body.dataset.activeTab !== 'academy') document.querySelector('.tab-btn[data-tab="academy"]').click();
    const badgeId = hash === '#target-badge' ? 'target' : hash.slice('#academy/'.length);
    if (hash === '#drill-studio') showView('studio');
    else if (hash === '#academy/requirements' || hash === '#requirements') showView('requirements');
    else if (hash === '#academy/library') showView('library');
    else if (badgesById.has(badgeId)) showView('course', badgeId);
    else showView('classroom');
  }

  window.addEventListener('hashchange', openLinkedAcademy);
  openLinkedAcademy();
})();
