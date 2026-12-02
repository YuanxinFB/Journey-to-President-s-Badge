// Playback durations in seconds from the bundled MP3s.
const ACADEMY_SONG_TRACKS = Object.fromEntries(Object.entries({
  'anchor-song': [204.8],
  'will-your-anchor-hold': [131.564],
  'mighty-band-of-brothers': [62.74],
  'underneath-the-banner': [119.629, 80.527],
  vesper: [73.189, 94.598]
}).map(([id, durations]) => [id, durations.map((duration, index) => ({
  label: index === 0 ? 'Recording' : 'Instrumental',
  src: `academy/library-media/songs/${id}${index === 0 ? '' : '-instrumental'}.mp3`,
  duration
}))]));

const ACADEMY_BUGLE_TRACKS = [
  {
    id: 'reveille-rouse', title: 'Reveille (Rouse)', category: 'parade', context: 'Opening, closing or urgent parade', duration: 32.508,
    description: 'Stand to attention and listen for the next call or command.'
  },
  {
    id: 'long-reveille', title: 'Long Reveille', category: 'parade', context: 'Long form of Reveille', score: 'png', duration: 65.295,
    description: 'Stand to attention and listen for the next call or command.'
  },
  {
    id: 'warning-for-parade', title: 'Warning for Parade', category: 'parade', context: 'Before parade', duration: 27.4,
    description: 'Make your way safely to the parade ground.'
  },
  {
    id: 'fall-in', title: 'Fall In', category: 'parade', context: 'Parade assembly', duration: 13.932,
    description: 'Form up in your squad and await the Parade Commander’s instructions.'
  },
  {
    id: 'general-salute', title: 'General Salute', category: 'parade', context: 'Guard of Honour', score: 'png', duration: 22.338,
    description: 'Marks a formal salute to a VIP. Members stand to attention.'
  },
  {
    id: 'dismiss-or-no-parade', title: 'Dismiss or No Parade', category: 'parade', context: 'Closing parade or cancellation', score: 'png', duration: 17.09,
    description: 'Dismisses the company at closing parade or announces that a parade is cancelled.'
  },
  {
    id: 'retreat', title: 'Retreat', category: 'parade', context: 'Closing parade and flag lowering', score: 'jpg', duration: 59.304,
    description: 'Stand to attention as the Brigade flag is lowered at the end of the day.'
  },
  {
    id: 'tattoo-first-post', title: 'Tattoo (First Post)', category: 'camp', context: 'Morning wake-up', score: 'png', duration: 61.812,
    description: 'Usually follows the morning Reveille. Stand to attention.'
  },
  {
    id: 'tattoo-last-post', title: 'Tattoo (Last Post)', category: 'parade', context: 'Memorial observance', score: 'png', duration: 77.973,
    description: 'Honours the fallen. Members stand to attention until the Short Reveille.'
  },
  {
    id: 'rations', title: 'Rations', category: 'camp', context: 'Meal preparation', score: 'png', duration: 11.424,
    description: 'Those on food distribution duty take up their positions.'
  },
  {
    id: 'first-dinner-call', title: 'First Dinner Call', category: 'camp', context: 'Mealtime or first sitting', score: 'png', duration: 15.093,
    description: 'Head to the dining area if your group is scheduled to eat first or if everyone is eating together.'
  },
  {
    id: 'second-dinner-call', title: 'Second Dinner Call', category: 'camp', context: 'Second sitting', score: 'png', duration: 15.093,
    description: 'The second group heads to the dining area as the first group finishes and leaves.'
  },
  {
    id: 'quarter-bugle', title: 'Quarter Bugle', category: 'camp', context: 'Before Lights Out', score: 'png', duration: 9.845,
    description: 'Members return to their quarters immediately.'
  },
  {
    id: 'lights-out', title: 'Lights Out', category: 'camp', context: 'Bedtime', score: 'png', duration: 17.601,
    description: 'The NCO on duty turns off the camp or dormitory lights.'
  },
  {
    id: 'band', title: 'Band', category: 'duty', context: 'Band on duty', score: 'png', duration: 8.173,
    description: 'The band on duty reports to its Band Officer.'
  },
  {
    id: 'drummers-or-buglers', title: 'Drummers or Buglers', category: 'duty', context: 'Musicians on duty', score: 'png', duration: 10.913,
    description: 'Drummers or buglers on duty report for their assignment.'
  },
  {
    id: 'orderly-sergeants', title: 'Orderly Sergeants', category: 'duty', context: 'Sergeants', score: 'png', duration: 13.235,
    description: 'Sergeants report to the Company Captain or Officer in Charge.'
  },
  {
    id: 'officers', title: 'Officers', category: 'duty', context: 'Officers', score: 'png', duration: 21.827,
    description: 'Officers report to the Company Captain or Officer in Charge.'
  },
  {
    id: 'parade-for-guard', title: 'Parade for Guard', category: 'duty', context: 'Guard changeover', score: 'png', duration: 13.328,
    description: 'The outgoing guard falls in for dismissal and the incoming guard reports for duty.'
  },
  {
    id: 'fatigue', title: 'Fatigue', category: 'duty', context: 'Camp duties', score: 'png', duration: 13.096,
    description: 'Those assigned to camp takedown or cleanup report for duty.'
  },
  {
    id: 'double', title: 'Double', category: 'duty', context: 'Following another call', score: 'png', duration: 10.217,
    description: 'Those summoned by the previous call proceed at the double.'
  },
  {
    id: 'fire-alarm', title: 'Fire Alarm', category: 'duty', context: 'Emergency', score: 'png', duration: 14.489,
    description: 'Members and Officers go to the designated safe gathering area.'
  }
].map(track => ({
  ...track,
  src: `academy/library-media/bugle/${track.id}.mp3`,
  score: track.score ? `academy/library-media/scores/${track.id}.${track.score}` : null
}));

const ACADEMY_AUDIO_PLAYER = (function initAcademyLibrary() {
  const container = document.getElementById('academy-library-content');

  const songIds = {
    'The Anchor Song': 'anchor-song',
    'Will Your Anchor Hold': 'will-your-anchor-hold',
    'Mighty Band of Brothers': 'mighty-band-of-brothers',
    'Underneath The Banner': 'underneath-the-banner',
    'Table Grace': 'table-grace',
    "Boys' Brigade Vesper": 'vesper'
  };
  const songScores = {
    'anchor-song': 3,
    'mighty-band-of-brothers': 3,
    'underneath-the-banner': 2,
    'table-grace': 1,
    'vesper': 1
  };
  const resourceSlots = [
    { id: 'drill-manual', title: 'Drill Manual', file: 'drill-manual.pdf' },
    { id: 'handbook', title: 'Handbook', file: 'senior-members-handbook.pdf' }
  ];

  const escapeHtml = value => String(value).replace(/[&<>"']/g, character => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[character]));

  function formatAudioTime(duration) {
    const seconds = Math.floor(Math.max(0, duration));
    return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
  }

  function audioPlayer(src, label, duration) {
    const name = escapeHtml(label);
    const formattedDuration = formatAudioTime(duration);
    return `<div class="library-player" data-recording-label="${name}">
      <audio preload="none" src="${escapeHtml(src)}" hidden></audio>
      <div class="library-player-controls">
        <button type="button" class="library-player-toggle" aria-label="Play ${name}">
          <svg viewBox="0 0 20 20" aria-hidden="true" focusable="false">
            <path class="library-player-icon-play" d="M7 4.5v11l9-5.5z" fill="currentColor"/>
            <path class="library-player-icon-pause" d="M6 5h3v10H6zm5 0h3v10h-3z" fill="currentColor"/>
          </svg>
        </button>
        <input type="range" class="library-player-seek" min="0" max="${duration}" step="any" value="0"
          aria-label="Playback position for ${name}" aria-valuetext="0:00 of ${formattedDuration}">
        <span class="library-player-times">
          <span class="library-player-elapsed" aria-hidden="true">0:00 / </span><time datetime="PT${duration}S">${formattedDuration}</time>
        </span>
        <button type="button" class="library-player-mute" aria-label="Mute ${name}" aria-pressed="false">
          <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
            <path d="M3 8h3l4-3v10l-4-3H3z"/>
            <path class="library-player-icon-sound" d="M13 8a3 3 0 0 1 0 4m2-6a6 6 0 0 1 0 8"/>
            <path class="library-player-icon-muted" d="m13 8 4 4m0-4-4 4"/>
          </svg>
        </button>
      </div>
      <span class="library-player-status" role="status"></span>
    </div>`;
  }

  function bindAudioPlayer(player) {
    const audio = player.querySelector('audio');
    const toggle = player.querySelector('.library-player-toggle');
    const seek = player.querySelector('.library-player-seek');
    const elapsed = player.querySelector('.library-player-elapsed');
    const duration = player.querySelector('time');
    const mute = player.querySelector('.library-player-mute');
    const status = player.querySelector('.library-player-status');
    const label = player.dataset.recordingLabel;

    function syncPlayback() {
      const playing = !audio.paused && !audio.ended;
      toggle.classList.toggle('is-playing', playing);
      toggle.setAttribute('aria-label', `${playing ? 'Pause' : 'Play'} ${label}`);
    }

    function syncTime() {
      const time = formatAudioTime(audio.currentTime);
      seek.value = audio.currentTime;
      seek.setAttribute('aria-valuetext', `${time} of ${duration.textContent}`);
      seek.style.setProperty('--library-player-progress', `${100 * seek.valueAsNumber / Number(seek.max)}%`);
      elapsed.textContent = `${time} / `;
    }

    function showPlaybackError() {
      audio.pause();
      syncPlayback();
      status.textContent = 'Could not play this recording. Try again.';
    }

    toggle.addEventListener('click', async () => {
      if (!audio.paused) {
        audio.pause();
        return;
      }

      status.textContent = '';
      if (audio.error) audio.load();
      try {
        await audio.play();
      } catch (error) {
        if (error.name !== 'AbortError' && audio.paused) showPlaybackError();
      }
    });

    seek.addEventListener('input', () => {
      audio.currentTime = seek.valueAsNumber;
      syncTime();
    });
    mute.addEventListener('click', () => {
      audio.muted = !audio.muted;
      mute.setAttribute('aria-pressed', String(audio.muted));
    });

    audio.addEventListener('durationchange', () => {
      if (!Number.isFinite(audio.duration) || audio.duration <= 0) return;
      seek.max = audio.duration;
      duration.dateTime = `PT${audio.duration}S`;
      duration.textContent = formatAudioTime(audio.duration);
      syncTime();
    });
    audio.addEventListener('timeupdate', syncTime);
    audio.addEventListener('play', syncPlayback);
    audio.addEventListener('pause', syncPlayback);
    audio.addEventListener('ended', syncPlayback);
    audio.addEventListener('error', showPlaybackError);
  }

  function externalLink(url, label, className = 'library-link', accessibleLabel = label) {
    return `<a class="${className}" href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer" aria-label="${escapeHtml(accessibleLabel)}">${escapeHtml(label)}</a>`;
  }

  function makeSongList() {
    return SONGS.map(({ title, lyrics, note }) => {
      const id = songIds[title];
      const pageCount = songScores[id] ?? 0;
      const scores = Array.from({ length: pageCount }, (_, index) => {
        const suffix = pageCount > 1 ? `-${index + 1}` : '';
        const label = pageCount > 1 ? `Page ${index + 1}` : 'View score';
        return externalLink(`academy/library-media/scores/${id}${suffix}.jpg`, label, 'library-link', `${label} for ${title}`);
      });
      const players = (ACADEMY_SONG_TRACKS[id] ?? []).map(({ label, src, duration }) => `
        <div class="library-track">
          <span class="library-track-label">${label}</span>
          ${audioPlayer(src, `${title} ${label.toLowerCase()}`, duration)}
        </div>`).join('');
      return `<li class="library-song">
        <div class="library-song-heading">
          <h3>${escapeHtml(title)}</h3>
          <p>${escapeHtml(note)}</p>
        </div>
        ${players ? `<div class="library-song-tracks">${players}</div>` : ''}
        <div class="library-song-reference">
          ${scores.length ? `<div class="library-song-score"><span>Music score</span>${scores.join('')}</div>` : ''}
          <details class="library-lyrics">
            <summary>Lyrics</summary>
            <p>${escapeHtml(lyrics.replace(/^[ \t]+/gm, ''))}</p>
          </details>
        </div>
      </li>`;
    }).join('');
  }

  function makeCallList() {
    return ACADEMY_BUGLE_TRACKS.map(({ id, title, context, description, src, score, duration }) => `
      <li class="library-call" data-call="${id}">
        <h3>${escapeHtml(title)}</h3>
        <span class="library-call-context">${escapeHtml(context)}</span>
        <p>${escapeHtml(description)}</p>
        <div class="library-call-controls">
          ${audioPlayer(src, `${title} recording`, duration)}
          ${score ? externalLink(score, 'Score', 'library-link', `View score for ${title}`) : ''}
        </div>
      </li>`).join('');
  }

  function makeResourceSlot({ id, title, file }) {
    return `<li class="library-resource-slot" data-library-resource="${id}">
      <h3>${title}</h3>
      <div class="library-resource-actions">
        <a class="library-button" href="academy/library-media/documents/${file}" target="_blank" rel="noopener" aria-label="Download ${title} PDF (opens in a new tab)">Download PDF</a>
      </div>
      <details class="library-pdf-preview" data-pdf="academy/library-media/documents/${file}" data-title="${title}">
        <summary>Preview PDF<span class="academy-visually-hidden"> for ${title}</span></summary>
      </details>
    </li>`;
  }

  container.innerHTML = `
    <nav class="library-jump" aria-label="Library sections">
      <button type="button" data-library-jump="library-songs-title">Songs &amp; Vespers</button>
      <button type="button" data-library-jump="library-bugle-title">Bugle Calls</button>
      <button type="button" data-library-jump="library-resources-title">Additional Resources</button>
    </nav>

    <section id="library-songs" class="library-section" aria-labelledby="library-songs-title">
      <h2 id="library-songs-title" tabindex="-1">Songs &amp; Vespers</h2>
      <ul class="library-song-list">${makeSongList()}</ul>
    </section>

    <section id="library-bugle-calls" class="library-section" aria-labelledby="library-bugle-title">
      <div class="library-section-heading">
        <h2 id="library-bugle-title" tabindex="-1">Bugle Calls</h2>
      </div>
      <div class="library-call-filters">
        <div>
          <label for="library-call-search">Find a call</label>
          <input id="library-call-search" type="search" placeholder="Name or use">
        </div>
        <div>
          <label for="library-call-category">Call category</label>
          <select id="library-call-category">
            <option value="">All calls</option>
            <option value="parade">Parade and ceremony</option>
            <option value="camp">Camp routine</option>
            <option value="duty">Duty and emergency</option>
          </select>
        </div>
      </div>
      <p class="library-call-count" role="status"></p>
      <ul class="library-call-list">${makeCallList()}</ul>
    </section>

    <section class="library-section" aria-labelledby="library-resources-title">
      <h2 id="library-resources-title" tabindex="-1">Additional Resources</h2>
      <ul class="library-resource-list">${resourceSlots.map(makeResourceSlot).join('')}</ul>
    </section>`;

  container.querySelectorAll('.library-player').forEach(bindAudioPlayer);

  for (const preview of container.querySelectorAll('.library-pdf-preview')) {
    preview.addEventListener('toggle', () => {
      if (!preview.open || preview.querySelector('iframe')) return;
      const frame = document.createElement('iframe');
      frame.title = preview.dataset.title + ' PDF preview';
      frame.src = preview.dataset.pdf;
      preview.append(frame);
    });
  }

  container.querySelector('.library-jump').addEventListener('click', event => {
    const button = event.target.closest('[data-library-jump]');
    if (!button) return;
    const heading = document.getElementById(button.dataset.libraryJump);
    heading.focus({ preventScroll: true });
    heading.scrollIntoView({ block: 'start' });
  });

  const search = container.querySelector('#library-call-search');
  const category = container.querySelector('#library-call-category');
  const callList = container.querySelector('.library-call-list');
  const callCount = container.querySelector('.library-call-count');
  const callEntries = Array.from(callList.children);

  function filterCalls() {
    const terms = search.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
    let visible = 0;
    ACADEMY_BUGLE_TRACKS.forEach((call, index) => {
      const text = `${call.title} ${call.context} ${call.description}`.toLowerCase();
      const matches = (!category.value || call.category === category.value) && terms.every(term => text.includes(term));
      const entry = callEntries[index];
      if (!matches && !entry.hidden) entry.querySelector('audio').pause();
      entry.hidden = !matches;
      if (matches) visible += 1;
    });
    callList.hidden = visible === 0;
    callCount.textContent = visible ? `${visible} ${visible === 1 ? 'call' : 'calls'}` : 'No calls match. Try another search or category.';
  }

  search.addEventListener('input', filterCalls);
  category.addEventListener('change', filterCalls);
  filterCalls();
  return { render: audioPlayer, bind: bindAudioPlayer };
})();
