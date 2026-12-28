let isAr = true;
let activeTab = 'dashboard';

const state = {
  plan: 'Basic',
  users: [{ name: 'Ahmad Sabbagh', age: 21, email: 'ahmad@bfit.local', role: 'Client', status: 'Active' }],
  goals: [],
  completedWorkouts: new Set(),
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
    langBtn: 'EN | English',
    tabs: {
      dashboard: ['لوحة التحكم', 'ملخص سريع لنشاطك وخطتك في B-Fit'],
      auth: ['الحسابات والتسجيل', 'إنشاء حسابات جديدة وتطبيق حالة Pending للمدربين'],
      goals: ['الأهداف الصحية', 'أضف وتابع أهدافك اليومية بسهولة'],
      workouts: ['البرامج والتمارين', 'تصفّح التمارين حسب المستوى وأكمل جلستك'],
      subs: ['الاشتراكات', 'اختر الباقة المناسبة وفعّلها مباشرة']
    },
    kpi1: 'الأهداف النشطة', kpi2: 'المستخدمون المسجلون', kpi3: 'التمارين المكتملة', kpi4: 'الخطة الحالية',
    weeklyTitle: 'تقدم النشاط الأسبوعي',
    authTitle: 'إنشاء حساب جديد', authBtn: 'إنشاء حساب', usersListTitle: 'الحسابات المسجلة',
    goalsTitle: 'إضافة هدف صحي', goalBtn: 'حفظ الهدف', myGoalsTitle: 'قائمة الأهداف',
    workoutsTitle: 'البرامج والتمارين المقترحة',
    namePh: 'الاسم الكامل', agePh: 'العمر', emailPh: 'البريد الإلكتروني',
    goalPh: 'مثال: إنقاص الوزن', stepsPh: 'هدف الخطوات اليومي', weightPh: 'الوزن المستهدف (kg)',
    markDone: 'إكمال التمرين', done: 'مكتمل ✓', delete: 'حذف'
  },
  en: {
    brandSub: 'Web Prototype',
    navDash: 'Dashboard', navAuth: 'Auth & Accounts', navGoals: 'Health Goals',
    navWorkouts: 'Workouts', navSubs: 'Subscriptions',
    langBtn: 'AR | العربية',
    tabs: {
      dashboard: ['Dashboard', 'Quick overview of your B-Fit activity and plan'],
      auth: ['Auth & Accounts', 'Register users with Pending approval for professionals'],
      goals: ['Health Goals', 'Create and manage your daily wellness targets'],
      workouts: ['Workout Programs', 'Browse routines by level and mark them completed'],
      subs: ['Subscriptions', 'Pick a subscription tier and activate it instantly']
    },
    kpi1: 'Active Goals', kpi2: 'Registered Users', kpi3: 'Completed Workouts', kpi4: 'Current Plan',
    weeklyTitle: 'Weekly Activity Progress',
    authTitle: 'Create New Account', authBtn: 'Create Account', usersListTitle: 'Registered Accounts',
    goalsTitle: 'Add Health Goal', goalBtn: 'Save Goal', myGoalsTitle: 'Goals List',
    workoutsTitle: 'Recommended Programs',
    namePh: 'Full Name', agePh: 'Age', emailPh: 'Email Address',
    goalPh: 'e.g. Weight Loss', stepsPh: 'Daily Steps Target', weightPh: 'Target Weight (kg)',
    markDone: 'Mark Complete', done: 'Completed ✓', delete: 'Delete'
  }
};

function $(id) { return document.getElementById(id); }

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
    const cls = u.status === 'Active' ? 'status-active' : 'status-pending';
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
      renderGoals();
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
        renderWorkouts();
        updateKPIs();
      });
      grid.appendChild(card);
    });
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

  $('nameInput').placeholder = t.namePh;
  $('ageInput').placeholder = t.agePh;
  $('emailInput').placeholder = t.emailPh;
  $('goalType').placeholder = t.goalPh;
  $('stepsInput').placeholder = t.stepsPh;
  $('weightInput').placeholder = t.weightPh;

  renderUsers();
  renderGoals();
  renderWorkouts();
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
    $('authMsg').textContent = isAr
      ? `تم إنشاء حساب ${user.name} (${user.role}) بحالة: ${status}`
      : `Created ${user.name} (${user.role}) with status: ${status}`;
    e.target.reset();
    renderUsers();
    updateKPIs();
  });

  $('goalForm').addEventListener('submit', (e) => {
    e.preventDefault();
    state.goals.unshift({
      type: $('goalType').value.trim(),
      steps: Number($('stepsInput').value || 0),
      weight: $('weightInput').value ? Number($('weightInput').value) : null
    });
    e.target.reset();
    renderGoals();
    updateKPIs();
  });

  $('levelFilter').addEventListener('change', renderWorkouts);

  document.querySelectorAll('.sub-select-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.plan = btn.dataset.plan;
      $('subMsg').textContent = isAr
        ? `تم تفعيل باقة ${state.plan} بنجاح.`
        : `${state.plan} plan activated successfully.`;
      updateKPIs();
    });
  });

  applyLanguage();
});