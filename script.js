/**
 * EVARA — Event Management Dashboard
 * script.js — Vanilla JS, no libraries, pure DOM manipulation
 *
 * Modules:
 *  1. App State & Data
 *  2. Utility Helpers
 *  3. Toast Notification System
 *  4. Greeting & Date/Time
 *  5. Stat Counter Animation
 *  6. Countdown Timer
 *  7. Navigation (Sidebar + Hamburger)
 *  8. Focus Productivity Mode
 *  9. Events Grid (Focus Mode + CRUD)
 * 10. Task Energy Indicator
 * 11. Kanban Board (Drag Simulation)
 * 12. Smart Timeline
 * 13. Accordion (Event Info)
 * 14. Modal System
 * 15. Intersection Observer (Reveal Animations)
 * 16. Init
 */

/* ====================================================
   1. APP STATE & SAMPLE DATA
   ==================================================== */

const AppState = {
  focusMode: false,       // productivity focus mode
  sidebarOpen: false,     // mobile sidebar
  focusedEventId: null,   // event focus card mode
  countdownTarget: null,  // target date for countdown
};

/** Sample Events */
const eventsData = [
  {
    id: 'ev1',
    title: 'BNCC TechDive 2026',
    date: 'Mar 03, 2026',
    category: 'Conference',
    catClass: 'cat-conference',
    color: '#2563eb',
    desc: "Annual flagship technology event by BNCC featuring tech talks, hands-on workshops, and networking sessions with industry professionals to explore the latest innovations in IT.",
    attendees: 120,
    location: 'Binus @ Malang',
    organizer: 'BNCC External Events Organizer',
    budget: 'IDR 5,000,000',
    status: 'Upcoming',
  },
  {
    id: 'ev2',
    title: 'BNCC Skill Class 1.0 2026',
    date: 'Mar 15, 2026',
    category: 'Workshop',
    catClass: 'cat-workshop',
    color: '#10b981',
    desc: "Interactive training session for BNCC activists focused on developing modern technical skills and practical knowledge in today's technology landscape.",
    attendees: 70,
    location: 'Binus @ Malang',
    organizer: 'BNCC External Events Organizer',
    budget: 'IDR 2,000,000',
    status: 'Upcoming',
  },
  {
    id: 'ev3',
    title: 'TECHEXCHANGE 2026',
    date: 'Mar 22, 2026',
    category: 'Conference',
    catClass: 'cat-conference',
    color: '#f59e0b',
    desc: "Collaborative technology sharing event that connects students and professionals to exchange insights, experiences, and trends across various IT fields.",
    attendees: 230,
    location: 'Binus @ Malang',
    organizer: 'BNCC External Events Organizer',
    budget: 'IDR 3,000,000',
    status: 'Planning',
  },
  {
    id: 'ev4',
    title: 'BNCC Skill Class 2.0 2026',
    date: 'Apr 05, 2026',
    category: 'Workshop',
    catClass: 'cat-workshop',
    color: '#10b981',
    desc: "Advanced continuation of BNCC's skill development program designed to deepen activists expertise in specialized and industry-relevant technology topics.",
    attendees: 70,
    location: 'Binus @ Malang',
    organizer: 'BNCC External Events Organizer',
    budget: 'IDR 3,000,000',
    status: 'Planning',
  },
  {
    id: 'ev5',
    title: 'BNCC Company Visit 2026',
    date: 'Apr 12, 2026',
    category: 'Workshop',
    catClass: 'cat-workshop',
    color: '#f43f5e',
    desc: "Educational company visit program allowing BNCC members to gain real-world insights into professional workflows, corporate culture, and the tech industry environment.",
    attendees: 120,
    location: 'Binus @ Malang',
    organizer: 'BNCC External Events Organizer',
    budget: 'IDR 5,000,000',
    status: 'Open',
  },
];

/** Sample Tasks */
const tasksData = [
  { id: 't1', title: 'Prepare keynote slides', event: 'BNCC TechDive 2026', priority: 'high', col: 'todo' },
  { id: 't2', title: 'Confirm catering vendors', event: 'BNCC Skill Class 1.0 2026', priority: 'medium', col: 'todo' },
  { id: 't3', title: 'Review venue contract', event: 'BNCC TechDive 2026', priority: 'high', col: 'inprogress' },
  { id: 't4', title: 'Send invitations to VIPs', event: 'BNCC Skill Class 1.0 2026', priority: 'medium', col: 'inprogress' },
  { id: 't5', title: 'Design event banner', event: 'TECHEXCHANGE 2026', priority: 'low', col: 'inprogress' },
  { id: 't6', title: 'Book keynote speakers', event: 'BNCC Skill Class 2.0 2026', priority: 'high', col: 'done' },
  { id: 't7', title: 'Set up event website', event: 'BNCC Skill Class 2.0 2026', priority: 'medium', col: 'done' },
  { id: 't8', title: 'Create registration form', event: 'BNCC Company Visit 2026', priority: 'low', col: 'done' },
  { id: 't9', title: 'Coordinate AV equipment', event: 'BNCC TechDive 2026', priority: 'medium', col: 'done' },
  { id: 't10', title: 'Finalize run route map', event: 'TECHEXCHANGE 2026', priority: 'low', col: 'todo' },
];

/** Sample Timeline */
const timelineData = [
  {
    id: 'tl1',
    time: 'March 03 — 9:00 AM',
    title: 'BNCC TechDive 2026',
    desc: "Annual flagship technology event by BNCC featuring tech talks, hands-on workshops, and networking sessions with industry professionals to explore the latest innovations in IT.",
    tags: ['Conference', 'Design', '320 attendees'],
    active: true,
  },
  {
    id: 'tl2',
    time: 'March 15 — 7:00 PM',
    title: 'BNCC Skill Class 1.0 2026',
    desc: "Interactive training session for BNCC activists focused on developing modern technical skills and practical knowledge in today's technology landscape.",
    tags: ['Launch', 'VIP', '180 attendees'],
    active: false,
  },
  {
    id: 'tl3',
    time: 'March 22 — 6:00 AM',
    title: 'TECHEXCHANGE 2026',
    desc: "Collaborative technology sharing event that connects students and professionals to exchange insights, experiences, and trends across various IT fields.",
    tags: ['Charity', 'Community', '850 attendees'],
    active: false,
  },
  {
    id: 'tl4',
    time: 'April 05 — 9:00 AM',
    title: 'BNCC Skill Class 2.0 2026',
    desc: "Advanced continuation of BNCC's skill development program designed to deepen activists expertise in specialized and industry-relevant technology topics.",
    tags: ['Conference', 'Tech', '1200 attendees'],
    active: false,
  },
  {
    id: 'tl5',
    time: 'April 12 — 10:00 AM',
    title: 'BNCC Company Visit 2026',
    desc: "Educational company visit program allowing BNCC members to gain real-world insights into professional workflows, corporate culture, and the tech industry environment.",
    tags: ['Workshop', 'UX', '60 attendees'],
    active: false,
  },
];

/* ====================================================
   2. UTILITY HELPERS
   ==================================================== */

/** Generate a simple unique ID */
function uid() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2);
}

/** Create an SVG element helper */
function svgIcon(path, size = '14px') {
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">${path}</svg>`;
}

/* ====================================================
   3. TOAST NOTIFICATION SYSTEM
   ==================================================== */

const Toast = (() => {
  const container = document.getElementById('toastContainer');

  /**
   * Show a toast message
   * @param {string} message - text to display
   * @param {'success'|'info'|'warning'|'danger'} type
   */
  function show(message, type = 'success') {
    const toast = document.createElement('div');
    toast.className = `toast toast--${type}`;
    toast.innerHTML = `<span class="toast-dot"></span>${message}`;
    container.appendChild(toast);

    // Trigger slide-in
    requestAnimationFrame(() => {
      requestAnimationFrame(() => toast.classList.add('show'));
    });

    // Auto dismiss after 3s
    setTimeout(() => {
      toast.classList.add('hide');
      toast.addEventListener('transitionend', () => toast.remove(), { once: true });
    }, 3000);
  }

  return { show };
})();

/* ====================================================
   4. CONTEXTUAL GREETING & DATE/TIME
   ==================================================== */

function initGreeting() {
  const greetingEl = document.getElementById('greetingText');
  const dateEl = document.getElementById('currentDate');
  const hour = new Date().getHours();

  // Time-based greeting
  let greeting = '';
  if (hour >= 5 && hour < 12) {
    greeting = 'Good Morning';
    document.title = 'BNCC — Morning Event Planner';
  } else if (hour >= 12 && hour < 17) {
    greeting = 'Good Afternoon';
    document.title = 'BNCC — Afternoon Organizer';
  } else if (hour >= 17 && hour < 21) {
    greeting = 'Good Evening';
    document.title = 'BNCC — Evening Planner';
  } else {
    greeting = 'Night Mode';
    document.title = 'BNCC — Night Preparation';
  }

  greetingEl.textContent = greeting;

  // Format current date
  const now = new Date();
  const opts = { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' };
  dateEl.textContent = now.toLocaleDateString('en-US', opts);
}

/* ====================================================
   5. STAT COUNTER ANIMATION
   ==================================================== */

function animateCounters() {
  document.querySelectorAll('.stat-value[data-count]').forEach(el => {
    const target = parseInt(el.dataset.count);
    const duration = 1000;
    const start = performance.now();

    function update(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      // Ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(eased * target);
      if (progress < 1) requestAnimationFrame(update);
    }

    requestAnimationFrame(update);
  });
}

/* ====================================================
   6. ANIMATED COUNTDOWN TIMER
   ==================================================== */

function initCountdown() {
  // Set a static future target: 2 days, 14 hours from now (simulated)
  const now = new Date();
  const target = new Date(now.getTime() + (2 * 24 * 60 * 60 * 1000) + (14 * 60 * 60 * 1000) + (32 * 60 * 1000));
  AppState.countdownTarget = target;

  updateCountdown();
  setInterval(updateCountdown, 1000);
}

function updateCountdown() {
  const now = new Date();
  const diff = AppState.countdownTarget - now;

  if (diff <= 0) {
    document.getElementById('cd-days').textContent = '00';
    document.getElementById('cd-hours').textContent = '00';
    document.getElementById('cd-mins').textContent = '00';
    document.getElementById('cd-secs').textContent = '00';
    return;
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  const secs = Math.floor((diff % (1000 * 60)) / 1000);

  function updateUnit(id, val) {
    const el = document.getElementById(id);
    const newVal = String(val).padStart(2, '0');
    if (el.textContent !== newVal) {
      el.classList.remove('tick');
      // Force reflow for re-trigger
      void el.offsetWidth;
      el.classList.add('tick');
      el.textContent = newVal;
    }
  }

  updateUnit('cd-days', days);
  updateUnit('cd-hours', hours);
  updateUnit('cd-mins', mins);
  updateUnit('cd-secs', secs);
}

/* ====================================================
   7. NAVIGATION — Sidebar + Hamburger + Nav Items
   ==================================================== */

function initNavigation() {
  const hamburger = document.getElementById('hamburger');
  const sidebar = document.getElementById('sidebar');
  const sidebarOverlay = document.getElementById('sidebarOverlay');

  // Toggle sidebar on mobile
  hamburger.addEventListener('click', () => {
    AppState.sidebarOpen = !AppState.sidebarOpen;
    hamburger.classList.toggle('is-open', AppState.sidebarOpen);
    sidebar.classList.toggle('is-open', AppState.sidebarOpen);
    sidebarOverlay.classList.toggle('active', AppState.sidebarOpen);
  });

  // Close sidebar when overlay clicked
  sidebarOverlay.addEventListener('click', closeSidebar);

  function closeSidebar() {
    AppState.sidebarOpen = false;
    hamburger.classList.remove('is-open');
    sidebar.classList.remove('is-open');
    sidebarOverlay.classList.remove('active');
  }

  // Nav item section switching
  document.querySelectorAll('.nav-item').forEach(item => {
    item.addEventListener('click', (e) => {
      e.preventDefault();
      const sectionId = item.dataset.section;
      switchSection(sectionId);

      // Mark active
      document.querySelectorAll('.nav-item').forEach(i => i.classList.remove('active'));
      item.classList.add('active');

      // Close on mobile
      closeSidebar();
    });
  });
}

/** Switch visible section */
function switchSection(sectionId) {
  // Explicit ID map to avoid any capitalize edge cases
  const sectionMap = {
    dashboard: 'sectionDashboard',
    events: 'sectionEvents',
    tasks: 'sectionTasks',
    schedule: 'sectionSchedule',
  };

  document.querySelectorAll('.section').forEach(s => {
    s.classList.remove('section--active');
    s.style.display = 'none';
  });

  const targetId = sectionMap[sectionId] || `section${capitalize(sectionId)}`;
  const target = document.getElementById(targetId);
  if (target) {
    target.style.display = 'block';
    target.classList.add('section--active');
    // Re-trigger reveal animations for the newly shown section
    triggerReveal(target);
  }
}

function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

/* ====================================================
   8. FOCUS PRODUCTIVITY MODE
   ==================================================== */

function initFocusMode() {
  const btn = document.getElementById('focusToggle');
  const sidebar = document.getElementById('sidebar');
  const mainContent = document.getElementById('mainContent');

  btn.addEventListener('click', () => {
    AppState.focusMode = !AppState.focusMode;
    btn.classList.toggle('active', AppState.focusMode);

    if (AppState.focusMode) {
      sidebar.classList.add('focus-mode-hidden');
      mainContent.classList.add('focus-mode');
      Toast.show('Focus mode activated — distractions hidden', 'info');
    } else {
      // On desktop only, show sidebar
      if (window.innerWidth > 640) {
        sidebar.classList.remove('focus-mode-hidden');
      }
      mainContent.classList.remove('focus-mode');
      Toast.show('Focus mode deactivated', 'info');
    }
  });
}

/* ====================================================
   9. EVENTS GRID — Dynamic Event Focus Mode + CRUD
   ==================================================== */

function initEventsGrid() {
  renderEventsGrid();

  document.getElementById('addEventBtn').addEventListener('click', () => {
    addNewEvent();
  });

  document.getElementById('addEventDetailBtn')?.addEventListener('click', () => {
    addNewEvent(true);
  });
}

function renderEventsGrid() {
  const grid = document.getElementById('eventsGrid');
  if (!grid) return;
  grid.innerHTML = '';

  eventsData.forEach((ev, idx) => {
    const card = createEventCard(ev, idx);
    grid.appendChild(card);
  });
}

function createEventCard(ev, idx) {
  const card = document.createElement('div');
  card.className = 'event-card';
  card.dataset.id = ev.id;
  card.style.animationDelay = `${idx * 0.08}s`;
  card.style.opacity = '0';

  card.innerHTML = `
    <div class="event-card-color" style="background:${ev.color}"></div>
    <div class="event-card-header">
      <h3 class="event-card-title">${ev.title}</h3>
      <button class="event-card-delete" title="Remove event">
        ${svgIcon('<path d="M3 6h18M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6M10 11v6M14 11v6M9 6V4h6v2"/>',  '12px')}
      </button>
    </div>
    <div class="event-card-date">
      ${svgIcon('<path d="M8 2v3M16 2v3M3 9h18M5 4h14a2 2 0 012 2v13a2 2 0 01-2 2H5a2 2 0 01-2-2V6a2 2 0 012-2z"/>')}
      ${ev.date}
    </div>
    <p class="event-card-desc">${ev.desc}</p>
    <div class="event-card-footer">
      <span class="event-card-category ${ev.catClass}">${ev.category}</span>
      <span class="event-card-attendees">
        ${svgIcon('<path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"/>')}
        ${ev.attendees.toLocaleString()}
      </span>
    </div>
  `;

  // Dynamic Event Focus Mode: click to focus
  card.addEventListener('click', (e) => {
    // Don't focus if delete was clicked
    if (e.target.closest('.event-card-delete')) return;
    toggleEventFocus(card, ev.id);
  });

  // Delete
  card.querySelector('.event-card-delete').addEventListener('click', (e) => {
    e.stopPropagation();
    removeEventCard(card, ev.id);
  });

  return card;
}

/** Toggle focus mode on an event card */
function toggleEventFocus(card, id) {
  const overlay = document.getElementById('focusOverlay');

  if (AppState.focusedEventId === id) {
    // Unfocus
    AppState.focusedEventId = null;
    card.classList.remove('focused');
    overlay.classList.remove('active');
    overlay.removeEventListener('click', unfocusAll);
  } else {
    // Unfocus previous
    document.querySelectorAll('.event-card.focused').forEach(c => c.classList.remove('focused'));

    AppState.focusedEventId = id;
    card.classList.add('focused');
    overlay.classList.add('active');

    // Clicking overlay = close focus
    const unfocusAll = () => {
      card.classList.remove('focused');
      overlay.classList.remove('active');
      AppState.focusedEventId = null;
    };
    overlay.addEventListener('click', unfocusAll, { once: true });
  }
}

/** Animate-remove an event card */
function removeEventCard(card, id) {
  // Close focus if this was focused
  if (AppState.focusedEventId === id) {
    document.getElementById('focusOverlay').classList.remove('active');
    AppState.focusedEventId = null;
  }

  card.classList.add('removing');
  card.addEventListener('animationend', () => {
    card.remove();
    // Remove from data
    const idx = eventsData.findIndex(e => e.id === id);
    if (idx !== -1) eventsData.splice(idx, 1);
    Toast.show('Event removed', 'danger');
  }, { once: true });
}

/** Add a new simulated event */
function addNewEvent(toAccordion = false) {
  const newEvent = {
    id: uid(),
    title: 'New Event ' + eventsData.length,
    date: 'May ' + (eventsData.length + 1) + ', 2025',
    category: 'Workshop',
    catClass: 'cat-workshop',
    color: '#f43f5e',
    desc: 'A newly added event. Click to focus and explore details.',
    attendees: Math.floor(Math.random() * 200) + 50,
    location: 'TBD',
    organizer: 'Your Team',
    budget: 'TBD',
    status: 'Planning',
  };

  eventsData.push(newEvent);

  const grid = document.getElementById('eventsGrid');
  if (grid) {
    const card = createEventCard(newEvent, eventsData.length - 1);
    grid.appendChild(card);
    // Trigger animation
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        card.style.opacity = '';
      });
    });
  }

  // Also add to accordion if requested
  if (toAccordion) {
    renderAccordion();
  }

  Toast.show(`"${newEvent.title}" added successfully`, 'success');
}

/* ====================================================
   10. TASK ENERGY INDICATOR
   ==================================================== */

function updateEnergyIndicator() {
  const totalTasks = tasksData.length;
  const doneTasks = tasksData.filter(t => t.col === 'done').length;
  const inProgressTasks = tasksData.filter(t => t.col === 'inprogress').length;
  const todoTasks = tasksData.filter(t => t.col === 'todo').length;

  const percent = totalTasks > 0 ? Math.round((doneTasks / totalTasks) * 100) : 0;

  // Update ring
  const ringFill = document.getElementById('ringFill');
  const circumference = 2 * Math.PI * 50; // r=50
  const offset = circumference - (percent / 100) * circumference;
  if (ringFill) {
    ringFill.style.strokeDasharray = circumference;
    ringFill.style.strokeDashoffset = offset;
  }

  // Update % text
  const energyPctEl = document.getElementById('energyPercent');
  if (energyPctEl) energyPctEl.textContent = percent + '%';

  // Update center value
  const ringValueEl = document.getElementById('ringValue');
  if (ringValueEl) ringValueEl.textContent = doneTasks;

  // Update energy bars
  const maxBar = totalTasks || 1;
  const todoFill = document.querySelector('[data-color="rose"]');
  const inpFill = document.querySelector('[data-color="amber"]');
  const doneFill = document.querySelector('[data-color="emerald"]');

  if (todoFill) todoFill.style.width = Math.round((todoTasks / maxBar) * 100) + '%';
  if (inpFill) inpFill.style.width = Math.round((inProgressTasks / maxBar) * 100) + '%';
  if (doneFill) doneFill.style.width = Math.round((doneTasks / maxBar) * 100) + '%';

  // Update counts
  const ebar = document.querySelectorAll('.ebar-count');
  if (ebar[0]) ebar[0].textContent = todoTasks;
  if (ebar[1]) ebar[1].textContent = inProgressTasks;
  if (ebar[2]) ebar[2].textContent = doneTasks;

  // Task energy animation speed: more done = calmer pulse
  if (percent >= 60) {
    document.body.classList.add('high-energy');
  } else {
    document.body.classList.remove('high-energy');
  }
}

/* ====================================================
   11. KANBAN BOARD — Drag Simulation (no libraries)
   ==================================================== */

let draggedCard = null;
let dragSource = null;

function initKanban() {
  renderKanban();

  // Add task button
  document.getElementById('openAddTaskModal').addEventListener('click', () => {
    openModal('taskModal');
  });

  document.getElementById('saveTaskBtn').addEventListener('click', saveNewTask);
  document.getElementById('closeTaskModal').addEventListener('click', () => closeModal('taskModal'));
  document.getElementById('cancelTaskModal').addEventListener('click', () => closeModal('taskModal'));
}

function renderKanban() {
  ['todo', 'inprogress', 'done'].forEach(colId => {
    const container = document.getElementById(`col${capitalize(colId)}`);
    if (!container) return;

    const tasks = tasksData.filter(t => t.col === colId);
    container.innerHTML = '';

    if (tasks.length === 0) {
      container.innerHTML = `<div class="empty-state">
        ${svgIcon('<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/>', '28px')}
        <p>Drop tasks here</p>
      </div>`;
    } else {
      tasks.forEach((task, idx) => {
        const card = createTaskCard(task, idx);
        container.appendChild(card);
      });
    }

    updateColCounts();
    setupDropzone(container);
  });
}

function createTaskCard(task, idx) {
  const card = document.createElement('div');
  card.className = 'task-card';
  card.dataset.id = task.id;
  card.draggable = true;
  card.style.animationDelay = `${idx * 0.06}s`;

  card.innerHTML = `
    <button class="task-card-delete">
      ${svgIcon('<path d="M18 6L6 18M6 6l12 12"/>', '11px')}
    </button>
    <div class="task-card-title">${task.title}</div>
    <div class="task-card-meta">
      <span class="task-card-event">${task.event}</span>
      <span class="task-priority task-priority--${task.priority}">${task.priority}</span>
    </div>
  `;

  // Drag events
  card.addEventListener('dragstart', handleDragStart);
  card.addEventListener('dragend', handleDragEnd);

  // Delete
  card.querySelector('.task-card-delete').addEventListener('click', (e) => {
    e.stopPropagation();
    removeTask(card, task.id);
  });

  return card;
}

/** Remove a task card with animation */
function removeTask(card, id) {
  card.classList.add('removing');
  card.addEventListener('animationend', () => {
    const idx = tasksData.findIndex(t => t.id === id);
    if (idx !== -1) tasksData.splice(idx, 1);
    card.remove();
    updateColCounts();
    updateEnergyIndicator();
    Toast.show('Task deleted', 'danger');
    // Re-check empty states
    ['todo', 'inprogress', 'done'].forEach(col => {
      const container = document.getElementById(`col${capitalize(col)}`);
      if (container && container.querySelectorAll('.task-card').length === 0) {
        container.innerHTML = `<div class="empty-state">
          ${svgIcon('<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/>', '28px')}
          <p>Drop tasks here</p>
        </div>`;
      }
    });
  }, { once: true });
}

/* ---- Drag & Drop Handlers ---- */
function handleDragStart(e) {
  draggedCard = this;
  dragSource = this.closest('.kanban-col-body');
  this.classList.add('dragging');
  e.dataTransfer.effectAllowed = 'move';
  e.dataTransfer.setData('text/plain', this.dataset.id);
}

function handleDragEnd() {
  this.classList.remove('dragging');
  document.querySelectorAll('.kanban-col').forEach(col => col.classList.remove('drag-over'));
  draggedCard = null;
  dragSource = null;
}

function setupDropzone(container) {
  const col = container.closest('.kanban-col');

  container.addEventListener('dragover', (e) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    col.classList.add('drag-over');
  });

  container.addEventListener('dragleave', (e) => {
    if (!container.contains(e.relatedTarget)) {
      col.classList.remove('drag-over');
    }
  });

  container.addEventListener('drop', (e) => {
    e.preventDefault();
    col.classList.remove('drag-over');

    if (!draggedCard || container === dragSource) return;

    const taskId = e.dataTransfer.getData('text/plain');
    const newCol = container.dataset.col;

    // Update data
    const task = tasksData.find(t => t.id === taskId);
    if (task) {
      task.col = newCol;

      // Re-render both affected columns
      renderKanban();
      updateEnergyIndicator();

      Toast.show(`Task moved to "${getColName(newCol)}"`, 'success');
    }
  });
}

function getColName(col) {
  const names = { todo: 'To Do', inprogress: 'In Progress', done: 'Done' };
  return names[col] || col;
}

function updateColCounts() {
  ['todo', 'inprogress', 'done'].forEach(col => {
    const count = tasksData.filter(t => t.col === col).length;
    const el = document.getElementById(`${col}Count`);
    if (el) el.textContent = count;
  });
}

/** Save new task from modal */
function saveNewTask() {
  const titleInput = document.getElementById('taskTitleInput');
  const eventInput = document.getElementById('taskEventInput');
  const colInput = document.getElementById('taskColInput');
  const priorityInput = document.querySelector('input[name="priority"]:checked');

  const title = titleInput.value.trim();
  if (!title) {
    titleInput.focus();
    titleInput.style.borderColor = 'var(--color-rose)';
    setTimeout(() => titleInput.style.borderColor = '', 2000);
    return;
  }

  const newTask = {
    id: uid(),
    title,
    event: eventInput.value,
    priority: priorityInput ? priorityInput.value : 'medium',
    col: colInput.value,
  };

  tasksData.push(newTask);
  closeModal('taskModal');
  renderKanban();
  updateEnergyIndicator();
  titleInput.value = '';
  Toast.show(`Task "${title}" added`, 'success');
}

/* ====================================================
   12. SMART TIMELINE
   ==================================================== */

function initTimeline() {
  const track = document.getElementById('timelineTrack');
  if (!track) return;

  timelineData.forEach((item, idx) => {
    const el = document.createElement('div');
    el.className = `timeline-item${item.active ? ' active-event' : ''}`;
    el.dataset.id = item.id;
    el.style.transitionDelay = `${idx * 0.1}s`;

    el.innerHTML = `
      <div class="timeline-dot"></div>
      <div class="timeline-card">
        <div class="timeline-time">${item.time}</div>
        <div class="timeline-title">${item.title}</div>
        <p class="timeline-desc">${item.desc}</p>
        <div class="timeline-tags">
          ${item.tags.map(t => `<span class="timeline-tag">${t}</span>`).join('')}
        </div>
      </div>
    `;

    track.appendChild(el);
  });

  // Animate timeline items on scroll (using IntersectionObserver)
  setupTimelineObserver();
}

/** Scroll-animated timeline items */
function setupTimelineObserver() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.timeline-item').forEach(item => {
    observer.observe(item);
  });
}

/* ====================================================
   13. ACCORDION — Event Info (Glass-like cards)
   ==================================================== */

function initAccordion() {
  renderAccordion();
}

function renderAccordion() {
  const list = document.getElementById('accordionList');
  if (!list) return;
  list.innerHTML = '';

  eventsData.forEach((ev, idx) => {
    const item = createAccordionItem(ev, idx);
    list.appendChild(item);
  });
}

function createAccordionItem(ev, idx) {
  const item = document.createElement('div');
  item.className = 'accordion-item';
  item.dataset.id = ev.id;
  item.style.animationDelay = `${idx * 0.07}s`;

  item.innerHTML = `
    <div class="accordion-header">
      <div class="accordion-icon-wrap ${ev.catClass}" style="background:${hexToRgba(ev.color, 0.12)}; color:${ev.color}">
        ${svgIcon('<path d="M8 2v3M16 2v3M3 9h18M5 4h14a2 2 0 012 2v13a2 2 0 01-2 2H5a2 2 0 01-2-2V6a2 2 0 012-2z"/>', '17px')}
      </div>
      <div class="accordion-meta">
        <div class="accordion-title">${ev.title}</div>
        <div class="accordion-subtitle">${ev.date} · ${ev.category} · ${ev.attendees.toLocaleString()} attendees</div>
      </div>
      <div class="accordion-arrow">
        ${svgIcon('<path d="M6 9l6 6 6-6"/>', '14px')}
      </div>
    </div>
    <div class="accordion-body">
      <div class="accordion-content">
        <div class="accordion-details">
          <div class="detail-item">
            <div class="detail-label">Location</div>
            <div class="detail-value">${ev.location}</div>
          </div>
          <div class="detail-item">
            <div class="detail-label">Organizer</div>
            <div class="detail-value">${ev.organizer}</div>
          </div>
          <div class="detail-item">
            <div class="detail-label">Budget</div>
            <div class="detail-value">${ev.budget}</div>
          </div>
          <div class="detail-item">
            <div class="detail-label">Status</div>
            <div class="detail-value">${ev.status}</div>
          </div>
        </div>
        <p class="accordion-desc">${ev.desc}</p>
        <div class="accordion-actions">
          <button class="btn-sm">Edit Event</button>
          <button class="btn-sm">View Tasks</button>
          <button class="btn-sm btn-sm--danger acc-delete-btn">Delete</button>
        </div>
      </div>
    </div>
  `;

  // Toggle open/close with smooth height animation
  const header = item.querySelector('.accordion-header');
  const body = item.querySelector('.accordion-body');
  const arrow = item.querySelector('.accordion-arrow');

  header.addEventListener('click', () => {
    const isOpen = item.classList.contains('open');

    // Close all others
    document.querySelectorAll('.accordion-item.open').forEach(openItem => {
      openItem.classList.remove('open');
    });

    if (!isOpen) {
      item.classList.add('open');
    }
  });

  // Delete from accordion
  item.querySelector('.acc-delete-btn').addEventListener('click', (e) => {
    e.stopPropagation();
    item.classList.add('removing');
    item.addEventListener('animationend', () => {
      const dataIdx = eventsData.findIndex(ev2 => ev2.id === ev.id);
      if (dataIdx !== -1) eventsData.splice(dataIdx, 1);
      item.remove();
      // Also remove from events grid
      const gridCard = document.querySelector(`.event-card[data-id="${ev.id}"]`);
      if (gridCard) gridCard.remove();
      Toast.show(`"${ev.title}" deleted`, 'danger');
    }, { once: true });
  });

  return item;
}

/** Convert hex color to rgba */
function hexToRgba(hex, alpha) {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r},${g},${b},${alpha})`;
}

/* ====================================================
   14. MODAL SYSTEM
   ==================================================== */

function openModal(id) {
  const modal = document.getElementById(id);
  if (modal) {
    modal.classList.add('open');
    // Focus first input
    setTimeout(() => {
      const input = modal.querySelector('input, select');
      if (input) input.focus();
    }, 300);
  }
}

function closeModal(id) {
  const modal = document.getElementById(id);
  if (modal) modal.classList.remove('open');
}

// Close modal on backdrop click
document.getElementById('taskModal').addEventListener('click', function(e) {
  if (e.target === this) closeModal('taskModal');
});

/* ====================================================
   15. INTERSECTION OBSERVER — Reveal Animations
   ==================================================== */

function initRevealObserver() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });

  document.querySelectorAll('.reveal-section').forEach(el => observer.observe(el));
}

/** Re-trigger reveal in newly active sections */
function triggerReveal(section) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.05, rootMargin: '0px 0px -20px 0px' });

  section.querySelectorAll('.reveal-section:not(.revealed)').forEach(el => {
    observer.observe(el);
  });

  // Also immediately reveal elements in viewport
  setTimeout(() => {
    section.querySelectorAll('.reveal-section:not(.revealed)').forEach(el => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight) {
        el.classList.add('revealed');
      }
    });
  }, 100);
}

/* ====================================================
   16. INIT — Bootstrap everything
   ==================================================== */

document.addEventListener('DOMContentLoaded', () => {

  // 1. Set up date & greeting
  initGreeting();

  // Ensure initial section visibility (CSS fallback reinforcement)
  document.querySelectorAll('.section').forEach(s => {
    s.style.display = s.classList.contains('section--active') ? 'block' : 'none';
  });

  // 2. Start countdown
  initCountdown();

  // 3. Navigation
  initNavigation();

  // 4. Focus mode toggle
  initFocusMode();

  // 5. Render events grid
  initEventsGrid();

  // 6. Render kanban
  initKanban();

  // 7. Update energy indicator
  updateEnergyIndicator();

  // 8. Render timeline
  initTimeline();

  // 9. Render accordion
  initAccordion();

  // 10. Set up reveal observers
  initRevealObserver();

  // 11. Animate stat counters (with small delay for effect)
  setTimeout(animateCounters, 200);

  // 12. Trigger initial reveals for dashboard section
  setTimeout(() => {
    const dashboard = document.getElementById('sectionDashboard');
    if (dashboard) triggerReveal(dashboard);
  }, 50);

  // 13. Welcome toast
  setTimeout(() => {
    const hour = new Date().getHours();
    let msg = 'Welcome back, Alex!';
    if (hour < 12) msg = 'Good morning! Ready to plan?';
    else if (hour < 17) msg = 'Afternoon planning session started';
    else msg = 'Evening — let\'s review your events';
    Toast.show(msg, 'info');
  }, 800);

  // 14. Handle keyboard shortcuts
  document.addEventListener('keydown', (e) => {
    // ESC = close any modal or focus
    if (e.key === 'Escape') {
      closeModal('taskModal');
      // Unfocus event cards
      document.querySelectorAll('.event-card.focused').forEach(c => c.classList.remove('focused'));
      document.getElementById('focusOverlay').classList.remove('active');
      AppState.focusedEventId = null;
    }
  });

  // 15. Handle window resize (close sidebar on desktop)
  window.addEventListener('resize', () => {
    if (window.innerWidth > 640) {
      document.getElementById('sidebar').classList.remove('is-open');
      document.getElementById('sidebarOverlay').classList.remove('active');
      document.getElementById('hamburger').classList.remove('is-open');
      AppState.sidebarOpen = false;

      // Restore sidebar if not in focus mode
      if (!AppState.focusMode) {
        document.getElementById('sidebar').classList.remove('focus-mode-hidden');
        document.getElementById('mainContent').classList.remove('focus-mode');
        // Apply focus mode sidebar hide if still active
        if (AppState.focusMode) {
          document.getElementById('sidebar').classList.add('focus-mode-hidden');
        }
      }
    }
  });
});
