(() => {
  'use strict';

  const STORAGE_KEY = 'daily_stride_state_v3';

  // Curated authentic Quranic verses focused on Dunya & Akhirah balance,
  // effort, discipline, knowledge, and consistency.
  const QURAN_VERSES = [
    {
      theme: 'DUNYA & AKHIRAH',
      arabic: 'وَابْتَغِ فِيمَا آتَاكَ اللَّهُ الدَّارَ الْآخِرَةَ وَلَا تَنسَ نَصِيبَكَ مِنَ الدُّنْيَا',
      translation:
        '“Seek, through that which Allah has given you, the home of the Hereafter; and do not forget your share of the world.”',
      ref: 'Surah Al-Qasas 28:77',
      reflection: 'Excel in both worship and worldly strength.',
    },
    {
      theme: 'EFFORT & DISCIPLINE',
      arabic: 'وَأَن لَّيْسَ لِلْإِنسَانِ إِلَّا مَا سَعَىٰ',
      translation: '“And that there is not for man except that for which he strives.”',
      ref: 'Surah An-Najm 53:39',
      reflection: 'Every rep, page, and hour of effort counts.',
    },
    {
      theme: 'SEEKING KNOWLEDGE',
      arabic: 'وَقُل رَّبِّ زِدْنِي عِلْمًا',
      translation: '“And say: My Lord, increase me in knowledge.”',
      ref: 'Surah Ta-Ha 20:114',
      reflection: 'Build beneficial skills for this life and the next.',
    },
    {
      theme: 'BALANCE & BARAKAH',
      arabic: 'رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ',
      translation:
        '“Our Lord, grant us good in this world and good in the Hereafter, and protect us from the punishment of the Fire.”',
      ref: 'Surah Al-Baqarah 2:201',
      reflection: 'Anchor every daily goal in purpose.',
    },
    {
      theme: 'SELF-CHANGE',
      arabic: 'إِنَّ اللَّهَ لَا يُغَيِّرُ مَا بِقَوْمٍ حَتَّىٰ يُغَيِّرُوا مَا بِأَنفُسِهِمْ',
      translation:
        '“Indeed, Allah will not change the condition of a people until they change what is in themselves.”',
      ref: 'Surah Ar-Ra’d 13:11',
      reflection: 'Discipline starts with today’s checklist.',
    },
    {
      theme: 'MOMENTUM',
      arabic: 'فَإِذَا فَرَغْتَ فَانصَبْ ۝ وَإِلَىٰ رَبِّكَ فَارْغَب',
      translation:
        '“So when you have finished your duties, then stand up for worship, and to your Lord direct your longing.”',
      ref: 'Surah Ash-Sharh 94:7–8',
      reflection: 'Move with intention from one duty to the next.',
    },
    {
      theme: 'STRIVING & GUIDANCE',
      arabic: 'وَالَّذِينَ جَاهَدُوا فِينَا لَنَهْدِيَنَّهُمْ سُبُلَنَا',
      translation: '“And those who strive for Us — We will surely guide them to Our ways.”',
      ref: 'Surah Al-Ankabut 29:69',
      reflection: 'Consistency opens doors you cannot yet see.',
    },
    {
      theme: 'STRENGTH & CAPACITY',
      arabic: 'لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا',
      translation: '“Allah does not burden a soul beyond that it can bear.”',
      ref: 'Surah Al-Baqarah 2:286',
      reflection: 'You are built to handle what is in front of you.',
    },
  ];

  // Session state store (use Export/Import JSON in App & Data Controls to back up across sessions)
  const memoryStore = {};
  const storage = {
    get(key) {
      return memoryStore[key] ?? null;
    },
    set(key, val) {
      memoryStore[key] = val;
    },
  };

  function toDateKey(date) {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }

  function parseDateKey(key) {
    const [y, m, d] = key.split('-').map(Number);
    return new Date(y, m - 1, d);
  }

  function shiftDateKey(key, deltaDays) {
    const dt = parseDateKey(key);
    dt.setDate(dt.getDate() + deltaDays);
    return toDateKey(dt);
  }

  function formatLongDate(key) {
    const dt = parseDateKey(key);
    return dt.toLocaleDateString(undefined, {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
    });
  }

  function formatMonthYear(year, monthIndex) {
    return new Date(year, monthIndex, 1).toLocaleDateString(undefined, {
      month: 'long',
      year: 'numeric',
    });
  }

  const CATEGORY_LABELS = {
    ibadah: 'Deen & Ibadah',
    fitness: 'Gym & Strength',
    focus: 'Ilm & Deep Work',
    routine: 'Discipline',
  };

  const DEFAULT_HABITS = [
    { id: 'habit-salah', title: 'Five Daily Prayers on Time', category: 'ibadah' },
    { id: 'habit-gym', title: 'Gym / Strength Training (45 min)', category: 'fitness' },
    { id: 'habit-quran', title: 'Quran Reading & Reflection (15 min)', category: 'ibadah' },
    { id: 'habit-study', title: '45 min Focused Learning / Lab Practice', category: 'focus' },
    { id: 'habit-water', title: 'Drink 3L Water & Hit 8,000 Steps', category: 'fitness' },
    { id: 'habit-adhkar', title: 'Morning / Evening Adhkar & Plan Tomorrow', category: 'routine' },
  ];

  function createSeedState() {
    const todayKey = toDateKey(new Date());
    const completions = {};

    const d4 = shiftDateKey(todayKey, -4);
    const d3 = shiftDateKey(todayKey, -3);
    const d2 = shiftDateKey(todayKey, -2);
    const d1 = shiftDateKey(todayKey, -1);

    completions[d4] = ['habit-salah', 'habit-gym', 'habit-water'];
    completions[d3] = ['habit-salah', 'habit-gym', 'habit-quran', 'habit-study', 'habit-water'];
    completions[d2] = [
      'habit-salah',
      'habit-gym',
      'habit-quran',
      'habit-study',
      'habit-water',
      'habit-adhkar',
    ];
    completions[d1] = ['habit-salah', 'habit-gym', 'habit-quran', 'habit-study'];
    completions[todayKey] = ['habit-salah'];

    return {
      habits: DEFAULT_HABITS.map((h) => ({ ...h })),
      oneOffTasks: {},
      carryOverTasks: [],
      completions,
    };
  }

  function loadState() {
    const raw = storage.get(STORAGE_KEY);
    if (!raw) {
      const seeded = createSeedState();
      storage.set(STORAGE_KEY, JSON.stringify(seeded));
      return seeded;
    }
    try {
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed.habits) || typeof parsed.completions !== 'object') {
        return createSeedState();
      }
      return {
        habits: parsed.habits,
        oneOffTasks: parsed.oneOffTasks || {},
        carryOverTasks: Array.isArray(parsed.carryOverTasks) ? parsed.carryOverTasks : [],
        completions: parsed.completions || {},
      };
    } catch {
      return createSeedState();
    }
  }

  let state = loadState();
  const todayKey = toDateKey(new Date());
  let selectedDateKey = todayKey;
  let calendarYear = new Date().getFullYear();
  let calendarMonth = new Date().getMonth();
  let activeFilter = 'all';
  let selectedTodoPriority = 'normal';
  let selectedTodoCarryOver = false;
  let celebratedDates = new Set();
  let deferredInstallPrompt = null;
  let ayahOffset = 0;

  function saveState() {
    storage.set(STORAGE_KEY, JSON.stringify(state));
  }

  function getTodosForDate(dateKey) {
    const singleDay = (state.oneOffTasks[dateKey] || []).map((t) => ({
      ...t,
      scope: 'once',
      carryOver: false,
    }));
    const carried = (state.carryOverTasks || [])
      .filter((t) => t.createdDate <= dateKey && (!t.completedDate || t.completedDate === dateKey))
      .map((t) => ({
        ...t,
        scope: 'carryover',
        carryOver: true,
        isCarriedFromPast: dateKey > t.createdDate,
      }));
    return [...singleDay, ...carried];
  }

  function getItemsForDate(dateKey) {
    const recurring = state.habits.map((h) => ({ ...h, scope: 'daily' }));
    const todos = getTodosForDate(dateKey);
    return [...recurring, ...todos];
  }

  function getCompletedSet(dateKey) {
    return new Set(state.completions[dateKey] || []);
  }

  function getDayProgress(dateKey) {
    const items = getItemsForDate(dateKey);
    const doneSet = getCompletedSet(dateKey);
    const validIds = new Set(items.map((i) => i.id));
    let completed = 0;
    for (const id of doneSet) {
      if (validIds.has(id)) completed += 1;
    }
    const total = items.length;
    const pct = total === 0 ? 0 : Math.round((completed / total) * 100);
    return { completed, total, pct };
  }

  function computeStreaks() {
    let current = 0;
    let cursor = todayKey;
    if (getDayProgress(cursor).completed === 0) {
      cursor = shiftDateKey(cursor, -1);
    }
    while (getDayProgress(cursor).completed > 0) {
      current += 1;
      cursor = shiftDateKey(cursor, -1);
      if (current > 3650) break;
    }

    const activeDates = Object.keys(state.completions)
      .filter((dk) => getDayProgress(dk).completed > 0)
      .sort();

    let best = current;
    let run = 0;
    let prev = null;
    for (const dk of activeDates) {
      if (prev && shiftDateKey(prev, 1) === dk) {
        run += 1;
      } else {
        run = 1;
      }
      if (run > best) best = run;
      prev = dk;
    }
    return { current, best };
  }

  function getMotivationMessage(pct, completed, total, isToday) {
    if (total === 0) {
      return 'Add your first habit below to start tracking.';
    }
    if (pct === 100) {
      return isToday
        ? 'Alhamdulillah — 100% executed today. Standard upheld.'
        : 'Alhamdulillah — full checklist completed on this day.';
    }
    if (pct >= 75) {
      return `${total - completed} left to close out a 100% day.`;
    }
    if (pct >= 40) {
      return 'Strong momentum. Stay steady and finish the list.';
    }
    if (completed > 0) {
      return 'First step logged. Keep building Dunya and Akhirah wins.';
    }
    return isToday
      ? 'Begin with Bismillah. Lock in your first habit to keep the streak alive.'
      : 'Tap any item below to log what you completed on this date.';
  }

  function launchConfetti() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const canvas = document.getElementById('confetti-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const colors = ['#d4af37', '#e6c65c', '#10b981', '#34d399', '#f3f5f4'];
    const particles = Array.from({ length: 75 }, () => ({
      x: canvas.width * (0.28 + Math.random() * 0.44),
      y: canvas.height * 0.25,
      vx: (Math.random() - 0.5) * 12,
      vy: -Math.random() * 9 - 3,
      size: 5 + Math.random() * 5,
      color: colors[Math.floor(Math.random() * colors.length)],
      rotation: Math.random() * Math.PI * 2,
      vr: (Math.random() - 0.5) * 0.28,
      life: 1,
    }));

    let frame = 0;
    function tick() {
      frame += 1;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let alive = false;
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.28;
        p.rotation += p.vr;
        p.life -= 0.015;
        if (p.life > 0) {
          alive = true;
          ctx.save();
          ctx.globalAlpha = Math.max(0, p.life);
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rotation);
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
          ctx.restore();
        }
      }
      if (alive && frame < 120) {
        requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    }
    requestAnimationFrame(tick);
  }

  let toastTimer = null;
  function showToast(message) {
    const el = document.getElementById('app-toast');
    if (!el) return;
    el.textContent = message;
    el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.hidden = true;
    }, 2600);
  }

  function setMobileTab(tabName) {
    const main = document.getElementById('main-content');
    main.setAttribute('data-mobile-tab', tabName);
    document.querySelectorAll('.dock-btn').forEach((btn) => {
      const isActive = btn.dataset.mobileNav === tabName;
      btn.classList.toggle('active', isActive);
      if (isActive) btn.setAttribute('aria-current', 'page');
      else btn.removeAttribute('aria-current');
    });
  }

  function renderDailyAyah() {
    const dt = parseDateKey(selectedDateKey);
    const daySeed = Math.floor(dt.getTime() / 86400000);
    const idx = ((daySeed + ayahOffset) % QURAN_VERSES.length + QURAN_VERSES.length) % QURAN_VERSES.length;
    const verse = QURAN_VERSES[idx];

    document.getElementById('ayah-theme-label').textContent = verse.theme;
    document.getElementById('ayah-arabic').textContent = verse.arabic;
    document.getElementById('ayah-translation').textContent = verse.translation;
    document.getElementById('ayah-ref').textContent = verse.ref;
    document.getElementById('ayah-reflection').textContent = verse.reflection;
  }

  function renderHeader() {
    document.getElementById('header-today-label').textContent = formatLongDate(todayKey);
    const { current, best } = computeStreaks();
    document.getElementById('header-streak-count').textContent = String(current);
    document.getElementById('stat-best-streak').textContent = `${best}d`;
  }

  function renderWeekStrip() {
    const strip = document.getElementById('week-momentum-strip');
    strip.innerHTML = '';

    let pctTotal = 0;
    for (let offset = -6; offset <= 0; offset += 1) {
      const dk = shiftDateKey(todayKey, offset);
      const dt = parseDateKey(dk);
      const { pct } = getDayProgress(dk);
      pctTotal += pct;

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `week-day-btn${dk === selectedDateKey ? ' is-selected' : ''}`;
      btn.dataset.testid = `week-day-${dk}`;
      btn.setAttribute('aria-label', `${formatLongDate(dk)}: ${pct}% completed`);

      const dayName = document.createElement('span');
      dayName.className = 'week-day-name';
      dayName.textContent = dt.toLocaleDateString(undefined, { weekday: 'short' }).slice(0, 2).toUpperCase();

      const barShell = document.createElement('div');
      barShell.className = 'week-bar-shell';
      const barInner = document.createElement('div');
      barInner.className = `week-bar-inner${pct === 100 ? ' is-perfect' : ''}`;
      barInner.style.height = `${Math.max(pct, pct > 0 ? 14 : 0)}%`;
      barShell.appendChild(barInner);

      const num = document.createElement('span');
      num.className = 'week-day-num';
      num.textContent = String(dt.getDate());

      btn.append(dayName, barShell, num);
      btn.addEventListener('click', () => {
        selectedDateKey = dk;
        calendarYear = dt.getFullYear();
        calendarMonth = dt.getMonth();
        renderAll();
      });

      strip.appendChild(btn);
    }

    document.getElementById('week-avg-label').textContent = `${Math.round(pctTotal / 7)}% avg`;
  }

  function renderDailyTracker() {
    const isToday = selectedDateKey === todayKey;
    const isYesterday = selectedDateKey === shiftDateKey(todayKey, -1);
    const isTomorrow = selectedDateKey === shiftDateKey(todayKey, 1);

    const badge = document.getElementById('selected-date-badge');
    if (isToday) badge.textContent = 'TODAY';
    else if (isYesterday) badge.textContent = 'YESTERDAY';
    else if (isTomorrow) badge.textContent = 'TOMORROW';
    else badge.textContent = selectedDateKey;

    document.getElementById('btn-jump-today').hidden = isToday;
    document.getElementById('selected-date-heading').textContent = formatLongDate(selectedDateKey);

    const { completed, total, pct } = getDayProgress(selectedDateKey);
    document.getElementById('motivation-message').textContent = getMotivationMessage(
      pct,
      completed,
      total,
      isToday,
    );

    const ring = document.getElementById('daily-ring-circle');
    const circumference = 270.18;
    const offset = circumference - (pct / 100) * circumference;
    ring.style.strokeDashoffset = String(offset);
    ring.classList.toggle('complete', pct === 100 && total > 0);

    document.getElementById('daily-pct-text').textContent = `${pct}%`;
    document.getElementById('daily-fraction-text').textContent = `${completed}/${total}`;

    const bar = document.getElementById('daily-bar-fill');
    bar.style.width = `${pct}%`;
    bar.classList.toggle('complete', pct === 100 && total > 0);

    document.getElementById('stat-day-done').textContent = String(completed);
    document.getElementById('stat-day-left').textContent = String(Math.max(0, total - completed));

    renderWeekStrip();
  }

  function updateTodoHint() {
    const hintEl = document.getElementById('todo-target-date-hint');
    if (!hintEl) return;
    const label = selectedDateKey === todayKey ? 'Today' : selectedDateKey;
    hintEl.textContent = selectedTodoCarryOver
      ? `Starts ${label} — carries over to future days until completed`
      : `Saved to ${label} only (will not carry over)`;
  }

  function renderTodos() {
    const listEl = document.getElementById('todo-items');
    const emptyEl = document.getElementById('todo-empty');
    const subcopyEl = document.getElementById('todo-date-subcopy');
    const countPill = document.getElementById('todo-count-pill');

    const todos = getTodosForDate(selectedDateKey);
    const doneSet = getCompletedSet(selectedDateKey);
    const doneCount = todos.filter((t) => doneSet.has(t.id)).length;

    subcopyEl.textContent =
      selectedDateKey === todayKey
        ? 'Tasks planned for today'
        : `Tasks logged for ${formatLongDate(selectedDateKey)}`;
    updateTodoHint();
    countPill.textContent = `${doneCount}/${todos.length}`;

    listEl.innerHTML = '';

    if (todos.length === 0) {
      emptyEl.hidden = false;
      return;
    }

    emptyEl.hidden = true;

    const sorted = [...todos].sort((a, b) => {
      const aDone = doneSet.has(a.id) ? 1 : 0;
      const bDone = doneSet.has(b.id) ? 1 : 0;
      if (aDone !== bDone) return aDone - bDone;
      const aHigh = a.priority === 'high' ? 0 : 1;
      const bHigh = b.priority === 'high' ? 0 : 1;
      return aHigh - bHigh;
    });

    for (const item of sorted) {
      const isDone = doneSet.has(item.id);
      const li = document.createElement('li');
      li.className = `checklist-item${isDone ? ' completed' : ''}`;
      li.dataset.testid = `todo-item-${item.id}`;

      const toggleBtn = document.createElement('button');
      toggleBtn.type = 'button';
      toggleBtn.className = 'check-toggle-btn';
      toggleBtn.dataset.testid = `toggle-todo-${item.id}`;
      toggleBtn.setAttribute('aria-pressed', String(isDone));
      toggleBtn.setAttribute('aria-label', `${isDone ? 'Uncheck' : 'Complete'} ${item.title}`);
      toggleBtn.innerHTML =
        '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>';
      toggleBtn.addEventListener('click', () => toggleItemCompletion(item.id));

      const body = document.createElement('div');
      body.className = 'item-body';
      body.addEventListener('click', () => toggleItemCompletion(item.id));

      const title = document.createElement('div');
      title.className = 'item-title';
      title.textContent = item.title;

      const meta = document.createElement('div');
      meta.className = 'item-meta';

      const prioBadge = document.createElement('span');
      const isHigh = item.priority === 'high';
      prioBadge.className = isHigh ? 'priority-badge-high' : 'priority-badge-normal';
      prioBadge.textContent = isHigh ? 'High Priority' : 'To-Do';
      meta.append(prioBadge);

      if (item.carryOver) {
        const carryBadge = document.createElement('span');
        carryBadge.className = 'carryover-badge';
        carryBadge.textContent = item.isCarriedFromPast
          ? `Carried over from ${item.createdDate}`
          : 'Carries over';
        meta.append(carryBadge);
      } else {
        const onceTag = document.createElement('span');
        onceTag.className = 'scope-tag';
        onceTag.textContent = 'This day only';
        meta.append(onceTag);
      }

      body.append(title, meta);

      const delBtn = document.createElement('button');
      delBtn.type = 'button';
      delBtn.className = 'item-delete-btn';
      delBtn.dataset.testid = `delete-todo-${item.id}`;
      delBtn.setAttribute('aria-label', `Remove ${item.title}`);
      delBtn.title = 'Remove to-do';
      delBtn.innerHTML =
        '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>';
      delBtn.addEventListener('click', () => deleteItem(item));

      li.append(toggleBtn, body, delBtn);
      listEl.appendChild(li);
    }
  }

  function renderChecklist() {
    const listEl = document.getElementById('checklist-items');
    const emptyEl = document.getElementById('checklist-empty');
    const items = state.habits.map((h) => ({ ...h, scope: 'daily' }));
    const doneSet = getCompletedSet(selectedDateKey);

    const filtered = items.filter((item) => {
      const isDone = doneSet.has(item.id);
      if (activeFilter === 'remaining') return !isDone;
      if (activeFilter === 'completed') return isDone;
      return true;
    });

    listEl.innerHTML = '';

    if (filtered.length === 0) {
      emptyEl.hidden = false;
      const titleEl = document.getElementById('empty-state-title');
      const descEl = document.getElementById('empty-state-desc');
      if (items.length === 0) {
        titleEl.textContent = 'No daily habits yet';
        descEl.textContent = 'Click + Habit above to add a recurring daily habit.';
      } else if (activeFilter === 'remaining') {
        titleEl.textContent = 'All daily habits cleared';
        descEl.textContent = 'Alhamdulillah — every recurring habit on this date is completed.';
      } else {
        titleEl.textContent = 'Nothing completed yet';
        descEl.textContent = 'Check off your first habit to get on the board.';
      }
      return;
    }

    emptyEl.hidden = true;

    for (const item of filtered) {
      const isDone = doneSet.has(item.id);
      const li = document.createElement('li');
      li.className = `checklist-item${isDone ? ' completed' : ''}`;
      li.dataset.testid = `checklist-item-${item.id}`;

      const toggleBtn = document.createElement('button');
      toggleBtn.type = 'button';
      toggleBtn.className = 'check-toggle-btn';
      toggleBtn.dataset.testid = `toggle-item-${item.id}`;
      toggleBtn.setAttribute('aria-pressed', String(isDone));
      toggleBtn.setAttribute('aria-label', `${isDone ? 'Uncheck' : 'Complete'} ${item.title}`);
      toggleBtn.innerHTML =
        '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>';
      toggleBtn.addEventListener('click', () => toggleItemCompletion(item.id));

      const body = document.createElement('div');
      body.className = 'item-body';
      body.addEventListener('click', () => toggleItemCompletion(item.id));

      const title = document.createElement('div');
      title.className = 'item-title';
      title.textContent = item.title;

      const meta = document.createElement('div');
      meta.className = 'item-meta';

      const catBadge = document.createElement('span');
      catBadge.className = `cat-badge cat-${item.category}`;
      catBadge.textContent = CATEGORY_LABELS[item.category] || 'Discipline';

      meta.append(catBadge);
      body.append(title, meta);

      const delBtn = document.createElement('button');
      delBtn.type = 'button';
      delBtn.className = 'item-delete-btn';
      delBtn.dataset.testid = `delete-item-${item.id}`;
      delBtn.setAttribute('aria-label', `Remove ${item.title}`);
      delBtn.title = 'Remove daily habit';
      delBtn.innerHTML =
        '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>';
      delBtn.addEventListener('click', () => deleteItem(item));

      li.append(toggleBtn, body, delBtn);
      listEl.appendChild(li);
    }
  }

  function renderCalendar() {
    document.getElementById('calendar-month-heading').textContent = formatMonthYear(
      calendarYear,
      calendarMonth,
    );

    const grid = document.getElementById('calendar-grid');
    grid.innerHTML = '';

    const firstDayOfWeek = new Date(calendarYear, calendarMonth, 1).getDay();
    const daysInMonth = new Date(calendarYear, calendarMonth + 1, 0).getDate();

    for (let i = 0; i < firstDayOfWeek; i += 1) {
      const spacer = document.createElement('div');
      spacer.className = 'cal-day-spacer';
      spacer.setAttribute('aria-hidden', 'true');
      grid.appendChild(spacer);
    }

    for (let day = 1; day <= daysInMonth; day += 1) {
      const key = toDateKey(new Date(calendarYear, calendarMonth, day));
      const { completed, total, pct } = getDayProgress(key);

      let level = 0;
      if (completed > 0 && pct < 50) level = 1;
      else if (pct >= 50 && pct < 100) level = 2;
      else if (pct === 100 && total > 0) level = 3;

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `cal-day-btn level-${level}`;
      if (key === todayKey) btn.classList.add('is-today');
      if (key === selectedDateKey) btn.classList.add('is-selected');
      btn.dataset.testid = `calendar-day-${key}`;
      btn.setAttribute(
        'aria-label',
        `${formatLongDate(key)}: ${completed} of ${total} completed (${pct}%)`,
      );
      btn.setAttribute('aria-pressed', String(key === selectedDateKey));

      const numSpan = document.createElement('span');
      numSpan.textContent = String(day);

      const dotSpan = document.createElement('span');
      dotSpan.className = 'cal-day-dot';
      dotSpan.setAttribute('aria-hidden', 'true');

      btn.append(numSpan, dotSpan);
      btn.addEventListener('click', () => {
        selectedDateKey = key;
        renderAll();
        if (window.innerWidth <= 768) {
          setMobileTab('today');
        }
      });

      grid.appendChild(btn);
    }
  }

  function renderMonthlyTracker() {
    document.getElementById('monthly-scope-label').textContent = formatMonthYear(
      calendarYear,
      calendarMonth,
    );

    const daysInMonth = new Date(calendarYear, calendarMonth + 1, 0).getDate();
    const now = new Date();
    const isCurrentMonth =
      calendarYear === now.getFullYear() && calendarMonth === now.getMonth();
    const elapsedDays = isCurrentMonth ? now.getDate() : daysInMonth;

    let pctSum = 0;
    let perfectDays = 0;
    let totalCheckIns = 0;
    const habitCounts = {};
    for (const h of state.habits) {
      habitCounts[h.id] = 0;
    }

    for (let day = 1; day <= daysInMonth; day += 1) {
      const key = toDateKey(new Date(calendarYear, calendarMonth, day));
      const { completed, total, pct } = getDayProgress(key);
      totalCheckIns += completed;
      if (pct === 100 && total > 0) perfectDays += 1;
      if (day <= elapsedDays) {
        pctSum += pct;
      }

      const doneSet = getCompletedSet(key);
      for (const h of state.habits) {
        if (doneSet.has(h.id)) {
          habitCounts[h.id] += 1;
        }
      }
    }

    const avgPct = elapsedDays > 0 ? Math.round(pctSum / elapsedDays) : 0;
    document.getElementById('month-avg-pct').textContent = `${avgPct}%`;
    document.getElementById('month-perfect-days').textContent = String(perfectDays);
    document.getElementById('month-total-done').textContent = String(totalCheckIns);

    const barsEl = document.getElementById('monthly-habit-bars');
    barsEl.innerHTML = '';

    if (state.habits.length === 0) {
      const emptyLi = document.createElement('li');
      emptyLi.className = 'habit-bar-stat';
      emptyLi.textContent = 'Add daily habits to see monthly consistency.';
      barsEl.appendChild(emptyLi);
      return;
    }

    for (const habit of state.habits) {
      const count = habitCounts[habit.id] || 0;
      const rate = elapsedDays > 0 ? Math.min(100, Math.round((count / elapsedDays) * 100)) : 0;

      const li = document.createElement('li');
      li.className = 'habit-bar-item';

      const header = document.createElement('div');
      header.className = 'habit-bar-header';

      const name = document.createElement('span');
      name.className = 'habit-bar-name';
      name.textContent = habit.title;

      const stat = document.createElement('span');
      stat.className = 'habit-bar-stat';
      stat.textContent = `${count}/${elapsedDays}d · ${rate}%`;

      header.append(name, stat);

      const track = document.createElement('div');
      track.className = 'habit-bar-track';

      const fill = document.createElement('div');
      fill.className = 'habit-bar-fill';
      fill.style.width = `${rate}%`;

      track.appendChild(fill);
      li.append(header, track);
      barsEl.appendChild(li);
    }
  }

  function renderAll() {
    renderHeader();
    renderDailyAyah();
    renderDailyTracker();
    renderTodos();
    renderChecklist();
    renderCalendar();
    renderMonthlyTracker();
  }

  function toggleItemCompletion(itemId) {
    const current = new Set(state.completions[selectedDateKey] || []);
    const wasDone = current.has(itemId);
    if (wasDone) {
      current.delete(itemId);
    } else {
      current.add(itemId);
    }
    state.completions[selectedDateKey] = Array.from(current);

    // Track completion date for carry-over tasks so they stop carrying over once done
    const carryTask = (state.carryOverTasks || []).find((t) => t.id === itemId);
    if (carryTask) {
      carryTask.completedDate = wasDone ? null : selectedDateKey;
    }

    saveState();

    const { pct, total } = getDayProgress(selectedDateKey);
    renderAll();

    if (!wasDone && pct === 100 && total > 0 && !celebratedDates.has(selectedDateKey)) {
      celebratedDates.add(selectedDateKey);
      launchConfetti();
      showToast('Alhamdulillah — 100% executed today.');
    }
  }

  function addCustomTodo(title, priority, carryOver) {
    const id = `todo-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    if (carryOver) {
      if (!Array.isArray(state.carryOverTasks)) state.carryOverTasks = [];
      state.carryOverTasks.push({
        id,
        title,
        priority,
        createdDate: selectedDateKey,
        completedDate: null,
      });
    } else {
      if (!state.oneOffTasks[selectedDateKey]) {
        state.oneOffTasks[selectedDateKey] = [];
      }
      state.oneOffTasks[selectedDateKey].push({ id, title, priority });
    }
    saveState();
    renderAll();
    showToast(
      carryOver
        ? `Added to-do (carries over until done): ${title}`
        : `Added to-do for this day only: ${title}`,
    );
  }

  function addDailyHabit(title, category) {
    const id = `daily-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    state.habits.push({ id, title, category });
    saveState();
    renderAll();
    showToast(`Added daily habit: ${title}`);
  }

  function deleteItem(item) {
    if (item.scope === 'daily') {
      state.habits = state.habits.filter((h) => h.id !== item.id);
    } else if (item.scope === 'carryover') {
      state.carryOverTasks = (state.carryOverTasks || []).filter((t) => t.id !== item.id);
    } else {
      const list = state.oneOffTasks[selectedDateKey] || [];
      state.oneOffTasks[selectedDateKey] = list.filter((t) => t.id !== item.id);
    }
    saveState();
    renderAll();
    showToast(`Removed "${item.title}"`);
  }

  function bindEvents() {
    // Next Quranic Ayah button
    document.getElementById('btn-next-ayah').addEventListener('click', () => {
      ayahOffset += 1;
      renderDailyAyah();
    });

    // Dedicated Custom To-Do form
    const todoForm = document.getElementById('add-todo-form');
    const todoInput = document.getElementById('input-todo-title');
    const todoError = document.getElementById('add-todo-error');

    document.querySelectorAll('[data-priority]').forEach((chip) => {
      chip.addEventListener('click', () => {
        selectedTodoPriority = chip.dataset.priority;
        document.querySelectorAll('[data-priority]').forEach((c) => {
          const active = c === chip;
          c.classList.toggle('active', active);
          c.setAttribute('aria-pressed', String(active));
        });
      });
    });

    document.querySelectorAll('[data-carryover]').forEach((chip) => {
      chip.addEventListener('click', () => {
        selectedTodoCarryOver = chip.dataset.carryover === 'true';
        document.querySelectorAll('[data-carryover]').forEach((c) => {
          const active = c === chip;
          c.classList.toggle('active', active);
          c.setAttribute('aria-pressed', String(active));
        });
        updateTodoHint();
      });
    });

    todoForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const cleaned = todoInput.value.trim();
      if (!cleaned) {
        todoError.textContent = 'Enter a to-do item before adding.';
        todoError.hidden = false;
        todoInput.focus();
        return;
      }
      todoError.hidden = true;
      addCustomTodo(cleaned, selectedTodoPriority, selectedTodoCarryOver);
      todoInput.value = '';
      todoInput.focus();
    });

    todoInput.addEventListener('input', () => {
      if (!todoError.hidden && todoInput.value.trim()) {
        todoError.hidden = true;
      }
    });

    // Collapsible Daily Habit form
    const toggleHabitBtn = document.getElementById('btn-toggle-habit-form');
    const habitForm = document.getElementById('add-habit-form');
    const habitInput = document.getElementById('input-habit-title');
    const habitCat = document.getElementById('select-habit-category');
    const habitError = document.getElementById('add-habit-error');

    toggleHabitBtn.addEventListener('click', () => {
      const opening = habitForm.hidden;
      habitForm.hidden = !opening;
      toggleHabitBtn.setAttribute('aria-expanded', String(opening));
      if (opening) habitInput.focus();
    });

    habitForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const cleaned = habitInput.value.trim();
      if (!cleaned) {
        habitError.textContent = 'Enter a daily habit name before saving.';
        habitError.hidden = false;
        habitInput.focus();
        return;
      }
      habitError.hidden = true;
      addDailyHabit(cleaned, habitCat.value);
      habitInput.value = '';
      habitForm.hidden = true;
      toggleHabitBtn.setAttribute('aria-expanded', 'false');
    });

    habitInput.addEventListener('input', () => {
      if (!habitError.hidden && habitInput.value.trim()) {
        habitError.hidden = true;
      }
    });

    document.getElementById('btn-prev-day').addEventListener('click', () => {
      selectedDateKey = shiftDateKey(selectedDateKey, -1);
      const dt = parseDateKey(selectedDateKey);
      calendarYear = dt.getFullYear();
      calendarMonth = dt.getMonth();
      renderAll();
    });

    document.getElementById('btn-next-day').addEventListener('click', () => {
      selectedDateKey = shiftDateKey(selectedDateKey, 1);
      const dt = parseDateKey(selectedDateKey);
      calendarYear = dt.getFullYear();
      calendarMonth = dt.getMonth();
      renderAll();
    });

    const jumpToday = () => {
      selectedDateKey = todayKey;
      const now = new Date();
      calendarYear = now.getFullYear();
      calendarMonth = now.getMonth();
      renderAll();
    };
    document.getElementById('btn-jump-today').addEventListener('click', jumpToday);
    document.getElementById('btn-calendar-today').addEventListener('click', jumpToday);

    document.getElementById('btn-prev-month').addEventListener('click', () => {
      calendarMonth -= 1;
      if (calendarMonth < 0) {
        calendarMonth = 11;
        calendarYear -= 1;
      }
      renderCalendar();
      renderMonthlyTracker();
    });

    document.getElementById('btn-next-month').addEventListener('click', () => {
      calendarMonth += 1;
      if (calendarMonth > 11) {
        calendarMonth = 0;
        calendarYear += 1;
      }
      renderCalendar();
      renderMonthlyTracker();
    });

    document.querySelectorAll('.filter-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        activeFilter = tab.dataset.filter;
        document.querySelectorAll('.filter-tab').forEach((t) => {
          const active = t === tab;
          t.classList.toggle('active', active);
          t.setAttribute('aria-selected', String(active));
        });
        renderChecklist();
      });
    });

    // Mobile app bottom dock navigation
    document.querySelectorAll('.dock-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        setMobileTab(btn.dataset.mobileNav);
      });
    });

    // PWA Install Prompt capture
    const installBtn = document.getElementById('btn-install-pwa');
    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      deferredInstallPrompt = e;
      if (installBtn) installBtn.hidden = false;
    });
    if (installBtn) {
      installBtn.addEventListener('click', async () => {
        if (!deferredInstallPrompt) return;
        deferredInstallPrompt.prompt();
        await deferredInstallPrompt.userChoice;
        deferredInstallPrompt = null;
        installBtn.hidden = true;
      });
    }

    // Modal controls
    const modal = document.getElementById('data-modal');
    const modalFeedback = document.getElementById('modal-feedback');
    const resetPromptBtn = document.getElementById('btn-reset-prompt');
    const resetConfirmBar = document.getElementById('reset-confirm-bar');

    const closeModal = () => {
      modal.hidden = true;
      resetConfirmBar.hidden = true;
      resetPromptBtn.hidden = false;
      modalFeedback.textContent = '';
    };

    document.getElementById('btn-data-menu').addEventListener('click', () => {
      modal.hidden = false;
    });
    document.getElementById('btn-close-modal').addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !modal.hidden) closeModal();
    });

    // Export JSON
    document.getElementById('btn-export-json').addEventListener('click', () => {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `daily-stride-backup-${todayKey}.json`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      modalFeedback.textContent = 'Backup downloaded.';
    });

    // Import JSON
    document.getElementById('input-import-json').addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(String(reader.result));
          if (!Array.isArray(parsed.habits) || typeof parsed.completions !== 'object') {
            throw new Error('Invalid format');
          }
          state = {
            habits: parsed.habits,
            oneOffTasks: parsed.oneOffTasks || {},
            carryOverTasks: Array.isArray(parsed.carryOverTasks) ? parsed.carryOverTasks : [],
            completions: parsed.completions || {},
          };
          saveState();
          renderAll();
          modalFeedback.textContent = 'Backup restored successfully.';
        } catch {
          modalFeedback.textContent = 'Could not read that file. Use a Daily Stride JSON backup.';
        }
      };
      reader.readAsText(file);
      e.target.value = '';
    });

    // Reset history
    resetPromptBtn.addEventListener('click', () => {
      resetPromptBtn.hidden = true;
      resetConfirmBar.hidden = false;
    });
    document.getElementById('btn-reset-cancel').addEventListener('click', () => {
      resetConfirmBar.hidden = true;
      resetPromptBtn.hidden = false;
    });
    document.getElementById('btn-reset-confirm').addEventListener('click', () => {
      state = {
        habits: DEFAULT_HABITS.map((h) => ({ ...h })),
        oneOffTasks: {},
        carryOverTasks: [],
        completions: {},
      };
      celebratedDates.clear();
      saveState();
      renderAll();
      resetConfirmBar.hidden = true;
      resetPromptBtn.hidden = false;
      modalFeedback.textContent = 'History cleared. Ready for a fresh start.';
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }
    bindEvents();
    renderAll();
  });
})();
