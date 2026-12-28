let isAr = true;
let activeTab = 'dashboard';

const state = {
  plan: 'Basic',
  users: [
    { name: 'Ahmad Sabbagh', age: 21, email: 'ahmad@bfit.local', role: 'Client', status: 'Active' },
    { name: 'Coach Tariq', age: 30, email: 'tariq@bfit.local', role: 'Coach', status: 'Pending' }
  ],
  goals: [],
  completedWorkouts: new Set(),
  healthLogs: [],
  careLogs: [],
  systemLogs: ['System initialized (Prototype mode)'],
  workouts: [
    { id: 1, titleAr: 'مرونة وتوازن (مناسب لكبار السن)', titleEn: 'Mobility & Balance (Seniors Friendly)', level: 'Beginner', mins: 20 },
    { id: 2, titleAr: 'لياقة شاملة للجسم', titleEn: 'Full Body Conditioning', level: 'Intermediate', mins: 35 },
    { id: 3, titleAr: 'تمارين قوة ومقاومة', titleEn: 'Strength & Resistance', level: 'Advanced', mins: 45 },
    { id: 4, titleAr: 'تنفس واسترخاء ذهني', titleEn: 'Breathing & Mindfulness', level: 'Beginner', mins: 15 }
  ]
};

const i18n = {
  ar: {
    brandSub: 'نموذج أولي',
    navDash: 'لوحة التحكم', navAuth: 'الحسابات والتسجيل', navGoals: 'الأهداف الصحية',
    navWorkouts: 'البرامج والتمارين', navSubs: 'الاشتراكات',
    navHealth: 'الملف الصحي والمزاج', navCare: 'التغذية والرسائل والتقييم', navAdmin: 'لوحة الأدمن',
    langBtn: 'EN | English',
    tabs: {
      dashboard: ['لوحة التحكم', 'ملخص سريع لنشاطك وخطتك في B-Fit'],
      auth: ['الحسابات والتسجيل', 'إنشاء حسابات جديدة وتطبيق حالة Pending للمدربين'],
      goals: ['الأهداف الصحية', 'أضف وتابع أهدافك اليومية بسهولة'],
      workouts: ['البرامج والتمارين', 'تصفّح التمارين حسب المستوى وأكمل جلستك'],
      subs: ['الاشتراكات', 'اختر الباقة المناسبة وفعّلها مباشرة'],
      health: ['الملف الصحي والمزاج', 'تسجيل الحالة الصحية وقياسات الجسم والمزاج'],
      care: ['التغذية والرسائل والتقييم', 'إضافة خطة غذائية، مراسلة، وتقييم'],
      admin: ['لوحة الأدمن', 'اعتماد أو تعليق الحسابات ومراجعة سجل النظام']
    },
    kpi1: 'الأهداف النشطة', kpi2: 'المستخدمون المسجلون', kpi3: 'التمارين المكتملة', kpi4: 'الخطة الحالية',
    weeklyTitle: 'تقدم النشاط الأسبوعي',
    authTitle: 'إنشاء حساب جديد', authBtn: 'إنشاء حساب', usersListTitle: 'الحسابات المسجلة',
    goalsTitle: 'إضافة هدف صحي', goalBtn: 'حفظ الهدف', myGoalsTitle: 'قائمة الأهداف',
    workoutsTitle: 'البرامج والتمارين المقترحة',
    healthTitle: 'الملف الصحي والقياسات', healthBtn: 'حفظ السجل', healthLogsTitle: 'سجل القياسات والمزاج',
    dietTitle: 'خطة غذائية ورسالة مباشرة', careBtn: 'إرسال وحفظ', careLogsTitle: 'الخطط والرسائل والتقييمات',
    adminTitle: 'إدارة واعتماد الحسابات', logsTitle: 'سجل النظام (System Logs)',
    namePh: 'الاسم الكامل', agePh: 'العمر', emailPh: 'البريد الإلكتروني',
    goalPh: 'مثال: إنقاص الوزن', stepsPh: 'هدف الخطوات اليومي', weightPh: 'الوزن المستهدف (kg)',
    conditionPh: 'الحالة الصحية / ملاحظات طبية', weightMetricPh: 'الوزن', heightMetricPh: 'الطول',
    dietPh: 'عنوان / تفاصيل الخطة الغذائية', msgPh: 'رسالة للمدرب أو أخصائي التغذية',
    markDone: 'إكمال التمرين', done: 'مكتمل ✓', delete: 'حذف'
  },
  en: {
    brandSub: 'Web Prototype',
    navDash: 'Dashboard', navAuth: 'Auth & Accounts', navGoals: 'Health Goals',
    navWorkouts: 'Workouts', navSubs: 'Subscriptions',
    navHealth: 'Health & Mood', navCare: 'Diet, Chat & Rating', navAdmin: 'Admin Panel',
    langBtn: 'AR | العربية',
    tabs: {
      dashboard: ['Dashboard', 'Quick overview of your B-Fit activity and plan'],
      auth: ['Auth & Accounts', 'Register users with Pending approval for professionals'],
      goals: ['Health Goals', 'Create and manage your daily wellness targets'],
      workouts: ['Workout Programs', 'Browse routines by level and mark them completed'],
      subs: ['Subscriptions', 'Pick a subscription tier and activate it instantly'],
      health: ['Health Profile & Mood', 'Log health condition, body metrics and mood (1-5)'],
      care: ['Nutrition, Messages & Feedback', 'Assign diet plans, send messages, and rate'],
      admin: ['Admin Dashboard', 'Approve or suspend accounts and inspect system logs']
    },
    kpi1: 'Active Goals', kpi2: 'Registered Users', kpi3: 'Completed Workouts', kpi4: 'Current Plan',
    weeklyTitle: 'Weekly Activity Progress',
    authTitle: 'Create New Account', authBtn: 'Create Account', usersListTitle: 'Registered Accounts',
    goalsTitle: 'Add Health Goal', goalBtn: 'Save Goal', myGoalsTitle: 'Goals List',
    workoutsTitle: 'Recommended Programs',
    healthTitle: 'Health Profile & Body Metrics', healthBtn: 'Save Entry', healthLogsTitle: 'Metrics & Mood Logs',
    dietTitle: 'Diet Plan & Direct Message', careBtn: 'Send & Save', careLogsTitle: 'Plans, Messages & Ratings',
    adminTitle: 'Manage & Verify Accounts', logsTitle: 'System Logs',
    namePh: 'Full Name', agePh: 'Age', emailPh: 'Email Address',
    goalPh: 'e.g. Weight Loss', stepsPh: 'Daily Steps Target', weightPh: 'Target Weight (kg)',
    conditionPh: 'Health condition / medical notes', weightMetricPh: 'Weight', heightMetricPh: 'Height',
    dietPh: 'Diet plan title / details', msgPh: 'Message to coach or nutritionist',
    markDone: 'Mark Complete', done: 'Completed ✓', delete: 'Delete'
  }
};

function $(id) { return document.getElementById(id); }

function addLog(text) {
  const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  state.systemLogs.unshift(`[${time}] ${text}`);
}

function updateKPIs() {
  $('kpiGoals').textContent = state.goals.length;
  $('kpiUsers').textContent = state.users.length;
  $('kpiDone').textContent = state.completedWorkouts.size;
  $('kpiPlan').textContent = state.plan;
  $('activePlanBadge').textContent = state.plan;
}

function renderUsers() {
  const wrap = $('usersList');
  wrap.innerHTML = '';
  state.users.forEach((u) => {
    const div = document.createElement('div');
    div.className = 'item';
    const cls = u.status === 'Active' ? 'status-active' : u.status === 'Pending' ? 'status-pending' : 'status-suspended';
    div.innerHTML = `
      <div><strong>${u.name}</strong><small>${u.role} • ${u.age} • ${u.email}</small></div>
      <span class="status-pill ${cls}">${u.status}</span>
    `;
    wrap.appendChild(div);
  });
}

function renderGoals() {
  const t = isAr ? i18n.ar : i18n.en;
  const wrap = $('goalsList');
  wrap.innerHTML = '';
  state.goals.forEach((g, idx) => {
    const div = document.createElement('div');
    div.className = 'item';
    div.innerHTML = `
      <div><strong>${g.type}</strong><small>${g.steps} steps/day ${g.weight ? '• ' + g.weight + ' kg' : ''}</small></div>
      <button class="del-btn" data-idx="${idx}">${t.delete}</button>
    `;
    wrap.appendChild(div);
  });
  wrap.querySelectorAll('.del-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.goals.splice(Number(btn.dataset.idx), 1);
      addLog('Deleted a health goal');
      renderGoals();
      renderAdmin();
      updateKPIs();
    });
  });
}

function renderWorkouts() {
  const t = isAr ? i18n.ar : i18n.en;
  const filter = $('levelFilter').value;
  const grid = $('workoutsGrid');
  grid.innerHTML = '';
  state.workouts
    .filter((w) => filter === 'All' || w.level === filter)
    .forEach((w) => {
      const done = state.completedWorkouts.has(w.id);
      const card = document.createElement('div');
      card.className = 'workout-card';
      card.innerHTML = `
        <strong>${isAr ? w.titleAr : w.titleEn}</strong>
        <small style="color:var(--muted)">${w.level} • ${w.mins} min</small>
        <button class="primary-btn" data-id="${w.id}">${done ? t.done : t.markDone}</button>
      `;
      card.querySelector('button').addEventListener('click', () => {
        if (done) state.completedWorkouts.delete(w.id);
        else state.completedWorkouts.add(w.id);
        addLog(`${done ? 'Unmarked' : 'Completed'} workout: ${w.titleEn}`);
        renderWorkouts();
        renderAdmin();
        updateKPIs();
      });
      grid.appendChild(card);
    });
}

function renderHealthLogs() {
  const wrap = $('healthLogsList');
  wrap.innerHTML = state.healthLogs.map((h) => `
    <div class="item">
      <div>
        <strong>${h.weight} ${h.wUnit}${h.height ? ` • ${h.height} ${h.hUnit}` : ''} • Mood ${h.mood}/5</strong>
        <small>${h.condition || (isAr ? 'لا توجد ملاحظات صحية' : 'No health condition noted')}</small>
      </div>
    </div>
  `).join('');
}

function renderCareLogs() {
  const wrap = $('careLogsList');
  wrap.innerHTML = state.careLogs.map((c) => `
    <div class="item">
      <div>
        <strong>Diet: ${c.diet} • ★ ${c.rating}/5</strong>
        <small>Message: ${c.message}</small>
      </div>
    </div>
  `).join('');
}

function renderAdmin() {
  const usersWrap = $('adminUsersList');
  usersWrap.innerHTML = '';
  state.users.forEach((u, i) => {
    const div = document.createElement('div');
    div.className = 'item';
    const cls = u.status === 'Active' ? 'status-active' : u.status === 'Pending' ? 'status-pending' : 'status-suspended';
    div.innerHTML = `
      <div><strong>${u.name}</strong><small>${u.role} • ${u.email}</small></div>
      <div class="action-group">
        <span class="status-pill ${cls}">${u.status}</span>
        <button class="approve-btn" data-action="Active" data-i="${i}">Approve</button>
        <button class="del-btn" data-action="Suspended" data-i="${i}">Suspend</button>
      </div>
    `;
    usersWrap.appendChild(div);
  });

  usersWrap.querySelectorAll('button[data-action]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const u = state.users[Number(btn.dataset.i)];
      u.status = btn.dataset.action;
      addLog(`Admin set ${u.name} (${u.role}) to ${u.status}`);
      renderUsers();
      renderAdmin();
    });
  });

  $('systemLogsList').innerHTML = state.systemLogs.map((l) => `<div class="item"><small>${l}</small></div>`).join('');
}

function applyLanguage() {
  const t = isAr ? i18n.ar : i18n.en;
  document.documentElement.lang = isAr ? 'ar' : 'en';
  document.documentElement.dir = isAr ? 'rtl' : 'ltr';

  $('brandSub').textContent = t.brandSub;
  $('navDash').textContent = t.navDash;
  $('navAuth').textContent = t.navAuth;
  $('navGoals').textContent = t.navGoals;
  $('navWorkouts').textContent = t.navWorkouts;
  $('navSubs').textContent = t.navSubs;
  $('navHealth').textContent = t.navHealth;
  $('navCare').textContent = t.navCare;
  $('navAdmin').textContent = t.navAdmin;
  $('langBtn').textContent = t.langBtn;

  $('pageTitle').textContent = t.tabs[activeTab][0];
  $('pageDesc').textContent = t.tabs[activeTab][1];

  $('kpi1Label').textContent = t.kpi1;
  $('kpi2Label').textContent = t.kpi2;
  $('kpi3Label').textContent = t.kpi3;
  $('kpi4Label').textContent = t.kpi4;
  $('weeklyTitle').textContent = t.weeklyTitle;

  $('authTitle').textContent = t.authTitle;
  $('authBtn').textContent = t.authBtn;
  $('usersListTitle').textContent = t.usersListTitle;
  $('goalsTitle').textContent = t.goalsTitle;
  $('goalBtn').textContent = t.goalBtn;
  $('myGoalsTitle').textContent = t.myGoalsTitle;
  $('workoutsTitle').textContent = t.workoutsTitle;
  $('healthTitle').textContent = t.healthTitle;
  $('healthBtn').textContent = t.healthBtn;
  $('healthLogsTitle').textContent = t.healthLogsTitle;
  $('dietTitle').textContent = t.dietTitle;
  $('careBtn').textContent = t.careBtn;
  $('careLogsTitle').textContent = t.careLogsTitle;
  $('adminTitle').textContent = t.adminTitle;
  $('logsTitle').textContent = t.logsTitle;

  $('nameInput').placeholder = t.namePh;
  $('ageInput').placeholder = t.agePh;
  $('emailInput').placeholder = t.emailPh;
  $('goalType').placeholder = t.goalPh;
  $('stepsInput').placeholder = t.stepsPh;
  $('weightInput').placeholder = t.weightPh;
  $('conditionInput').placeholder = t.conditionPh;
  $('weightMetricInput').placeholder = t.weightMetricPh;
  $('heightMetricInput').placeholder = t.heightMetricPh;
  $('dietInput').placeholder = t.dietPh;
  $('msgInput').placeholder = t.msgPh;

  renderUsers();
  renderGoals();
  renderWorkouts();
  renderHealthLogs();
  renderCareLogs();
  renderAdmin();
  updateKPIs();
}

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.nav-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeTab = btn.dataset.tab;
      document.querySelectorAll('.nav-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      document.querySelectorAll('.tab-panel').forEach((p) => p.classList.remove('active'));
      $('tab-' + activeTab).classList.add('active');
      applyLanguage();
    });
  });

  $('langBtn').addEventListener('click', () => {
    isAr = !isAr;
    applyLanguage();
  });

  $('authForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const role = $('roleInput').value;
    const status = (role === 'Coach' || role === 'Nutritionist') ? 'Pending' : 'Active';
    const user = {
      name: $('nameInput').value.trim(),
      age: Number($('ageInput').value),
      email: $('emailInput').value.trim(),
      role,
      status
    };
    state.users.unshift(user);
    addLog(`Registered ${user.name} (${user.role}) as ${status}`);
    $('authMsg').textContent = isAr
      ? `تم إنشاء حساب ${user.name} (${user.role}) بحالة: ${status}`
      : `Created ${user.name} (${user.role}) with status: ${status}`;
    e.target.reset();
    renderUsers();
    renderAdmin();
    updateKPIs();
  });

  $('goalForm').addEventListener('submit', (e) => {
    e.preventDefault();
    state.goals.unshift({
      type: $('goalType').value.trim(),
      steps: Number($('stepsInput').value || 0),
      weight: $('weightInput').value ? Number($('weightInput').value) : null
    });
    addLog('Added a new health goal');
    e.target.reset();
    renderGoals();
    renderAdmin();
    updateKPIs();
  });

  $('levelFilter').addEventListener('change', renderWorkouts);

  document.querySelectorAll('.sub-select-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.plan = btn.dataset.plan;
      addLog(`Activated subscription plan: ${state.plan}`);
      $('subMsg').textContent = isAr
        ? `تم تفعيل باقة ${state.plan} بنجاح.`
        : `${state.plan} plan activated successfully.`;
      renderAdmin();
      updateKPIs();
    });
  });

  $('healthForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const isMetric = $('unitSelect').value === 'metric';
    state.healthLogs.unshift({
      condition: $('conditionInput').value.trim(),
      weight: Number($('weightMetricInput').value),
      height: $('heightMetricInput').value ? Number($('heightMetricInput').value) : null,
      wUnit: isMetric ? 'kg' : 'lbs',
      hUnit: isMetric ? 'cm' : 'in',
      mood: Number($('moodSelect').value)
    });
    addLog('Logged body metrics & mood entry');
    e.target.reset();
    renderHealthLogs();
    renderAdmin();
  });

  $('careForm').addEventListener('submit', (e) => {
    e.preventDefault();
    state.careLogs.unshift({
      diet: $('dietInput').value.trim(),
      message: $('msgInput').value.trim(),
      rating: Number($('ratingSelect').value)
    });
    addLog('Saved diet plan, message & feedback rating');
    e.target.reset();
    renderCareLogs();
    renderAdmin();
  });

  applyLanguage();
});