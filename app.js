// Main Application Logic: Auth (Admin / Customer), Password Generator & Interactive Learning UI
const ADMIN_EMAIL = "xixi510191@gmail.com";
const ADMIN_PASS = "PhyuT2442003?";

let state = {
  currentUser: JSON.parse(localStorage.getItem("acca_current_user") || "null"),
  loginMode: "customer", // 'customer' | 'admin'
  users: JSON.parse(localStorage.getItem("acca_users") || "[]"),
  lessons: JSON.parse(localStorage.getItem("acca_lessons") || "null") || LESSONS_DATA,
  activeChapterId: "chapter-1",
  activeTab: "lesson", // 'lesson' | 'comics' | 'tasks'
  adminTab: "users", // 'users' | 'content'
  selectedAnswers: {},
  generatedPasswordBanner: null,
  toast: null
};

function saveState() {
  localStorage.setItem("acca_users", JSON.stringify(state.users));
  localStorage.setItem("acca_lessons", JSON.stringify(state.lessons));
  if (state.currentUser) {
    localStorage.setItem("acca_current_user", JSON.stringify(state.currentUser));
  } else {
    localStorage.removeItem("acca_current_user");
  }
}

function showToast(msg, type = "success") {
  state.toast = { msg, type };
  render();
  setTimeout(() => {
    state.toast = null;
    render();
  }, 3200);
}

function generateStrongPassword() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789@#!";
  let pwd = "";
  for (let i = 0; i < 10; i++) {
    pwd += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return pwd;
}

function handleLogin(e) {
  e.preventDefault();
  const email = document.getElementById("login-email").value.trim().toLowerCase();
  const password = document.getElementById("login-password").value;

  if (state.loginMode === "admin") {
    if (email === ADMIN_EMAIL && password === ADMIN_PASS) {
      state.currentUser = { email: ADMIN_EMAIL, role: "admin", name: "Admin Phyu" };
      saveState();
      render();
    } else {
      showToast("Admin Gmail သို့မဟုတ် Password မှားယွင်းနေပါသည်။", "error");
    }
    return;
  }

  const found = state.users.find(u => u.email.toLowerCase() === email && u.password === password);
  if (!found) {
    showToast("Gmail သို့မဟုတ် Password မှားယွင်းနေပါသည်။ Admin ထံမှ ရယူထားသော အကောင့်ဖြင့် ဝင်ပါ။", "error");
    return;
  }
  if (found.status === "banned") {
    showToast("ဤအကောင့်ကို Admin မှ ယာယီပိတ်ထားပါသည်။", "error");
    return;
  }
  state.currentUser = { email: found.email, role: "customer", name: found.email.split("@")[0] };
  saveState();
  render();
}

function handleLogout() {
  state.currentUser = null;
  saveState();
  render();
}

function handleCreateCustomer(e) {
  e.preventDefault();
  const emailInput = document.getElementById("new-customer-email");
  const email = emailInput.value.trim().toLowerCase();
  if (!email) return;

  const newPwd = generateStrongPassword();
  const existingIdx = state.users.findIndex(u => u.email === email);
  if (existingIdx >= 0) {
    state.users[existingIdx].password = newPwd;
    state.users[existingIdx].status = "active";
  } else {
    state.users.unshift({
      email,
      password: newPwd,
      status: "active",
      createdAt: new Date().toLocaleDateString()
    });
  }
  state.generatedPasswordBanner = { email, password: newPwd };
  emailInput.value = "";
  saveState();
  showToast("Customer အကောင့်နှင့် Password အသစ် ထုတ်ပေးပြီးပါပြီ!");
}

function toggleUserStatus(email) {
  const u = state.users.find(x => x.email === email);
  if (u) {
    u.status = u.status === "active" ? "banned" : "active";
    saveState();
    render();
  }
}

function deleteUser(email) {
  state.users = state.users.filter(x => x.email !== email);
  saveState();
  render();
}

function copyCredentials(email, password) {
  const text = `ACCA & LCCI Learning Login\nGmail: ${email}\nPassword: ${password}`;
  navigator.clipboard?.writeText(text);
  showToast("Gmail နှင့် Password ကို Copy ကူးပြီးပါပြီ!");
}

function handleAddLessonItem(e) {
  e.preventDefault();
  const chapterId = document.getElementById("admin-chapter-select").value;
  const heading = document.getElementById("new-sec-heading").value.trim();
  const content = document.getElementById("new-sec-content").value.trim();
  const example = document.getElementById("new-sec-example").value.trim();

  const ch = state.lessons.find(c => c.id === chapterId);
  if (ch && heading && content) {
    ch.sections.push({ heading, content, example: example || undefined });
    saveState();
    e.target.reset();
    showToast("သင်ခန်းစာ အပိုင်းအသစ် ထည့်သွင်းပြီးပါပြီ!");
  }
}

function selectQuizOption(taskId, optIdx) {
  state.selectedAnswers[taskId] = optIdx;
  render();
}

function renderLogin() {
  const isAdmin = state.loginMode === "admin";
  return `
    <div class="min-h-screen flex items-center justify-center p-4">
      <div class="pastel-card w-full max-w-md rounded-3xl p-8">
        <div class="text-center mb-6">
          <div class="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-tr from-pink-400 to-cyan-400 text-white text-2xl font-bold shadow-md mb-3">
            📚
          </div>
          <h1 class="text-2xl font-bold text-slate-800">ACCA & LCCI Comic Learn</h1>
          <p class="text-sm text-slate-500 mt-1">ဦးမောင်နှင့် စာရေးမ စာရင်းကိုင်သင်ခန်းစာများ</p>
        </div>

        <div class="grid grid-cols-2 gap-2 p-1.5 bg-pink-50/80 rounded-2xl mb-6">
          <button onclick="state.loginMode='customer'; render()" class="py-2.5 rounded-xl text-sm font-semibold transition ${!isAdmin ? 'bg-white text-cyan-600 shadow-sm' : 'text-slate-500'}">
            🎓 ကျောင်းသား (Student)
          </button>
          <button onclick="state.loginMode='admin'; render()" class="py-2.5 rounded-xl text-sm font-semibold transition ${isAdmin ? 'bg-white text-pink-600 shadow-sm' : 'text-slate-500'}">
            👑 Admin Panel
          </button>
        </div>

        <form onsubmit="handleLogin(event)" class="space-y-4">
          <div>
            <label class="block text-xs font-semibold text-slate-600 mb-1.5">Gmail လိပ်စာ</label>
            <input id="login-email" type="email" required
              placeholder="${isAdmin ? 'Admin Gmail ထည့်သွင်းပါ' : 'Admin ထံမှ ရရှိသော Gmail ထည့်ပါ'}"
              class="w-full px-4 py-3 rounded-xl border border-pink-100 bg-white/90 focus:outline-none focus:ring-2 focus:ring-cyan-300 text-sm" />
          </div>
          <div>
            <label class="block text-xs font-semibold text-slate-600 mb-1.5">Password</label>
            <input id="login-password" type="password" required
              placeholder="Password ထည့်သွင်းပါ"
              class="w-full px-4 py-3 rounded-xl border border-pink-100 bg-white/90 focus:outline-none focus:ring-2 focus:ring-cyan-300 text-sm" />
          </div>
          <button type="submit" class="w-full py-3.5 rounded-xl font-bold text-white shadow-md transition transform active:scale-98 ${isAdmin ? 'bg-gradient-to-r from-pink-400 to-rose-400 hover:from-pink-500 hover:to-rose-500' : 'bg-gradient-to-r from-cyan-400 to-teal-400 hover:from-cyan-500 hover:to-teal-500'}">
            ${isAdmin ? 'Admin အဖြစ် ဝင်ရောက်မည်' : 'သင်ခန်းစာ ဝင်ရောက်ဖတ်ရှုမည်'}
          </button>
        </form>
      </div>
    </div>
  `;
}

function renderAdmin() {
  return `
    <div class="max-w-5xl mx-auto p-4 md:p-8">
      <header class="pastel-card rounded-3xl p-5 mb-6 flex flex-wrap items-center justify-between gap-4">
        <div class="flex items-center gap-3">
          <div class="w-11 h-11 rounded-2xl bg-pink-100 text-pink-600 flex items-center justify-center text-xl font-bold">👑</div>
          <div>
            <h1 class="text-lg font-bold text-slate-800">Admin Dashboard</h1>
            <p class="text-xs text-slate-500">${state.currentUser.email}</p>
          </div>
        </div>
        <div class="flex items-center gap-2">
          <button onclick="state.adminTab='users'; render()" class="px-4 py-2 rounded-xl text-xs font-semibold ${state.adminTab==='users' ? 'bg-pink-500 text-white' : 'bg-pink-50 text-pink-600'}">
            🔑 Customer & Password ထုတ်ပေးရန်
          </button>
          <button onclick="state.adminTab='content'; render()" class="px-4 py-2 rounded-xl text-xs font-semibold ${state.adminTab==='content' ? 'bg-cyan-500 text-white' : 'bg-cyan-50 text-cyan-700'}">
            📚 သင်ခန်းစာ ထပ်တင်ရန်
          </button>
          <button onclick="handleLogout()" class="px-4 py-2 rounded-xl text-xs font-semibold bg-slate-100 text-slate-600 hover:bg-slate-200">
            ထွက်မည်
          </button>
        </div>
      </header>

      ${state.adminTab === "users" ? `
        <div class="pastel-card rounded-3xl p-6 mb-6">
          <h2 class="text-base font-bold text-slate-800 mb-1">✨ Customer Gmail ထည့်ပြီး Password အလိုအလျောက် ထုတ်ပေးရန်</h2>
          <p class="text-xs text-slate-500 mb-4">Customer ပေးပို့လာသော Gmail ကို ရိုက်ထည့်လိုက်ရုံဖြင့် Login Password အသစ် တစ်ခါတည်း ထုတ်ပေးပါမည်။</p>
          <form onsubmit="handleCreateCustomer(event)" class="flex flex-col sm:flex-row gap-3">
            <input id="new-customer-email" type="email" required placeholder="customer@gmail.com"
              class="flex-1 px-4 py-3 rounded-xl border border-pink-100 focus:outline-none focus:ring-2 focus:ring-pink-300 text-sm" />
            <button type="submit" class="px-6 py-3 rounded-xl bg-gradient-to-r from-pink-400 to-cyan-400 text-white font-bold text-sm shadow">
              Password Generate လုပ်မည်
            </button>
          </form>

          ${state.generatedPasswordBanner ? `
            <div class="mt-4 p-4 rounded-2xl bg-emerald-50 border border-emerald-200 flex flex-wrap items-center justify-between gap-3">
              <div>
                <p class="text-xs font-bold text-emerald-800">✅ အကောင့်အသစ် အဆင်သင့်ဖြစ်ပါပြီ!</p>
                <p class="text-sm text-emerald-900 mt-1">Gmail: <span class="font-mono font-bold">${state.generatedPasswordBanner.email}</span> | Password: <span class="font-mono font-bold bg-white px-2 py-0.5 rounded">${state.generatedPasswordBanner.password}</span></p>
              </div>
              <button onclick="copyCredentials('${state.generatedPasswordBanner.email}', '${state.generatedPasswordBanner.password}')" class="px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold">
                📋 Copy ကူးမည်
              </button>
            </div>
          ` : ''}
        </div>

        <div class="pastel-card rounded-3xl p-6">
          <h3 class="text-base font-bold text-slate-800 mb-4">📋 ခွင့်ပြုထားသော Customer အကောင့်စာရင်း (${state.users.length})</h3>
          ${state.users.length === 0 ? `<p class="text-sm text-slate-400 text-center py-8">Customer အကောင့် မရှိသေးပါ။ အပေါ်တွင် Gmail ထည့်ပြီး Password ထုတ်ပေးပါ။</p>` : `
            <div class="overflow-x-auto">
              <table class="w-full text-left text-sm">
                <thead>
                  <tr class="border-b border-pink-100 text-xs text-slate-500">
                    <th class="py-3 px-2">Customer Gmail</th>
                    <th class="py-3 px-2">Generated Password</th>
                    <th class="py-3 px-2">အခြေအနေ</th>
                    <th class="py-3 px-2 text-right">စီမံရန်</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-pink-50">
                  ${state.users.map(u => `
                    <tr>
                      <td class="py-3 px-2 font-medium text-slate-800">${u.email}</td>
                      <td class="py-3 px-2 font-mono text-xs bg-slate-50 rounded">${u.password}</td>
                      <td class="py-3 px-2">
                        <span class="px-2.5 py-1 rounded-full text-xs font-semibold ${u.status === 'active' ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'}">
                          ${u.status === 'active' ? 'Active' : 'Banned'}
                        </span>
                      </td>
                      <td class="py-3 px-2 text-right space-x-1">
                        <button onclick="copyCredentials('${u.email}', '${u.password}')" class="px-3 py-1.5 rounded-lg bg-cyan-50 text-cyan-700 text-xs font-semibold">Copy</button>
                        <button onclick="toggleUserStatus('${u.email}')" class="px-3 py-1.5 rounded-lg bg-amber-50 text-amber-700 text-xs font-semibold">${u.status === 'active' ? 'Ban' : 'Unban'}</button>
                        <button onclick="deleteUser('${u.email}')" class="px-3 py-1.5 rounded-lg bg-rose-50 text-rose-600 text-xs font-semibold">ဖျက်မည်</button>
                      </td>
                    </tr>
                  `).join("")}
                </tbody>
              </table>
            </div>
          `}
        </div>
      ` : `
        <div class="pastel-card rounded-3xl p-6">
          <h2 class="text-base font-bold text-slate-800 mb-4">➕ သင်ခန်းစာ ရှင်းလင်းချက်နှင့် ဥပမာအသစ် ထပ်ထည့်ရန်</h2>
          <form onsubmit="handleAddLessonItem(event)" class="space-y-4">
            <div>
              <label class="block text-xs font-semibold text-slate-600 mb-1">Chapter ရွေးချယ်ပါ</label>
              <select id="admin-chapter-select" class="w-full px-4 py-2.5 rounded-xl border border-pink-100 text-sm">
                ${state.lessons.map(c => `<option value="${c.id}">${c.title}</option>`).join("")}
              </select>
            </div>
            <div>
              <label class="block text-xs font-semibold text-slate-600 mb-1">ခေါင်းစဉ် (Heading)</label>
              <input id="new-sec-heading" type="text" required placeholder="ဥပမာ - 3.4 Petty Cash Imprest System" class="w-full px-4 py-2.5 rounded-xl border border-pink-100 text-sm" />
            </div>
            <div>
              <label class="block text-xs font-semibold text-slate-600 mb-1">မြန်မာလို ရှင်းလင်းချက်</label>
              <textarea id="new-sec-content" rows="4" required placeholder="အသေးစိတ် ရှင်းလင်းချက် ရေးပါ..." class="w-full px-4 py-2.5 rounded-xl border border-pink-100 text-sm"></textarea>
            </div>
            <div>
              <label class="block text-xs font-semibold text-slate-600 mb-1">လက်တွေ့ ဥပမာ (Optional)</label>
              <textarea id="new-sec-example" rows="2" placeholder="ဥပမာ - ..." class="w-full px-4 py-2.5 rounded-xl border border-pink-100 text-sm"></textarea>
            </div>
            <button type="submit" class="px-6 py-3 rounded-xl bg-cyan-500 text-white font-bold text-sm shadow">သင်ခန်းစာ ထည့်သွင်းမည်</button>
          </form>
        </div>
      `}
    </div>
  `;
}

function renderStudent() {
  const chapter = state.lessons.find(c => c.id === state.activeChapterId) || state.lessons[0];
  return `
    <div class="max-w-5xl mx-auto p-4 md:p-8">
      <header class="pastel-card rounded-3xl p-5 mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <span class="badge-cyan text-xs font-bold px-3 py-1 rounded-full">ACCA Foundation & LCCI</span>
          <h1 class="text-xl font-bold text-slate-800 mt-1">ဦးမောင်နှင့် စာရေးမ စာရင်းကိုင်သင်ခန်းစာ</h1>
        </div>
        <div class="flex items-center gap-3">
          <span class="text-xs text-slate-500 hidden sm:inline">👤 ${state.currentUser.email}</span>
          <button onclick="handleLogout()" class="px-4 py-2 rounded-xl text-xs font-semibold bg-rose-50 text-rose-600 hover:bg-rose-100">
            အကောင့်ထွက်မည်
          </button>
        </div>
      </header>

      <!-- Chapter Selector -->
      <div class="flex gap-2 overflow-x-auto pb-2 mb-5">
        ${state.lessons.map(c => `
          <button onclick="state.activeChapterId='${c.id}'; render()"
            class="px-5 py-3 rounded-2xl text-sm font-bold whitespace-nowrap transition ${c.id === chapter.id ? 'bg-gradient-to-r from-cyan-400 to-teal-400 text-white shadow-md' : 'pastel-card text-slate-600 hover:bg-white'}">
            Chapter ${c.chapterNumber}
          </button>
        `).join("")}
      </div>

      <!-- Chapter Header & Sub-tabs -->
      <div class="pastel-card rounded-3xl p-6 mb-6">
        <h2 class="text-xl md:text-2xl font-bold text-slate-800">${chapter.title}</h2>
        <p class="text-sm text-slate-500 mt-1">${chapter.subtitle}</p>

        <div class="flex flex-wrap gap-2 mt-5 pt-4 border-t border-pink-100">
          <button onclick="state.activeTab='lesson'; render()" class="px-4 py-2.5 rounded-xl text-xs font-bold transition ${state.activeTab==='lesson' ? 'bg-pink-500 text-white shadow-sm' : 'bg-pink-50 text-pink-700'}">
            📖 သင်ခန်းစာနှင့် ဥပမာများ (${chapter.sections.length})
          </button>
          <button onclick="state.activeTab='comics'; render()" class="px-4 py-2.5 rounded-xl text-xs font-bold transition ${state.activeTab==='comics' ? 'bg-purple-500 text-white shadow-sm' : 'bg-purple-50 text-purple-700'}">
            🎨 ကာတွန်းနှင့် Meme များ (${chapter.panels.length})
          </button>
          <button onclick="state.activeTab='tasks'; render()" class="px-4 py-2.5 rounded-xl text-xs font-bold transition ${state.activeTab==='tasks' ? 'bg-cyan-500 text-white shadow-sm' : 'bg-cyan-50 text-cyan-700'}">
            🎯 အစမ်း Task လေ့ကျင့်ခန်း (${chapter.tasks.length})
          </button>
        </div>
      </div>

      <!-- Tab Content -->
      ${state.activeTab === "lesson" ? `
        <div class="space-y-5">
          ${chapter.sections.map(sec => `
            <div class="pastel-card rounded-3xl p-6">
              <h3 class="text-base md:text-lg font-bold text-cyan-800 mb-2">${sec.heading}</h3>
              <p class="text-sm leading-relaxed text-slate-700 mb-3">${sec.content}</p>
              ${sec.formula ? `
                <div class="p-3.5 rounded-2xl bg-cyan-50/80 border border-cyan-200 text-cyan-900 font-bold text-sm mb-3">
                  📐 ပုံသေနည်း: ${sec.formula}
                </div>
              ` : ''}
              ${sec.bullets ? `
                <ul class="space-y-2 mb-3">
                  ${sec.bullets.map(b => `
                    <li class="text-sm text-slate-700 flex items-start gap-2">
                      <span class="text-pink-500 font-bold mt-0.5">•</span>
                      <span>${b}</span>
                    </li>
                  `).join("")}
                </ul>
              ` : ''}
              ${sec.example ? `
                <div class="p-4 rounded-2xl bg-amber-50/80 border border-amber-200 text-sm text-amber-950">
                  <span class="font-bold text-amber-800">💡 နားလည်လွယ်စေရန် ဥပမာ:</span> ${sec.example}
                </div>
              ` : ''}
            </div>
          `).join("")}
        </div>
      ` : ''}

      ${state.activeTab === "comics" ? `
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          ${chapter.panels.map(p => `
            <div class="pastel-card rounded-3xl p-5">
              <div class="flex items-center justify-between mb-3">
                <span class="${p.type === 'comic' ? 'badge-pink' : 'badge-purple'} text-xs font-bold px-3 py-1 rounded-full">
                  ${p.type === 'comic' ? '💬 Comic Strip' : '😂 Accounting Meme'}
                </span>
              </div>
              ${getIllustrationSVG(p.id)}
              <h4 class="font-bold text-slate-800 mt-3 text-sm">${p.title}</h4>
              <p class="text-xs text-slate-600 mt-1 leading-relaxed">${p.caption}</p>
            </div>
          `).join("")}
        </div>
      ` : ''}

      ${state.activeTab === "tasks" ? `
        <div class="space-y-5">
          ${chapter.tasks.map((t, idx) => {
            const chosen = state.selectedAnswers[t.id];
            const answered = chosen !== undefined;
            const isCorrect = chosen === t.correctAnswer;
            return `
              <div class="pastel-card rounded-3xl p-6">
                <div class="flex items-center gap-2 mb-2">
                  <span class="badge-cyan text-xs font-bold px-3 py-1 rounded-full">Task ${idx + 1}</span>
                </div>
                <p class="font-bold text-slate-800 text-sm md:text-base mb-4">${t.question}</p>
                <div class="space-y-2.5">
                  ${t.options.map((opt, oIdx) => {
                    let btnStyle = "bg-white border-pink-100 hover:bg-pink-50/50 text-slate-700";
                    if (answered) {
                      if (oIdx === t.correctAnswer) btnStyle = "bg-emerald-50 border-emerald-400 text-emerald-900 font-bold";
                      else if (oIdx === chosen) btnStyle = "bg-rose-50 border-rose-400 text-rose-900";
                    }
                    return `
                      <button onclick="selectQuizOption('${t.id}', ${oIdx})"
                        class="w-full text-left px-4 py-3 rounded-2xl border text-sm transition flex items-center justify-between ${btnStyle}">
                        <span>${opt}</span>
                        ${answered && oIdx === t.correctAnswer ? '<span>✅</span>' : ''}
                        ${answered && oIdx === chosen && oIdx !== t.correctAnswer ? '<span>❌</span>' : ''}
                      </button>
                    `;
                  }).join("")}
                </div>
                ${answered ? `
                  <div class="mt-4 p-4 rounded-2xl text-xs md:text-sm ${isCorrect ? 'bg-emerald-50 text-emerald-900 border border-emerald-200' : 'bg-amber-50 text-amber-900 border border-amber-200'}">
                    <p class="font-bold mb-1">${isCorrect ? '🎉 မှန်ကန်ပါတယ်!' : '💡 ပြန်လည်လေ့လာကြည့်ရအောင်:'}</p>
                    <p>${t.explanation}</p>
                  </div>
                ` : ''}
              </div>
            `;
          }).join("")}
        </div>
      ` : ''}
    </div>
  `;
}

function render() {
  const app = document.getElementById("app");
  const toastHtml = state.toast ? `
    <div class="fixed bottom-5 right-5 z-50 px-5 py-3 rounded-2xl shadow-lg text-sm font-bold text-white ${state.toast.type === 'error' ? 'bg-rose-500' : 'bg-teal-600'}">
      ${state.toast.msg}
    </div>
  ` : "";

  if (!state.currentUser) {
    app.innerHTML = renderLogin() + toastHtml;
  } else if (state.currentUser.role === "admin") {
    app.innerHTML = renderAdmin() + toastHtml;
  } else {
    app.innerHTML = renderStudent() + toastHtml;
  }
}

render();
