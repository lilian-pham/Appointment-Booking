/* =========================================================
   Practice Health - practice patient portal (sandbox)

   Everything here is pretend. The page makes no network
   requests. Only display settings (text size and contrast)
   are saved; everything else resets on refresh.
   ========================================================= */
(function () {
  'use strict';

  /* =========================================================
     1. DOM helpers
     ========================================================= */

  /* Build an element. Strings always become text nodes, so
     typed text can never be read as HTML. */
  function h(tag, attrs, ...children) {
    const el = document.createElement(tag);
    let value;
    for (const [key, val] of Object.entries(attrs || {})) {
      if (val === null || val === undefined || val === false) continue;
      if (key === 'class') el.className = val;
      else if (key === 'value') value = val;
      else if (key.startsWith('on') && typeof val === 'function') el.addEventListener(key.slice(2), val);
      else el.setAttribute(key, val === true ? '' : String(val));
    }
    append(el, children);
    // Set value last so a <select> already has its options.
    if (value !== undefined) el.value = value;
    return el;
  }

  function append(parent, children) {
    for (const child of children.flat(Infinity)) {
      if (child === null || child === undefined || child === false) continue;
      parent.appendChild(child instanceof Node ? child : document.createTextNode(String(child)));
    }
    return parent;
  }

  const range = (n) => Array.from({ length: n }, (_, i) => i);

  /* ---------- Inline SVG icons (no icon library) ---------- */
  const SVG_NS = 'http://www.w3.org/2000/svg';
  const CIRCLE = 'M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0';
  const MIC = 'M9 5a3 3 0 0 1 6 0v6a3 3 0 0 1 -6 0zM5 11a7 7 0 0 0 14 0M12 18v3';
  const CAMERA = 'M3 7h12v10H3zM15 10l6-3v10l-6-3';
  const ICONS = {
    home: 'M3 11l9-8 9 8M5 10v10h5v-6h4v6h5V10',
    calendar: 'M4 6h16v14H4zM4 10h16M8 3v5M16 3v5',
    results: 'M9 3h6M10 3v6l-5 10a1.5 1.5 0 0 0 1.3 2h11.4a1.5 1.5 0 0 0 1.3 -2L14 9V3M7.5 15h9',
    message: 'M4 5h16v11H9l-5 4z',
    pill: 'M10.5 3.5a5 5 0 0 1 7 7l-7 7a5 5 0 0 1 -7 -7zM7 7l7 7',
    video: CAMERA,
    videoOff: CAMERA + 'M3 3l18 18',
    mic: MIC,
    micOff: MIC + 'M3 3l18 18',
    check: 'M5 12l5 5L20 7',
    circle: CIRCLE,
    checkCircle: CIRCLE + 'M8 12l3 3 5-6',
    alert: 'M12 3l10 18H2zM12 10v5M12 18v.01',
    info: CIRCLE + 'M12 11v6M12 7v.01',
    lock: 'M6 11h12v10H6zM8 11V7a4 4 0 0 1 8 0v4',
    eye: 'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM9 12a3 3 0 1 0 6 0a3 3 0 1 0 -6 0',
    eyeOff: 'M3 3l18 18M10.6 5.1A10 10 0 0 1 12 5c6 0 10 7 10 7a17 17 0 0 1 -3 3.6M6.6 6.6C3.8 8.4 2 12 2 12s4 7 10 7c1.8 0 3.4-.6 4.7-1.4M9.9 9.9a3 3 0 0 0 4.2 4.2',
    speaker: 'M4 9h4l5-4v14l-5-4H4zM16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11',
    plus: 'M12 5v14M5 12h14',
    arrowLeft: 'M19 12H5M11 6l-6 6 6 6',
    arrowRight: 'M5 12h14M13 6l6 6-6 6',
    phoneOff: 'M3 15c5-5 13-5 18 0l-2.5 3-3.5-1.5v-2.5a10 10 0 0 0 -6 0v2.5L5.5 18z',
    logout: 'M14 4h5v16h-5M10 8l-4 4 4 4M6 12h10',
    mail: 'M3 6h18v12H3zM3 6l9 7 9-7',
    bulb: 'M9 18h6M10 21h4M12 3a6 6 0 0 0 -4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0 0 12 3z',
    clock: CIRCLE + 'M12 7v5l3 2',
    mapPin: 'M12 21s-7-6.5-7-11a7 7 0 0 1 14 0c0 4.5-7 11-7 11zM10 10a2 2 0 1 0 4 0a2 2 0 1 0 -4 0',
    user: 'M8 8a4 4 0 1 0 8 0a4 4 0 1 0 -8 0M4 21c0-4 4-6 8-6s8 2 8 6',
    send: 'M3 11l18-8-8 18-2-8z',
    shield: 'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z',
    doctor: 'M8 7a4 4 0 1 0 8 0a4 4 0 1 0 -8 0M4 21c0-4 3.5-6.5 8-6.5s8 2.5 8 6.5M9 15v3a2 2 0 0 0 4 0M15 15v2.5M14 19.5a1 1 0 1 0 2 0a1 1 0 1 0 -2 0',
    syringe: 'M15 3l6 6M18 6l-9.5 9.5-3-3L15 3M5.5 12.5l6 6M3 21l3.5-3.5M8.5 9.5l2 2M11.5 6.5l2 2',
    building: 'M4 21V5h11v16M15 9h5v12M2 21h20M7 8h2M11 8h1M7 12h2M11 12h1M8 21v-4h3v4',
    help: CIRCLE + 'M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 .9-1 1.7M12 17v.01',
    close: 'M6 6l12 12M18 6L6 18',
    chat: 'M4 5h16v11H9l-5 4zM8 10h.01M12 10h.01M16 10h.01',
    image: 'M3 5h18v14H3zM3 16l5-5 4 4 3-3 6 6M15 9a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0',
  };

  function icon(name) {
    const svg = document.createElementNS(SVG_NS, 'svg');
    svg.setAttribute('class', 'icon');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('focusable', 'false');
    const path = document.createElementNS(SVG_NS, 'path');
    path.setAttribute('d', ICONS[name]);
    svg.appendChild(path);
    return svg;
  }

  /* ---------- Small UI building blocks ---------- */
  function btn(label, onclick, opts = {}) {
    const { variant = 'primary', iconName, iconAfter = false, type = 'button', attrs = {} } = opts;
    const pic = iconName ? icon(iconName) : null;
    return h('button', { type, class: `btn btn--${variant}`, onclick, ...attrs },
      iconAfter ? null : pic, label, iconAfter ? pic : null);
  }

  function linkBtn(label, path, variant = 'primary', iconName) {
    return h('a', { href: `#/${path}`, class: `btn btn--${variant}` }, iconName && icon(iconName), label);
  }

  function backLink(label, path) {
    return h('a', { href: `#/${path}`, class: 'back-link' }, icon('arrowLeft'), label);
  }

  function pageHead(title, intro) {
    return h('div', { class: 'page-head' },
      h('h1', { tabindex: '-1' }, title),
      intro && h('p', null, intro));
  }

  /* Heading for one step of a multi-step flow; gets focus on step change */
  function stepTitle(text) {
    return h('h2', { id: 'step-title', tabindex: '-1' }, text);
  }

  function stepper(current, total) {
    return h('div', { class: 'steps' },
      h('p', { class: 'steps__count' }, `Step ${current} of ${total}`),
      h('ol', { class: 'steps__bar', 'aria-hidden': 'true' },
        range(total).map((i) => h('li', {
          class: i < current - 1 ? 'is-done' : null,
          'aria-current': i === current - 1 ? 'step' : null,
        }))));
  }

  const ALERT_ICONS = { success: 'checkCircle', warning: 'alert', error: 'alert', info: 'info' };

  function alertBox(kind, title, ...body) {
    return h('div', { class: `alert alert--${kind}` },
      icon(ALERT_ICONS[kind]),
      h('div', { class: 'alert__body' }, title && h('strong', { class: 'alert__title' }, title), body));
  }

  const p = (...children) => h('p', null, children);
  const li = (...children) => h('li', null, children);

  function summaryList(pairs) {
    return h('dl', { class: 'summary' }, pairs.map(([term, def]) => [h('dt', null, term), h('dd', null, def)]));
  }

  /* ---------- Form fields with linked hints and errors ---------- */
  function makeField(opts) {
    const { id, label, hint, type = 'text', options, describedBy = [] } = opts;
    const hintId = hint ? `${id}-hint` : null;
    const error = h('p', { class: 'field-error', id: `${id}-error`, hidden: true });
    let input;
    if (type === 'textarea') {
      input = h('textarea', { id, name: id, rows: '6', value: opts.value });
    } else if (type === 'select') {
      input = h('select', { id, name: id, value: opts.value },
        options.map((o) => h('option', { value: o.value }, o.label)));
    } else {
      input = h('input', {
        id, name: id, type, value: opts.value, class: opts.inputClass,
        autocomplete: opts.autocomplete, inputmode: opts.inputmode, maxlength: opts.maxlength,
        spellcheck: opts.spellcheck, autocapitalize: opts.autocapitalize,
      });
    }

    function describe() {
      const ids = [hintId, ...describedBy, error.hidden ? null : error.id].filter(Boolean);
      if (ids.length) input.setAttribute('aria-describedby', ids.join(' '));
      else input.removeAttribute('aria-describedby');
    }

    function setError(message) {
      error.replaceChildren();
      error.hidden = !message;
      if (message) {
        append(error, [icon('alert'), h('span', null, message)]);
        input.setAttribute('aria-invalid', 'true');
      } else {
        input.removeAttribute('aria-invalid');
      }
      describe();
    }

    describe();
    const wrap = h('div', { class: 'field' },
      h('label', { for: id }, label),
      hint && h('p', { class: 'hint', id: hintId }, hint),
      opts.wrap ? opts.wrap(input) : input,
      error);
    return { wrap, input, setError };
  }

  /* Show/hide button for a password box. It can also control extra boxes by id. */
  function withShowHide(input, alsoIds = []) {
    const toggle = h('button', {
      type: 'button', class: 'btn btn--secondary', 'aria-controls': [input.id, ...alsoIds].join(' '),
    });
    function paint() {
      const shown = input.type === 'text';
      toggle.replaceChildren(icon(shown ? 'eyeOff' : 'eye'), shown ? 'Hide password' : 'Show password');
    }
    toggle.addEventListener('click', () => {
      const nextType = input.type === 'password' ? 'text' : 'password';
      input.type = nextType;
      alsoIds.forEach((other) => {
        const el = document.getElementById(other);
        if (el) el.type = nextType;
      });
      paint();
    });
    paint();
    return h('div', { class: 'password-wrap' }, input, toggle);
  }

  /* Large radio choices. Taken options are disabled and say "Taken" in words. */
  function radioChoice(name, option, selected) {
    return h('label', { class: option.disabled ? 'choice is-taken' : 'choice' },
      h('input', {
        type: 'radio', name, value: option.value,
        checked: option.value === selected, disabled: option.disabled,
      }),
      h('span', { class: 'choice__text' },
        h('strong', { class: 'choice__time' }, option.label),
        option.detail && h('span', { class: 'choice__detail' }, option.detail),
        option.disabled && h('span', { class: 'tag' }, 'Taken')));
  }

  /* Bigger app-style choice: icon circle, title, chips and a short note.
     Still a real radio button inside, so keyboards and screen readers work. */
  function optionCard(name, option, selected) {
    return h('label', { class: 'choice choice--card' },
      h('input', { type: 'radio', name, value: option.value, checked: option.value === selected }),
      h('span', { class: 'choice__icon', 'aria-hidden': 'true' }, icon(option.icon)),
      h('span', { class: 'choice__text' },
        h('strong', { class: 'choice__title' }, option.label),
        h('span', { class: 'chips' },
          option.chip && h('span', { class: 'chip' }, option.chip),
          option.available && h('span', { class: 'chip chip--available' }, option.available)),
        option.detail && h('span', { class: 'choice__detail' }, option.detail)),
      h('span', { class: 'choice__picked', 'aria-hidden': 'true' }, icon('check'), 'Picked'));
  }

  function cardFieldset(name, legend, options, selected, errorEl) {
    return h('fieldset', null,
      h('legend', null, legend),
      h('div', { class: 'choices choices--cards' }, options.map((o) => optionCard(name, o, selected))),
      errorEl);
  }

  /* Photo viewer for a clinic: one big picture and small buttons to switch */
  function clinicPhotos(place, { compact = false } = {}) {
    const big = h('img', { class: 'gallery__img', src: place.photos[0].src, alt: place.photos[0].alt, width: 640, height: 400 });
    const caption = h('p', { class: 'gallery__caption' }, place.photos[0].label);
    const thumbs = place.photos.length > 1 && h('div', { class: 'gallery__thumbs', role: 'group', 'aria-label': `More photos of ${place.label}` },
      place.photos.map((photo, i) => h('button', {
        type: 'button', class: 'gallery__thumb', 'aria-pressed': i === 0 ? 'true' : 'false',
        onclick: (e) => {
          big.src = photo.src;
          big.alt = photo.alt;
          caption.textContent = photo.label;
          e.currentTarget.parentNode.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b === e.currentTarget)));
        },
      },
      h('img', { src: photo.src, alt: '', width: 96, height: 60 }),
      h('span', null, photo.label))));

    return h('section', { class: compact ? 'gallery gallery--compact' : 'gallery', 'aria-label': `Photos of ${place.label}` },
      h('div', { class: 'gallery__frame' }, big, caption),
      h('div', { class: 'gallery__side' },
        h('h3', { class: 'gallery__title' }, icon('image'), compact ? place.label : `What ${place.label} looks like`),
        h('ul', { class: 'meta' },
          li(icon(place.value === 'video' ? 'video' : 'mapPin'), place.detail),
          li(icon('clock'), place.hours)),
        thumbs,
        !compact && place.value !== 'video' && h('p', { class: 'gallery__note' }, 'Look for this building and sign when you arrive. Pretend pictures for practice.')));
  }

  function groupError(id) {
    return h('p', { class: 'field-error', id, hidden: true });
  }

  function radioFieldset(name, legend, options, selected, errorEl) {
    return h('fieldset', null,
      h('legend', null, legend),
      h('div', { class: 'choices' }, options.map((o) => radioChoice(name, o, selected))),
      errorEl);
  }

  function showGroupError(name, errorEl, message) {
    errorEl.replaceChildren(icon('alert'), h('span', null, message));
    errorEl.hidden = false;
    const radios = Array.from(main.querySelectorAll(`input[name="${name}"]`));
    radios.forEach((r) => r.setAttribute('aria-describedby', errorEl.id));
    const first = radios.find((r) => !r.disabled);
    if (first) first.focus();
  }

  function clearGroupError(name, errorEl) {
    errorEl.hidden = true;
    main.querySelectorAll(`input[name="${name}"]`).forEach((r) => r.removeAttribute('aria-describedby'));
  }

  /* ---------- Pop-up messages (toasts) ---------- */
  function toast(text, iconName = 'checkCircle') {
    const node = h('div', { class: 'toast' }, icon(iconName), h('span', null, text));
    toastRegion.appendChild(node);
    while (toastRegion.children.length > 3) toastRegion.firstElementChild.remove();
    setTimeout(() => node.remove(), 6500);
  }

  /* ---------- Dates ---------- */
  function dayOffset(days, hour = 9, minute = 0) {
    const d = new Date();
    d.setDate(d.getDate() + days);
    d.setHours(hour, minute, 0, 0);
    return d;
  }

  function nextWeekdays(count, startOffset) {
    const out = [];
    for (let n = startOffset; out.length < count; n += 1) {
      const d = dayOffset(n);
      if (d.getDay() !== 0 && d.getDay() !== 6) out.push(d);
    }
    return out;
  }

  const longDate = (d) => d.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });
  const shortDate = (d) => d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  const timeOf = (d) => d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });

  /* ---------- Random practice codes ---------- */
  function randomCode() {
    const nums = new Uint32Array(6);
    crypto.getRandomValues(nums);
    return Array.from(nums, (n) => n % 10).join('');
  }

  /* =========================================================
     2. Display settings (the only thing saved)
     ========================================================= */
  const SETTINGS_KEY = 'practicePortal.settings';
  const TEXT_SIZES = ['normal', 'large', 'xlarge'];

  function loadSettings() {
    const defaults = { textSize: 'normal', highContrast: false };
    try {
      const saved = JSON.parse(localStorage.getItem(SETTINGS_KEY) || '{}');
      return {
        textSize: TEXT_SIZES.includes(saved.textSize) ? saved.textSize : defaults.textSize,
        highContrast: saved.highContrast === true,
      };
    } catch (err) {
      return defaults;
    }
  }

  function saveSettings() {
    try {
      localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
    } catch (err) {
      // Some browsers block storage for local files; settings then last until refresh.
    }
  }

  function applySettings() {
    const root = document.documentElement;
    root.classList.toggle('text-large', settings.textSize === 'large');
    root.classList.toggle('text-xlarge', settings.textSize === 'xlarge');
    root.classList.toggle('hc', settings.highContrast);
    document.querySelectorAll('[data-size]').forEach((b) => {
      b.setAttribute('aria-pressed', String(b.dataset.size === settings.textSize));
    });
    contrastButton.setAttribute('aria-pressed', String(settings.highContrast));
  }

  /* =========================================================
     3. Pretend data and session state
     ========================================================= */
  const DOCTOR = 'Dr. Sam Rivera';
  const PATIENT = 'Pat Sample';
  const PRACTICE_LOGIN = { username: 'practice', password: 'Health123' };

  const TASKS = [
    { id: 'login', label: 'Log in' },
    { id: 'result', label: 'Read a test result' },
    { id: 'book', label: 'Book an appointment' },
    { id: 'message', label: 'Send a message to your doctor' },
    { id: 'refill', label: 'Request a refill' },
    { id: 'video', label: 'Join a video visit' },
    { id: 'logout', label: 'Log out safely' },
  ];

  const REASONS = [
    { value: 'checkup', label: 'Yearly check-up', detail: 'A regular visit to check on your health.', icon: 'doctor', chip: 'In-Clinic or Video', available: 'Available tomorrow' },
    { value: 'new', label: 'New health concern', detail: 'Something new is bothering you.', icon: 'alert', chip: 'In-Clinic or Video', available: 'Available tomorrow' },
    { value: 'followup', label: 'Follow-up visit', detail: 'Your doctor asked you to come back.', icon: 'calendar', chip: 'In-Clinic or Video' },
    { value: 'shot', label: 'Flu shot', detail: 'A quick visit for a shot.', icon: 'syringe', chip: 'In-Clinic', available: 'Available tomorrow' },
  ];

  /* Each place has pretend photos (drawings in the images folder) that
     show up when a learner picks it, so they know what to look for. */
  const LOCATIONS = [
    {
      value: 'main', label: 'Main Street Clinic', detail: '100 Main Street (pretend address)',
      icon: 'building', chip: 'In-Clinic', available: 'Available tomorrow',
      hours: 'Mon to Fri 9:30 am to 6:30 pm, Sat 9:30 am to 5:00 pm',
      photos: [
        { src: 'images/main-outside.svg', label: 'Outside', alt: 'Main Street Clinic from the street: a two-storey building with a blue sign over glass front doors.' },
        { src: 'images/main-reception.svg', label: 'Front desk', alt: 'The check-in desk inside Main Street Clinic, with a staff member behind it.' },
        { src: 'images/main-waiting.svg', label: 'Waiting room', alt: 'The waiting room at Main Street Clinic: a row of blue chairs and a "Now serving" screen.' },
      ],
    },
    {
      value: 'river', label: 'Riverside Clinic', detail: '45 River Road (pretend address)',
      icon: 'building', chip: 'In-Clinic',
      hours: 'Mon to Fri 9:00 am to 5:00 pm',
      photos: [
        { src: 'images/river-outside.svg', label: 'Outside', alt: 'Riverside Clinic from the street: a two-storey building with a green sign over glass front doors.' },
        { src: 'images/river-reception.svg', label: 'Front desk', alt: 'The check-in desk inside Riverside Clinic, with a staff member behind it.' },
        { src: 'images/river-waiting.svg', label: 'Waiting room', alt: 'The waiting room at Riverside Clinic: a row of green chairs and a "Now serving" screen.' },
      ],
    },
    {
      value: 'video', label: 'Video visit', detail: 'From home, on a computer or tablet',
      icon: 'video', chip: 'Video', available: 'Available tomorrow',
      hours: 'No travel needed. Join from the Video Visit page.',
      photos: [
        { src: 'images/video-home.svg', label: 'At home', alt: 'A laptop on a table at home, showing the doctor on screen.' },
      ],
    },
  ];

  const SLOT_TIMES = [[9, 0], [10, 30], [13, 0], [15, 30]];
  const TAKEN_SLOTS = [[0, 2], [1], [0, 3]];

  const PHARMACIES = [
    { value: 'corner', label: 'Corner Pharmacy', detail: '12 Elm Street (pretend address)' },
    { value: 'clinic', label: 'Practice Health Pharmacy', detail: 'Inside Main Street Clinic' },
    { value: 'mail', label: 'Mail order', detail: 'Sent to your home in 5 to 7 days' },
  ];

  const TOPICS = [
    { value: '', label: 'Choose a topic' },
    { value: 'results', label: 'A test result' },
    { value: 'medicine', label: 'A medicine or refill' },
    { value: 'appointment', label: 'An appointment' },
    { value: 'other', label: 'Something else' },
  ];

  const CAPTIONS = [
    `${DOCTOR}: Hello Pat. Can you see and hear me?`,
    `${DOCTOR}: Great. This is a practice video visit.`,
    `${DOCTOR}: If there is noise at home, you can press Mute.`,
    `${DOCTOR}: You can stop your camera at any time.`,
    `${DOCTOR}: When we are done, press End call.`,
    `${DOCTOR}: You are doing a great job practicing.`,
  ];

  const NORMAL_RANGE_TERM = ['Normal range', 'The values the lab expects for most people. Your care team will tell you what your numbers mean for you.'];

  function freshVideo() {
    return { step: 'checkin', muted: false, cameraOff: false, caption: 0 };
  }

  /* All pretend data lives here so "Start over" can reset everything. */
  function freshState() {
    return {
      loggedIn: false,
      pendingCode: null,
      loginFails: 0,
      tasks: Object.fromEntries(TASKS.map((t) => [t.id, false])),
      flash: null,
      nextId: 100,
      msgTab: 'inbox',
      booking: null,
      refillFlow: null,
      forgot: { step: 1 },
      video: freshVideo(),

      appointments: [
        {
          id: 'a1', type: 'Video visit', reason: 'Follow-up visit', provider: DOCTOR,
          location: 'Video visit from home', when: atTime(nextWeekdays(1, 3)[0], 10, 30), video: true,
        },
        {
          id: 'a2', type: 'Yearly check-up', reason: 'Yearly check-up', provider: DOCTOR,
          location: 'Main Street Clinic, 100 Main Street (pretend address)',
          when: atTime(nextWeekdays(1, 16)[0], 9, 0), video: false,
        },
      ],

      results: [
        {
          id: 'chol', name: 'Cholesterol panel', date: dayOffset(-6),
          rows: [
            { test: 'Total cholesterol', value: '182 mg/dL', range: 'Less than 200 mg/dL', flag: 'Normal' },
            { test: 'LDL ("bad") cholesterol', value: '138 mg/dL', range: 'Less than 100 mg/dL', flag: 'High' },
            { test: 'HDL ("good") cholesterol', value: '52 mg/dL', range: '40 mg/dL or more', flag: 'Normal' },
            { test: 'Triglycerides', value: '120 mg/dL', range: 'Less than 150 mg/dL', flag: 'Normal' },
          ],
          glossary: [
            ['Cholesterol', 'A waxy, fat-like substance in your blood. Your body makes and uses it.'],
            ['LDL', 'One kind of cholesterol. People often call it "bad" cholesterol.'],
            ['HDL', 'Another kind of cholesterol. People often call it "good" cholesterol.'],
            ['Triglycerides', 'A type of fat in your blood.'],
            ['mg/dL', 'Milligrams per deciliter. A way to measure how much of something is in your blood.'],
            ['Flag', 'A word that shows a value is outside the normal range. "High" means above the range.'],
            NORMAL_RANGE_TERM,
          ],
          questions: [
            'What does my LDL number mean for me?',
            'Do I need to do anything about it?',
            'When should I have this test again?',
            'Do I need any other tests?',
          ],
        },
        {
          id: 'a1c', name: 'A1C test', date: dayOffset(-6),
          rows: [
            { test: 'Hemoglobin A1C', value: '5.4 %', range: 'Less than 5.7 %', flag: 'Normal' },
          ],
          glossary: [
            ['A1C', 'A blood test that shows your average blood sugar over the past 2 to 3 months.'],
            ['Hemoglobin', 'A part of your red blood cells that carries oxygen.'],
            ['%', 'Percent. Here it shows how much of your hemoglobin has sugar stuck to it.'],
            NORMAL_RANGE_TERM,
          ],
          questions: [
            'What does my A1C number mean for me?',
            'How often should I get this test?',
            'Is there anything I should keep doing or change?',
          ],
        },
        {
          id: 'cbc', name: 'Complete blood count (CBC)', date: dayOffset(-20),
          rows: [
            { test: 'White blood cells', value: '6.8 thousand per µL', range: '4.5 to 11.0 thousand per µL', flag: 'Normal' },
            { test: 'Red blood cells', value: '4.7 million per µL', range: '4.2 to 5.9 million per µL', flag: 'Normal' },
            { test: 'Hemoglobin', value: '14.1 g/dL', range: '12.0 to 17.5 g/dL', flag: 'Normal' },
            { test: 'Platelets', value: '250 thousand per µL', range: '150 to 400 thousand per µL', flag: 'Normal' },
          ],
          glossary: [
            ['Complete blood count', 'A test that counts the different kinds of cells in your blood.'],
            ['White blood cells', 'Cells that help your body fight germs.'],
            ['Red blood cells', 'Cells that carry oxygen around your body.'],
            ['Platelets', 'Tiny cells that help your blood clot when you get a cut.'],
            ['µL', 'Microliter. A very tiny amount of liquid.'],
            ['g/dL', 'Grams per deciliter. A way to measure how much of something is in your blood.'],
            NORMAL_RANGE_TERM,
          ],
          questions: [
            'What do these numbers mean for me?',
            'Why did I have this test?',
            'When should I have it again?',
          ],
        },
      ],

      messages: [
        {
          id: 'm1', box: 'inbox', from: DOCTOR, to: PATIENT, topic: 'appointment', unread: true,
          subject: 'Your yearly check-up is coming up', date: dayOffset(-1, 15, 20),
          body: `Hello Pat,\n\nThis is a practice message. Your yearly check-up is coming up soon.\n\nPlease bring a list of the medicines you take.\n\n- ${DOCTOR} (pretend)`,
        },
        {
          id: 'm2', box: 'inbox', from: 'Practice Health Front Desk', to: PATIENT, topic: 'other', unread: false,
          subject: 'Welcome to your practice portal', date: dayOffset(-9, 10, 5),
          body: 'Hello Pat,\n\nWelcome! This portal is for practice. Nothing here is real.\n\nYou can read test results, book visits, and send messages.\n\n- Practice Health Front Desk (pretend)',
        },
        {
          id: 's1', box: 'sent', from: `${PATIENT} (you)`, to: DOCTOR, topic: 'appointment', unread: false,
          subject: 'Question about my visit time', date: dayOffset(-14, 9, 45),
          body: 'Hello Dr. Rivera,\n\nCan I come in the morning for my next visit?\n\nThank you,\nPat',
        },
      ],

      medicines: [
        {
          id: 'pretendopril', name: 'Pretendopril 10 mg tablet', refillsLeft: 2, request: null,
          directions: 'Take 1 tablet once a day. (Pretend directions.)',
          prescriber: DOCTOR, lastFilled: dayOffset(-25),
        },
        {
          id: 'samplemin', name: 'Samplemin 500 mg tablet', refillsLeft: 0, request: null,
          directions: 'Take 1 tablet two times a day with food. (Pretend directions.)',
          prescriber: DOCTOR, lastFilled: dayOffset(-28),
        },
      ],
    };
  }

  function atTime(day, hour, minute) {
    const d = new Date(day);
    d.setHours(hour, minute, 0, 0);
    return d;
  }

  function newId(prefix) {
    state.nextId += 1;
    return `${prefix}${state.nextId}`;
  }

  const unreadCount = () => state.messages.filter((m) => m.box === 'inbox' && m.unread).length;

  const upcoming = () => state.appointments
    .filter((a) => a.when > new Date())
    .sort((a, b) => a.when - b.when);

  function takeFlash() {
    const f = state.flash;
    state.flash = null;
    return f ? alertBox(f.kind, f.title, p(f.text)) : null;
  }

  /* =========================================================
     4. Timers
     Page timers stop on every page change. Session timers
     (the pretend message reply) keep going until log out or
     Start over.
     ========================================================= */
  let pageTimers = [];
  let sessionTimers = [];

  function pageTimeout(fn, ms) {
    pageTimers.push({ id: setTimeout(fn, ms), repeat: false });
  }

  function pageInterval(fn, ms) {
    pageTimers.push({ id: setInterval(fn, ms), repeat: true });
  }

  function clearPageTimers() {
    pageTimers.forEach((t) => (t.repeat ? clearInterval(t.id) : clearTimeout(t.id)));
    pageTimers = [];
  }

  function sessionTimeout(fn, ms) {
    sessionTimers.push(setTimeout(fn, ms));
  }

  function clearSessionTimers() {
    sessionTimers.forEach(clearTimeout);
    sessionTimers = [];
  }

  const reduceMotion = window.matchMedia
    ? window.matchMedia('(prefers-reduced-motion: reduce)')
    : { matches: false };

  /* =========================================================
     5. Read aloud (built-in speechSynthesis only)
     ========================================================= */
  const canSpeak = 'speechSynthesis' in window && typeof window.SpeechSynthesisUtterance === 'function';

  function speak(text) {
    if (!canSpeak) return;
    window.speechSynthesis.cancel();
    const utterance = new window.SpeechSynthesisUtterance(text);
    // Prefer a voice built into the device so nothing is sent online.
    const voice = window.speechSynthesis.getVoices().find((v) => v.localService && v.lang.startsWith('en'));
    if (voice) utterance.voice = voice;
    utterance.lang = 'en-US';
    utterance.rate = 0.9;
    window.speechSynthesis.speak(utterance);
  }

  function stopSpeaking() {
    if (canSpeak) window.speechSynthesis.cancel();
  }

  /* =========================================================
     6. Practice Guide panel and task checklist
     ========================================================= */
  const TIPS = {
    login: 'Type your username and password. The Practice login card shows what to type. Then press Log in.',
    verify: 'Look at the pretend phone. Find the 6-number code in the text message. Type it in the box. Then press Check code.',
    forgot: 'Forgot your password? You can make a new one. Do one step at a time.',
    'logged-out': 'You logged out. This keeps your health information private, even on a shared computer.',
    home: 'This is your home page. Pick a card to go to that part of the portal. The menu goes to the same places.',
    appointments: 'Here you can see your visits. Press Book new appointment to make a new one.',
    book: 'Answer one question at a time. You can press Back if you change your mind.',
    results: 'Pick a test to see your results. Your care team will explain what they mean.',
    result: 'Look at the Flag column. It shows if a value is outside the normal range. Ask your care team what it means for you.',
    messages: 'Messages are like email with your care team. New messages say New. Press a message to read it.',
    message: 'Read the message. If you want to answer, press Reply.',
    compose: 'Pick a topic, write a short subject, then write your question. Messages are not for emergencies.',
    medicines: 'See your medicines here. Ask for a refill before you run out.',
    refill: 'Choose where you want to pick up your medicine. Then check and confirm.',
    video: 'A video visit is a doctor visit on your screen. Follow the steps one at a time.',
  };

  function renderGuide() {
    const tip = TIPS[current.name] || TIPS.home;
    const done = TASKS.filter((t) => state.tasks[t.id]).length;
    const fill = h('div', { class: 'progress__fill' });
    fill.style.width = `${Math.round((done / TASKS.length) * 100)}%`;

    guide.replaceChildren(
      h('h2', { class: 'guide__title', id: 'guide-title' }, icon('bulb'), 'Practice Guide'),
      h('section', { class: 'guide__section', 'aria-labelledby': 'tip-title' },
        h('h3', { id: 'tip-title' }, 'Tip for this page'),
        h('p', { class: 'guide__tip' }, tip),
        canSpeak
          ? btn('Read tip aloud', () => speak(tip), { variant: 'guide', iconName: 'speaker' })
          : h('p', { class: 'guide__note' }, 'This browser cannot read tips aloud.')),
      h('section', { class: 'guide__section', 'aria-labelledby': 'tasks-title' },
        h('h3', { id: 'tasks-title' }, 'Practice tasks'),
        h('p', { class: 'progress-text' }, `${done} of ${TASKS.length} done`),
        h('div', { class: 'progress', 'aria-hidden': 'true' }, fill),
        h('ol', { class: 'tasks' }, TASKS.map((t) => {
          const isDone = state.tasks[t.id];
          return h('li', { class: isDone ? 'is-done' : null },
            icon(isDone ? 'checkCircle' : 'circle'),
            h('span', { class: 'task__label' }, t.label),
            isDone
              ? h('span', { class: 'task__done' }, 'Done')
              : h('span', { class: 'sr-only' }, '(not done yet)'));
        }))));
  }

  /* Tick a task once and celebrate with a pop-up */
  function completeTask(id) {
    if (state.tasks[id]) return;
    state.tasks[id] = true;
    const task = TASKS.find((t) => t.id === id);
    const done = TASKS.filter((t) => state.tasks[t.id]).length;
    renderGuide();
    toast(done === TASKS.length
      ? `Wonderful! You finished all ${TASKS.length} practice tasks.`
      : `Nice work! You finished "${task.label}". ${done} of ${TASKS.length} done.`);
  }

  /* =========================================================
     7. Header and left menu
     ========================================================= */
  const NAV = [
    { route: 'home', label: 'Home', icon: 'home' },
    { route: 'appointments', label: 'Appoint\u00ADments', icon: 'calendar' },
    { route: 'results', label: 'Test Results', icon: 'results' },
    { route: 'messages', label: 'Messages', icon: 'message', badge: true },
    { route: 'medicines', label: 'Medicines', icon: 'pill' },
    { route: 'video', label: 'Video Visit', icon: 'video' },
  ];

  function renderChrome(route) {
    userArea.replaceChildren();
    if (state.loggedIn) {
      append(userArea, [
        h('span', { class: 'avatar', 'aria-hidden': 'true' }, 'PS'),
        h('span', { class: 'user-area__name' }, PATIENT),
        btn('Log out', logout, { variant: 'secondary', iconName: 'logout' }),
      ]);
    }

    nav.hidden = !state.loggedIn;
    layout.classList.toggle('no-nav', !state.loggedIn);
    nav.replaceChildren();
    if (state.loggedIn) {
      nav.appendChild(h('ul', null, NAV.map((item) => h('li', null,
        h('a', {
          href: `#/${item.route}`, class: 'nav-link',
          'aria-current': route.nav === item.route ? 'page' : null,
        },
        icon(item.icon),
        h('span', null, item.label),
        item.badge && h('span', { class: 'badge', id: 'unread-badge' }))))));
      updateBadge();
    }
  }

  function updateBadge() {
    const badge = document.getElementById('unread-badge');
    if (!badge) return;
    const count = unreadCount();
    badge.hidden = count === 0;
    badge.replaceChildren(String(count),
      h('span', { class: 'sr-only' }, count === 1 ? ' unread message' : ' unread messages'));
  }

  /* =========================================================
     8. Router (#/page/param) and focus handling
     ========================================================= */
  const ROUTES = {
    login: { title: 'Log in', view: viewLogin, access: 'guest' },
    verify: { title: 'Two-step check', view: viewVerify, access: 'guest' },
    forgot: { title: 'Forgot password', view: viewForgot, access: 'guest' },
    'logged-out': { title: 'Logged out', view: viewLoggedOut, access: 'guest' },
    home: { title: 'Home', view: viewHome, access: 'user', nav: 'home' },
    appointments: { title: 'Appointments', view: viewAppointments, access: 'user', nav: 'appointments' },
    book: { title: 'Book an appointment', view: viewBook, access: 'user', nav: 'appointments' },
    results: { title: 'Test results', view: viewResults, access: 'user', nav: 'results' },
    result: { title: 'Test result', view: viewResult, access: 'user', nav: 'results' },
    messages: { title: 'Messages', view: viewMessages, access: 'user', nav: 'messages' },
    message: { title: 'Read message', view: viewMessage, access: 'user', nav: 'messages' },
    compose: { title: 'Write a message', view: viewCompose, access: 'user', nav: 'messages' },
    medicines: { title: 'Medicines', view: viewMedicines, access: 'user', nav: 'medicines' },
    refill: { title: 'Refill request', view: viewRefill, access: 'user', nav: 'medicines' },
    video: { title: 'Video visit', view: viewVideo, access: 'user', nav: 'video' },
  };

  let current = { name: null, param: null };
  let pageHooks = {};
  let firstRender = true;

  function parseHash() {
    const parts = location.hash.replace(/^#\/?/, '').split('/');
    return { name: parts[0] || '', param: parts[1] ? decodeURIComponent(parts[1]) : null };
  }

  function go(path) {
    const hash = `#/${path}`;
    if (location.hash === hash) render();
    else location.hash = hash;
  }

  function redirect(path) {
    location.replace(`#/${path}`);
  }

  function render() {
    const { name, param } = parseHash();
    const route = ROUTES[name];
    if (!route) return redirect(state.loggedIn ? 'home' : 'login');
    if (route.access === 'user' && !state.loggedIn) return redirect('login');
    if (route.access === 'guest' && state.loggedIn) return redirect('home');
    current = { name, param };
    renderMain();
    return undefined;
  }

  /* Build the main area for the current page, then move focus to its heading */
  function renderMain(focusSelector) {
    const route = ROUTES[current.name];
    clearPageTimers();
    pageHooks = {};
    stopSpeaking();
    const content = route.view(current.param);
    if (content === null) return;

    main.replaceChildren();
    append(main, [content]);
    document.title = `${route.title} - Practice Health (practice only)`;
    renderChrome(route);
    renderGuide();

    if (firstRender) {
      firstRender = false;
      return;
    }
    const target = main.querySelector('[data-autofocus]')
      || (focusSelector && main.querySelector(focusSelector))
      || main.querySelector('h1');
    window.scrollTo(0, 0);
    if (target) target.focus();
  }

  /* Re-draw the same page for the next step of a flow */
  function refresh(focusSelector = '#step-title') {
    renderMain(focusSelector);
  }

  /* =========================================================
     9. Session actions: log out and Start over
     ========================================================= */
  function logout() {
    clearSessionTimers();
    state.loggedIn = false;
    state.pendingCode = null;
    state.booking = null;
    state.refillFlow = null;
    state.forgot = { step: 1 };
    state.video = freshVideo();
    state.msgTab = 'inbox';
    completeTask('logout');
    go('logged-out');
  }

  function startOver() {
    const ok = window.confirm('Start over? This clears all your practice progress. Your text size and contrast choices will stay.');
    if (!ok) return;
    clearPageTimers();
    clearSessionTimers();
    stopSpeaking();
    toastRegion.replaceChildren();
    resetHelp();
    state = freshState();
    go('login');
    toast('Everything is reset. You can start again.', 'info');
  }

  /* =========================================================
     10. Page: Log in
     ========================================================= */
  function viewLogin() {
    const user = makeField({
      id: 'login-user', label: 'Username', autocomplete: 'username',
      autocapitalize: 'none', spellcheck: 'false',
    });
    const pass = makeField({
      id: 'login-pass', label: 'Password', type: 'password', autocomplete: 'current-password',
      wrap: (input) => withShowHide(input),
    });
    const lockoutArea = h('div', { 'aria-live': 'polite' }, state.loginFails >= 3 ? lockoutTip() : null);

    function onSubmit(e) {
      e.preventDefault();
      const username = user.input.value.trim();
      const password = pass.input.value;
      user.setError(username ? null : 'Please type your username.');
      pass.setError(password ? null : 'Please type your password.');
      if (!username) return user.input.focus();
      if (!password) return pass.input.focus();

      if (username.toLowerCase() !== PRACTICE_LOGIN.username || password !== PRACTICE_LOGIN.password) {
        state.loginFails += 1;
        pass.setError('That username or password is not right. Check the Practice login card. Capital letters matter.');
        pass.input.value = '';
        pass.input.focus();
        if (state.loginFails >= 3 && !lockoutArea.firstChild) lockoutArea.appendChild(lockoutTip());
        return undefined;
      }

      state.loginFails = 0;
      state.pendingCode = randomCode();
      go('verify');
      return undefined;
    }

    const hintCard = alertBox('info', 'Practice login',
      p('Use these pretend details:'),
      h('dl', null,
        h('dt', null, 'Username'), h('dd', null, PRACTICE_LOGIN.username),
        h('dt', null, 'Password'), h('dd', null, PRACTICE_LOGIN.password)));
    hintCard.classList.add('hint-card');

    return [
      pageHead('Log in', 'Welcome to your practice patient portal.'),
      h('div', { class: 'auth-grid' },
        h('div', { class: 'card' },
          h('form', { novalidate: true, onsubmit: onSubmit },
            user.wrap,
            pass.wrap,
            h('div', { class: 'btn-row' }, btn('Log in', null, { type: 'submit', iconName: 'lock' }))),
          p(h('a', { href: '#/forgot' }, 'Forgot your password?'))),
        h('div', null, hintCard, lockoutArea)),
    ];
  }

  function lockoutTip() {
    return alertBox('warning', 'What is account lockout?',
      p('In a real portal, too many wrong tries can lock your account for a while. This stops strangers from guessing your password.'),
      p('If it happens, wait a little, use "Forgot your password?", or call your clinic for help.'),
      p('This practice portal will not lock you out. Keep trying!'));
  }

  /* =========================================================
     11. Page: Two-step verification (pretend phone)
     ========================================================= */
  function viewVerify() {
    if (!state.pendingCode) {
      redirect('login');
      return null;
    }

    const screen = h('div', { class: 'phone__screen', 'aria-live': 'polite' });
    const resendNote = h('p', { class: 'muted', role: 'status' });
    const code = makeField({
      id: 'code', label: 'Enter the 6-number code', hint: 'Look at the text message on the pretend phone.',
      inputmode: 'numeric', autocomplete: 'one-time-code', maxlength: '6', inputClass: 'code-input',
    });

    function sendText() {
      screen.replaceChildren(h('p', { class: 'phone__waiting' }, 'Waiting for a text message...'));
      const sent = state.pendingCode;
      pageTimeout(() => {
        screen.replaceChildren(h('div', { class: 'sms' },
          'Practice Health: Your practice code is',
          h('span', { class: 'sms__code', 'aria-hidden': 'true' }, sent),
          h('span', { class: 'sr-only' }, ` ${sent.split('').join(' ')}. `),
          'Never share this code with anyone.',
          h('span', { class: 'sms__time' }, 'Just now')));
      }, 1500);
    }

    function onSubmit(e) {
      e.preventDefault();
      const typed = code.input.value.replace(/\s/g, '');
      if (!/^\d{6}$/.test(typed)) {
        code.setError('The code has 6 numbers. Please type all 6.');
        code.input.focus();
        return;
      }
      if (typed !== state.pendingCode) {
        code.setError('That code does not match. Use the newest text message on the phone.');
        code.input.focus();
        return;
      }
      state.loggedIn = true;
      state.pendingCode = null;
      completeTask('login');
      state.flash = { kind: 'success', title: 'You are logged in', text: 'Great job! Try the next task in the Practice Guide.' };
      go('home');
    }

    function resend() {
      state.pendingCode = randomCode();
      code.input.value = '';
      code.setError(null);
      resendNote.textContent = 'We sent a new code. The old code will not work now.';
      sendText();
    }

    sendText();

    return [
      pageHead('Check your phone', 'For extra safety, we sent a code to your phone ending in 0000. This phone is pretend.'),
      h('div', { class: 'auth-grid' },
        h('div', { class: 'card' },
          h('form', { novalidate: true, onsubmit: onSubmit },
            code.wrap,
            h('div', { class: 'btn-row' },
              btn('Check code', null, { type: 'submit', iconName: 'check' }),
              btn('Resend code', resend, { variant: 'secondary' }))),
          resendNote,
          alertBox('info', 'Why two steps?',
            p('The code proves it is really you, even if someone else knows your password.')),
          p(h('a', { href: '#/login' }, 'Back to log in'))),
        h('div', { class: 'phone', role: 'group', 'aria-label': 'Pretend phone' },
          h('p', { class: 'phone__app', 'aria-hidden': 'true' }, 'Messages'),
          screen)),
    ];
  }

  /* =========================================================
     12. Page: Forgot password (3 steps)
     ========================================================= */
  const PASSWORD_RULES = [
    { label: 'At least 8 characters', test: (v) => v.length >= 8 },
    { label: 'A capital letter (A to Z)', test: (v) => /[A-Z]/.test(v) },
    { label: 'A small letter (a to z)', test: (v) => /[a-z]/.test(v) },
    { label: 'A number (0 to 9)', test: (v) => /\d/.test(v) },
  ];

  function viewForgot() {
    const f = state.forgot;
    const head = pageHead('Reset your password', 'Follow the steps to make a new password. This is practice only.');

    if (f.step === 'done') {
      return [
        head,
        alertBox('success', 'Your new password is saved',
          p('This is pretend. For practice, keep using the password Health123 to log in.')),
        h('div', { class: 'btn-row' }, btn('Back to log in', () => {
          state.forgot = { step: 1 };
          go('login');
        })),
      ];
    }

    if (f.step === 1) {
      const user = makeField({
        id: 'forgot-user', label: 'Your username', hint: 'For practice, type: practice',
        autocomplete: 'username', autocapitalize: 'none', spellcheck: 'false',
      });
      const onSubmit = (e) => {
        e.preventDefault();
        if (!user.input.value.trim()) {
          user.setError('Please type your username.');
          user.input.focus();
          return;
        }
        f.step = 2;
        refresh();
      };
      return [
        head,
        h('form', { class: 'card', novalidate: true, onsubmit: onSubmit },
          stepper(1, 3),
          stepTitle('Type your username'),
          user.wrap,
          h('div', { class: 'btn-row' },
            btn('Continue', null, { type: 'submit', iconName: 'arrowRight', iconAfter: true }),
            linkBtn('Cancel', 'login', 'plain'))),
      ];
    }

    if (f.step === 2) {
      const inbox = h('div', { 'aria-live': 'polite' }, h('p', { class: 'muted' }, 'Checking your pretend email...'));
      pageTimeout(() => {
        inbox.replaceChildren(h('article', { class: 'email', 'aria-labelledby': 'email-subject' },
          h('div', { class: 'email__head' },
            p(h('strong', null, 'New email from: '), 'Practice Health (pretend)'),
            p(h('strong', null, 'Subject: '), h('span', { id: 'email-subject' }, 'Reset your password'))),
          h('div', { class: 'email__body' },
            p('Hi Pat,'),
            p('We got a request to reset your password. Press the button below to make a new one.'),
            p('If you did not ask for this, you can ignore this email.'),
            btn('Reset my password', () => {
              f.step = 3;
              refresh();
            }))));
      }, 1500);
      return [
        head,
        h('div', { class: 'card' },
          stepper(2, 3),
          stepTitle('Check your email'),
          p('We sent you an email with a link.'),
          inbox),
        alertBox('info', 'Stay safe', p('Only use reset links you asked for. Scammers sometimes send fake ones.')),
      ];
    }

    // Step 3: new password with a live rules checklist
    const rules = h('ul', { class: 'rules', id: 'pw-rules' });
    const pw = makeField({
      id: 'new-pass', label: 'New password', type: 'password', autocomplete: 'new-password',
      describedBy: ['pw-rules-title', 'pw-rules'],
      wrap: (input) => withShowHide(input, ['confirm-pass']),
    });
    const confirmPw = makeField({ id: 'confirm-pass', label: 'Type the new password again', type: 'password', autocomplete: 'new-password' });

    function paintRules() {
      const value = pw.input.value;
      rules.replaceChildren(...PASSWORD_RULES.map((rule) => {
        const met = rule.test(value);
        return h('li', { class: met ? 'is-met' : 'is-unmet' },
          icon(met ? 'checkCircle' : 'circle'),
          h('span', null, rule.label),
          h('span', { class: 'rule-status' }, met ? '- Met' : '- Not yet'));
      }));
    }
    pw.input.addEventListener('input', paintRules);
    paintRules();

    function onSubmit(e) {
      e.preventDefault();
      const value = pw.input.value;
      const allMet = PASSWORD_RULES.every((rule) => rule.test(value));
      pw.setError(allMet ? null : 'Your password does not follow all the rules yet. Check the list.');
      confirmPw.setError(null);
      if (!allMet) {
        pw.input.focus();
        return;
      }
      if (confirmPw.input.value !== value) {
        confirmPw.setError('The two passwords do not match. Please type it again.');
        confirmPw.input.focus();
        return;
      }
      f.step = 'done';
      refresh('h1');
    }

    return [
      head,
      h('form', { class: 'card', novalidate: true, onsubmit: onSubmit },
        stepper(3, 3),
        stepTitle('Make a new password'),
        pw.wrap,
        h('p', { class: 'label', id: 'pw-rules-title' }, 'Your password needs:'),
        rules,
        confirmPw.wrap,
        h('div', { class: 'btn-row' }, btn('Save new password', null, { type: 'submit', iconName: 'check' }))),
    ];
  }

  /* =========================================================
     13. Page: Logged out
     ========================================================= */
  function viewLoggedOut() {
    const allDone = TASKS.every((t) => state.tasks[t.id]);
    return [
      pageHead('You have logged out safely'),
      alertBox('success', 'Logged out', p('Your practice session is closed. No one can see your pretend information now.')),
      h('section', { class: 'card', 'aria-labelledby': 'shared-title' },
        h('h2', { id: 'shared-title' }, 'Using a shared computer?'),
        h('ul', null,
          li('Always press Log out when you finish.'),
          li('Close the browser window too.'),
          li('Do not let the browser save your password.'),
          li('Never share your password or codes with anyone.'),
          li('In a public place, check that no one can see your screen.'))),
      allDone && alertBox('success', 'You finished every practice task!',
        p('Great work. Press Start over at the top to practice again.')),
      h('div', { class: 'btn-row' }, linkBtn('Log in again', 'login')),
    ];
  }

  /* =========================================================
     14. Page: Home
     ========================================================= */
  function viewHome() {
    const now = new Date();
    const hour = now.getHours();
    const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';
    const next = upcoming()[0];
    const unread = unreadCount();

    const cards = [
      { route: 'appointments', icon: 'calendar', title: 'Appointments', note: 'See your visits or book a new one.', status: `${upcoming().length} coming up` },
      { route: 'results', icon: 'results', title: 'Test Results', note: 'Read your pretend lab results.', status: `${state.results.length} results ready` },
      { route: 'messages', icon: 'message', title: 'Messages', note: 'Write to your care team.', status: unread ? `${unread} new` : 'No new messages' },
      { route: 'medicines', icon: 'pill', title: 'Medicines', note: 'See your medicines and ask for refills.', status: `${state.medicines.length} medicines` },
      { route: 'video', icon: 'video', title: 'Video Visit', note: 'Practice joining a visit on screen.', status: 'Ready to practice' },
    ];

    return [
      pageHead(`${greeting}, Pat`, `Today is ${longDate(now)}.`),
      takeFlash(),
      next && h('section', { class: 'banner', 'aria-labelledby': 'next-title' },
        h('div', null,
          h('p', { class: 'banner__label' }, icon('calendar'), 'Your next appointment'),
          h('h2', { id: 'next-title' }, `${next.type} with ${next.provider}`),
          p(`${longDate(next.when)} at ${timeOf(next.when)}`),
          p(next.location)),
        linkBtn('See details', 'appointments', 'light')),
      h('h2', null, 'What would you like to do?'),
      h('ul', { class: 'card-grid' }, cards.map((c) => h('li', { class: 'home-card' },
        h('span', { class: 'home-card__icon', 'aria-hidden': 'true' }, icon(c.icon)),
        h('h3', { class: 'home-card__title' }, c.title),
        h('span', { class: 'chips' }, h('span', { class: 'chip chip--available' }, c.status)),
        h('p', { class: 'home-card__note' }, c.note),
        h('a', { href: `#/${c.route}`, class: 'btn btn--primary btn--block', 'aria-label': `Open ${c.title}` }, 'Open')))),
    ];
  }

  /* =========================================================
     15. Pages: Appointments and the booking wizard
     ========================================================= */
  function appointmentCard(a) {
    return h('li', { class: 'card appt' },
      h('div', { class: 'date-block', 'aria-hidden': 'true' },
        h('span', { class: 'date-block__month' }, a.when.toLocaleDateString('en-US', { month: 'short' })),
        h('span', { class: 'date-block__day' }, String(a.when.getDate()))),
      h('div', { class: 'appt__body' },
        h('h3', null, a.type),
        h('ul', { class: 'meta' },
          li(icon('calendar'), longDate(a.when)),
          li(icon('clock'), timeOf(a.when)),
          li(icon('user'), a.provider),
          li(icon(a.video ? 'video' : 'mapPin'), a.location)),
        a.reason !== a.type && p(`Reason: ${a.reason}`)),
      a.video && linkBtn('Go to video visit', 'video', 'secondary', 'video'));
  }

  function newBooking() {
    const slots = nextWeekdays(3, 1).map((day, d) => ({
      day,
      times: SLOT_TIMES.map(([hr, mn], t) => ({
        value: `${d}-${t}`, when: atTime(day, hr, mn), taken: TAKEN_SLOTS[d].includes(t),
      })),
    }));
    return { step: 1, reason: null, location: null, slot: null, slots };
  }

  function findSlot(b) {
    for (const day of b.slots) {
      const match = day.times.find((t) => t.value === b.slot);
      if (match) return match;
    }
    return null;
  }

  function viewAppointments() {
    return [
      pageHead('Appointments', 'Your upcoming visits.'),
      takeFlash(),
      h('div', { class: 'btn-row' }, btn('Book new appointment', () => {
        state.booking = newBooking();
        go('book');
      }, { iconName: 'plus' })),
      h('h2', null, 'Coming up'),
      h('ul', { class: 'list' }, upcoming().map(appointmentCard)),
    ];
  }

  /* Shared frame for step-by-step forms (booking and refills) */
  function wizardForm({ step, total, title, body, onNext, onBack, onCancel, nextLabel, onChange }) {
    const last = step === total;
    return h('form', {
      class: 'card', novalidate: true, onchange: onChange,
      onsubmit: (e) => {
        e.preventDefault();
        onNext();
      },
    },
    stepper(step, total),
    stepTitle(title),
    body,
    h('div', { class: 'btn-row' },
      onBack && btn('Back', onBack, { variant: 'secondary', iconName: 'arrowLeft' }),
      btn(nextLabel || 'Next', null, { type: 'submit', iconName: last ? 'check' : 'arrowRight', iconAfter: !last }),
      btn('Cancel', onCancel, { variant: 'plain' })));
  }

  function viewBook() {
    if (!state.booking) state.booking = newBooking();
    const b = state.booking;
    const errorEl = groupError('book-error');
    const fields = ['reason', 'location', 'slot'];
    const missing = [
      'Please choose a reason for your visit.',
      'Please choose a place for your visit.',
      'Please choose an open time.',
    ];
    const titles = ['Why do you need a visit?', 'Where do you want to go?', 'Pick a day and time', 'Check and confirm'];

    let body;
    if (b.step === 1) {
      body = cardFieldset('reason', 'Choose one reason:', REASONS, b.reason, errorEl);
    } else if (b.step === 2) {
      const picked = LOCATIONS.find((l) => l.value === b.location);
      body = [
        cardFieldset('location', 'Choose one place. You will see photos of the place you pick.', LOCATIONS, b.location, errorEl),
        h('p', { class: 'sr-only', id: 'photo-status', 'aria-live': 'polite' }),
        h('div', { id: 'clinic-preview' }, picked
          ? clinicPhotos(picked)
          : h('p', { class: 'gallery-empty' }, icon('image'), 'Pick a place above to see photos of it.')),
      ];
    } else if (b.step === 3) {
      body = h('fieldset', null,
        h('legend', null, 'Choose one open time. Times marked "Taken" are already booked.'),
        b.slots.map((day) => h('fieldset', { class: 'day-group' },
          h('legend', null, longDate(day.day)),
          h('div', { class: 'choices choices--slots' }, day.times.map((t) => radioChoice('slot',
            { value: t.value, label: timeOf(t.when), disabled: t.taken }, b.slot))))),
        errorEl);
    } else {
      const slot = findSlot(b);
      const place = LOCATIONS.find((l) => l.value === b.location);
      body = [
        summaryList([
          ['Reason', REASONS.find((r) => r.value === b.reason).label],
          ['Place', `${place.label} - ${place.detail}`],
          ['Date', longDate(slot.when)],
          ['Time', timeOf(slot.when)],
          ['Doctor', DOCTOR],
        ]),
        clinicPhotos(place, { compact: true }),
        p('Nothing is booked until you press Confirm appointment.'),
      ];
    }

    function onNext() {
      if (b.step === 4) {
        confirmBooking();
        return;
      }
      const field = fields[b.step - 1];
      if (!b[field]) {
        showGroupError(field, errorEl, missing[b.step - 1]);
        return;
      }
      b.step += 1;
      refresh();
    }

    function onChange(e) {
      if (fields.includes(e.target.name)) {
        b[e.target.name] = e.target.value;
        clearGroupError(e.target.name, errorEl);
        if (e.target.name === 'location') {
          const place = LOCATIONS.find((l) => l.value === b.location);
          document.getElementById('clinic-preview').replaceChildren(clinicPhotos(place));
          document.getElementById('photo-status').textContent = `Photos of ${place.label} are shown below the choices.`;
        }
      }
    }

    return [
      backLink('Back to appointments', 'appointments'),
      pageHead('Book an appointment'),
      wizardForm({
        step: b.step, total: 4, title: titles[b.step - 1], body, onNext, onChange,
        nextLabel: b.step === 4 ? 'Confirm appointment' : 'Next',
        onBack: b.step > 1 ? () => {
          b.step -= 1;
          refresh();
        } : null,
        onCancel: () => {
          state.booking = null;
          go('appointments');
        },
      }),
    ];
  }

  function confirmBooking() {
    const b = state.booking;
    const slot = findSlot(b);
    const reason = REASONS.find((r) => r.value === b.reason);
    const place = LOCATIONS.find((l) => l.value === b.location);
    const isVideo = place.value === 'video';
    state.appointments.push({
      id: newId('a'),
      type: isVideo ? 'Video visit' : reason.label,
      reason: reason.label,
      provider: DOCTOR,
      location: isVideo ? 'Video visit from home' : `${place.label}, ${place.detail}`,
      when: slot.when,
      video: isVideo,
    });
    state.booking = null;
    state.flash = {
      kind: 'success', title: 'Your appointment is booked',
      text: `${reason.label} on ${longDate(slot.when)} at ${timeOf(slot.when)}. This is pretend, so no one will expect you.`,
    };
    completeTask('book');
    go('appointments');
  }

  /* =========================================================
     16. Pages: Test results
     ========================================================= */
  function flagLabel(flag) {
    const high = flag === 'High';
    return h('span', { class: `status-flag status-flag--${high ? 'high' : 'normal'}` },
      icon(high ? 'alert' : 'checkCircle'), flag);
  }

  function viewResults() {
    return [
      pageHead('Test results', 'Pick a result to read it.'),
      alertBox('info', 'Made-up practice data', p('These results are made up for practice. They are not about you.')),
      h('ul', { class: 'list' }, state.results.map((r) => {
        const flagged = r.rows.filter((row) => row.flag !== 'Normal').length;
        return h('li', null,
          h('a', { href: `#/result/${r.id}`, class: 'row-link' },
            h('span', { class: 'home-card__icon' }, icon('results')),
            h('span', { class: 'row-link__main' },
              h('span', { class: 'row-link__title' }, r.name),
              h('span', { class: 'row-link__sub' }, `Collected ${shortDate(r.date)}`)),
            h('span', { class: 'row-link__end' },
              flagged
                ? h('span', { class: 'status-flag status-flag--high' }, icon('alert'), `${flagged} flagged`)
                : h('span', { class: 'status-flag status-flag--normal' }, icon('checkCircle'), 'No flags'))));
      })),
    ];
  }

  function viewResult(id) {
    const r = state.results.find((x) => x.id === id);
    if (!r) {
      redirect('results');
      return null;
    }
    completeTask('result');

    return [
      backLink('All test results', 'results'),
      pageHead(r.name, `Collected ${longDate(r.date)}. Ordered by ${DOCTOR}.`),
      alertBox('info', 'Made-up practice data', p('This is a pretend result for practice. It is not about you.')),
      h('section', { class: 'card' },
        h('div', { class: 'table-wrap', role: 'region', 'aria-labelledby': 'result-caption', tabindex: '0' },
          h('table', null,
            h('caption', { id: 'result-caption' }, 'Your results'),
            h('thead', null, h('tr', null,
              ['Test', 'Your value', 'Normal range', 'Flag'].map((col) => h('th', { scope: 'col' }, col)))),
            h('tbody', null, r.rows.map((row) => h('tr', { class: row.flag !== 'Normal' ? 'is-flagged' : null },
              h('th', { scope: 'row' }, row.test),
              h('td', null, row.value),
              h('td', null, row.range),
              h('td', null, flagLabel(row.flag))))))),
        alertBox('info', 'Your care team will explain',
          p('Only your care team can tell you what these results mean for you. This practice site cannot.'))),
      h('section', { class: 'card', 'aria-labelledby': 'gloss-title' },
        h('h2', { id: 'gloss-title' }, 'Words to know'),
        h('dl', { class: 'glossary' }, r.glossary.map(([term, def]) => [h('dt', null, term), h('dd', null, def)]))),
      h('section', { class: 'card', 'aria-labelledby': 'questions-title' },
        h('h2', { id: 'questions-title' }, 'Questions to ask your doctor'),
        h('ul', { class: 'questions' }, r.questions.map((q) => li(q)))),
      h('div', { class: 'btn-row' }, linkBtn('Message my doctor about this', `compose/result-${r.id}`, 'primary', 'message')),
    ];
  }

  /* =========================================================
     17. Pages: Messages (inbox, read, write)
     ========================================================= */
  function messageRow(m) {
    const firstLine = m.body.split('\n').filter(Boolean).slice(1, 2).join(' ') || m.body;
    return h('li', null,
      h('a', { href: `#/message/${m.id}`, class: m.unread ? 'row-link msg is-unread' : 'row-link msg' },
        h('span', { class: 'row-link__main' },
          h('span', { class: 'row-link__title' }, m.unread && h('span', { class: 'new-tag' }, 'New'), m.subject),
          h('span', { class: 'row-link__sub' }, m.box === 'inbox' ? `From: ${m.from}` : `To: ${m.to}`),
          h('span', { class: 'row-link__sub' }, firstLine.length > 70 ? `${firstLine.slice(0, 70)}...` : firstLine)),
        h('span', { class: 'row-link__end' }, shortDate(m.date))));
  }

  function viewMessages() {
    const folders = [{ id: 'inbox', label: 'Inbox' }, { id: 'sent', label: 'Sent' }];
    const panel = h('div', { id: 'msg-panel', role: 'tabpanel' });
    const tabs = folders.map((f) => h('button', {
      type: 'button', role: 'tab', class: 'tab', id: `tab-${f.id}`, 'aria-controls': 'msg-panel',
      onclick: () => select(f.id),
      onkeydown: onTabKey,
    }));

    function paint() {
      const unread = unreadCount();
      tabs.forEach((tab, i) => {
        const on = folders[i].id === state.msgTab;
        tab.setAttribute('aria-selected', String(on));
        tab.tabIndex = on ? 0 : -1;
        tab.replaceChildren(folders[i].label, folders[i].id === 'inbox' && unread ? ` (${unread} new)` : '');
      });
      panel.setAttribute('aria-labelledby', `tab-${state.msgTab}`);
      const items = state.messages.filter((m) => m.box === state.msgTab);
      panel.replaceChildren(items.length
        ? h('ul', { class: 'list' }, items.map(messageRow))
        : h('p', { class: 'empty' }, 'No messages here yet.'));
    }

    function select(id) {
      state.msgTab = id;
      paint();
    }

    // Arrow keys move between tabs, like most tab controls
    function onTabKey(e) {
      const i = tabs.indexOf(e.currentTarget);
      const keys = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 };
      if (!(e.key in keys)) return;
      e.preventDefault();
      const to = (keys[e.key] + tabs.length) % tabs.length;
      select(folders[to].id);
      tabs[to].focus();
    }

    pageHooks.inboxChanged = paint;
    paint();

    return [
      pageHead('Messages', 'Write to your care team and read their answers.'),
      takeFlash(),
      h('div', { class: 'btn-row' }, linkBtn('Write a new message', 'compose', 'primary', 'plus')),
      h('div', { class: 'tabs', role: 'tablist', 'aria-label': 'Message folders' }, tabs),
      panel,
    ];
  }

  function viewMessage(id) {
    const m = state.messages.find((x) => x.id === id);
    if (!m) {
      redirect('messages');
      return null;
    }
    m.unread = false;
    state.msgTab = m.box;
    const topic = TOPICS.find((t) => t.value === m.topic);

    return [
      backLink('Back to messages', 'messages'),
      pageHead(m.subject),
      h('article', { class: 'card', 'aria-labelledby': 'msg-meta-title' },
        h('h2', { id: 'msg-meta-title', class: 'sr-only' }, 'Message details'),
        h('ul', { class: 'meta' },
          li(h('strong', null, 'From: '), m.from),
          li(h('strong', null, 'To: '), m.to),
          li(`${shortDate(m.date)} at ${timeOf(m.date)}`)),
        topic && topic.value && p(h('span', { class: 'muted' }, `Topic: ${topic.label}`)),
        h('div', { class: 'message-body' }, m.body.split(/\n{2,}/).map((part) => p(part))),
        p(h('span', { class: 'muted' }, 'Made-up practice message.'))),
      m.box === 'inbox' && h('div', { class: 'btn-row' }, linkBtn('Reply', `compose/reply-${m.id}`, 'primary', 'send')),
    ];
  }

  function viewCompose(param) {
    let prefill = { topic: '', subject: '' };
    if (param && param.startsWith('result-')) {
      const r = state.results.find((x) => x.id === param.slice(7));
      if (r) prefill = { topic: 'results', subject: `Question about my ${r.name}` };
    } else if (param && param.startsWith('reply-')) {
      const m = state.messages.find((x) => x.id === param.slice(6));
      if (m) prefill = { topic: m.topic || 'other', subject: m.subject.startsWith('Re: ') ? m.subject : `Re: ${m.subject}` };
    }

    const topic = makeField({ id: 'msg-topic', label: 'Topic', type: 'select', options: TOPICS, value: prefill.topic });
    const subject = makeField({
      id: 'msg-subject', label: 'Subject', hint: 'A few words about what you need.',
      value: prefill.subject, maxlength: '80',
    });
    const body = makeField({
      id: 'msg-body', label: 'Your message', type: 'textarea',
      hint: 'Keep it short. Ask one or two clear questions.',
    });

    function onSubmit(e) {
      e.preventDefault();
      const values = { topic: topic.input.value, subject: subject.input.value.trim(), body: body.input.value.trim() };
      topic.setError(values.topic ? null : 'Please choose a topic.');
      subject.setError(values.subject ? null : 'Please type a subject.');
      body.setError(values.body ? null : 'Please type your message.');
      const firstBad = [[values.topic, topic], [values.subject, subject], [values.body, body]].find(([v]) => !v);
      if (firstBad) {
        firstBad[1].input.focus();
        return;
      }
      sendMessage(values);
    }

    return [
      backLink('Back to messages', 'messages'),
      pageHead('Write a message'),
      alertBox('warning', 'Not for emergencies',
        p('Messages are not read right away. In a real emergency, call 911.')),
      h('form', { class: 'card', novalidate: true, onsubmit: onSubmit },
        h('div', { class: 'field' },
          h('p', { class: 'label' }, 'To'),
          p(`${DOCTOR} (your doctor)`)),
        topic.wrap,
        subject.wrap,
        body.wrap,
        h('div', { class: 'btn-row' },
          btn('Send message', null, { type: 'submit', iconName: 'send' }),
          linkBtn('Cancel', 'messages', 'plain'))),
    ];
  }

  function sendMessage({ topic, subject, body }) {
    const msg = {
      id: newId('m'), box: 'sent', from: `${PATIENT} (you)`, to: DOCTOR,
      topic, subject, body, date: new Date(), unread: false,
    };
    state.messages.unshift(msg);
    sessionTimeout(() => deliverReply(msg), 8000);
    completeTask('message');
    state.msgTab = 'sent';
    state.flash = {
      kind: 'success', title: 'Your message was sent',
      text: `${DOCTOR} will answer soon. For practice, a reply will come in a few seconds.`,
    };
    go('messages');
  }

  function deliverReply(original) {
    state.messages.unshift({
      id: newId('m'), box: 'inbox', from: DOCTOR, to: PATIENT, topic: original.topic, unread: true,
      subject: `Re: ${original.subject.replace(/^Re: /, '')}`, date: new Date(),
      body: `Hello Pat,\n\nThank you for your message. This is a pretend reply for practice.\n\nIn a real portal, your care team would answer your question here. If something feels urgent, please call the clinic.\n\n- ${DOCTOR} (pretend)`,
    });
    updateBadge();
    toast(`New message from ${DOCTOR}. Look in your Inbox.`, 'mail');
    if (pageHooks.inboxChanged) pageHooks.inboxChanged();
  }

  /* =========================================================
     18. Pages: Medicines, refills and renewals
     ========================================================= */
  function medicineCard(m) {
    const none = m.refillsLeft === 0;
    let action;
    if (m.request) {
      action = alertBox('success', m.request.title, p(m.request.text));
    } else if (none) {
      action = h('div', { class: 'btn-row' },
        btn('Request renewal from doctor', () => startRefill(m.id), { variant: 'secondary', iconName: 'send' }));
    } else {
      action = h('div', { class: 'btn-row' }, btn('Request a refill', () => startRefill(m.id), { iconName: 'pill' }));
    }
    return h('li', { class: 'card' },
      h('div', { class: 'med__head' },
        h('span', { class: 'med__icon' }, icon('pill')),
        h('h2', null, m.name)),
      p(m.directions),
      h('ul', { class: 'meta' },
        li(icon('user'), `Prescribed by ${m.prescriber}`),
        li(icon('calendar'), `Last filled ${shortDate(m.lastFilled)}`)),
      h('p', { class: none ? 'refills refills--none' : 'refills' },
        none ? 'Refills left: 0 (none left)' : `Refills left: ${m.refillsLeft}`),
      action);
  }

  function startRefill(id) {
    state.refillFlow = { medId: id, step: 1, pharmacy: null };
    go(`refill/${id}`);
  }

  function viewMedicines() {
    return [
      pageHead('Medicines', 'Your pretend medicine list.'),
      takeFlash(),
      alertBox('info', 'Made-up medicines',
        p('These medicines are not real. Always follow the directions from your care team and pharmacist.')),
      h('ul', { class: 'list' }, state.medicines.map(medicineCard)),
    ];
  }

  function viewRefill(id) {
    const med = state.medicines.find((m) => m.id === id);
    if (!med || med.request) {
      redirect('medicines');
      return null;
    }
    if (!state.refillFlow || state.refillFlow.medId !== id) state.refillFlow = { medId: id, step: 1, pharmacy: null };
    const f = state.refillFlow;
    const renewal = med.refillsLeft === 0;
    const errorEl = groupError('refill-error');

    let body;
    if (f.step === 1) {
      body = radioFieldset('pharmacy', 'Where do you want to get it?', PHARMACIES, f.pharmacy, errorEl);
    } else {
      const pharmacy = PHARMACIES.find((ph) => ph.value === f.pharmacy);
      body = summaryList([
        ['Medicine', med.name],
        ['Pharmacy', `${pharmacy.label} - ${pharmacy.detail}`],
        ['Request', renewal ? `Renewal, sent to ${DOCTOR}` : 'Refill'],
      ]);
    }

    function onNext() {
      if (f.step === 1) {
        if (!f.pharmacy) {
          showGroupError('pharmacy', errorEl, 'Please choose a pharmacy.');
          return;
        }
        f.step = 2;
        refresh();
        return;
      }
      const pharmacy = PHARMACIES.find((ph) => ph.value === f.pharmacy);
      if (renewal) {
        med.request = {
          title: 'Renewal request sent',
          text: `${DOCTOR} will review it. If approved, it goes to ${pharmacy.label}. (Pretend)`,
        };
      } else {
        med.refillsLeft -= 1;
        med.request = {
          title: 'Refill requested',
          text: `It should be ready at ${pharmacy.label} in about 2 days. (Pretend)`,
        };
      }
      state.refillFlow = null;
      state.flash = { kind: 'success', title: med.request.title, text: `${med.name}: ${med.request.text}` };
      completeTask('refill');
      go('medicines');
    }

    return [
      backLink('Back to medicines', 'medicines'),
      pageHead(renewal ? 'Ask for a renewal' : 'Request a refill', med.name),
      renewal && alertBox('warning', 'No refills left',
        p(`This medicine has no refills left. ${DOCTOR} needs to approve a renewal first. We will send your request.`)),
      wizardForm({
        step: f.step, total: 2,
        title: f.step === 1 ? 'Choose a pharmacy' : 'Check and confirm',
        body, onNext,
        nextLabel: f.step === 2 ? (renewal ? 'Send renewal request' : 'Confirm refill') : 'Next',
        onChange: (e) => {
          if (e.target.name === 'pharmacy') {
            f.pharmacy = e.target.value;
            clearGroupError('pharmacy', errorEl);
          }
        },
        onBack: f.step === 2 ? () => {
          f.step = 1;
          refresh();
        } : null,
        onCancel: () => {
          state.refillFlow = null;
          go('medicines');
        },
      }),
    ];
  }

  /* =========================================================
     19. Page: Video visit (pretend camera and microphone)
     ========================================================= */
  const VIDEO_STEP_NUMBER = { checkin: 1, permission: 2, blocked: 2, preview: 3, waiting: 4, call: 5, ended: 6 };

  function setVideoStep(step) {
    state.video.step = step;
    refresh();
  }

  function viewVideo() {
    const v = state.video;
    const appt = upcoming().find((a) => a.video);
    const steps = {
      checkin: videoCheckIn,
      permission: videoPermission,
      blocked: videoBlocked,
      preview: videoPreview,
      waiting: videoWaiting,
      call: videoCall,
      ended: videoEnded,
    };
    return [
      pageHead('Video visit', appt
        ? `${appt.type} with ${appt.provider} on ${longDate(appt.when)} at ${timeOf(appt.when)}`
        : `Practice visit with ${DOCTOR}`),
      h('div', { class: 'card' }, stepper(VIDEO_STEP_NUMBER[v.step], 6), steps[v.step](v)),
    ];
  }

  function videoCheckIn() {
    const consent = h('input', { type: 'checkbox', id: 'consent' });
    const error = groupError('consent-error');
    function onSubmit(e) {
      e.preventDefault();
      if (!consent.checked) {
        error.replaceChildren(icon('alert'), h('span', null, 'Please check the box to agree first.'));
        error.hidden = false;
        consent.setAttribute('aria-describedby', error.id);
        consent.setAttribute('aria-invalid', 'true');
        consent.focus();
        return;
      }
      setVideoStep('permission');
    }
    return h('form', { novalidate: true, onsubmit: onSubmit },
      stepTitle('Check in for your visit'),
      p('Checking in tells the clinic you are ready.'),
      h('div', { class: 'choices' },
        h('label', { class: 'choice', for: 'consent' }, consent,
          h('span', { class: 'choice__text' }, h('strong', null, 'I agree to have this visit by video.')))),
      error,
      h('div', { class: 'btn-row' }, btn('Check in', null, { type: 'submit', iconName: 'check' })));
  }

  function videoPermission() {
    const block = btn('Block', () => setVideoStep('blocked'), { variant: 'secondary' });
    const allow = btn('Allow', () => setVideoStep('preview'));

    // Keep Tab inside the pretend popup; Escape counts as Block.
    function onKeyDown(e) {
      if (e.key === 'Escape') {
        e.preventDefault();
        setVideoStep('blocked');
        return;
      }
      if (e.key !== 'Tab') return;
      const order = [block, allow];
      const i = order.indexOf(document.activeElement);
      e.preventDefault();
      const nextIndex = i === -1 ? (e.shiftKey ? 1 : 0) : (i + (e.shiftKey ? -1 : 1) + order.length) % order.length;
      order[nextIndex].focus();
    }

    const dialog = h('div', {
      class: 'dialog', role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': 'perm-title',
      'aria-describedby': 'perm-asks perm-note', tabindex: '-1', 'data-autofocus': true, onkeydown: onKeyDown,
    },
    h('p', { class: 'dialog__site', id: 'perm-note' }, icon('shield'), 'Practice popup. Your real camera and microphone stay off.'),
    h('h2', { id: 'perm-title' }, 'Practice Health wants to:'),
    h('ul', { class: 'dialog__asks', id: 'perm-asks' },
      li(icon('video'), 'Use your camera'),
      li(icon('mic'), 'Use your microphone')),
    h('div', { class: 'btn-row' }, block, allow));

    return [
      stepTitle('Allow your camera and microphone'),
      p('Your browser will ask if the portal can use your camera and microphone. The doctor needs them to see and hear you.'),
      h('div', { class: 'dialog-backdrop' }, dialog),
    ];
  }

  function videoBlocked() {
    return [
      stepTitle('Camera and microphone are blocked'),
      alertBox('warning', 'You chose Block', p('The doctor will not be able to see or hear you.')),
      h('h3', null, 'How to fix it'),
      h('ol', null,
        li('Look at the top of your browser, near the web address.'),
        li('Find the camera or lock picture and click it.'),
        li('Change Camera and Microphone to Allow.'),
        li('Reload the page if the browser asks you to.')),
      p(h('span', { class: 'muted' }, 'On a phone or tablet, you may need to open Settings and allow the camera for your browser.')),
      h('div', { class: 'btn-row' }, btn('Try again', () => setVideoStep('permission'))),
    ];
  }

  function videoPreview() {
    const bars = range(10).map((i) => {
      const bar = h('span', { class: 'meter__bar' });
      bar.style.height = `${30 + i * 7}%`;
      return bar;
    });
    const setLevel = (n) => bars.forEach((bar, i) => bar.classList.toggle('is-on', i < n));
    if (reduceMotion.matches) setLevel(6);
    else pageInterval(() => setLevel(2 + Math.floor(Math.random() * 8)), 160);

    return [
      stepTitle('Test your camera and microphone'),
      h('div', { class: 'tile tile--preview', role: 'img', 'aria-label': 'Pretend camera preview of you' },
        h('span', { class: 'tile__avatar' }, 'PS'),
        h('span', { class: 'tile__name' }, 'You (preview)')),
      h('h3', null, 'Microphone level'),
      h('div', { class: 'meter', 'aria-hidden': 'true' }, bars),
      p('The green bars move when your microphone hears sound. In this practice, they move on their own.'),
      alertBox('success', 'Camera and microphone are ready', p('This is pretend. Your real camera and microphone are not used.')),
      h('div', { class: 'btn-row' },
        btn('Join the waiting room', () => setVideoStep('waiting'), { iconName: 'arrowRight', iconAfter: true })),
    ];
  }

  function videoWaiting() {
    pageTimeout(() => setVideoStep('call'), 7000);
    return [
      stepTitle('You are in the waiting room'),
      h('div', { class: 'waiting', role: 'status' },
        h('div', { class: 'spinner', 'aria-hidden': 'true' }),
        p(`Please wait. ${DOCTOR} will join soon. Stay on this page.`)),
      p(h('span', { class: 'muted' }, 'In a real visit, the wait can be a few minutes. Here it takes about 7 seconds.')),
      h('div', { class: 'btn-row' },
        btn('Leave waiting room', () => setVideoStep('checkin'), { variant: 'secondary' })),
    ];
  }

  function videoCall(v) {
    v.caption = 0;
    const captionLine = h('p', { 'aria-live': 'polite' }, CAPTIONS[0]);
    pageInterval(() => {
      v.caption = (v.caption + 1) % CAPTIONS.length;
      captionLine.textContent = CAPTIONS[v.caption];
    }, 5000);

    const selfTile = h('div', { class: 'tile tile--self' });
    const muteBtn = btn('', toggleMute, { variant: 'secondary', attrs: { 'aria-pressed': 'false' } });
    const cameraBtn = btn('', toggleCamera, { variant: 'secondary', attrs: { 'aria-pressed': 'false' } });

    function paint() {
      selfTile.replaceChildren();
      append(selfTile, [
        v.cameraOff
          ? h('span', { class: 'tile__state' }, icon('videoOff'), 'Your camera is off')
          : h('span', { class: 'tile__avatar', 'aria-hidden': 'true' }, 'PS'),
        v.muted && h('span', { class: 'tile__state' }, icon('micOff'), 'Muted'),
        h('span', { class: 'tile__name' }, 'You'),
      ]);
      muteBtn.setAttribute('aria-pressed', String(v.muted));
      muteBtn.replaceChildren(icon(v.muted ? 'micOff' : 'mic'), 'Mute');
      cameraBtn.setAttribute('aria-pressed', String(v.cameraOff));
      cameraBtn.replaceChildren(icon(v.cameraOff ? 'videoOff' : 'video'), 'Stop camera');
    }

    function toggleMute() {
      v.muted = !v.muted;
      paint();
    }

    function toggleCamera() {
      v.cameraOff = !v.cameraOff;
      paint();
    }

    paint();

    return [
      stepTitle('Your visit has started'),
      h('div', { class: 'video-stage' },
        h('div', { class: 'tile', role: 'img', 'aria-label': `${DOCTOR} on video (pretend)` },
          h('span', { class: 'tile__avatar' }, 'SR'),
          h('span', { class: 'tile__name' }, DOCTOR)),
        selfTile),
      h('div', { class: 'controls', role: 'group', 'aria-label': 'Call controls' },
        muteBtn,
        cameraBtn,
        btn('End call', () => {
          completeTask('video');
          setVideoStep('ended');
        }, { variant: 'danger', iconName: 'phoneOff' })),
      h('div', { class: 'captions' },
        h('span', { class: 'captions__label' }, 'Practice captions'),
        captionLine),
    ];
  }

  function videoEnded() {
    return [
      stepTitle('Your video visit has ended'),
      alertBox('success', 'Nice job!', p('You joined a practice video visit.')),
      p('In a real portal, a visit summary may show up in your messages later.'),
      h('div', { class: 'btn-row' },
        linkBtn('Go to Home', 'home'),
        btn('Practice again', () => {
          state.video = freshVideo();
          refresh();
        }, { variant: 'secondary' })),
    ];
  }

  /* =========================================================
     19b. Help chat (bottom right)
     A pretend helper bot. It never goes online: it matches a few
     key words and answers from the list below.
     ========================================================= */
  const HELP_REPLIES = [
    { keys: ['emergency', '911', 'chest pain', 'can\'t breathe', 'cannot breathe', 'bleeding', 'suicide'],
      text: 'If this is an emergency, call 911 right away. Do not use the portal or this chat for emergencies.' },
    { keys: ['this page', 'what do i do', 'stuck'],
      text: () => `Here is a tip for this page: ${TIPS[current.name] || TIPS.home}` },
    { keys: ['username', 'log in', 'login', 'sign in', 'signin'],
      text: 'To log in, type the username "practice" and the password "Health123". Then press Log in. The Practice login card shows these too.',
      chips: ['Two-step code', 'Forgot password'] },
    { keys: ['code', 'two-step', 'verify', 'text message', 'sms'],
      text: 'After you log in, look at the pretend phone on the screen. It shows a 6-number code. Type the code in the box, then press Check code.' },
    { keys: ['forgot', 'password', 'reset password'],
      text: 'On the log in page, press "Forgot your password?". You will make a new password one step at a time.' },
    { keys: ['photo', 'picture', 'look like', 'building'],
      text: 'When you book a visit, pick a place in step 2. Photos of that clinic show up under the choices. Use the small buttons to see the front desk and waiting room.' },
    { keys: ['video', 'camera', 'microphone', 'mic', 'mute'],
      text: 'Go to Video Visit and follow the steps. This practice never turns on your real camera or microphone. In the call, Mute turns off your sound and End call leaves.' },
    { keys: ['book', 'appointment', 'visit', 'schedule'],
      text: 'To book: go to Appointments, then press Book new appointment. Pick a reason, a place, and an open time. Check the details, then press Confirm appointment.',
      chips: ['See clinic photos', 'Clinic hours'] },
    { keys: ['result', 'lab', 'test', 'blood'],
      text: 'Go to Test Results and pick a test. Look at the Flag column: it shows if a number is outside the normal range. Your care team will explain what it means for you.' },
    { keys: ['refill', 'medicine', 'pharmacy', 'prescription', 'pill'],
      text: 'Go to Medicines. Find your medicine and press Request refill. Choose where to pick it up, then check and confirm.' },
    { keys: ['message', 'write', 'email', 'ask my doctor', 'reply'],
      text: 'Go to Messages and press Write a message. Pick a topic, add a short subject, write your question, then press Send. Messages are not for emergencies.' },
    { keys: ['log out', 'logout', 'sign out'],
      text: 'Press Log out at the top right. Always log out when you are done, especially on a shared computer.' },
    { keys: ['bigger', 'text size', 'small', 'read', 'see', 'contrast'],
      text: 'Use the yellow bar at the very top. Press Large or Extra large to make words bigger. High contrast makes the colours stronger.' },
    { keys: ['start over', 'reset', 'restart'],
      text: 'Press Start over in the yellow bar at the top. It clears all practice progress.' },
    { keys: ['hours', 'open', 'close', 'address', 'where', 'phone', 'call', 'contact'],
      text: 'Main Street Clinic is open Monday to Friday 9:30 am to 6:30 pm, and Saturday 9:30 am to 5:00 pm. Phone: 555-0100. (All pretend.)' },
    { keys: ['report', 'problem', 'bug', 'broken', 'not working'],
      text: 'Sorry something went wrong. You can tell us about it.', action: 'report' },
    { keys: ['thank', 'thanks'],
      text: 'You are welcome! Ask me anything else, any time.' },
    { keys: ['hello', 'hi', 'hey'],
      text: 'Hello! What can I help you with?' },
  ];

  const HELP_START_CHIPS = ['Help with this page', 'Book an appointment', 'Test results', 'Report a problem'];
  const HELP_FALLBACK_CHIPS = ['Log in', 'Book an appointment', 'Request a refill', 'Video visit'];

  function matchHelp(text) {
    const q = ` ${text.toLowerCase().replace(/[^a-z0-9'\s-]/g, ' ')} `;
    return HELP_REPLIES.find((r) => r.keys.some((k) => (k.length <= 3 ? q.includes(` ${k} `) : q.includes(k))));
  }

  let help = null;

  function buildHelp() {
    const widget = document.getElementById('help-widget');
    const fab = document.getElementById('help-button');
    const log = h('div', { class: 'help-log', role: 'log', 'aria-live': 'polite', 'aria-label': 'Chat messages' });
    const chipsEl = h('div', { class: 'help-chips', role: 'group', 'aria-label': 'Suggested questions' });
    const input = h('input', { type: 'text', id: 'help-input', class: 'help-input', autocomplete: 'off', placeholder: 'Type your question' });
    const chatForm = h('form', {
      class: 'help-compose', novalidate: true,
      onsubmit: (e) => {
        e.preventDefault();
        const text = input.value.trim();
        if (!text) {
          input.focus();
          return;
        }
        input.value = '';
        ask(text);
      },
    },
    h('label', { class: 'sr-only', for: 'help-input' }, 'Type your question'),
    input,
    h('button', { type: 'submit', class: 'help-send' }, icon('send'), h('span', { class: 'sr-only' }, 'Send')));

    const chatView = h('div', { class: 'help-view' }, log, chipsEl, chatForm);
    const reportView = h('div', { class: 'help-view', hidden: true });

    const panel = h('section', {
      class: 'help-panel', id: 'help-panel', role: 'dialog', 'aria-labelledby': 'help-title', hidden: true,
      onkeydown: (e) => {
        if (e.key === 'Escape') {
          e.stopPropagation();
          closeHelp();
        }
      },
    },
    h('header', { class: 'help-head' },
      h('span', { class: 'help-head__mark', 'aria-hidden': 'true' }, icon('chat')),
      h('div', null,
        h('h2', { id: 'help-title' }, 'Practice Health Help'),
        h('p', null, 'A practice helper. Not a real person, and not for emergencies.')),
      h('button', { type: 'button', class: 'help-close', onclick: () => closeHelp() },
        icon('close'), h('span', { class: 'sr-only' }, 'Close help'))),
    chatView, reportView);

    widget.insertBefore(panel, fab);
    fab.addEventListener('click', () => (panel.hidden ? openHelp() : closeHelp()));
    fab.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !panel.hidden) closeHelp();
    });
    help = { widget, fab, panel, log, chipsEl, input, chatView, reportView, started: false, timer: null };
  }

  function paintFab() {
    const open = !help.panel.hidden;
    help.fab.setAttribute('aria-expanded', String(open));
    help.fab.classList.toggle('is-open', open);
    help.fab.replaceChildren(...(open
      ? [icon('close'), h('span', { class: 'sr-only' }, 'Close help')]
      : [icon('help'), h('span', null, 'Help')]));
  }

  function openHelp() {
    help.panel.hidden = false;
    paintFab();
    if (!help.started) {
      help.started = true;
      botSay('Hi! I am the practice helper. Ask me how to do something in the portal, or pick a question below.', HELP_START_CHIPS, true);
    }
    if (!help.reportView.hidden) help.reportView.querySelector('textarea, input').focus();
    else help.input.focus();
  }

  function closeHelp() {
    help.panel.hidden = true;
    paintFab();
    help.fab.focus();
  }

  function addBubble(who, text) {
    const bubble = h('div', { class: `bubble bubble--${who}` },
      h('span', { class: 'sr-only' }, who === 'bot' ? 'Helper says: ' : 'You said: '),
      text);
    help.log.appendChild(bubble);
    help.log.scrollTop = help.log.scrollHeight;
  }

  function setChips(labels) {
    help.chipsEl.replaceChildren(...(labels || []).map((label) => h('button', {
      type: 'button', class: 'help-chip',
      onclick: () => {
        help.input.focus(); // chips are redrawn, so keep focus somewhere sensible
        ask(label);
      },
    }, label)));
  }

  /* Show "typing" dots briefly so the answer feels like a chat */
  function botSay(text, chips, instant) {
    clearTimeout(help.timer);
    help.log.querySelector('.bubble--typing')?.remove();
    setChips([]);
    if (instant) {
      addBubble('bot', text);
      setChips(chips);
      return;
    }
    const typing = h('div', { class: 'bubble bubble--bot bubble--typing', 'aria-hidden': 'true' }, h('span'), h('span'), h('span'));
    help.log.appendChild(typing);
    help.log.scrollTop = help.log.scrollHeight;
    help.timer = setTimeout(() => {
      typing.remove();
      addBubble('bot', text);
      setChips(chips);
    }, 650);
  }

  function ask(text) {
    addBubble('me', text);
    if (/see clinic photos/i.test(text)) text = 'photo';
    if (/help with this page/i.test(text)) text = 'this page';
    if (/^(something else|back to questions)$/i.test(text)) {
      botSay('Sure. What else can I help you with? Type a question or pick one below.', HELP_START_CHIPS);
      return;
    }
    const match = matchHelp(text);
    if (!match) {
      botSay('Sorry, I did not understand that. Try fewer words, like "book" or "refill", or pick one of these:', HELP_FALLBACK_CHIPS);
      return;
    }
    const reply = typeof match.text === 'function' ? match.text() : match.text;
    if (match.action === 'report') {
      botSay(reply, HELP_START_CHIPS);
      showReport();
      return;
    }
    botSay(reply, match.chips || ['Help with this page', 'Something else']);
  }

  /* "Report a problem" form inside the help panel (pretend: nothing is sent) */
  function showReport() {
    const errorEl = h('p', { class: 'field-error', id: 'report-error', hidden: true });
    const what = h('textarea', { id: 'report-what', rows: 3 });
    const form = h('form', {
      class: 'help-report', novalidate: true,
      onsubmit: (e) => {
        e.preventDefault();
        if (!what.value.trim()) {
          errorEl.replaceChildren(icon('alert'), h('span', null, 'Please say what did not work.'));
          errorEl.hidden = false;
          what.setAttribute('aria-invalid', 'true');
          what.setAttribute('aria-describedby', 'report-error');
          what.focus();
          return;
        }
        showChat();
        botSay('Thank you! Your report was sent. (Pretend: nothing really leaves this computer.)', HELP_START_CHIPS);
      },
    },
    h('h3', null, 'Report a problem'),
    h('p', { class: 'help-report__note' }, 'Tell us what went wrong with the portal. Do not include health details.'),
    h('label', { class: 'label', for: 'report-name' }, 'Your name (optional)'),
    h('input', { type: 'text', id: 'report-name', autocomplete: 'off' }),
    h('label', { class: 'label', for: 'report-page' }, 'What were you trying to do?'),
    h('input', { type: 'text', id: 'report-page', autocomplete: 'off', value: ROUTES[current.name] ? ROUTES[current.name].title : '' }),
    h('label', { class: 'label', for: 'report-what' }, 'What did not work?'),
    what,
    errorEl,
    h('div', { class: 'btn-row' },
      btn('Send report', null, { type: 'submit', iconName: 'send' }),
      btn('Back to chat', showChat, { variant: 'plain' })));
    help.reportView.replaceChildren(form);
    help.chatView.hidden = true;
    help.reportView.hidden = false;
    form.querySelector('input').focus();
  }

  function showChat() {
    help.reportView.hidden = true;
    help.chatView.hidden = false;
    help.input.focus();
  }

  function resetHelp() {
    clearTimeout(help.timer);
    help.log.replaceChildren();
    help.chipsEl.replaceChildren();
    help.reportView.replaceChildren();
    help.reportView.hidden = true;
    help.chatView.hidden = false;
    help.started = false;
    if (!help.panel.hidden) {
      help.panel.hidden = true;
      paintFab();
    }
  }

  /* =========================================================
     20. Start up
     ========================================================= */
  const main = document.getElementById('main');
  const nav = document.getElementById('side-nav');
  const guide = document.getElementById('guide');
  const layout = document.getElementById('layout');
  const userArea = document.getElementById('user-area');
  const toastRegion = document.getElementById('toast-region');
  const contrastButton = document.getElementById('contrast-button');

  const settings = loadSettings();
  let state = freshState();

  function init() {
    applySettings();
    buildHelp();
    paintFab();

    document.querySelectorAll('[data-size]').forEach((b) => b.addEventListener('click', () => {
      settings.textSize = b.dataset.size;
      saveSettings();
      applySettings();
    }));

    contrastButton.addEventListener('click', () => {
      settings.highContrast = !settings.highContrast;
      saveSettings();
      applySettings();
    });

    document.getElementById('reset-button').addEventListener('click', startOver);
    document.getElementById('skip-button').addEventListener('click', () => main.focus());
    window.addEventListener('hashchange', render);

    if (parseHash().name) render();
    else redirect('login');
  }

  init();
}());
