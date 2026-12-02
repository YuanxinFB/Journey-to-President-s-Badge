(() => {
  'use strict';

  const motion = window.BBMDrillMotion;
  const groups = [...(window.BBMDrillGuideBasic || []), ...(window.BBMDrillGuideAdvanced || [])];
  const entries = groups.flatMap((group, chapter) => group.entries.map(entry => ({
    commands: [], steps: [], notes: [],
    ...entry,
    chapter,
    chapterTitle: group.title,
  })));
  if (!entries.length) return;

  const get = id => document.getElementById(`drill-${id}`);
  const stage = get('stage');
  const movements = get('movements');
  const search = get('search');
  const chapters = get('chapter');
  const steps = get('steps');
  const timeline = get('timeline');
  const cameraSelect = get('camera');
  const formationSide = get('formation-side');
  const speedSelect = get('speed');
  const playButton = get('play');
  const previousButton = get('prev');
  const nextButton = get('next');
  const initialIndex = Math.max(0, entries.findIndex(entry => entry.motion === 'attention' || entry.motion === 'sedia'));
  let index = initialIndex;
  let entry = entries[index];
  let phaseIndex = -1;
  let time = 0;
  let duration = 0;
  let frame = null;
  let lastTick = null;
  let renderer;
  let initialized = false;

  window.BBMDrillStudio = { open, pause };

  function node(tag, content) {
    const element = document.createElement(tag);
    element.textContent = content;
    return element;
  }

  function normalize(value) {
    return value.toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu, '').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
  }

  function updateResults() {
    const tokens = normalize(search.value).split(' ').filter(Boolean);
    const chapter = chapters.value;
    const results = entries.map((item, i) => ({ item, i })).filter(({ item }) => {
      if (!tokens.length && String(item.chapter) !== chapter) return false;
      const words = normalize([item.title, item.chapterTitle, ...item.commands, item.summary].join(' '));
      return tokens.every(token => words.includes(token));
    });
    movements.replaceChildren(...results.map(({ item, i }) => {
      const button = node('button', '');
      button.className = 'drill-movement';
      button.type = 'button';
      button.dataset.movement = i;
      button.setAttribute('aria-pressed', String(i === index));
      button.append(node('strong', item.title), node('span', tokens.length ? item.chapterTitle : item.commands[0] || ('Page ' + item.pages)));
      return button;
    }));
    get('results').textContent = results.length === 1 ? '1 topic' : `${results.length} topics`;
    if (!results.length) movements.append(node('p', 'Try a Malay command, an English term or a chapter title.'));
  }

  function open() {
    if (initialized) {
      draw();
      return;
    }
    initialized = true;
    groups.forEach(({ title }, chapter) => chapters.add(new Option(title, chapter)));
    chapters.value = entry.chapter;
    updateResults();
    selectEntry(index);

    if (typeof ResizeObserver === 'function') new ResizeObserver(draw).observe(stage);
    if (typeof IntersectionObserver === 'function') {
      new IntersectionObserver(([observation]) => {
        if (!observation.isIntersecting) pause();
      }).observe(stage);
    }
  }

  function loadRenderer() {
    if (renderer !== undefined) return;
    try {
      renderer = createScene(window.THREE);
      renderer.canvas.addEventListener('webglcontextlost', () => {
        pause();
        renderer.canvas.hidden = true;
        renderer = null;
        updateAvailability();
      });
    } catch (error) {
      renderer = null;
      console.warn('Unable to initialize the drill demonstration', error);
    }
  }

  function updateAvailability() {
    const animated = motion.has(entry.motion) || motion.formationKeys.includes(entry.formation);
    stage.hidden = !animated;
    cameraSelect.parentElement.hidden = !animated || Boolean(entry.formation) || !renderer;
    formationSide.parentElement.hidden = !renderer || !motion.formationKeys.includes(entry.alternateFormation);
    get('fallback').hidden = !animated || Boolean(renderer);
    get('transport').hidden = !animated || !renderer;
    steps.hidden = !animated || !renderer || !entry.steps.length;
    get('cue-title').parentElement.hidden = steps.hidden;
    get('phase-tag').hidden = !entry.steps.length;
    get('direction').textContent = entry.formation ? 'Formation overview' : `${cameraSelect.selectedOptions[0].textContent} view`;
  }

  function selectEntry(next) {
    pause();
    index = next;
    entry = entries[index];
    formationSide.value = 'primary';
    phaseIndex = -1;
    duration = motion.duration(entry.motion, entry.steps.length + 1);
    for (const button of movements.querySelectorAll('button')) {
      button.setAttribute('aria-pressed', String(Number(button.dataset.movement) === index));
    }
    get('command').textContent = entry.title;
    get('translation').textContent = entry.summary;
    get('source').textContent = `${entry.chapterTitle} · Drill Manual, p. ${entry.pages}`;
    get('words').hidden = !entry.commands.length;
    get('commands').replaceChildren(...entry.commands.map(command => node('li', command)));
    get('form-note').replaceChildren(...entry.notes.map(note => node('li', note)));
    get('form-note').hidden = !entry.notes.length;
    get('procedure').replaceChildren(...entry.steps.map(([label, cue]) => {
      const row = node('li', '');
      row.append(node('strong', label), node('p', cue));
      return row;
    }));
    get('procedure').hidden = !entry.steps.length;
    steps.replaceChildren(...entry.steps.map(([label], i) => {
      const button = node('button', label);
      button.type = 'button';
      button.dataset.phase = i;
      const item = node('li', '');
      item.append(button);
      return item;
    }));
    if (motion.has(entry.motion) || motion.formationKeys.includes(entry.formation)) loadRenderer();
    updateAvailability();
    seek(0);
  }

  function seek(target) {
    time = Math.min(Math.max(target, 0), duration);
    timeline.value = Math.round(1000 * time / duration);
    if (entry.steps.length) {
      const current = Math.min(entry.steps.length - 1, Math.floor(time / duration * entry.steps.length));
      if (current !== phaseIndex) {
        phaseIndex = current;
        const [label, cue] = entry.steps[current];
        for (const button of steps.querySelectorAll('button')) {
          if (Number(button.dataset.phase) === current) button.setAttribute('aria-current', 'step');
          else button.removeAttribute('aria-current');
        }
        get('cue-title').textContent = label;
        get('cue').textContent = cue;
        get('phase-tag').textContent = label;
        previousButton.disabled = current === 0;
        nextButton.disabled = current === entry.steps.length - 1;
      }
    } else {
      previousButton.disabled = true;
      nextButton.disabled = true;
    }
    timeline.setAttribute('aria-valuetext', `${time.toFixed(1)} of ${duration.toFixed(1)} seconds`);
    if (frame === null) playButton.textContent = time >= duration ? 'Replay' : 'Play';
    draw();
  }

  function jumpToPhase(next) {
    if (next < 0 || next >= entry.steps.length) return;
    pause();
    seek(next * duration / entry.steps.length + 0.0001);
  }

  function draw() {
    if (!renderer || stage.hidden || !stage.clientWidth || !stage.clientHeight) return;
    const phase = time / duration;
    const formationKey = formationSide.value === 'alternate' ? entry.alternateFormation : entry.formation;
    if (motion.formationKeys.includes(formationKey)) renderer.drawFormation(formationKey, phase);
    else renderer.draw(motion.sample(entry.motion, phase), cameraSelect.value);
  }

  function pause() {
    if (frame !== null) cancelAnimationFrame(frame);
    frame = null;
    lastTick = null;
    playButton.textContent = time && time >= duration ? 'Replay' : 'Play';
  }

  function tick(now) {
    if (lastTick !== null) seek(time + (now - lastTick) * Number(speedSelect.value) / 1000);
    if (time >= duration) {
      pause();
      return;
    }
    lastTick = now;
    frame = requestAnimationFrame(tick);
  }

  playButton.addEventListener('click', () => {
    if (frame !== null) {
      pause();
      return;
    }
    if (time >= duration) seek(0);
    playButton.textContent = 'Pause';
    frame = requestAnimationFrame(tick);
  });
  previousButton.addEventListener('click', () => jumpToPhase(phaseIndex - 1));
  nextButton.addEventListener('click', () => jumpToPhase(phaseIndex + 1));
  search.addEventListener('input', updateResults);
  chapters.addEventListener('change', () => {
    search.value = '';
    updateResults();
    selectEntry(entries.findIndex(item => String(item.chapter) === chapters.value));
    movements.scrollTop = 0;
  });
  movements.addEventListener('click', event => {
    const button = event.target.closest('[data-movement]');
    if (button) {
      selectEntry(Number(button.dataset.movement));
      chapters.value = entry.chapter;
    }
  });
  steps.addEventListener('click', event => {
    const button = event.target.closest('[data-phase]');
    if (button) jumpToPhase(Number(button.dataset.phase));
  });
  timeline.addEventListener('input', () => {
    pause();
    seek(Number(timeline.value) / 1000 * duration);
  });
  cameraSelect.addEventListener('change', () => {
    get('direction').textContent = `${cameraSelect.selectedOptions[0].textContent} view`;
    draw();
  });
  formationSide.addEventListener('change', () => {
    pause();
    seek(0);
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) pause();
  });
  document.querySelectorAll('.tab-btn, .bottom-nav-item').forEach(button => {
    if (button.dataset.tab !== 'academy') button.addEventListener('click', pause);
  });
  function createScene(T) {
    const renderer = new T.WebGLRenderer({ antialias: true, alpha: false });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.6));
    renderer.outputEncoding = T.sRGBEncoding;
    renderer.toneMapping = T.ACESFilmicToneMapping;
    const canvas = renderer.domElement;
    canvas.setAttribute('role', 'img');
    canvas.setAttribute('aria-label', 'Animated 3D Member demonstrating the drill movement described below');
    stage.append(canvas);

    const scene = new T.Scene();
    scene.background = new T.Color(0xe3eaf4);
    scene.fog = new T.Fog(0xe3eaf4, 5.5, 12);
    const camera = new T.OrthographicCamera(-1, 1, 1, -1, 0.05, 20);
    const positions = {
      angle: [2.3, 1.85, 3.9], front: [0, 1.48, 4.6],
      side: [4.3, 1.45, 0], back: [0, 1.5, -4.6], feet: [1.7, 2, 3.5],
      upper: [2.5, 1.68, 4.2],
    };

    scene.add(new T.HemisphereLight(0xf7fbff, 0xb9a58e, 0.64));
    const key = new T.DirectionalLight(0xfff3de, 1.11);
    key.position.set(3, 5, 3);
    scene.add(key);
    const fill = new T.DirectionalLight(0xc2d9ff, 0.48);
    fill.position.set(-3, 3, -3);
    scene.add(fill);

    const material = (color, roughness = 0.8) => new T.MeshStandardMaterial({ color, roughness });
    const navy = material(0x111f3c);
    const cuff = material(0x182748);
    const trousers = material(0x101b2d);
    const leather = material(0x161b25, 0.53);
    const sole = material(0x131722);
    const skin = material(0xc18d70);
    const hair = material(0x2c211b);
    const gold = material(0xc59b4a, 0.42);
    const sphere = new T.SphereGeometry(1, 20, 12);
    const box = new T.BoxGeometry(1, 1, 1);
    const up = new T.Vector3(0, 1, 0);
    const forward = new T.Vector3(0, 0, 1);

    function shape(parent, geometry, finish, x, y, z, sx = 1, sy = 1, sz = 1) {
      const mesh = new T.Mesh(geometry, finish);
      mesh.position.set(x, y, z);
      mesh.scale.set(sx, sy, sz);
      parent.add(mesh);
      return mesh;
    }
    const oval = (parent, finish, x, y, z, sx, sy, sz) => shape(parent, sphere, finish, x, y, z, sx, sy, sz);
    const block = (parent, finish, x, y, z, sx, sy, sz) => shape(parent, box, finish, x, y, z, sx, sy, sz);

    shape(scene, new T.PlaneGeometry(200, 200), material(0xdce6f2), 0, -0.022, 0).rotation.x = -Math.PI / 2;
    const grid = new T.GridHelper(12, 24, 0xadc0d4, 0xc7d4e3);
    grid.position.y = -0.019;
    scene.add(grid);
    shape(scene, new T.CylinderGeometry(0.92, 0.92, 0.024, 72), material(0xc7d6e8), 0.04, -0.013, 0);
    const ring = shape(scene, new T.RingGeometry(0.81, 0.818, 64), new T.MeshBasicMaterial({ color: 0xf2f5f9 }), 0.04, 0.0005, 0);
    ring.rotation.x = -Math.PI / 2;
    block(scene, material(0x8199b8), 0.04, 0.0009, -0.02, 1.25, 0.001, 0.007);

    const shadowMap = document.createElement('canvas');
    shadowMap.width = shadowMap.height = 64;
    const shadowContext = shadowMap.getContext('2d');
    const gradient = shadowContext.createRadialGradient(32, 32, 0, 32, 32, 32);
    gradient.addColorStop(0, 'rgba(30,49,75,.42)');
    gradient.addColorStop(1, 'rgba(30,49,75,0)');
    shadowContext.fillStyle = gradient;
    shadowContext.fillRect(0, 0, 64, 64);
    const shadow = shape(scene, new T.PlaneGeometry(0.78, 0.62), new T.MeshBasicMaterial({
      map: new T.CanvasTexture(shadowMap), transparent: true, depthWrite: false,
    }), 0.03, 0.002, 0.02);
    shadow.rotation.x = -Math.PI / 2;

    const avatar = new T.Group();
    scene.add(avatar);
    const body = new T.Group();
    avatar.add(body);
    const shirtProfile = [[0.143, 0.967], [0.148, 0.995], [0.160, 1.095], [0.191, 1.228],
      [0.192, 1.301], [0.190, 1.339], [0.174, 1.356], [0.145, 1.367], [0.074, 1.392]];
    const shirt = new T.LatheGeometry(shirtProfile.map(([r, y]) => new T.Vector2(r, y)), 48);
    shape(body, shirt, navy, 0, 0, 0, 1, 1, 0.59);
    oval(body, trousers, 0, 0.923, 0, 0.153, 0.063, 0.090);
    shape(body, new T.CylinderGeometry(0.155, 0.154, 0.037, 40), leather, 0, 0.971, 0, 1, 1, 0.60);
    block(body, gold, 0, 0.971, 0.092, 0.052, 0.032, 0.012);
    block(body, navy, 0, 0.971, 0.100, 0.036, 0.020, 0.005);
    shape(body, new T.CylinderGeometry(0.067, 0.079, 0.038, 24), cuff, 0, 1.392, 0.01);
    const head = new T.Group();
    head.position.set(0, 1.53, -0.009);
    body.add(head);
    const headData = window.BBMHumanHead;
    if (headData) {
      const indexed = new T.BufferGeometry();
      indexed.setAttribute('position', new T.Float32BufferAttribute(headData.positions, 3));
      indexed.setIndex(headData.indices);
      indexed.computeVertexNormals();
      const geometry = indexed.toNonIndexed();
      indexed.dispose();
      geometry.setAttribute('uv', new T.Float32BufferAttribute(headData.cornerUV, 2));
      const face = material(0xc18d70, 0.92);
      const loader = new T.TextureLoader();
      loader.load('lib/human-skin-male.png', map => {
        map.encoding = T.sRGBEncoding;
        face.color.set(0xffffff);
        face.map = map;
        face.needsUpdate = true;
        draw();
      });
      const mesh = new T.Mesh(geometry, face);
      mesh.scale.setScalar(0.94);
      head.add(mesh);
      const eyeWhite = material(0xaaa49a, 0.7);
      const iris = material(0x33271d, 0.6);
      for (const side of [-1, 1]) {
        oval(head, eyeWhite, side * 0.032, 0.013, 0.0835, 0.012, 0.007, 0.0085);
        oval(head, iris, side * 0.031, 0.013, 0.0931, 0.0040, 0.0045, 0.0014);
      }
    } else {
      oval(head, skin, 0, -0.10, 0.008, 0.05, 0.074, 0.048);
      oval(head, skin, 0, 0.021, 0.018, 0.086, 0.117, 0.089);
    }
    oval(head, hair, 0, 0.087, -0.01, 0.083, 0.043, 0.085);
    const cap = new T.Group();
    avatar.add(cap);
    shape(cap, new T.CylinderGeometry(0.103, 0.099, 0.041, 32), navy, 0, 0.014, 0, 1, 1, 0.9);
    shape(cap, new T.CylinderGeometry(0.100, 0.100, 0.012, 32), leather, 0, -0.005, 0, 1, 1, 0.91);
    oval(cap, leather, 0, -0.010, 0.069, 0.090, 0.008, 0.071);
    oval(cap, gold, 0, 0.015, 0.094, 0.015, 0.015, 0.006);
    const collarLeft = block(body, cuff, 0.048, 1.36, 0.091, 0.042, 0.061, 0.018);
    collarLeft.rotation.z = -0.46;
    block(body, cuff, -0.048, 1.36, 0.091, 0.042, 0.061, 0.018).rotation.z = 0.46;
    for (const sign of [-1, 1]) {
      block(body, cuff, sign * 0.084, 1.237, 0.108, 0.075, 0.064, 0.006).rotation.y = sign * 0.27;
      block(body, navy, sign * 0.084, 1.264, 0.111, 0.077, 0.015, 0.006).rotation.y = sign * 0.27;
      block(body, leather, sign * 0.118, 1.337, 0.005, 0.117, 0.016, 0.043).rotation.z = -sign * 0.24;
    }

    const flag = new T.Group();
    avatar.add(flag);
    const wood = material(0x70472d, 0.55);
    shape(flag, new T.CylinderGeometry(0.012, 0.013, 2.03, 12), wood, 0, 1.015, 0);
    oval(flag, gold, 0, 2.055, 0, 0.024, 0.037, 0.024);
    const banner = new T.PlaneGeometry(0.64, 0.48, 16, 8);
    const bannerMaterial = new T.MeshStandardMaterial({ color: 0x314776, roughness: 0.8, side: T.DoubleSide });
    shape(flag, banner, bannerMaterial, 0.32, 1.72, 0);
    const cane = new T.Group();
    avatar.add(cane);
    shape(cane, new T.CylinderGeometry(0.010, 0.007, 0.81, 12), wood, 0, -0.17, 0);
    oval(cane, gold, 0, 0.246, 0, 0.018, 0.018, 0.018);
    for (const [y, z] of [[1.254, 0.115], [1.158, 0.107], [1.064, 0.094]]) {
      oval(body, leather, 0, y, z, 0.007, 0.007, 0.005);
    }

    function limb(finish, startRadius, endRadius) {
      return shape(avatar, new T.CylinderGeometry(endRadius, startRadius, 1, 20), finish, 0, 0, 0);
    }

    function connect(mesh, start, end) {
      const axis = new T.Vector3().subVectors(end, start);
      mesh.position.copy(start).lerp(end, 0.5);
      mesh.scale.y = axis.length();
      mesh.quaternion.setFromUnitVectors(up, axis.normalize());
    }

    const radialSides = 14;
    const limbRings = 14;

    function flexibleLimb(finish) {
      const geometry = new T.BufferGeometry();
      const positions = new T.BufferAttribute(new Float32Array((limbRings + 1) * radialSides * 3), 3);
      positions.setUsage(T.DynamicDrawUsage);
      geometry.setAttribute('position', positions);
      const faces = [];
      for (let ring = 0; ring < limbRings; ring += 1) {
        for (let side = 0; side < radialSides; side += 1) {
          const a = ring * radialSides + side;
          const b = ring * radialSides + (side + 1) % radialSides;
          faces.push(a, b, a + radialSides, b, b + radialSides, a + radialSides);
        }
      }
      geometry.setIndex(faces);
      const mesh = new T.Mesh(geometry, finish);
      mesh.frustumCulled = false;
      avatar.add(mesh);
      return mesh;
    }

    function bendLimb(mesh, start, middle, end, radii) {
      const curve = new T.CatmullRomCurve3([start, middle, end]);
      const positions = mesh.geometry.getAttribute('position');
      const lateral = new T.Vector3(1, 0, 0);
      const outward = new T.Vector3();
      const sideways = new T.Vector3();
      const point = new T.Vector3();
      for (let ring = 0; ring <= limbRings; ring += 1) {
        const fraction = ring / limbRings;
        const origin = curve.getPoint(fraction);
        const direction = curve.getTangent(fraction);
        outward.crossVectors(direction, Math.abs(direction.x) < 0.95 ? lateral : forward).normalize();
        sideways.crossVectors(outward, direction).normalize();
        const radius = fraction < 0.5
          ? T.MathUtils.lerp(radii[0], radii[1], fraction * 2)
          : T.MathUtils.lerp(radii[1], radii[2], fraction * 2 - 1);
        for (let side = 0; side < radialSides; side += 1) {
          const angle = side * 2 * Math.PI / radialSides;
          point.copy(origin).addScaledVector(sideways, Math.cos(angle) * radius)
            .addScaledVector(outward, Math.sin(angle) * radius);
          positions.setXYZ(ring * radialSides + side, point.x, point.y, point.z);
        }
      }
      positions.needsUpdate = true;
      mesh.geometry.computeVertexNormals();
    }

    function joint(start, end, upper, lower, bend) {
      const axis = new T.Vector3().subVectors(end, start);
      const distance = T.MathUtils.clamp(axis.length(), Math.abs(upper - lower) + 0.0001, upper + lower - 0.0001);
      axis.normalize();
      const direction = bend.clone().addScaledVector(axis, -bend.dot(axis)).normalize();
      const along = (upper ** 2 + distance ** 2 - lower ** 2) / (2 * distance);
      const offset = Math.sqrt(Math.max(upper ** 2 - along ** 2, 0));
      return start.clone().addScaledVector(axis, along).addScaledVector(direction, offset);
    }

    const limbs = [-1, 1].map(sign => {
      const boot = new T.Group();
      avatar.add(boot);
      const welt = oval(boot, sole, 0, -0.077, 0.061, 0.054, 0.013, 0.119);
      welt.scale.y = 0.017;
      oval(boot, leather, 0, -0.05, 0.074, 0.054, 0.047, 0.119);
      oval(boot, leather, 0, -0.007, 0.002, 0.048, 0.078, 0.050);
      for (let lace = 0; lace < 4; lace += 1) {
        block(boot, sole, 0, 0.019 - lace * 0.009, 0.042 + lace * 0.010, 0.039, 0.003, 0.004);
      }

      const hand = new T.Group();
      avatar.add(hand);
      const fist = oval(hand, skin, 0, -0.031, 0, 0.031, 0.043, 0.027);
      const openHand = new T.Group();
      hand.add(openHand);
      oval(openHand, skin, 0, -0.022, 0, 0.027, 0.035, 0.015);
      for (let finger = 0; finger < 4; finger += 1) {
        oval(openHand, skin, (finger - 1.5) * 0.012, -0.054, 0, 0.007, 0.024 - Math.abs(finger - 1) * 0.003, 0.010);
      }
      oval(openHand, skin, -sign * 0.025, -0.028, -0.006, 0.012, 0.021, 0.010).rotation.z = sign * 0.48;

      return {
        sign, boot, hand, fist, openHand,
        leg: flexibleLimb(trousers), arm: flexibleLimb(skin), sleeve: limb(navy, 0.062, 0.054),
        shoulder: oval(avatar, navy, 0, 0, 0, 0.062, 0.064, 0.060),
      };
    });

    function poseMember(pose) {
      avatar.position.set(pose.x, 0, pose.z);
      avatar.rotation.y = pose.yaw;
      body.position.set(pose.balance, pose.y, 0);
      body.rotation.x = pose.lean;
      head.rotation.y = pose.head;
      head.rotation.x = pose.nod;
      const rightHand = new T.Vector3();
      for (const limb of limbs) {
        const { sign, boot, hand, fist, openHand } = limb;
        const left = sign === 1;
        const lift = left ? pose.lift : pose.rightLift;
        const heel = left ? pose.width - 0.054 + pose.leftX : -0.054 + pose.rightX;
        const ankleHeight = left ? pose.leftHeel : pose.rightHeel;
        const stride = left ? pose.leftZ : pose.rightZ;
        const hip = new T.Vector3(pose.balance + sign * 0.083, 0.92 + pose.y, 0);
        const ankle = new T.Vector3(heel + lift * (hip.x - heel), 0.094 + lift * 0.412 + ankleHeight, stride + lift * 0.415);
        const knee = joint(hip, ankle, 0.415, 0.419, forward);
        bendLimb(limb.leg, hip, knee, ankle, [0.073, 0.055, 0.043]);
        boot.position.copy(ankle);
        boot.rotation.y = sign * Math.PI / 12 * (1 - lift);
        boot.rotation.x = left ? pose.leftToe : pose.rightToe;

        const behind = Math.min(pose.arms, 1);
        const atBelt = Math.max(pose.arms - 1, 0);
        const across = Math.max(0, (behind - 0.35) / 0.65);
        const shoulder = new T.Vector3(pose.balance + sign * 0.182, 1.318 + pose.y, 0.001 + pose.lean * 0.35);
        const wrist = new T.Vector3(
          pose.balance + sign * (0.201 - 0.187 * across),
          0.83 + pose.y + 0.083 * behind + 0.123 * atBelt,
          -0.019 - 0.107 * behind + (left ? 0 : -0.025 * across),
        );
        const swing = -sign * pose.swing;
        wrist.z += swing * (swing > 0 ? 0.47 : 0.27);
        wrist.y += Math.abs(swing) ** 1.6 * (swing > 0 ? 0.465 : 0.09);
        wrist.z += pose.run * 0.23;
        wrist.y += pose.run * 0.33;

        const dressing = Math.max(0, sign * pose.dress);
        const saluting = left ? 0 : pose.salute;
        const holdingFlag = pose.prop === 1 && !left;
        const holdingCane = pose.prop === 2 && left;
        let bend = new T.Vector3(sign * behind, 0, -0.8);
        wrist.lerp(new T.Vector3(pose.balance + sign * 0.667, shoulder.y, shoulder.z), dressing);
        if (saluting) {
          const target = new T.Vector3(pose.balance - 0.09, 1.10 + pose.y, 0.225);
          target.lerp(new T.Vector3(pose.balance - 0.071, 1.555 + pose.y, 0.091), Math.max(0, (saluting - 0.48) / 0.52));
          wrist.lerp(target, Math.min(saluting * 3, 1));
          bend = new T.Vector3(-0.8, -Math.max(0, 1 - saluting * 2.5), -0.05);
        }
        if (!left && pose.cap > 0) {
          const targets = [[-0.20, 0.85, -0.02], [-0.075, 1.601, 0.118], [-0.20, 0.878, 0.035], [0.110, 1.34, 0.151]];
          const capPose = pose.cap < 0.4 ? pose.cap / 0.4 : pose.cap < 1 ? 1 + (pose.cap - 0.4) / 0.6 : pose.cap + 1;
          const i = Math.floor(capPose);
          wrist.copy(new T.Vector3(...targets[i])).lerp(new T.Vector3(...targets[Math.min(i + 1, 3)]), capPose - i);
          bend = new T.Vector3(-1, -0.4, 0.15);
        }
        if (holdingFlag) {
          const grips = [[-0.22, 1.04, 0.25], [-0.22, 1.24, 0.25], [-0.09, 1.48, 0.22], [-0.27, 1.25, 0.29], [-0.27, 1.17, 0.31]];
          const i = Math.floor(pose.flag);
          const grip = new T.Vector3(...grips[i]);
          grip.lerp(new T.Vector3(...grips[Math.min(i + 1, 4)]), pose.flag - i);
          wrist.copy(grip);
          bend = new T.Vector3(-0.21, -1, -0.2);
        }
        if (holdingCane) {
          wrist.lerp(new T.Vector3(0.20 + pose.balance, 1.17 + pose.y, 0.25), 1 - pose.salute);
          bend = new T.Vector3(0.15, -1, -0.4);
        }
        const elbow = joint(shoulder, wrist, 0.255, 0.239, bend);
        const cuff = shoulder.clone().lerp(elbow, 0.61);
        connect(limb.sleeve, shoulder, cuff);
        bendLimb(limb.arm, cuff, elbow, wrist, [0.048, 0.036, 0.023]);
        limb.shoulder.position.copy(shoulder);
        hand.position.copy(wrist);
        fist.visible = behind < 0.72 && saluting < 0.2;
        openHand.visible = !fist.visible;
        const extension = wrist.clone().sub(elbow).normalize();
        hand.quaternion.setFromUnitVectors(up, extension.negate());
        hand.rotateY(sign * (1 - behind) * (1.2 - saluting * 0.58));
        if (!left) rightHand.copy(wrist);
      }
      cap.position.set(pose.balance, 1.627 + pose.y, -0.009);
      const capGrip = rightHand.clone();
      capGrip.x -= 0.05;
      capGrip.z += 0.06;
      cap.position.lerp(capGrip, T.MathUtils.clamp((pose.cap - 0.40) * 1.8, 0, 1));
      cap.rotation.set(T.MathUtils.clamp((pose.cap - 0.40) * -1.6, -1.45, 0), pose.head, pose.cap * 0.25);

      flag.visible = pose.prop === 1;
      if (flag.visible) {
        const v = pose.flag;
        const twists = [[0, 0, 0], [-0.85, 0.02, 0], [0, 0, 0], [0.54, 0.35, 0.65], [1.92, -0.63, 0.17]];
        const i = Math.floor(v);
        const angle = new T.Vector3(...twists[i]);
        angle.lerp(new T.Vector3(...twists[Math.min(i + 1, 4)]), v - i);
        flag.rotation.set(angle.x, angle.y, angle.z);
        flag.position.copy(rightHand).sub(new T.Vector3(0, 1.04, 0).applyEuler(flag.rotation));
        const bannerPoints = banner.getAttribute('position');
        for (let n = 0; n < bannerPoints.count; n += 1) {
          const x = bannerPoints.getX(n) + 0.32;
          bannerPoints.setZ(n, Math.sin(x * 13 + v * 1.5 - bannerPoints.getY(n) * 4) * x * 0.12);
        }
        bannerPoints.needsUpdate = true;
        banner.computeVertexNormals();
      }
      cane.visible = pose.prop === 2;
      cane.position.set(pose.balance + 0.197, 1.165 + pose.y, 0.006);
      cane.rotation.x = Math.PI / 2;
      shadow.position.set(pose.x + pose.balance, 0.002, pose.z);
    }

    const formation = new T.Group();
    scene.add(formation);
    const formationMembers = Array.from({ length: 12 }, (_, i) => {
      const member = new T.Group();
      formation.add(member);
      const left = shape(member, new T.CylinderGeometry(0.079, 0.061, 0.57, 8), trousers, 0.075, 0.29, 0);
      const right = shape(member, left.geometry, trousers, -0.075, 0.29, 0);
      shape(member, new T.CylinderGeometry(0.17, 0.12, 0.41, 12), i === 0 ? cuff : navy, 0, 0.73, 0, 1, 1, 0.69);
      oval(member, skin, 0, 1.017, 0.012, 0.08, 0.105, 0.083);
      oval(member, navy, 0, 1.092, 0.006, 0.091, 0.036, 0.084);
      oval(member, leather, 0, 1.081, 0.06, 0.088, 0.010, 0.067);
      return { member, left, right };
    });

    function placeCamera(view, x, z, y, halfHeight) {
      const { clientWidth: width, clientHeight: height } = stage;
      const size = renderer.getSize(new T.Vector2());
      if (size.width !== width || size.height !== height) renderer.setSize(width, height, false);
      const halfWidth = halfHeight * width / height;
      camera.left = -halfWidth;
      camera.right = halfWidth;
      camera.top = halfHeight;
      camera.bottom = -halfHeight;
      camera.position.set(view[0] + x, view[1], view[2] + z);
      camera.lookAt(x, y, z);
      camera.updateProjectionMatrix();
    }

    return {
      canvas,
      draw(pose, view) {
        avatar.visible = true;
        shadow.visible = true;
        formation.visible = false;
        const targetY = { feet: 0.36, upper: 1.36 }[view] ?? (pose.prop === 1 ? 1.22 : 0.84);
        const halfHeight = { feet: 0.48, upper: 0.50 }[view] ?? (pose.prop === 1 ? 1.43 : 0.96);
        placeCamera(positions[view], pose.x, pose.z, targetY, halfHeight);
        poseMember(pose);
        renderer.render(scene, camera);
      },
      drawFormation(key, phase) {
        avatar.visible = false;
        shadow.visible = false;
        formation.visible = true;
        const poses = motion.formation(key, phase);
        const inMotion = phase > 0.12 && phase < 0.87;
        poses.forEach((pose, i) => {
          const model = formationMembers[i];
          model.member.position.set(pose.x, 0, pose.z);
          model.member.rotation.y = pose.yaw;
          const stride = inMotion ? Math.sin(phase * 26 + i % 3) * 0.32 : 0;
          model.left.rotation.x = stride;
          model.right.rotation.x = -stride;
        });
        const x = poses.reduce((total, pose) => total + pose.x, 0) / poses.length;
        const z = poses.reduce((total, pose) => total + pose.z, 0) / poses.length;
        const width = stage.clientWidth / stage.clientHeight;
        placeCamera([0.8, 5.8, 4.0], x, z, 0.36, Math.max(1.85, 2.1 / width));
        renderer.render(scene, camera);
      },
    };
  }
})();
