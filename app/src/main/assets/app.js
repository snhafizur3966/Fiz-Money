// Fiz Money JS Engine

// 1. DEFAULT DATA MODELS
const DEFAULT_CATEGORIES = {
    "Food": ["Restaurant", "Groceries", "Street Food", "Cafe"],
    "Transport": ["Rickshaw", "Uber/Pathao", "Bus", "Fuel"],
    "Bills": ["Electricity", "Internet", "Rent", "Mobile Recharge"],
    "Health": ["Medicine", "Doctor", "Gym"],
    "Shopping": ["Clothing", "Electronics", "Books"],
    "Entertainment": ["Movies", "Games", "Events"],
    "Education": ["Tuition", "Course", "Stationery"],
    "Other": ["Miscellaneous"]
};

const DEFAULT_PEOPLE = [
    { id: "p-rahim", name: "Rahim", relation: "Friend", note: "Gym buddy" },
    { id: "p-karim", name: "Karim", relation: "Colleague", note: "Project mate" },
    { id: "p-ammi", name: "Ammi", relation: "Family", note: "Home" },
    { id: "p-sara", name: "Sara", relation: "Client", note: "Design freelancing" }
];

const SEEDED_TRANSACTIONS = [
    {
        id: "tx-1",
        title: "Monthly Rent Payment",
        amount: 15000,
        type: "expense",
        category: "Bills",
        subcategory: "Rent",
        date: "2026-05-01",
        note: "Flat rent paid via bank transfer",
        direction: "Spent FOR",
        person: null,
        necessity: "Must"
    },
    {
        id: "tx-2",
        title: "Freelance Branding Project",
        amount: 45000,
        type: "income",
        category: "Other",
        subcategory: "Miscellaneous",
        date: "2026-05-24",
        note: "UI redesign payout for Sara client project",
        direction: "Received FROM",
        person: { id: "p-sara", name: "Sara", relation: "Client" },
        necessity: "Need"
    },
    {
        id: "tx-3",
        title: "Dinner Out with Rahim",
        amount: 2200,
        type: "expense",
        category: "Food",
        subcategory: "Restaurant",
        date: "2026-05-20",
        note: "Dinner treating Rahim at chef's table",
        direction: "Spent FOR",
        person: { id: "p-rahim", name: "Rahim", relation: "Friend" },
        necessity: "Demand"
    },
    {
        id: "tx-4",
        title: "Emergency Cash lent to Karim",
        amount: 5000,
        type: "expense",
        category: "Other",
        subcategory: "Miscellaneous",
        date: "2026-05-18",
        note: "Karim will return next month",
        direction: "Lent TO",
        person: { id: "p-karim", name: "Karim", relation: "Colleague" },
        necessity: "Need"
    },
    {
        id: "tx-5",
        title: "Uber to Office HQ",
        amount: 350,
        type: "expense",
        category: "Transport",
        subcategory: "Uber/Pathao",
        date: "2026-05-15",
        note: "Raining heavily, office ride",
        direction: "Spent FOR",
        person: null,
        necessity: "Need"
    },
    {
        id: "tx-6",
        title: "Ammi's Hypertension Medicines",
        amount: 1200,
        type: "expense",
        category: "Health",
        subcategory: "Medicine",
        date: "2026-05-12",
        note: "Regular month stock",
        direction: "Spent FOR",
        person: { id: "p-ammi", name: "Ammi", relation: "Family" },
        necessity: "Must"
    },
    {
        id: "tx-7",
        title: "Monthly Grocery In-stock",
        amount: 3100,
        type: "expense",
        category: "Food",
        subcategory: "Groceries",
        date: "2026-05-10",
        note: "At super store",
        direction: "Spent FOR",
        person: null,
        necessity: "Must"
    },
    {
        id: "tx-8",
        title: "Borrowed Cash from Rahim",
        amount: 8000,
        type: "income",
        category: "Other",
        subcategory: "Miscellaneous",
        date: "2026-05-05",
        note: "Borrowed for immediate gadget shopping buffer",
        direction: "Borrowed FROM",
        person: { id: "p-rahim", name: "Rahim", relation: "Friend" },
        necessity: "Demand"
    },
    {
        id: "tx-9",
        title: "Cineworld Avengers Ticket",
        amount: 850,
        type: "expense",
        category: "Entertainment",
        subcategory: "Movies",
        date: "2026-05-02",
        note: "Movie night with Rahim",
        direction: "Spent FOR",
        person: { id: "p-rahim", name: "Rahim", relation: "Friend" },
        necessity: "Unnecessary"
    },
    {
        id: "tx-10",
        title: "High-speed optical fiber bill",
        amount: 1000,
        type: "expense",
        category: "Bills",
        subcategory: "Internet",
        date: "2026-04-28",
        note: "Broadband monthly charge",
        direction: "Spent FOR",
        person: null,
        necessity: "Must"
    },
    {
        id: "tx-11",
        title: "Electricity Board Charge",
        amount: 2400,
        type: "expense",
        category: "Bills",
        subcategory: "Electricity",
        date: "2026-04-25",
        note: "DESCO electric bill",
        direction: "Spent FOR",
        person: null,
        necessity: "Must"
    },
    {
        id: "tx-12",
        title: "Leather Running Shoes",
        amount: 4200,
        type: "expense",
        category: "Shopping",
        subcategory: "Clothing",
        date: "2026-04-20",
        note: "Impulse buy, existing pairs were fine",
        direction: "Spent FOR",
        person: null,
        necessity: "Unwanted"
    },
    {
        id: "tx-13",
        title: "Jetpack Compose Udemy purchase",
        amount: 1500,
        type: "expense",
        category: "Education",
        subcategory: "Course",
        date: "2026-04-15",
        note: "Professional android skill up",
        direction: "Spent FOR",
        person: null,
        necessity: "Need"
    },
    {
        id: "tx-14",
        title: "Corporate Main Job Salary",
        amount: 80000,
        type: "income",
        category: "Other",
        subcategory: "Miscellaneous",
        date: "2026-04-10",
        note: "Monthly payout deposit",
        direction: "Received FROM",
        person: null,
        necessity: "Must"
    },
    {
        id: "tx-15",
        title: "Premium Cafe Blend Brew",
        amount: 480,
        type: "expense",
        category: "Food",
        subcategory: "Cafe",
        date: "2026-04-05",
        note: "Coffee chat with Karim",
        direction: "Spent FOR",
        person: { id: "p-karim", name: "Karim", relation: "Colleague" },
        necessity: "Unnecessary"
    }
];

// 2. STATE MANAGER DECLARATION
let transactions = [];
let people = [];
let projects = [];
let customSubcategories = {};
let activeTab = "dashboard";
let activeInsightSubtab = "date";
let themeMode = "dark";

// Chart object trackers
let activeCharts = {};

// Confirm modal tracking
let confirmPromiseResolve = null;

// Initialization execution
window.addEventListener("DOMContentLoaded", () => {
    initApp();
});

function initApp() {
    // Synchronize storage
    themeMode = localStorage.getItem("theme_mode") || "dark";
    setTheme(themeMode);

    customSubcategories = JSON.parse(localStorage.getItem("ledger_custom_subcategories")) || {};
    people = JSON.parse(localStorage.getItem("ledger_people")) || DEFAULT_PEOPLE;
    
    const storedProj = localStorage.getItem("ledger_projects");
    if (storedProj) {
        projects = JSON.parse(storedProj);
    } else {
        projects = [
            { id: "proj-1", name: "Office Renovations", description: "Purchasing ergonomic furniture and hardware" },
            { id: "proj-2", name: "Family Holiday Trip", description: "Travel, stay, and restaurant savings" }
        ];
        localStorage.setItem("ledger_projects", JSON.stringify(projects));
    }

    const storedTx = localStorage.getItem("ledger_transactions");
    if (storedTx) {
        transactions = JSON.parse(storedTx);
    } else {
        transactions = [...SEEDED_TRANSACTIONS];
        localStorage.setItem("ledger_transactions", JSON.stringify(transactions));
    }

    // Populate static structures to elements
    populateDropdownFilters();
    populateFormOptions();
    populateProjectOptions();
    
    // Default tab trigger
    switchTab("dashboard");
    lucide.createIcons();
}

function saveState() {
    localStorage.setItem("ledger_transactions", JSON.stringify(transactions));
    localStorage.setItem("ledger_people", JSON.stringify(people));
    localStorage.setItem("ledger_projects", JSON.stringify(projects));
    localStorage.setItem("ledger_custom_subcategories", JSON.stringify(customSubcategories));
}

function saveProjects() {
    localStorage.setItem("ledger_projects", JSON.stringify(projects));
}

// THEME SYSTEM
function setTheme(mode) {
    themeMode = mode;
    localStorage.setItem("theme_mode", mode);
    
    const html = document.documentElement;
    if (mode === "dark") {
        html.classList.add("dark");
    } else {
        html.classList.remove("dark");
    }

    // Synchronize mobile header symbol
    setTimeout(() => {
        const mobIcon = document.getElementById("theme-icon-mob");
        if (mobIcon) {
            mobIcon.setAttribute("data-lucide", mode === "dark" ? "sun" : "moon");
            lucide.createIcons();
        }
    }, 50);
}

function toggleDarkMode() {
    setTheme(themeMode === "dark" ? "light" : "dark");
    showToast("Theme changed successfully!", "info");
    
    // Re-render charts to adjust for light/dark ticks
    refreshActiveInsightSubtab();
}

// TOAST NOTIFICATIONS DRAWER
function showToast(message, type = "success") {
    const drawer = document.getElementById("toast-drawer");
    if (!drawer) return;

    const toast = document.createElement("div");
    toast.className = `flex items-center gap-3 px-4 py-3 rounded-xl shadow-lg border text-sm transform translate-x-12 opacity-0 transition-all duration-300 pointer-events-auto bg-white dark:bg-slate-900 border-gray-150 dark:border-slate-800 ${
        type === "success" ? "border-l-4 border-l-emerald-500" :
        type === "error" ? "border-l-4 border-l-rose-500" : "border-l-4 border-l-indigo-500"
    }`;

    let icon = "info";
    if (type === "success") icon = "check-circle";
    if (type === "error") icon = "alert-circle";

    toast.innerHTML = `
        <span class="${type === 'success' ? 'text-emerald-500' : type === 'error' ? 'text-rose-500' : 'text-indigo-500'}">
            <i data-lucide="${icon}" class="w-4 h-4"></i>
        </span>
        <div class="flex-1 font-semibold text-gray-700 dark:text-gray-200 text-xxs">${message}</div>
    `;

    drawer.appendChild(toast);
    lucide.createIcons({ attrs: { class: "w-4 h-4" } });

    // Animate in
    setTimeout(() => {
        toast.classList.remove("translate-x-12", "opacity-0");
    }, 10);

    // Fade out and remove
    setTimeout(() => {
        toast.classList.add("translate-x-12", "opacity-0");
        setTimeout(() => toast.remove(), 400);
    }, 4000);
}

// CONFIRM ELEMENT OVERRIDE
function showConfirm(title, description) {
    const modal = document.getElementById("modal-confirm");
    const tEl = document.getElementById("cnf-title");
    const dEl = document.getElementById("cnf-desc");
    
    tEl.innerText = title;
    dEl.innerText = description;
    modal.classList.add("open");

    return new Promise((resolve) => {
        confirmPromiseResolve = resolve;
    });
}

function closeConfirmModal(accepted) {
    const modal = document.getElementById("modal-confirm");
    modal.classList.remove("open");
    if (confirmPromiseResolve) {
        confirmPromiseResolve(accepted);
        confirmPromiseResolve = null;
    }
}

// Attach execute listener
document.getElementById("btn-cnf-execute").addEventListener("click", () => {
    closeConfirmModal(true);
});

// NAVIGATION CORE
function switchTab(tabId) {
    activeTab = tabId;

    // Remove active attributes
    document.querySelectorAll(".nav-btn-side").forEach(btn => btn.classList.remove("active"));
    document.querySelectorAll(".nav-btn-mob").forEach(btn => btn.classList.remove("active"));
    document.querySelectorAll(".page-container").forEach(pg => pg.classList.add("hidden"));

    // Activate selected
    const bSide = document.getElementById(`btn-side-${tabId}`);
    const bMob = document.getElementById(`btn-mob-${tabId}`);
    const pg = document.getElementById(`page-${tabId}`);

    if (bSide) bSide.classList.add("active");
    if (bMob) bMob.classList.add("active");
    if (pg) pg.classList.remove("hidden");

    // Load subtab states and data binds
    if (tabId === "dashboard") {
        renderDashboardTab();
    } else if (tabId === "transactions") {
        renderTransactionsTab();
    } else if (tabId === "insights") {
        switchInsightSubtab(activeInsightSubtab);
    } else if (tabId === "people") {
        renderPeopleTab();
    } else if (tabId === "categories") {
        renderCategoriesTab();
    } else if (tabId === "projects-sync") {
        renderProjectsSyncTab();
    }

    lucide.createIcons();
}

// -------------------------------------------------------------
// METRIC EXTRACTIONS
function getMergedCategoryMap() {
    const out = {};
    for (const cat in DEFAULT_CATEGORIES) {
        out[cat] = [...DEFAULT_CATEGORIES[cat]];
    }
    for (const cat in customSubcategories) {
        if (!out[cat]) out[cat] = [];
        customSubcategories[cat].forEach(sub => {
            if (!out[cat].includes(sub)) out[cat].push(sub);
        });
    }
    return out;
}

// DROPDOWN FORM ENABLERS
function populateDropdownFilters() {
    const cats = getMergedCategoryMap();
    
    // Fill Filters category selector
    const filtCat = document.getElementById("filter-category");
    if (filtCat) {
        filtCat.innerHTML = `<option value="">All Categories</option>`;
        for (const cat in cats) {
            filtCat.innerHTML += `<option value="${cat}">${cat}</option>`;
        }
    }

    // Fill Filters people ledger selector
    const filtPpl = document.getElementById("filter-person");
    if (filtPpl) {
        filtPpl.innerHTML = `<option value="">All People</option>`;
        people.forEach(p => {
            filtPpl.innerHTML += `<option value="${p.id}">${p.name} (${p.relation})</option>`;
        });
    }
}

function populateFilterSubcategories() {
    const catVal = document.getElementById("filter-category").value;
    const filtSub = document.getElementById("filter-subcategory");
    if (!filtSub) return;

    filtSub.innerHTML = `<option value="">All Subcategories</option>`;
    if (!catVal) return;

    const cats = getMergedCategoryMap();
    if (cats[catVal]) {
        cats[catVal].forEach(sub => {
            filtSub.innerHTML += `<option value="${sub}">${sub}</option>`;
        });
    }
}

function populateFormOptions() {
    const cats = getMergedCategoryMap();
    
    // Transaction Category selector
    const txCat = document.getElementById("tx-category");
    if (txCat) {
        txCat.innerHTML = "";
        for (const cat in cats) {
            txCat.innerHTML += `<option value="${cat}">${cat}</option>`;
        }
    }

    // Transaction Person selector
    const txPpl = document.getElementById("tx-person");
    if (txPpl) {
        txPpl.innerHTML = `<option value="">No Associated Person</option>`;
        people.forEach(p => {
            txPpl.innerHTML += `<option value="${p.id}">${p.name} (${p.relation})</option>`;
        });
    }

    // Category Manager parent selection
    const mgrParent = document.getElementById("cat-mgr-parent");
    if (mgrParent) {
        mgrParent.innerHTML = "";
        for (const cat in cats) {
            mgrParent.innerHTML += `<option value="${cat}">${cat}</option>`;
        }
    }
}

function populateModalSubcategories() {
    const catVal = document.getElementById("tx-category").value;
    const subSel = document.getElementById("tx-subcategory");
    if (!subSel) return;

    subSel.innerHTML = "";
    const cats = getMergedCategoryMap();
    if (cats[catVal]) {
        cats[catVal].forEach(sub => {
            subSel.innerHTML += `<option value="${sub}">${sub}</option>`;
        });
    }
}

function toggleDirectionSelectorAvailability() {
    const pVal = document.getElementById("tx-person").value;
    const dirSel = document.getElementById("tx-direction");
    const txType = document.getElementById("tx-type").value; // expense/income

    if (!dirSel) return;

    if (!pVal) {
        dirSel.setAttribute("disabled", "true");
        dirSel.value = "Spent FOR";
        dirSel.className = "px-3 py-2.5 bg-slate-100 dark:bg-slate-855 border border-gray-200 dark:border-slate-800 text-gray-400 rounded-xl text-xs focus:outline-none cursor-not-allowed";
    } else {
        dirSel.removeAttribute("disabled");
        dirSel.className = "px-3 py-2.5 bg-gray-50 dark:bg-slate-850 border border-gray-200 dark:border-slate-800 text-slate-700 dark:text-gray-250 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500 font-bold";
        
        // Suggest smart sensible default direction if none set based on type
        if (txType === "expense") {
            dirSel.value = "Spent FOR";
        } else {
            dirSel.value = "Received FROM";
        }
    }
}


// --- 1. DASHBOARD CONTROLLER ---
function renderDashboardTab() {
    // Totals calculations
    let balanceAbs = 0;
    let incomeSum = 0;
    let expenseSum = 0;

    transactions.forEach(t => {
        if (t.type === "income") {
            incomeSum += t.amount;
        } else {
            expenseSum += t.amount;
        }
    });

    balanceAbs = incomeSum - expenseSum;

    // Savings rates
    let savingsRate = 0;
    if (incomeSum > 0) {
        savingsRate = Math.max(0, Math.round(((incomeSum - expenseSum) / incomeSum) * 100));
    }

    // UI Updates
    document.getElementById("dash-balance").innerHTML = `৳${balanceAbs.toLocaleString()}`;
    document.getElementById("dash-income").innerHTML = `৳${incomeSum.toLocaleString()}`;
    document.getElementById("dash-expenses").innerHTML = `৳${expenseSum.toLocaleString()}`;
    document.getElementById("dash-savings-rate").innerText = `${savingsRate}% Savings Rate`;

    // Modern color classes for aggregate net balance card
    const balEl = document.getElementById("dash-balance").parentElement;
    if (balanceAbs < 0) {
        balEl.className = "metric-card bg-gradient-to-br from-rose-500 to-red-600 text-white rounded-2xl p-6 shadow-xl relative overflow-hidden";
    } else {
        balEl.className = "metric-card bg-gradient-to-br from-indigo-500 to-purple-600 text-white rounded-2xl p-6 shadow-xl relative overflow-hidden";
    }

    // Dashboard Recent 5 transactions
    const recList = document.getElementById("dash-recent-list");
    recList.innerHTML = "";
    
    // Sort reverse chronological
    const sorted = [...transactions].sort((a,b) => new Date(b.date) - new Date(a.date));
    const recent = sorted.slice(0, 5);

    if (recent.length === 0) {
        recList.innerHTML = `<p class="p-6 text-center text-xs text-gray-400">Empty Ledger state. Create transactions to monitor status.</p>`;
    } else {
        recent.forEach(t => {
            const hasPerson = t.person ? true : false;
            recList.innerHTML += `
                <div class="flex items-center justify-between py-3.5 first:pt-0 last:pb-0">
                    <div class="flex items-center gap-3">
                        <div class="p-2 rounded-xl bg-gray-50 dark:bg-slate-850">
                            <i data-lucide="${t.type === 'income' ? 'arrow-down-left' : 'arrow-up-right'}" class="w-4 h-4 ${t.type === 'income' ? 'text-emerald-500' : 'text-rose-500'}"></i>
                        </div>
                        <div>
                            <span class="font-bold text-xs text-slate-800 dark:text-gray-200 block max-w-xs truncate">${t.title}</span>
                            <div class="flex items-center gap-2 mt-0.5">
                                <span class="text-xxxs font-semibold uppercase tracking-wider text-gray-400">${t.category} &rsaquo; ${t.subcategory}</span>
                                <span class="text-xxxs text-gray-400 dark:text-gray-500">•</span>
                                <span class="text-xxxs font-mono text-gray-400">${t.date}</span>
                            </div>
                        </div>
                    </div>
                    <div class="text-right">
                        <span class="text-xs font-bold leading-none block jetbrains-mono ${t.type === 'income' ? 'text-emerald-500' : 'text-rose-500'}">
                            ${t.type === 'income' ? '+' : '-'}৳${t.amount.toLocaleString()}
                        </span>
                        ${hasPerson ? `<span class="inline-block mt-1 text-4xs font-bold text-indigo-500 bg-indigo-50 dark:bg-indigo-950/20 px-1.5 py-0.5 rounded-full">${t.direction} ${t.person.name}</span>` : ""}
                    </div>
                </div>
            `;
        });
    }

    // Dashboard Top Categories Monthly Calculations
    const catProg = document.getElementById("dash-top-categories");
    catProg.innerHTML = "";
    
    // Get current date boundaries
    const now = new Date();
    const currYear = now.getFullYear();
    const currMonth = String(now.getMonth() + 1).padStart(2, "0");
    const prefix = `${currYear}-${currMonth}`;

    const catSums = {};
    let totalPaidThisMonth = 0;

    transactions.forEach(t => {
        if (t.type === "expense" && t.date.startsWith(prefix)) {
            catSums[t.category] = (catSums[t.category] || 0) + t.amount;
            totalPaidThisMonth += t.amount;
        }
    });

    const sortedCats = Object.keys(catSums).map(c => ({ name: c, amount: catSums[c] })).sort((a,b) => b.amount - a.amount).slice(0, 3);

    if (sortedCats.length === 0) {
        catProg.innerHTML = `<p class="text-xxs text-slate-400">No expense records logged in the current calendar month cycle.</p>`;
    } else {
        sortedCats.forEach(c => {
            const pct = Math.max(2, Math.round((c.amount / totalPaidThisMonth) * 100));
            catProg.innerHTML += `
                <div>
                    <div class="flex items-center justify-between text-xxs font-semibold mb-1">
                        <span class="text-gray-650 dark:text-gray-300">${c.name}</span>
                        <span class="text-gray-400">${pct}% (৳${c.amount.toLocaleString()})</span>
                    </div>
                    <div class="w-full bg-gray-100 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
                        <div class="bg-indigo-600 dark:bg-indigo-500 h-full rounded-full" style="width: ${pct}%"></div>
                    </div>
                </div>
            `;
        });
    }

    // Dashboard Top People spent on this month
    const topPpl = document.getElementById("dash-top-people");
    topPpl.innerHTML = "";

    const pplSums = {};
    transactions.forEach(t => {
        if (t.type === "expense" && t.date.startsWith(prefix) && t.person) {
            pplSums[t.person.id] = (pplSums[t.person.id] || 0) + t.amount;
        }
    });

    const sortedPpl = Object.keys(pplSums).map(pid => {
        const pObj = people.find(p => p.id === pid);
        return { name: pObj ? pObj.name : "Unknown", id: pid, amount: pplSums[pid] };
    }).sort((a,b) => b.amount - a.amount).slice(0, 3);

    if (sortedPpl.length === 0) {
        topPpl.innerHTML = `<p class="text-xxs text-slate-400">No linked personal spending records this month.</p>`;
    } else {
        sortedPpl.forEach((p, idx) => {
            topPpl.innerHTML += `
                <div onclick="drilldownToPersonInsights('${p.id}')" class="flex items-center justify-between py-2 cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-850 px-2 rounded-lg transition-all">
                    <div class="flex items-center gap-2">
                        <div class="w-6 h-6 bg-indigo-50 dark:bg-indigo-950/20 text-indigo-500 font-bold rounded-full flex items-center justify-center text-xxs">
                            #${idx + 1}
                        </div>
                        <span class="text-xxs font-bold text-gray-700 dark:text-gray-300 hover:underline">${p.name}</span>
                    </div>
                    <span class="text-xxs font-bold text-rose-500 jetbrains-mono">৳${p.amount.toLocaleString()}</span>
                </div>
            `;
        });
    }

    lucide.createIcons();
}


// --- 2. TRANSACTIONS CONTROLLER ---
function renderTransactionsTab() {
    const sSearch = document.getElementById("filter-search").value.toLowerCase();
    const fFrom = document.getElementById("filter-date-from").value;
    const fTo = document.getElementById("filter-date-to").value;
    const fCat = document.getElementById("filter-category").value;
    const fSub = document.getElementById("filter-subcategory").value;
    const fPpl = document.getElementById("filter-person").value;
    const fNec = document.getElementById("filter-necessity").value;
    const fProj = document.getElementById("filter-project") ? document.getElementById("filter-project").value : "";
    const fSort = document.getElementById("filter-sort").value;

    // Filter logic
    let filtered = transactions.filter(t => {
        const matchesSearch = t.title.toLowerCase().includes(sSearch) || t.note.toLowerCase().includes(sSearch);
        const matchesFrom = fFrom ? new Date(t.date) >= new Date(fFrom) : true;
        const matchesTo = fTo ? new Date(t.date) <= new Date(fTo) : true;
        const matchesCat = fCat ? t.category === fCat : true;
        const matchesSub = fSub ? t.subcategory === fSub : true;
        const matchesPpl = fPpl ? (t.person && t.person.id === fPpl) : true;
        const matchesNec = fNec ? t.necessity === fNec : true;
        const matchesProj = fProj ? t.projectId === fProj : true;

        return matchesSearch && matchesFrom && matchesTo && matchesCat && matchesSub && matchesPpl && matchesNec && matchesProj;
    });

    // Sort loops
    if (fSort === "date-desc") {
        filtered.sort((a,b) => new Date(b.date) - new Date(a.date));
    } else if (fSort === "date-asc") {
        filtered.sort((a,b) => new Date(a.date) - new Date(b.date));
    } else if (fSort === "amount-desc") {
        filtered.sort((a,b) => b.amount - a.amount);
    } else if (fSort === "amount-asc") {
        filtered.sort((a,b) => a.amount - b.amount);
    } else if (fSort === "name-asc") {
        filtered.sort((a,b) => a.title.localeCompare(b.title));
    }

    // Display Table body
    const tbody = document.getElementById("tx-tbody");
    tbody.innerHTML = "";
    
    const emptyState = document.getElementById("tx-empty-state");

    if (filtered.length === 0) {
        emptyState.classList.remove("hidden");
    } else {
        emptyState.classList.add("hidden");
        filtered.forEach(t => {
            const cellPerson = t.person ? `
                <div>
                    <span onclick="drilldownToPersonInsights('${t.person.id}')" class="text-xs text-indigo-600 hover:underline font-bold cursor-pointer block">${t.person.name}</span>
                    <span class="text-xxxs text-gray-400 block">${t.direction}</span>
                </div>
            ` : `<span class="text-xs text-gray-400 font-medium">—</span>`;

            const tProj = t.projectId ? (projects.find(p => p.id === t.projectId) || null) : null;
            const projectBadge = tProj ? `
                <span class="inline-flex items-center gap-0.5 text-[9px] text-indigo-600 dark:text-indigo-400 font-extrabold bg-indigo-50 dark:bg-indigo-950/50 px-1 py-0.5 rounded-md border border-indigo-100 dark:border-indigo-900/40">
                    Portfolio: ${tProj.name}
                </span>
            ` : "";

            tbody.innerHTML += `
                <tr class="hover:bg-gray-50/50 dark:hover:bg-slate-850/50 transition-colors">
                    <td class="p-4">
                        <div class="flex items-center gap-1.5 flex-wrap">
                            <span class="font-bold text-gray-800 dark:text-gray-200 block text-xs leading-normal">${t.title}</span>
                            ${projectBadge}
                        </div>
                        <div class="flex items-center gap-2 mt-0.5 text-xxxs text-gray-400 font-mono">
                            <span>${t.date}</span>
                            ${t.note ? `<span class="font-sans italic text-gray-400 truncate max-w-xs" title="${t.note}">&bull; "${t.note}"</span>` : ""}
                        </div>
                    </td>
                    <td class="p-4 font-semibold text-xxxs text-gray-500 uppercase tracking-wider">
                        ${t.category} &rsaquo; <span class="text-slate-400 dark:text-slate-400">${t.subcategory}</span>
                    </td>
                    <td class="p-4">
                        <span class="inline-block text-4xs font-extrabold uppercase px-2 py-0.5 rounded-full badge-${t.necessity}">${t.necessity}</span>
                    </td>
                    <td class="p-4">${cellPerson}</td>
                    <td class="p-4 text-right">
                        <span class="font-bold jetbrains-mono text-xs ${t.type === 'income' ? 'text-emerald-500' : 'text-rose-500'}">
                            ${t.type === 'income' ? '+' : '-'}৳${t.amount.toLocaleString()}
                        </span>
                    </td>
                    <td class="p-4">
                        <div class="flex items-center justify-center gap-2">
                            <button onclick="openTransactionModal('${t.id}')" class="p-2 text-indigo-500 hover:bg-indigo-50 dark:hover:bg-indigo-950/20 rounded-xl transition-all" title="Edit">
                                <i data-lucide="edit-3" class="w-3.5 h-3.5"></i>
                            </button>
                            <button onclick="triggerDeleteTransaction('${t.id}')" class="p-2 text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/20 rounded-xl transition-all" title="Delete">
                                <i data-lucide="trash-2" class="w-3.5 h-3.5"></i>
                            </button>
                        </div>
                    </td>
                </tr>
            `;
        });
    }

    lucide.createIcons();
}

function handleTransactionSubmit(e) {
    e.preventDefault();

    const txId = document.getElementById("tx-id").value;
    const title = document.getElementById("tx-title").value.trim();
    const amountVal = parseFloat(document.getElementById("tx-amount").value);
    const type = document.getElementById("tx-type").value;
    const category = document.getElementById("tx-category").value;
    const subcategory = document.getElementById("tx-subcategory").value;
    const date = document.getElementById("tx-date").value;
    const note = document.getElementById("tx-note").value.trim();
    const personId = document.getElementById("tx-person").value;
    const direction = document.getElementById("tx-direction").value;
    const necessity = document.getElementById("tx-necessity").value;

    if (amountVal <= 0 || isNaN(amountVal)) {
        showToast("Transaction amount must be positive!", "error");
        return;
    }

    let pObj = null;
    if (personId) {
        const found = people.find(p => p.id === personId);
        if (found) {
            pObj = { id: found.id, name: found.name, relation: found.relation };
        }
    }

    const projectId = document.getElementById("tx-project") ? document.getElementById("tx-project").value : "";

    const payload = {
        id: txId ? txId : "tx-" + Date.now(),
        title,
        amount: amountVal,
        type,
        category,
        subcategory,
        date,
        note,
        direction: personId ? direction : "Spent FOR",
        person: pObj,
        necessity,
        projectId: projectId ? projectId : null
    };

    if (txId) {
        // Edit flow
        const idx = transactions.findIndex(t => t.id === txId);
        if (idx !== -1) {
            transactions[idx] = payload;
            showToast("Transaction modified successfully!", "success");
        }
    } else {
        // Create flow
        transactions.push(payload);
        showToast("Created transaction record successfully!", "success");
    }

    saveState();
    closeTransactionModal();
    
    // Auto sync dashboard or ledger
    if (activeTab === "dashboard") renderDashboardTab();
    if (activeTab === "transactions") renderTransactionsTab();

    lucide.createIcons();
}

async function triggerDeleteTransaction(id) {
    const confirmation = await showConfirm(
        "Remove Transaction Record?",
        "Are you completely sure you want to remove this transaction entry? This cannot be undone."
    );

    if (confirmation) {
        transactions = transactions.filter(t => t.id !== id);
        saveState();
        showToast("Removed transaction successfully.", "success");
        renderTransactionsTab();
    }
}

// SLIDE PANELS MODALS
function openTransactionModal(editId = null) {
    const modal = document.getElementById("modal-transaction");
    const mTitle = document.getElementById("tx-modal-title");
    const form = document.getElementById("tx-form");
    form.reset();

    // Refresh dynamic states
    populateFormOptions();

    if (editId) {
        const t = transactions.find(tx => tx.id === editId);
        if (!t) return;

        mTitle.innerText = "Refine Ledger Entry";
        document.getElementById("tx-id").value = t.id;
        document.getElementById("tx-title").value = t.title;
        document.getElementById("tx-amount").value = t.amount;
        setTxType(t.type);
        
        document.getElementById("tx-category").value = t.category;
        populateModalSubcategories();
        document.getElementById("tx-subcategory").value = t.subcategory;
        
        document.getElementById("tx-date").value = t.date;
        document.getElementById("tx-note").value = t.note || "";
        
        if (document.getElementById("tx-project")) {
            document.getElementById("tx-project").value = t.projectId || "";
        }

        document.getElementById("tx-person").value = t.person ? t.person.id : "";
        toggleDirectionSelectorAvailability();
        if (t.person) {
            document.getElementById("tx-direction").value = t.direction;
        }

        setNecessity(t.necessity);
    } else {
        mTitle.innerText = "Append Ledger Entry";
        document.getElementById("tx-id").value = "";
        setTxType("expense");
        
        if (document.getElementById("tx-project")) {
            document.getElementById("tx-project").value = "";
        }

        // Auto default today
        const today = new Date().toISOString().split('T')[0];
        document.getElementById("tx-date").value = today;

        populateModalSubcategories();
        toggleDirectionSelectorAvailability();
        setNecessity("Must");
    }

    modal.classList.add("open");
    lucide.createIcons();
}

function closeTransactionModal() {
    document.getElementById("modal-transaction").classList.remove("open");
}

function setTxType(type) {
    document.getElementById("tx-type").value = type;
    
    const expBtn = document.getElementById("tx-type-expense");
    const incBtn = document.getElementById("tx-type-income");

    if (type === "expense") {
        expBtn.className = "tx-type-btn py-1.5 rounded-lg text-xs font-semibold uppercase text-center active bg-rose-500 text-white shadow-sm";
        incBtn.className = "tx-type-btn py-1.5 rounded-lg text-xs font-semibold uppercase text-center text-slate-450 dark:text-slate-500";
    } else {
        incBtn.className = "tx-type-btn py-1.5 rounded-lg text-xs font-semibold uppercase text-center active bg-emerald-500 text-white shadow-sm";
        expBtn.className = "tx-type-btn py-1.5 rounded-lg text-xs font-semibold uppercase text-center text-slate-450 dark:text-slate-500";
    }
    
    // Automatically recalculate Direction lists sensible default
    toggleDirectionSelectorAvailability();
}

function setNecessity(level) {
    document.getElementById("tx-necessity").value = level;
    document.querySelectorAll(".nec-pill-btn").forEach(btn => btn.classList.remove("active"));
    
    const activeBtn = document.getElementById(`nec-${level}`);
    if (activeBtn) activeBtn.classList.add("active");
}

// CSV EXPORT ENGINE
function exportCSV() {
    const sSearch = document.getElementById("filter-search").value.toLowerCase();
    const fFrom = document.getElementById("filter-date-from").value;
    const fTo = document.getElementById("filter-date-to").value;
    const fCat = document.getElementById("filter-category").value;
    const fSub = document.getElementById("filter-subcategory").value;
    const fPpl = document.getElementById("filter-person").value;
    const fNec = document.getElementById("filter-necessity").value;
    const fSort = document.getElementById("filter-sort").value;

    let filtered = transactions.filter(t => {
        const matchesSearch = t.title.toLowerCase().includes(sSearch) || t.note.toLowerCase().includes(sSearch);
        const matchesFrom = fFrom ? new Date(t.date) >= new Date(fFrom) : true;
        const matchesTo = fTo ? new Date(t.date) <= new Date(fTo) : true;
        const matchesCat = fCat ? t.category === fCat : true;
        const matchesSub = fSub ? t.subcategory === fSub : true;
        const matchesPpl = fPpl ? (t.person && t.person.id === fPpl) : true;
        const matchesNec = fNec ? t.necessity === fNec : true;
        return matchesSearch && matchesFrom && matchesTo && matchesCat && matchesSub && matchesPpl && matchesNec;
    });

    if (filtered.length === 0) {
        showToast("No records matches the current filters to export!", "error");
        return;
    }

    // Build headers
    let csv = "ID,Date,Title,Type,Category,Subcategory,Amount(BDT),Necessity,LinkedPerson,Direction,Note\n";

    filtered.forEach(t => {
        const cleanTitle = (t.title || "").replace(/"/g, '""');
        const cleanNote = (t.note || "").replace(/"/g, '""');
        const pName = t.person ? t.person.name : "";
        const dir = t.person ? t.direction : "";

        csv += `"${t.id}","${t.date}","${cleanTitle}","${t.type}","${t.category}","${t.subcategory}",${t.amount},"${t.necessity}","${pName}","${dir}","${cleanNote}"\n`;
    });

    // Create a local blob trigger
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `FizMoney_Statements_Export_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast("Audit Statement CSV Exported!", "success");
}


// --- 3. INSIGHTS TAB ROUTER ---
function switchInsightSubtab(subtabId) {
    activeInsightSubtab = subtabId;

    document.querySelectorAll(".ins-subtab-btn").forEach(btn => btn.classList.remove("active"));
    document.querySelectorAll(".ins-sub-panel").forEach(p => p.classList.add("hidden"));

    const btn = document.getElementById(`btn-ins-${subtabId}`);
    const panel = document.getElementById(`ins-view-${subtabId}`);

    if (btn) btn.classList.add("active");
    if (panel) panel.classList.remove("hidden");

    if (subtabId === "date") {
        initDateSubtab();
    } else if (subtabId === "category") {
        initCategorySubtab();
    } else if (subtabId === "subcategory") {
        initSubcategorySubtab();
    } else if (subtabId === "person") {
        initPersonSubtab();
    } else if (subtabId === "necessity") {
        initNecessitySubtab();
    }

    lucide.createIcons();
}

function refreshActiveInsightSubtab() {
    if (activeTab === "insights") {
        switchInsightSubtab(activeInsightSubtab);
    }
}

// Chart destructor safety helper
function createCleanChart(canvasId, config) {
    if (activeCharts[canvasId]) {
        activeCharts[canvasId].destroy();
    }
    const ctx = document.getElementById(canvasId);
    if (!ctx) return null;
    
    const chart = new Chart(ctx, config);
    activeCharts[canvasId] = chart;
    return chart;
}


// Sub A. DATE RANGE VIEW
function initDateSubtab() {
    // Default: From 1st of current month to today
    const now = new Date();
    const currYear = now.getFullYear();
    const currMonth = String(now.getMonth() + 1).padStart(2, "0");
    const initialFrom = `${currYear}-${currMonth}-01`;
    const initialTo = now.toISOString().split('T')[0];

    const pickerFrom = document.getElementById("ins-date-from");
    const pickerTo = document.getElementById("ins-date-to");

    if (pickerFrom && !pickerFrom.value) pickerFrom.value = initialFrom;
    if (pickerTo && !pickerTo.value) pickerTo.value = initialTo;

    renderDateInsights();
}

function renderDateInsights() {
    const fromVal = document.getElementById("ins-date-from").value;
    const toVal = document.getElementById("ins-date-to").value;

    const matched = transactions.filter(t => {
        const tDate = new Date(t.date);
        const start = fromVal ? new Date(fromVal) : null;
        const end = toVal ? new Date(toVal) : null;
        return (!start || tDate >= start) && (!end || tDate <= end);
    });

    let sumInc = 0;
    let sumExp = 0;
    
    const catSplits = {};
    const dailySums = {};

    matched.forEach(t => {
        if (t.type === "income") {
            sumInc += t.amount;
        } else {
            sumExp += t.amount;
            catSplits[t.category] = (catSplits[t.category] || 0) + t.amount;
            dailySums[t.date] = (dailySums[t.date] || 0) + t.amount;
        }
    });

    // Savings rates calculation
    let rate = 0;
    if (sumInc > 0) {
        rate = Math.max(0, Math.round(((sumInc - sumExp) / sumInc) * 100));
    }
    
    document.getElementById("ins-date-savings-pct").innerText = `${rate}% Savings (${rate > 10 ? 'Efficient' : 'Low Buffer'})`;

    // 1. Render Pie Chart
    const pieCanvas = "chart-ins-date-pie";
    const labelsPie = Object.keys(catSplits);
    const dataPie = Object.values(catSplits);

    if (labelsPie.length === 0) {
        document.getElementById("ins-date-pie-no-data").classList.remove("hidden");
        document.getElementById(pieCanvas).classList.add("hidden");
    } else {
        document.getElementById("ins-date-pie-no-data").classList.add("hidden");
        document.getElementById(pieCanvas).classList.remove("hidden");
        
        createCleanChart(pieCanvas, {
            type: "pie",
            data: {
                labels: labelsPie,
                datasets: [{
                    data: dataPie,
                    backgroundColor: [
                        '#6750a4', '#d0bcff', '#ece6f0', '#ffd8e4', '#eaddff', '#3b82f6', '#22c55e', '#ef4444'
                    ]
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: "bottom",
                        labels: { color: themeMode === "dark" ? "#e2e8f0" : "#1e293b", boxWidth: 12, font: { family: "Plus Jakarta Sans", size: 10 } }
                    }
                }
            }
        });
    }

    // 2. Render Daily Spending Bar
    const barCanvas = "chart-ins-date-bar";
    const sortedDays = Object.keys(dailySums).sort((a,b) => new Date(a) - new Date(b));
    const dataDays = sortedDays.map(d => dailySums[d]);

    createCleanChart(barCanvas, {
        type: "bar",
        data: {
            labels: sortedDays.map(d => d.slice(5)), // MM-DD formatting
            datasets: [{
                label: "Spent Amount BDT",
                data: dataDays,
                backgroundColor: themeMode === "dark" ? "rgba(208, 188, 255, 0.4)" : "rgba(103, 80, 164, 0.7)",
                borderColor: "#6750a4",
                borderWidth: 1,
                borderRadius: 4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: { grid: { color: themeMode === "dark" ? "#334155" : "#e2e8f0" }, ticks: { color: themeMode === "dark" ? "#94a3b8" : "#475569" } },
                x: { grid: { display: false }, ticks: { color: themeMode === "dark" ? "#94a3b8" : "#475569" } }
            },
            plugins: {
                legend: { display: false }
            }
        }
    });
}


// Sub B. CATEGORY VIEW
function initCategorySubtab() {
    const cats = getMergedCategoryMap();
    const sel = document.getElementById("ins-cat-selector");
    if (!sel) return;

    sel.innerHTML = "";
    for (const cat in cats) {
        sel.innerHTML += `<option value="${cat}">${cat}</option>`;
    }

    renderCategoryInsights();
}

function renderCategoryInsights() {
    const cat = document.getElementById("ins-cat-selector").value;
    if (!cat) return;

    // Filters expenses of target category
    const catExpenses = transactions.filter(t => t.type === "expense" && t.category === cat);

    // Dynamic totals
    let sumTotal = 0;
    let sumMonth = 0;
    
    const subSums = {};
    const monthlyTrendSums = {};

    const now = new Date();
    const prefixCurrMonth = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;

    catExpenses.forEach(t => {
        sumTotal += t.amount;
        if (t.date.startsWith(prefixCurrMonth)) {
            sumMonth += t.amount;
        }

        // Subcategory splits
        subSums[t.subcategory] = (subSums[t.subcategory] || 0) + t.amount;

        // Group monthly trends (YYYY-MM)
        const yrMo = t.date.slice(0, 7);
        monthlyTrendSums[yrMo] = (monthlyTrendSums[yrMo] || 0) + t.amount;
    });

    document.getElementById("ins-cat-total").innerHTML = `৳${sumTotal.toLocaleString()}`;
    document.getElementById("ins-cat-month-total").innerHTML = `৳${sumMonth.toLocaleString()}`;

    // Subcategory breakdowns bar chart style
    const keysSub = Object.keys(subSums);
    const dataSub = Object.values(subSums);

    createCleanChart("chart-ins-cat-subbar", {
        type: "bar",
        data: {
            labels: keysSub,
            datasets: [{
                data: dataSub,
                backgroundColor: themeMode === "dark" ? "rgba(16, 185, 129, 0.5)" : "rgba(16, 185, 129, 0.8)",
                borderColor: "#10b981",
                borderWidth: 1,
                borderRadius: 4
            }]
        },
        options: {
            indexAxis: "y",
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                x: { grid: { color: themeMode === "dark" ? "#334155" : "#e2e8f0" }, ticks: { color: themeMode === "dark" ? "#94a3b8" : "#475569" } },
                y: { grid: { display: false }, ticks: { color: themeMode === "dark" ? "#94a3b8" : "#475569" } }
            },
            plugins: { legend: { display: false } }
        }
    });

    // Monthly Trends line chart
    const trendKeysSorted = Object.keys(monthlyTrendSums).sort();
    const trendValues = trendKeysSorted.map(k => monthlyTrendSums[k]);

    createCleanChart("chart-ins-cat-trend", {
        type: "line",
        data: {
            labels: trendKeysSorted,
            datasets: [{
                data: trendValues,
                fill: true,
                backgroundColor: "rgba(103, 80, 164, 0.1)",
                borderColor: "#6750a4",
                borderWidth: 2,
                pointBackgroundColor: "#6750a4",
                tension: 0.3
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: { grid: { color: themeMode === "dark" ? "#334155" : "#e2e8f0" }, ticks: { color: themeMode === "dark" ? "#94a3b8" : "#475569" } },
                x: { grid: { display: false }, ticks: { color: themeMode === "dark" ? "#94a3b8" : "#475569" } }
            },
            plugins: { legend: { display: false } }
        }
    });

    // History Log list specific to this category
    const listEl = document.getElementById("ins-cat-tx-list");
    listEl.innerHTML = "";
    
    const sortedSlice = [...catExpenses].sort((a,b) => new Date(b.date) - new Date(a.date)).slice(0, 8);

    if (sortedSlice.length === 0) {
        listEl.innerHTML = `<p class="py-4 text-center text-slate-400 text-xxs">No logged allocations.</p>`;
    } else {
        sortedSlice.forEach(t => {
            listEl.innerHTML += `
                <div class="py-2.5 flex items-center justify-between text-xxs">
                    <div>
                        <span class="font-extrabold text-gray-700 dark:text-gray-300 block max-w-xxs truncate">${t.title}</span>
                        <span class="text-gray-400 dark:text-gray-500 font-mono">${t.date} &bull; ${t.subcategory}</span>
                    </div>
                    <span class="font-bold text-rose-500 font-mono">৳${t.amount.toLocaleString()}</span>
                </div>
            `;
        });
    }
}


// Sub C. SUBCATEGORY VIEW
function initSubcategorySubtab() {
    const cats = getMergedCategoryMap();
    const catSel = document.getElementById("ins-subcat-cat-selector");
    if (!catSel) return;

    catSel.innerHTML = "";
    for (const cat in cats) {
        catSel.innerHTML += `<option value="${cat}">${cat}</option>`;
    }

    populateSubcatSubcatSelector();
}

function populateSubcatSubcatSelector() {
    const cat = document.getElementById("ins-subcat-cat-selector").value;
    const subSel = document.getElementById("ins-subcat-subselector");
    if (!subSel) return;

    subSel.innerHTML = "";
    const cats = getMergedCategoryMap();

    if (cats[cat]) {
        cats[cat].forEach(sub => {
            subSel.innerHTML += `<option value="${sub}">${sub}</option>`;
        });
    }

    renderSubcategoryInsights();
}

function renderSubcategoryInsights() {
    const cat = document.getElementById("ins-subcat-cat-selector").value;
    const sub = document.getElementById("ins-subcat-subselector").value;

    if (!cat || !sub) return;

    const matched = transactions.filter(t => t.type === "expense" && t.category === cat && t.subcategory === sub);
    
    let totalSpent = 0;
    const monthlyTrend = {};

    matched.forEach(t => {
        totalSpent += t.amount;
        const wkKey = t.date.slice(0, 7); // group by YYYY-MM
        monthlyTrend[wkKey] = (monthlyTrend[wkKey] || 0) + t.amount;
    });

    document.getElementById("ins-subcat-total").innerHTML = `৳${totalSpent.toLocaleString()}`;

    // Render monthly velocity trend
    const keysTrend = Object.keys(monthlyTrend).sort();
    const valuesTrend = keysTrend.map(k => monthlyTrend[k]);

    createCleanChart("chart-ins-subcat-trend", {
        type: "bar",
        data: {
            labels: keysTrend,
            datasets: [{
                data: valuesTrend,
                backgroundColor: themeMode === "dark" ? "rgba(245, 158, 11, 0.4)" : "rgba(245, 158, 11, 0.7)",
                borderColor: "#f59e0b",
                borderWidth: 1,
                borderRadius: 4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: { grid: { color: themeMode === "dark" ? "#334155" : "#e2e8f0" }, ticks: { color: themeMode === "dark" ? "#94a3b8" : "#475569" } },
                x: { grid: { display: false }, ticks: { color: themeMode === "dark" ? "#94a3b8" : "#475569" } }
            },
            plugins: { legend: { display: false } }
        }
    });

    // Subcategory Transaction entries log
    const list = document.getElementById("ins-subcat-tx-list");
    list.innerHTML = "";

    if (matched.length === 0) {
        list.innerHTML = `<p class="p-4 text-center text-slate-400 text-xs">No ledger matches this subcategory allocation.</p>`;
    } else {
        const sorted = [...matched].sort((a,b) => new Date(b.date) - new Date(a.date));
        sorted.forEach(t => {
            list.innerHTML += `
                <div class="py-3 flex items-center justify-between text-xs transition-colors">
                    <div>
                        <span class="font-bold text-gray-700 dark:text-gray-300 block max-w-sm truncate">${t.title}</span>
                        <div class="flex items-center gap-2 mt-0.5 text-xxxs text-gray-400 font-mono">
                            <span>${t.date}</span>
                            ${t.person ? `<span>&bull; ${t.direction} ${t.person.name}</span>` : ""}
                        </div>
                    </div>
                    <span class="font-bold text-rose-500 font-mono">৳${t.amount.toLocaleString()}</span>
                </div>
            `;
        });
    }
}


// Sub D. PERSON VIEW (VERY IMPORTANT CORE)
function initPersonSubtab() {
    const sel = document.getElementById("ins-person-selector");
    if (!sel) return;

    sel.innerHTML = "";
    people.forEach(p => {
        sel.innerHTML += `<option value="${p.id}">${p.name} (${p.relation})</option>`;
    });

    renderPersonInsights();
}

function drilldownToPersonInsights(personId) {
    switchTab("insights");
    switchInsightSubtab("person");
    
    const sel = document.getElementById("ins-person-selector");
    if (sel) {
        sel.value = personId;
        renderPersonInsights();
    }
}

function renderPersonInsights() {
    const pid = document.getElementById("ins-person-selector").value;
    if (!pid) return;

    const pObj = people.find(p => p.id === pid);
    if (!pObj) return;

    // Filter transaction lists containing this person
    const personalTxs = transactions.filter(t => t.person && t.person.id === pid);
    
    let sumSpentFor = 0;
    let sumReceivedFrom = 0;
    let sumLentTo = 0;
    let sumBorrowedFrom = 0;

    const catSplits = {};
    const necessityCounts = { Must: 0, Need: 0, Demand: 0, Unwanted: 0, Unnecessary: 0 };

    personalTxs.forEach(t => {
        // Evaluate categories split of money you spent for them
        if (t.type === "expense") {
            catSplits[t.category] = (catSplits[t.category] || 0) + t.amount;
        }

        // Count necessity profiles
        necessityCounts[t.necessity] = (necessityCounts[t.necessity] || 0) + t.amount;

        // Flow ledger computations (spent for, received from, lent to, borrowed from)
        if (t.direction === "Spent FOR") {
            sumSpentFor += t.amount;
        } else if (t.direction === "Received FROM") {
            sumReceivedFrom += t.amount;
        } else if (t.direction === "Lent TO") {
            sumLentTo += t.amount;
        } else if (t.direction === "Borrowed FROM") {
            sumBorrowedFrom += t.amount;
        }
    });

    // Net Outstanding balance
    // Net = Assets - Liabilities
    // Assets: Lent TO + Spent FOR (if friend owes you settle)
    // Liabilities: Received FROM (unsettled) + Borrowed FROM
    const netBalance = (sumSpentFor + sumLentTo) - (sumReceivedFrom + sumBorrowedFrom);

    // Update UI Cards
    document.getElementById("ins-person-spent-for").innerHTML = `৳${(sumSpentFor + sumLentTo).toLocaleString()}`;
    document.getElementById("ins-person-received-from").innerHTML = `৳${(sumReceivedFrom + sumBorrowedFrom).toLocaleString()}`;
    
    const balCard = document.getElementById("ins-person-net");
    const balDesc = document.getElementById("ins-person-net-desc");

    balCard.innerHTML = `৳${netBalance.toLocaleString()}`;
    if (netBalance > 0) {
        balCard.className = "text-2xl font-extrabold text-emerald-500 jetbrains-mono mt-2";
        balDesc.innerText = `They owe you money (Settlement Receivable)`;
    } else if (netBalance < 0) {
        balCard.className = "text-2xl font-extrabold text-rose-500 jetbrains-mono mt-2";
        balDesc.innerText = `You owe them money (Settlement Payable)`;
    } else {
        balCard.className = "text-2xl font-extrabold text-slate-800 dark:text-slate-150 jetbrains-mono mt-2";
        balDesc.innerText = "Neither owes nor owed";
    }

    // Pie chart distributions
    const keysPie = Object.keys(catSplits);
    const valuesPie = Object.values(catSplits);

    createCleanChart("chart-ins-person-pie", {
        type: "doughnut",
        data: {
            labels: keysPie,
            datasets: [{
                data: valuesPie,
                backgroundColor: ['#6750a4', '#d0bcff', '#eaddff', '#ffd8e4', '#3b82f6', '#22c55e', '#ef4444']
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: "bottom",
                    labels: { color: themeMode === "dark" ? "#e2e8f0" : "#1e293b", font: { size: 9 }, boxWidth: 10 }
                }
            }
        }
    });

    // Spending behavior AI descriptions
    const behaviorEl = document.getElementById("ins-person-behavior");
    let analysisText = "";

    const totalSpentOverall = sumSpentFor + sumLentTo;
    const uPct = totalSpentOverall > 0 ? Math.round(((necessityCounts.Unnecessary + necessityCounts.Unwanted) / totalSpentOverall) * 100) : 0;

    if (personalTxs.length === 0) {
        analysisText = `No ledger entries found on profile for <strong>${pObj.name}</strong>. Create ledger transactions representing meals, travel, or borrowings linked to this contact to compile interactive spending insights patterns.`;
    } else {
        analysisText = `Profile analysis indicates <strong>${personalTxs.length} operations</strong> logged with <strong>${pObj.name}</strong> (${pObj.relation}). <br><br>`;
        if (netBalance > 0) {
            analysisText += `Current nets outstanding shows <strong>৳${netBalance.toLocaleString()} receivable settlement balance</strong>. You are primarily the financier on shared outlays relative to credit lines. <br><br>`;
        } else if (netBalance < 0) {
            analysisText += `Current nets outstanding shows <strong>৳${Math.abs(netBalance).toLocaleString()} payable settlement liability</strong>. Ensure you clear out shared balances securely. <br><br>`;
        } else {
            analysisText += `All shared expense books and borrowings with ${pObj.name} are currently balanced correctly. <br><br>`;
        }

        if (uPct > 45) {
            analysisText += `⚠️ <strong>High Leakage spending profile</strong>: Shared expenditures with this person are primarily heavily weighted with Unwanted and Unnecessary purchases (<strong>${uPct}% of shared flows</strong>). Recommend optimizing common cafe / shopping limits.`;
        } else if (uPct > 20) {
            analysisText += `📈 <strong>Moderate luxury flow</strong>: Shared entries with this user reflect balanced lifestyle priorities, with <strong>${uPct}% allocated on demand/luxury goals</strong>.`;
        } else {
            analysisText += `✅ <strong>Essential spending profile</strong>: Financial outlays with this user are disciplined, with over <strong>${100 - uPct}% focused on primary essential categories</strong> (Must/Need).`;
        }
    }
    behaviorEl.innerHTML = analysisText;

    // Necessity metrics bar maps
    const necList = document.getElementById("ins-person-necessity-list");
    necList.innerHTML = "";
    
    const necNames = ["Must", "Need", "Demand", "Unwanted", "Unnecessary"];
    const totalPplFlow = Object.values(necessityCounts).reduce((a,b) => a+b, 0);

    necNames.forEach(n => {
        const amt = necessityCounts[n];
        const pct = totalPplFlow > 0 ? Math.round((amt / totalPplFlow) * 100) : 0;
        necList.innerHTML += `
            <div>
                <div class="flex items-center justify-between text-xxs font-semibold mb-1">
                    <span class="inline-block px-2 py-0.5 rounded-full badge-${n}">${n}</span>
                    <span class="text-gray-450 dark:text-gray-400 font-mono">${pct}% (৳${amt.toLocaleString()})</span>
                </div>
                <div class="w-full bg-gray-100 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden">
                    <div class="bg-indigo-600 dark:bg-indigo-500 h-full rounded-full" style="width: ${pct}%"></div>
                </div>
            </div>
        `;
    });

    // Timeline list
    const timeline = document.getElementById("ins-person-timeline");
    timeline.innerHTML = "";
    
    if (personalTxs.length === 0) {
        timeline.innerHTML = `<p class="py-3 text-center text-xs text-gray-400">No transactions recorded.</p>`;
    } else {
        const sorted = [...personalTxs].sort((a,b) => new Date(b.date) - new Date(a.date));
        sorted.forEach(t => {
            timeline.innerHTML += `
                <div class="py-2.5 flex items-center justify-between text-xxs">
                    <div>
                        <span class="font-bold text-gray-700 dark:text-gray-300 block max-w-xxs truncate">${t.title}</span>
                        <span class="text-gray-400 font-mono">${t.date} &bull; ${t.direction} &bull; ${t.category}</span>
                    </div>
                    <span class="font-bold font-mono ${t.type === 'income' ? 'text-emerald-500' : 'text-rose-500'}">
                        ${t.type === 'income' ? '+' : '-'}৳${t.amount.toLocaleString()}
                    </span>
                </div>
            `;
        });
    }
}


// Sub E. NECESSITY VIEW
function initNecessitySubtab() {
    renderNecessityInsights();
}

function renderNecessityInsights() {
    const necessitySums = { Must: 0, Need: 0, Demand: 0, Unwanted: 0, Unnecessary: 0 };
    let totalSpentExpenses = 0;
    
    const monthlyTrend = {}; // YYYY-MM -> necessity map
    const catMatrix = {}; // Category -> necessity map

    transactions.forEach(t => {
        if (t.type === "expense") {
            const yrMo = t.date.slice(0, 7);
            
            necessitySums[t.necessity] = (necessitySums[t.necessity] || 0) + t.amount;
            totalSpentExpenses += t.amount;

            // Monthly trend matrices
            if (!monthlyTrend[yrMo]) {
                monthlyTrend[yrMo] = { Must: 0, Need: 0, Demand: 0, Unwanted: 0, Unnecessary: 0 };
            }
            monthlyTrend[yrMo][t.necessity] += t.amount;

            // Category matrices
            if (!catMatrix[t.category]) {
                catMatrix[t.category] = { Must: 0, Need: 0, Demand: 0, Unwanted: 0, Unnecessary: 0 };
            }
            catMatrix[t.category][t.necessity] += t.amount;
        }
    });

    // Donut chart rendered
    const labelsDonut = Object.keys(necessitySums);
    const dataDonut = Object.values(necessitySums);

    createCleanChart("chart-ins-necessity-donut", {
        type: "doughnut",
        data: {
            labels: labelsDonut,
            datasets: [{
                data: dataDonut,
                backgroundColor: ['#dc2626', '#f97316', '#eab308', '#3b82f6', '#9ca3af']
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: "bottom",
                    labels: { color: themeMode === "dark" ? "#e2e8f0" : "#1e293b", font: { size: 9 }, boxWidth: 10 }
                }
            }
        }
    });

    // Wastage insight compilation Advisor
    const wasteSum = (necessitySums.Unwanted || 0) + (necessitySums.Unnecessary || 0);
    const wastePct = totalSpentExpenses > 0 ? Math.round((wasteSum / totalSpentExpenses) * 100) : 0;
    
    const adviceEl = document.getElementById("ins-necessity-insight-text");
    let adviceText = "";

    if (totalSpentExpenses === 0) {
        adviceText = `No expense logs available to calculate audit mitigation recommendations. Log standard purchases first.`;
    } else {
        adviceText = `Your aggregated wasteful expenditure outlays (Unwanted + Unnecessary pill assignments) amount to <strong>৳${wasteSum.toLocaleString()}</strong>, representing <strong>${wastePct}% of overall budgets</strong>. <br><br>`;
        if (wastePct > 40) {
            adviceText += `🔴 <strong>Critical Leakage Risk warning</strong>: Over ${wastePct}% of your budget allocations are flowing into highly volatile non-essential assets and unnecessary impulses! It is imperative to cut down movie splurges, luxury cafe blends, and unnecessary items. Saving this leak would redirect up to <strong>৳${wasteSum.toLocaleString()}</strong> back to primary needs or emergency accounts immediately.`;
        } else if (wastePct > 20) {
            adviceText += `⚠️ <strong>Moderate leakage risk</strong>: Waste represents ${wastePct}% of flows. Optimize subscriptions, double-check grocery bins for spoilage, and limit unnecessary electronics purchases to build tighter savings cushions.`;
        } else {
            adviceText += `💚 <strong>Excellent financial discipline!</strong>: Outstanding optimization shown. Only ${wastePct}% of allocations representing ৳${wasteSum.toLocaleString()} flow out on non-essential targets. Your spending habits are highly sustainable and optimized for high household savings.`;
        }
    }
    adviceEl.innerHTML = adviceText;

    // Necessity categories breakdown matrix list
    const matrixEl = document.getElementById("ins-necessity-cat-matrix");
    matrixEl.innerHTML = "";

    for (const cat in catMatrix) {
        const row = catMatrix[cat];
        const catTotal = Object.values(row).reduce((a,b) => a+b, 0);
        
        // Sum luxury sums
        const luxSum = row.Unwanted + row.Unnecessary;
        const luxPct = catTotal > 0 ? Math.round((luxSum / catTotal) * 100) : 0;

        matrixEl.innerHTML += `
            <div class="hover:bg-slate-50 dark:hover:bg-slate-850 p-2 rounded-xl transition-all">
                <div class="flex items-center justify-between text-xxs font-bold mb-1">
                    <span class="text-gray-700 dark:text-gray-350">${cat}</span>
                    <span class="text-gray-400 font-mono">Total BDT ৳${catTotal.toLocaleString()}</span>
                </div>
                <div class="flex items-center justify-between text-xxxs text-gray-400 mt-1">
                    <span>Non-essentials allocation: <strong class="text-rose-500">${luxPct}%</strong></span>
                    <div class="flex items-center gap-1.5 font-mono">
                        <span class="text-red-500">M:${Math.round((row.Must/catTotal)*100)}%</span>
                        <span class="text-orange-500">N:${Math.round((row.Need/catTotal)*100)}%</span>
                        <span class="text-gray-400">Lux:${luxPct}%</span>
                    </div>
                </div>
            </div>
        `;
    }

    // Trend line stacked visualizer Chart
    const listMonths = Object.keys(monthlyTrend).sort();
    const datasetsTrend = [
        { label: "Must", data: listMonths.map(m => monthlyTrend[m].Must), backgroundColor: "#dc2626" },
        { label: "Need", data: listMonths.map(m => monthlyTrend[m].Need), backgroundColor: "#f97316" },
        { label: "Demand", data: listMonths.map(m => monthlyTrend[m].Demand), backgroundColor: "#eab308" },
        { label: "Unwanted", data: listMonths.map(m => monthlyTrend[m].Unwanted), backgroundColor: "#3b82f6" },
        { label: "Unnecessary", data: listMonths.map(m => monthlyTrend[m].Unnecessary), backgroundColor: "#9ca3af" }
    ];

    createCleanChart("chart-ins-necessity-trend", {
        type: "bar",
        data: {
            labels: listMonths,
            datasets: datasetsTrend
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                x: { stacked: true, ticks: { color: themeMode === "dark" ? "#94a3b8" : "#475569" }, grid: { display: false } },
                y: { stacked: true, ticks: { color: themeMode === "dark" ? "#94a3b8" : "#475569" }, grid: { color: themeMode === "dark" ? "#334155" : "#e2e8f0" } }
            },
            plugins: {
                legend: {
                    position: "bottom",
                    labels: { color: themeMode === "dark" ? "#e2e8f0" : "#1e293b", font: { size: 8 }, boxWidth: 8 }
                }
            }
        }
    });
}


// --- 4. PEOPLE TAB MANAGER ---
function renderPeopleTab() {
    const grid = document.getElementById("people-cards-grid");
    grid.innerHTML = "";

    people.forEach(p => {
        const counts = getPersonTransactionStats(p.id);
        const netOwed = counts.lent + counts.spent - counts.received - counts.borrowed;
        
        let subText = "No shared balance";
        let colorClass = "text-gray-500";
        if (netOwed > 0) {
            subText = `Owes you ৳${netOwed.toLocaleString()}`;
            colorClass = "text-emerald-500";
        } else if (netOwed < 0) {
            subText = `You owe them ৳${Math.abs(netOwed).toLocaleString()}`;
            colorClass = "text-rose-500";
        }

        grid.innerHTML += `
            <div class="metric-card bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 rounded-2xl p-5 shadow-sm flex flex-col justify-between transition-colors">
                <div class="space-y-3">
                    <div class="flex items-start justify-between">
                        <div class="p-2.5 bg-indigo-50 dark:bg-indigo-950/20 text-indigo-600 dark:text-indigo-400 rounded-xl">
                            <i data-lucide="user" class="w-5 h-5"></i>
                        </div>
                        <span class="text-3xs font-extrabold uppercase px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-850 text-slate-500">${p.relation}</span>
                    </div>

                    <div>
                        <h4 onclick="drilldownToPersonInsights('${p.id}')" class="font-extrabold hover:underline cursor-pointer text-sm text-slate-800 dark:text-gray-150 truncate" title="Analyze Profile">${p.name}</h4>
                        ${p.note ? `<p class="text-xxs text-slate-400 italic truncate mt-0.5" title="${p.note}">"${p.note}"</p>` : ""}
                    </div>
                </div>

                <div class="border-t border-gray-100 dark:border-slate-850 pt-3 mt-4 space-y-2">
                    <div class="flex items-center justify-between text-xxs font-semibold">
                        <span class="text-slate-400">Operations Log:</span>
                        <span class="text-slate-700 dark:text-slate-300 font-mono">${counts.count} recorded</span>
                    </div>
                    <div class="flex items-center justify-between text-xxxs font-black uppercase">
                        <span>Shared Ledger:</span>
                        <span class="${colorClass}">${subText}</span>
                    </div>

                    <div class="flex items-center justify-between gap-1 pt-2 border-t border-gray-55 dark:border-slate-855">
                        <button onclick="drilldownToPersonInsights('${p.id}')" class="text-4xs font-bold px-2 py-1 text-indigo-550 bg-indigo-50/50 dark:bg-indigo-950/20 hover:bg-indigo-50 dark:hover:bg-indigo-950/40 rounded-lg transition-all flex items-center gap-1">
                            <i data-lucide="line-chart" class="w-2.5 h-2.5"></i> Details
                        </button>
                        <div class="flex items-center gap-1">
                            <button onclick="openPeopleModal('${p.id}')" class="p-1.5 text-indigo-500 hover:bg-indigo-50 dark:hover:bg-indigo-950/20 rounded-lg transition-all" title="Edit">
                                <i data-lucide="edit-2" class="w-2.5 h-2.5"></i>
                            </button>
                            <button onclick="triggerDeletePerson('${p.id}')" class="p-1.5 text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/20 rounded-lg transition-all" title="Delete">
                                <i data-lucide="trash-2" class="w-2.5 h-2.5"></i>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;
    });

    lucide.createIcons();
}

function getPersonTransactionStats(personId) {
    let count = 0;
    let spent = 0;
    let received = 0;
    let lent = 0;
    let borrowed = 0;

    transactions.forEach(t => {
        if (t.person && t.person.id === personId) {
            count++;
            if (t.direction === "Spent FOR") spent += t.amount;
            else if (t.direction === "Received FROM") received += t.amount;
            else if (t.direction === "Lent TO") lent += t.amount;
            else if (t.direction === "Borrowed FROM") borrowed += t.amount;
        }
    });

    return { count, spent, received, lent, borrowed };
}

function openPeopleModal(editPplId = null) {
    const modal = document.getElementById("modal-people");
    const mTitle = document.getElementById("ppl-modal-title");
    const form = document.getElementById("ppl-form");
    form.reset();

    if (editPplId) {
        const p = people.find(ppl => ppl.id === editPplId);
        if (!p) return;

        mTitle.innerText = "Refine Contact Identity";
        document.getElementById("ppl-id").value = p.id;
        document.getElementById("ppl-name").value = p.name;
        document.getElementById("ppl-relation").value = p.relation;
        document.getElementById("ppl-note").value = p.note || "";
    } else {
        mTitle.innerText = "Create Contact Identity";
        document.getElementById("ppl-id").value = "";
    }

    modal.classList.add("open");
    lucide.createIcons();
}

function closePeopleModal() {
    document.getElementById("modal-people").classList.remove("open");
}

function handlePeopleSubmit(e) {
    e.preventDefault();

    const id = document.getElementById("ppl-id").value;
    const name = document.getElementById("ppl-name").value.trim();
    const relation = document.getElementById("ppl-relation").value;
    const note = document.getElementById("ppl-note").value.trim();

    const payload = {
        id: id ? id : "p-" + Date.now(),
        name,
        relation,
        note
    };

    if (id) {
        // Edit flow
        const idx = people.findIndex(p => p.id === id);
        if (idx !== -1) {
            people[idx] = payload;
            
            // Sync user labels inside existing transactions list in state
            transactions.forEach(t => {
                if (t.person && t.person.id === id) {
                    t.person.name = name;
                    t.person.relation = relation;
                }
            });

            showToast("Contact profiles saved & updated.", "success");
        }
    } else {
        // Create flow
        people.push(payload);
        showToast("Profile Identity added.", "success");
    }

    saveState();
    closePeopleModal();
    renderPeopleTab();
}

async function triggerDeletePerson(pid) {
    const pObj = people.find(p => p.id === pid);
    if (!pObj) return;

    const confirmation = await showConfirm(
        "Remove Profile Contact?",
        `Are you completely sure you want to remove ${pObj.name} from records? Deleting this profile will decouple their records from all linked transaction entries.`
    );

    if (confirmation) {
        // Decouple person from transactions
        transactions.forEach(t => {
            if (t.person && t.person.id === pid) {
                t.person = null;
                t.direction = "Spent FOR"; // fallback
            }
        });

        people = people.filter(p => p.id !== pid);
        saveState();
        showToast("User decoupled and deleted successfully.", "success");
        renderPeopleTab();
    }
}


// --- 5. CATEGORIES MANAGER TAB ---
function renderCategoriesTab() {
    // Populate root categories
    populateFormOptions();

    const tree = document.getElementById("cat-mgr-tree");
    tree.innerHTML = "";

    const cats = getMergedCategoryMap();

    for (const cat in cats) {
        // Compile subcategories pills
        let pillsHtml = "";
        cats[cat].forEach(sub => {
            const isDefault = DEFAULT_CATEGORIES[cat] && DEFAULT_CATEGORIES[cat].includes(sub);
            pillsHtml += `
                <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xxs font-semibold bg-gray-50 dark:bg-slate-850 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors border border-gray-150 dark:border-slate-800">
                    ${sub}
                    ${!isDefault ? `
                        <button onclick="triggerDeleteCustomSubcategory('${cat}', '${sub}')" class="text-rose-500 hover:text-rose-700 ml-0.5 focus:outline-none" title="Delete">
                            &times;
                        </button>
                    ` : ""}
                </span>
            `;
        });

        tree.innerHTML += `
            <div class="p-4 bg-gray-50/40 dark:bg-slate-900 border border-gray-100 dark:border-slate-850 rounded-2xl flex flex-col gap-2.5 transition-all">
                <div class="flex items-center gap-2">
                    <div class="w-2.5 h-2.5 bg-indigo-600 rounded-full"></div>
                    <h4 class="font-bold text-xs text-gray-500 uppercase tracking-widest">${cat}</h4>
                </div>
                <div class="flex flex-wrap gap-2 pt-1">
                    ${pillsHtml}
                </div>
            </div>
        `;
    }
}

function saveCustomCategory() {
    const parentName = document.getElementById("cat-mgr-new-parent").value.trim();
    if (!parentName) {
        showToast("Please input custom category name!", "error");
        return;
    }

    const cats = getMergedCategoryMap();
    if (cats[parentName]) {
        showToast(`Category "${parentName}" already exists!`, "error");
        return;
    }

    customSubcategories[parentName] = ["Miscellaneous"];
    saveState();

    document.getElementById("cat-mgr-new-parent").value = "";
    showToast(`Added custom Parent Category "${parentName}"!`, "success");

    populateDropdownFilters();
    renderCategoriesTab();
}

function saveCustomSubcategory() {
    const parent = document.getElementById("cat-mgr-parent").value;
    const subName = document.getElementById("cat-mgr-sub").value.trim();

    if (!parent || !subName) {
        showToast("Please double-check and input subcategory name first!", "error");
        return;
    }

    // Verify existing name in the parent list
    const existing = getMergedCategoryMap()[parent] || [];
    if (existing.map(s => s.toLowerCase()).includes(subName.toLowerCase())) {
        showToast("Subcategory name already exists under category!", "error");
        return;
    }

    if (!customSubcategories[parent]) {
        customSubcategories[parent] = [];
    }
    
    customSubcategories[parent].push(subName);
    saveState();
    
    document.getElementById("cat-mgr-sub").value = "";
    showToast(`Added subcategory ${subName} under ${parent}!`, "success");
    
    populateDropdownFilters();
    renderCategoriesTab();
}

async function triggerDeleteCustomSubcategory(category, subcatName) {
    const confirmation = await showConfirm(
        "Remove Subcategory Pill?",
        `Are you completely sure you want to delete "${subcatName}" from ${category}? All existing ledger transaction logs with this subcategory will fallback to "${category} > Miscellaneous" automatically.`
    );

    if (confirmation) {
        // Fallback transactions containing this subcategory
        transactions.forEach(t => {
            if (t.category === category && t.subcategory === subcatName) {
                t.subcategory = "Miscellaneous"; // fallback safe default
            }
        });

        if (customSubcategories[category]) {
            customSubcategories[category] = customSubcategories[category].filter(s => s !== subcatName);
        }

        saveState();
        showToast("Subcategory removed successfully.", "success");
        
        populateDropdownFilters();
        renderCategoriesTab();
    }
}

// =============================================================
// --- 6. PROJECTS, BACKUPS & OPERATIONS CONTROLLER HELPERS ---
// =============================================================

function populateProjectOptions() {
    const selTx = document.getElementById("tx-project");
    const selFilter = document.getElementById("filter-project");
    const selPdf = document.getElementById("pdf-project");

    if (selTx) {
        selTx.innerHTML = `<option value="">None / General</option>`;
        projects.forEach(p => {
            selTx.innerHTML += `<option value="${p.id}">${p.name}</option>`;
        });
    }

    if (selFilter) {
        selFilter.innerHTML = `<option value="">All Projects</option>`;
        projects.forEach(p => {
            selFilter.innerHTML += `<option value="${p.id}">${p.name}</option>`;
        });
    }

    if (selPdf) {
        selPdf.innerHTML = `<option value="">All Projects</option>`;
        projects.forEach(p => {
            selPdf.innerHTML += `<option value="${p.id}">${p.name}</option>`;
        });
    }
}

function quickAddCategory() {
    const name = prompt("Enter new global Parent Category name:");
    if (!name || !name.trim()) return;
    const cleanName = name.trim();
    
    const cats = getMergedCategoryMap();
    if (cats[cleanName]) {
        alert(`Category "${cleanName}" already exists!`);
        document.getElementById("tx-category").value = cleanName;
        populateModalSubcategories();
        return;
    }

    customSubcategories[cleanName] = ["Miscellaneous"];
    saveState();

    populateDropdownFilters();
    populateFormOptions();

    document.getElementById("tx-category").value = cleanName;
    populateModalSubcategories();
    showToast(`Added and selected custom category "${cleanName}"!`, "success");
}

function quickAddSubcategory() {
    const parent = document.getElementById("tx-category").value;
    if (!parent) {
        showToast("Please select a parent category first!", "error");
        return;
    }
    const name = prompt(`Enter new subcategory for "${parent}":`);
    if (!name || !name.trim()) return;
    const cleanName = name.trim();

    const cats = getMergedCategoryMap();
    if (cats[parent] && cats[parent].includes(cleanName)) {
        alert("This subcategory already exists under this parent.");
        document.getElementById("tx-subcategory").value = cleanName;
        return;
    }

    if (!customSubcategories[parent]) {
        customSubcategories[parent] = [];
    }
    customSubcategories[parent].push(cleanName);
    saveState();

    populateModalSubcategories();
    document.getElementById("tx-subcategory").value = cleanName;
    showToast(`Added and selected subcategory "${cleanName}"!`, "success");
}

function quickAddPerson() {
    const name = prompt("Enter the display name of the person:");
    if (!name || !name.trim()) return;
    const cleanName = name.trim();

    const relation = prompt("Enter relation (e.g. Family, Friend, Colleague) [Default: Other]:") || "Other";
    const cleanRelation = relation.trim();

    const id = "p-" + Date.now();
    people.push({ id, name: cleanName, relation: cleanRelation });
    saveState();

    populateFormOptions();
    populateDropdownFilters();

    document.getElementById("tx-person").value = id;
    toggleDirectionSelectorAvailability();
    showToast(`Recorded identity for "${cleanName}"!`, "success");
}

function quickAddProject() {
    const name = prompt("Enter a unique Project Name:");
    if (!name || !name.trim()) return;
    const cleanName = name.trim();

    const desc = prompt("Enter a brief description for this project portfolio:") || "";
    const cleanDesc = desc.trim();

    const id = "proj-" + Date.now();
    projects.push({ id, name: cleanName, description: cleanDesc });
    saveProjects();

    populateProjectOptions();

    const txProj = document.getElementById("tx-project");
    if (txProj) {
        txProj.value = id;
    }
    
    if (activeTab === "projects-sync") {
        renderProjectsSyncTab();
    }
    showToast(`Created project portfolio "${cleanName}"!`, "success");
}

async function triggerDeleteProject(id) {
    const proj = projects.find(p => p.id === id);
    if (!proj) return;

    const confirmation = await showConfirm(
        "Delete Project Portfolio?",
        `Are you absolutely sure you want to remove the project "${proj.name}"? Transactions assigned to it will retain their monetary registers but lose project context assignment.`
    );

    if (confirmation) {
        projects = projects.filter(p => p.id !== id);
        saveProjects();

        // Remove project references in existing transaction records
        transactions.forEach(t => {
            if (t.projectId === id) {
                t.projectId = null;
            }
        });
        saveState();

        populateProjectOptions();
        renderProjectsSyncTab();
        showToast("Project portfolio deleted.", "success");
    }
}

function renderProjectsSyncTab() {
    // 1. Populate current Cloud Sync passphrase label if not yet present
    let pass = localStorage.getItem("sync_passphrase_sim");
    if (!pass) {
        pass = "LFLOW-" + Math.floor(10000000 + Math.random() * 90000000);
        localStorage.setItem("sync_passphrase_sim", pass);
    }
    const lbl = document.getElementById("sync-passphrase-label");
    if (lbl) lbl.innerText = pass;

    // 2. Refresh lists/selectors
    populateProjectOptions();

    // 3. Render list of projects with transaction summary calculations
    const container = document.getElementById("projects-list-container");
    if (!container) return;
    container.innerHTML = "";

    if (projects.length === 0) {
        container.innerHTML = `
            <div class="col-span-full py-8 text-center bg-gray-50 dark:bg-slate-850 rounded-xl border border-dashed border-gray-200 dark:border-slate-800">
                <span class="material-symbols-outlined text-gray-400 text-3xl mb-1">folder_off</span>
                <p class="text-xs text-gray-400 dark:text-slate-500 font-bold">No projects registered yet.</p>
                <button onclick="quickAddProject()" class="text-indigo-500 font-bold text-xxs hover:underline mt-1">Create your first database project portfolio &rsaquo;</button>
            </div>
        `;
    } else {
        projects.forEach(p => {
            // Aggregate totals for transactions matching this projectId
            const pTx = transactions.filter(t => t.projectId === p.id);
            const expenseSum = pTx.filter(t => t.type !== 'income').reduce((acc, current) => acc + current.amount, 0);
            const incomeSum = pTx.filter(t => t.type === 'income').reduce((acc, current) => acc + current.amount, 0);
            const balanceVal = incomeSum - expenseSum;

            container.innerHTML += `
                <div class="bg-gray-50 dark:bg-slate-850 rounded-2xl border border-gray-150 dark:border-slate-800 p-4 relative flex flex-col justify-between transition-all hover:shadow-md">
                    <div>
                        <div class="flex items-start justify-between gap-1.5 mb-1.5">
                            <span class="font-extrabold text-sm text-gray-800 dark:text-gray-100 hover:underline cursor-pointer block leading-snug">${p.name}</span>
                            <button onclick="triggerDeleteProject('${p.id}')" class="p-1 text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/35 rounded-lg transition-all" title="Delete Project">
                                <i data-lucide="trash-2" class="w-3.5 h-3.5"></i>
                            </button>
                        </div>
                        <p class="text-xxs text-gray-450 dark:text-gray-400 italic mb-4 line-clamp-2">${p.description || "No description set for this portfolio."}</p>
                    </div>

                    <div class="border-t border-gray-200 dark:border-slate-800/60 pt-3 mt-auto space-y-2">
                        <div class="flex items-center justify-between text-xxs font-bold">
                            <span class="text-gray-400">Ledger Count:</span>
                            <span class="text-gray-600 dark:text-gray-300 font-mono">${pTx.length} records</span>
                        </div>
                        <div class="flex items-center justify-between text-xxs font-medium">
                            <span class="text-rose-450">Total Spent:</span>
                            <span class="text-rose-500 font-extrabold font-mono">৳${expenseSum.toLocaleString()}</span>
                        </div>
                        <div class="flex items-center justify-between text-xxs font-medium border-t border-dashed border-gray-150 dark:border-slate-800 pt-1.5">
                            <span class="text-gray-400">Portfolio Net:</span>
                            <span class="font-extrabold font-mono ${balanceVal >= 0 ? 'text-emerald-500' : 'text-rose-500'}">
                                ${balanceVal >= 0 ? '+' : '-'}৳${Math.abs(balanceVal).toLocaleString()}
                            </span>
                        </div>
                    </div>
                </div>
            `;
        });
    }

    // 4. Update the Group Spending analytics chart
    renderGroupSpendingChart();
    
    // Init dates for PDF helper with sane values
    const d = new Date();
    const firstDay = new Date(d.getFullYear(), d.getMonth(), 1).toISOString().substring(0, 10);
    const lastDay = d.toISOString().substring(0, 10);
    if (!document.getElementById("pdf-date-from").value) {
        document.getElementById("pdf-date-from").value = firstDay;
    }
    if (!document.getElementById("pdf-date-to").value) {
        document.getElementById("pdf-date-to").value = lastDay;
    }

    lucide.createIcons();
}

function renderGroupSpendingChart() {
    const canvas = document.getElementById("chart-proj-spending");
    if (!canvas) return;

    // Destroy active tracker if exists
    if (activeCharts["proj-spending"]) {
        activeCharts["proj-spending"].destroy();
    }

    // Group expenses by category
    const expenseTx = transactions.filter(t => t.type !== 'income');
    const grouped = {};
    expenseTx.forEach(t => {
        const key = t.category || "General";
        grouped[key] = (grouped[key] || 0) + t.amount;
    });

    const categoriesList = Object.keys(grouped);
    const spendingSums = Object.values(grouped);

    // If empty render placeholder data to make it look gorgeous
    let barData = spendingSums;
    let barLabels = categoriesList;
    if (spendingSums.length === 0) {
        barLabels = ["Entertainment", "Food", "Bills", "Groceries"];
        barData = [1200, 3500, 4800, 2200];
    }

    const themeModeActive = document.documentElement.classList.contains("dark") ? "dark" : "light";
    const textCol = themeModeActive === "dark" ? "#94a3b8" : "#475569";
    const borderCol = themeModeActive === "dark" ? "#2d293d" : "#e2e8f0";

    const ctx = canvas.getContext("2d");
    activeCharts["proj-spending"] = new Chart(ctx, {
        type: "bar",
        data: {
            labels: barLabels,
            datasets: [{
                label: "Aggregate BDT",
                data: barData,
                backgroundColor: themeModeActive === "dark" ? "rgba(208, 188, 255, 0.6)" : "rgba(103, 80, 164, 0.85)",
                borderColor: "#6750a4",
                borderWidth: 1.5,
                borderRadius: 8
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            return ` ৳${context.parsed.y.toLocaleString()}`;
                        }
                    }
                }
            },
            scales: {
                x: {
                    grid: { color: "transparent" },
                    ticks: { color: textCol, font: { family: "sans" } }
                },
                y: {
                    grid: { color: borderCol },
                    ticks: { color: textCol, font: { family: "sans" } }
                }
            }
        }
    });
}

function generateOrganisedPDF() {
    const { jsPDF } = window.jspdf;
    if (!jsPDF) {
        showToast("jsPDF engine loading. Please try again soon!", "error");
        return;
    }

    const fFrom = document.getElementById("pdf-date-from").value;
    const fTo = document.getElementById("pdf-date-to").value;
    const fProjId = document.getElementById("pdf-project").value;

    // Filter matching data
    let records = transactions.filter(t => {
        const matchesFrom = fFrom ? new Date(t.date) >= new Date(fFrom) : true;
        const matchesTo = fTo ? new Date(t.date) <= new Date(fTo) : true;
        const matchesProj = fProjId ? t.projectId === fProjId : true;
        return matchesFrom && matchesTo && matchesProj;
    });

    // Sort descending by date
    records.sort((a, b) => new Date(b.date) - new Date(a.date));

    if (records.length === 0) {
        showToast("No transaction records detected for specified ranges!", "error");
        return;
    }

    const doc = new jsPDF({
        orientation: "portrait",
        unit: "pt",
        format: "a4"
    });

    // PDF Dimensions: A4 has width 595, height 842. Margins 40.
    const primaryPurple = [103, 80, 164];

    // --- Header Section ---
    doc.setFillColor(...primaryPurple);
    doc.rect(0, 0, 595, 110, "F");

    doc.setTextColor(255, 255, 255);
    doc.setFont("Helvetica", "bold");
    doc.setFontSize(18);
    doc.text("FIZ MONEY FINANCIALS AUDIT", 40, 50);

    doc.setFont("Helvetica", "normal");
    doc.setFontSize(9);
    doc.text(`Corporate Grade Ledger Summary  |  Date Generated: ${new Date().toISOString().substring(0, 10)}`, 40, 68);
    const filterTextForProject = fProjId ? (projects.find(p => p.id === fProjId)?.name || "N/A") : "All Projects";
    doc.text(`Time window: [${fFrom || "Origin"}  To  ${fTo || "Present"}]  |  Project Target: [${filterTextForProject}]`, 40, 83);

    // --- Totals Dashboard ---
    const totalIncome = records.filter(t => t.type === "income").reduce((acc, t) => acc + t.amount, 0);
    const totalExpenses = records.filter(t => t.type !== "income").reduce((acc, t) => acc + t.amount, 0);
    const totalSavings = totalIncome - totalExpenses;

    doc.setFillColor(243, 244, 249);
    doc.roundedRect(40, 130, 515, 65, 8, 8, "F");

    doc.setTextColor(100, 116, 139);
    doc.setFont("Helvetica", "bold");
    doc.setFontSize(8);
    doc.text("TOTAL INFLOW (INCOME)", 60, 150);
    doc.text("TOTAL OUTFLOW (EXPENSES)", 240, 150);
    doc.text("NET CASH BALANCE", 420, 150);

    doc.setFontSize(11);
    doc.setTextColor(34, 197, 94); // emerald
    doc.text(`+BDT ${totalIncome.toLocaleString()}`, 60, 172);
    
    doc.setTextColor(239, 68, 68); // rose
    doc.text(`-BDT ${totalExpenses.toLocaleString()}`, 240, 172);

    doc.setTextColor(totalSavings >= 0 ? 34 : 239, totalSavings >= 0 ? 197 : 68, totalSavings >= 0 ? 94 : 68);
    doc.text(`${totalSavings >= 0 ? "+" : "-"}BDT ${Math.abs(totalSavings).toLocaleString()}`, 420, 172);

    // --- Table Listing (jspdf-autotable) ---
    const tableColumns = ["Date", "Record Title", "Branch Detail", "Target Recipient", "Priority Pill", "Amount BDT"];
    const tableRows = records.map(t => [
        t.date,
        t.title,
        `${t.category} > ${t.subcategory}`,
        t.person ? `${t.person.name} (${t.direction})` : "General Balance",
        t.necessity,
        `${t.type === "income" ? "+" : "-"}৳${t.amount.toLocaleString()}`
    ]);

    doc.autoTable({
        startY: 215,
        head: [tableColumns],
        body: tableRows,
        margin: { left: 40, right: 40 },
        theme: "striped",
        headStyles: {
            fillColor: primaryPurple,
            textColor: [255, 255, 255],
            fontSize: 8,
            fontStyle: "bold",
            halign: "left"
        },
        bodyStyles: {
            fontSize: 7.5,
            textColor: [51, 65, 85]
        },
        columnStyles: {
            0: { width: 65 },
            1: { width: 110 },
            4: { width: 70 },
            5: { halign: "right", fontStyle: "bold" }
        },
        alternateRowStyles: {
            fillColor: [250, 250, 250]
        }
    });

    const cleanFilename = `fizmoney_audit_${fFrom || "history"}_to_${fTo || "today"}.pdf`;
    doc.save(cleanFilename);
    showToast(`Compiled document saved as "${cleanFilename}" successfully!`, "success");
}

function downloadBackupJSON() {
    const backupObj = {
        transactions: transactions,
        people: people,
        projects: projects,
        customSubcategories: customSubcategories,
        exportedAt: new Date().toISOString()
    };
    
    const str = JSON.stringify(backupObj, null, 2);
    const blob = new Blob([str], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    
    const a = document.createElement("a");
    a.href = url;
    a.download = `fizmoney_backup_${new Date().toISOString().substring(0, 10)}.json`;
    a.click();
    
    URL.revokeObjectURL(url);
    showToast("Downloaded active local ledger backup!", "success");
}

function importBackupJSON(e) {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = function(evt) {
        try {
            const data = JSON.parse(evt.target.result);
            if (!data.transactions) {
                showToast("Invalid Fiz Money backup schema. Key 'transactions' missing!", "error");
                return;
            }

            // Restore
            transactions = data.transactions || [];
            people = data.people || [];
            projects = data.projects || [];
            customSubcategories = data.customSubcategories || {};
            
            saveState();
            saveProjects();

            // Refresh all elements
            populateDropdownFilters();
            populateFormOptions();
            populateProjectOptions();

            if (activeTab === "projects-sync") renderProjectsSyncTab();
            if (activeTab === "transactions") renderTransactionsTab();
            if (activeTab === "dashboard") renderDashboardTab();

            showToast("Success! Local ledger state restored completely.", "success");
            e.target.value = ""; // reset file input
        } catch(err) {
            showToast("Failed to parse JSON file template!", "error");
            console.error(err);
        }
    };
    reader.readAsText(file);
}

function triggerOnlineSyncUpload() {
    const progressContainer = document.getElementById("sync-progress-container");
    const labelStatus = document.getElementById("sync-progress-status");
    const labelPct = document.getElementById("sync-progress-pct");
    const progressBar = document.getElementById("sync-progress-bar");

    progressContainer.classList.remove("hidden");
    progressBar.style.width = "0%";
    labelPct.innerText = "0%";
    labelStatus.innerText = "Initiating secure Handshake Cloud authorization...";

    let pct = 0;
    const interval = setInterval(() => {
        pct += 20;
        progressBar.style.width = `${pct}%`;
        labelPct.innerText = `${pct}%`;

        if (pct === 20) {
            labelStatus.innerText = "Encrypting active local ledger tables...";
        } else if (pct === 60) {
            labelStatus.innerText = "Transmitting encrypted records to main sync database...";
        } else if (pct === 80) {
            labelStatus.innerText = "Verifying cryptographic checksum validations...";
        } else if (pct === 100) {
            clearInterval(interval);
            setTimeout(() => {
                progressContainer.classList.add("hidden");
                showToast("Simulated Cloud Sync: Database secure upload complete!", "success");
            }, 600);
        }
    }, 450);
}

function triggerOnlineSyncRestore() {
    const progressContainer = document.getElementById("sync-progress-container");
    const labelStatus = document.getElementById("sync-progress-status");
    const labelPct = document.getElementById("sync-progress-pct");
    const progressBar = document.getElementById("sync-progress-bar");

    progressContainer.classList.remove("hidden");
    progressBar.style.width = "0%";
    labelPct.innerText = "0%";
    labelStatus.innerText = "Verifying cloud record ownership with passphrase key...";

    let pct = 0;
    const interval = setInterval(() => {
        pct += 25;
        progressBar.style.width = `${pct}%`;
        labelPct.innerText = `${pct}%`;

        if (pct === 25) {
            labelStatus.innerText = "Downloading cloud tables for synchronization...";
        } else if (pct === 50) {
            labelStatus.innerText = "Decrypting ledger rows securely local...";
        } else if (pct === 75) {
            labelStatus.innerText = "Applying merge conflict reconciliation...";
        } else if (pct === 100) {
            clearInterval(interval);
            setTimeout(() => {
                progressContainer.classList.add("hidden");
                showToast("Simulated Cloud Sync: State download restored successfully!", "success");
            }, 600);
        }
    }, 400);
}
