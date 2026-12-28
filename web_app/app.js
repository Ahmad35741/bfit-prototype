const STORE_KEY = 'bfit_full_prototype_v2';
let isAr = true;
let activeTab = 'dashboard';

const defaultState = {
  plan: 'Basic',
  currentGoal: 'إنقاص الوزن',
  targetWeight: 75,
  users: [
    { name: 'Ahmad Sabbagh', age: 21, email: 'ahmad@bfit.local', role: 'Client', status: 'Active', goal: 'إنقاص الوزن', height: 178, weight: 82, targetWeight: 75, condition: '-', cert: null, price: null },
    { name: 'Coach Tariq', age: 30, email: 'tariq@bfit.local', role: 'Coach', status: 'Pending', cert: 'ACE-Certified.pdf', price: 25 }
  ],
  completedWorkouts: [],
  healthLogs: [
    { date: '2026-12-28', weight: 82, fat: 21.5, waist: 88, chest: 100, arms: 34, wUnit: 'kg', hUnit: 'cm', mood: 4 }
  ],
  diets: [],
  chats: [],
  feedbacks: [],
  notifications: ['Welcome to B-Fit Prototype!'],
  systemLogs: ['System initialized (Prototype v2)'],
  workouts: [
    { id: 1, titleAr: 'مرونة وتوازن (لكبار السن)', titleEn: 'Mobility & Balance (Seniors Friendly)', level: 'Beginner', mins: 20 },
    { id: 2, titleAr: 'لياقة شاملة للجسم', titleEn: 'Full Body Conditioning', level: 'Intermediate', mins: 35 },
    { id: 3, titleAr: 'قوة ومقاومة', titleEn: 'Strength & Resistance', level: 'Advanced', mins: 45 },
    { id: 4, titleAr: 'تنفس واسترخاء ذهني', titleEn: 'Breathing & Mindfulness', level: 'Beginner', mins: 15 }
  ]
};

let state = loadState();
function loadState() {
  try { return { ...defaultState, ...JSON.parse(localStorage.getItem(STORE_KEY) || '{}') }; }
  catch { return structuredClone(defaultState); }
}
function saveState() { localStorage.setItem(STORE_KEY, JSON.stringify(state)); }
function $(id) { return document.getElementById(id); }

function addLog(text) {
  const t = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  state.systemLogs.unshift(`[${t}] ${text}`);
  saveState();
}
function addNotif(text) {
  state.notifications.unshift(text);
  saveState();
}

function renderAll() {
  document.documentElement.lang = isAr ? 'ar' : 'en';
  document.documentElement.dir = isAr ? 'rtl' : 'ltr';
  $('langBtn').textContent = isAr ? 'EN | English' : 'AR | العربية';

  $('kpiLogs').textContent = state.healthLogs.length;
  $('kpiUsers').textContent = state.users.length;
  $('kpiDone').textContent = state.completedWorkouts.length;
  $('kpiNotif').textContent = state.notifications.length;
  $('activePlanBadge').textContent = state.plan;
  $('goalSummary').textContent = state.currentGoal || '-';
  $('targetWeightBadge').textContent = `Target: ${state.targetWeight || '-'} kg`;

  // Users
  $('usersList').innerHTML = state.users.map(u => {
    const cls = u.status === 'Active' ? 'status-active' : u.status === 'Pending' ? 'status-pending' : 'status-suspended';
    const extra = u.role === 'Client'
      ? ` • ${u.height || '-'}cm / ${u.weight || '-'}kg • Goal: ${u.goal || '-'}`
      : `${u.cert ? ' • Cert: ' + u.cert : ''}${u.price ? ' • $' + u.price + '/mo' : ''}`;
    return `<div class="item">
      <div><strong>${u.name}</strong><small>${u.role} • ${u.age} • ${u.email}${extra}</small></div>
      <span class="status-pill ${cls}">${u.status}</span>
    </div>`;
  }).join('');

  // Progress Table
  $('progressTableBody').innerHTML = state.healthLogs.map((h, i) => `
    <tr>
      <td>${h.date}</td>
      <td><strong>${h.weight} ${h.wUnit}</strong></td>
      <td>${h.fat || '-'}%</td>
      <td>${h.waist || '-'} ${h.hUnit}</td>
      <td>${h.chest || '-'} ${h.hUnit}</td>
      <td>${h.arms || '-'} ${h.hUnit}</td>
      <td>${h.mood}/5</td>
      <td><button class="del-btn" onclick="deleteHealthLog(${i})">${isAr ? 'حذف' : 'Del'}</button></td>
    </tr>
  `).join('');

  // Workouts
  const filter = $('levelFilter').value;
  $('workoutsGrid').innerHTML = state.workouts
    .filter(w => filter === 'All' || w.level === filter)
    .map(w => {
      const done = state.completedWorkouts.includes(w.id);
      return `<div class="workout-card">
        <strong>${isAr ? w.titleAr : w.titleEn}</strong>
        <small style="color:var(--muted)">${w.level} • ${w.mins} min</small>
        <button class="primary-btn" onclick="toggleWorkout(${w.id})">${done ? (isAr ? 'مكتمل ✓' : 'Completed ✓') : (isAr ? 'إكمال' : 'Complete')}</button>
      </div>`;
    }).join('');

  // Diets
  $('dietList').innerHTML = state.diets.map(d => `<div class="item"><div><strong>${d.title}</strong><small>${d.details}</small></div></div>`).join('');

  // Chats
  $('chatList').innerHTML = state.chats.map(c => `<div class="item"><div><strong>[${c.type}] → ${c.to}</strong><small>${c.text}${c.attach ? ' • ' + c.attach : ''}</small></div></div>`).join('');

  // Feedback & Notifications
  $('fbList').innerHTML = state.feedbacks.map(f => `<div class="item"><div><strong>${f.cat} • ${f.rating} ★</strong><small>${f.comment}</small></div></div>`).join('');
  $('notifList').innerHTML = state.notifications.map(n => `<div class="item"><small>${n}</small></div>`).join('');

  // Admin
  $('adminUsersList').innerHTML = state.users.map((u, i) => {
    const cls = u.status === 'Active' ? 'status-active' : u.status === 'Pending' ? 'status-pending' : 'status-suspended';
    return `<div class="item">
      <div><strong>${u.name} (${u.role})</strong><small>${u.email}${u.cert ? ' • Cert: ' + u.cert : ''}</small></div>
      <div class="action-group">
        <span class="status-pill ${cls}">${u.status}</span>
        <button class="approve-btn" onclick="setUserStatus(${i},'Active')">Approve</button>
        <button class="del-btn" onclick="setUserStatus(${i},'Suspended')">Suspend</button>
        <button class="del-btn" onclick="deleteUser(${i})">Delete</button>
      </div>
    </div>`;
  }).join('');
  $('systemLogsList').innerHTML = state.systemLogs.map(l => `<div class="item"><small>${l}</small></div>`).join('');
}

window.deleteHealthLog = (i) => { state.healthLogs.splice(i, 1); addLog('Progress row deleted'); saveState(); renderAll(); };
window.toggleWorkout = (id) => {
  const idx = state.completedWorkouts.indexOf(id);
  if (idx >= 0) state.completedWorkouts.splice(idx, 1);
  else state.completedWorkouts.push(id);
  addLog(`Workout #${id} toggled`); saveState(); renderAll();
};
window.setUserStatus = (i, status) => {
  const u = state.users[i];
  u.status = status;
  addLog(`Admin set ${u.name} to ${status}`);
  addNotif(`Account status for ${u.name} updated to ${status}`);
  saveState(); renderAll();
};
window.deleteUser = (i) => {
  const name = state.users[i].name;
  state.users.splice(i, 1);
  addLog(`Admin deleted ${name}`); saveState(); renderAll();
};

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      activeTab = btn.dataset.tab;
      document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
      $('tab-' + activeTab).classList.add('active');
      $('pageTitle').textContent = btn.textContent;
    });
  });

  $('langBtn').addEventListener('click', () => { isAr = !isAr; renderAll(); });

  $('genReportBtn').addEventListener('click', () => {
    const p = $('reportPeriod').value;
    $('reportOutput').textContent = isAr
      ? `تقرير ${p}: سجلات القياس (${state.healthLogs.length})، تمارين مكتملة (${state.completedWorkouts.length})، الهدف (${state.currentGoal}).`
      : `${p} Report: Metric Logs (${state.healthLogs.length}), Completed Workouts (${state.completedWorkouts.length}), Goal (${state.currentGoal}).`;
    addLog(`Generated ${p} progress report`); renderAll();
  });

  $('authForm').addEventListener('submit', e => {
    e.preventDefault();
    const role = $('roleInput').value;
    const status = (role === 'Coach' || role === 'Nutritionist') ? 'Pending' : 'Active';
    const file = $('certInput').files[0];
    const startW = $('startWeightInput').value;
    const goal = $('goalInput').value.trim();
    const targetW = $('targetWeightInput').value;

    const u = {
      name: $('nameInput').value.trim(),
      age: Number($('ageInput').value),
      email: $('emailInput').value.trim(),
      role, status,
      gender: $('genderInput').value,
      height: $('heightInput').value || null,
      weight: startW || null,
      targetWeight: targetW || null,
      goal: goal || null,
      condition: $('conditionInput').value.trim() || null,
      cert: file ? file.name : null,
      price: $('priceMonthly').value ? Number($('priceMonthly').value) : null
    };
    state.users.unshift(u);
    if (role === 'Client') {
      if (goal) state.currentGoal = goal;
      if (targetW) state.targetWeight = targetW;
      if (startW) {
        state.healthLogs.unshift({
          date: new Date().toISOString().slice(0, 10),
          weight: startW, fat: '-', waist: '-', chest: '-', arms: '-',
          wUnit: 'kg', hUnit: 'cm', mood: 5
        });
      }
    }
    addLog(`Registered ${u.name} (${role}) as ${status}`);
    addNotif(`Welcome email/SMS simulated for ${u.email}`);
    $('authMsg').textContent = `${u.name} (${role}) -> ${status}`;
    e.target.reset(); saveState(); renderAll();
  });

  $('resetForm').addEventListener('submit', e => {
    e.preventDefault();
    const code = Math.floor(100000 + Math.random() * 900000);
    const email = $('resetEmail').value.trim();
    $('resetMsg').textContent = `Verification code sent to ${email}: ${code}`;
    addNotif(`Password reset code (${code}) sent to ${email}`);
    addLog(`Password reset requested for ${email}`);
    e.target.reset(); saveState(); renderAll();
  });

  $('healthForm').addEventListener('submit', e => {
    e.preventDefault();
    const metric = $('unitSelect').value === 'metric';
    state.healthLogs.unshift({
      date: new Date().toISOString().slice(0, 10),
      weight: $('weightMetric').value,
      fat: $('fatMetric').value,
      waist: $('waistMetric').value,
      chest: $('chestMetric').value,
      arms: $('armsMetric').value,
      wUnit: metric ? 'kg' : 'lbs',
      hUnit: metric ? 'cm' : 'in',
      mood: $('moodSelect').value
    });
    addLog('New progress row added to table'); e.target.reset(); saveState(); renderAll();
  });

  $('levelFilter').addEventListener('change', renderAll);

  document.querySelectorAll('.sub-select-btn').forEach(btn => {
    btn.addEventListener('click', () => { $('payPlan').value = btn.dataset.plan; });
  });

  $('payForm').addEventListener('submit', e => {
    e.preventDefault();
    const plan = $('payPlan').value;
    const res = $('payResult').value;
    if (res === 'Paid') {
      state.plan = plan;
      addNotif(`Payment succeeded: ${plan} is now Active`);
      $('subMsg').textContent = `Paid ✓ — ${plan} activated`;
    } else {
      addNotif(`Payment failed for ${plan}`);
      $('subMsg').textContent = `Payment Failed — Please retry`;
    }
    addLog(`Payment attempt (${plan}): ${res}`); saveState(); renderAll();
  });

  $('dietForm').addEventListener('submit', e => {
    e.preventDefault();
    state.diets.unshift({ title: $('dietTitleInput').value.trim(), details: $('dietDetailsInput').value.trim() });
    addNotif('New diet plan assigned'); addLog('Diet plan created'); e.target.reset(); saveState(); renderAll();
  });

  $('chatForm').addEventListener('submit', e => {
    e.preventDefault();
    state.chats.unshift({ type: $('chatType').value, to: $('chatTo').value.trim(), text: $('chatText').value.trim(), attach: $('chatAttach').value.trim() });
    addNotif(`Message sent to ${$('chatTo').value.trim()}`); addLog('Chat message sent'); e.target.reset(); saveState(); renderAll();
  });

  $('fbForm').addEventListener('submit', e => {
    e.preventDefault();
    state.feedbacks.unshift({ cat: $('fbCat').value, rating: $('fbRating').value, comment: $('fbComment').value.trim() });
    addLog('Feedback submitted'); e.target.reset(); saveState(); renderAll();
  });

  renderAll();
});