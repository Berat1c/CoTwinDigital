/* ==========================================
   APP SCRIPT: CO-TWIN DIGITAL DASHBOARD
   FEATURES: SIMULATION ENGINE, TRANSLATIONS, CHART.JS
   ========================================== */

// 1. TRANSLATIONS DICTIONARY
const translations = {
    tr: {
        pageTitle: "CoTwin - Dijital İkiz Şirket Simülasyonu",
        authSubtitle: "Şirketinizin dijital ikiziyle geleceği simüle edin.",
        labelUsername: "E-posta veya Kullanıcı Adı",
        labelPassword: "Şifre",
        forgotPasswordLink: "Şifremi Unuttum",
        btnLogin: "Giriş Yap",
        labelForgotEmail: "Kayıtlı E-posta Adresi",
        btnResetPassword: "Şifre Sıfırlama Bağlantısı Gönder",
        backToLogin: "Giriş Paneline Dön",
        forgotSuccess: "Şifre sıfırlama bağlantısı e-posta adresinize gönderildi! (Demo)",
        invalidAuth: "Geçersiz e-posta veya şifre! Lütfen tekrar deneyin.",
        ceoDisplayName: "CEO Demo",
        badgeDigitalTwin: "Dijital İkiz v1.0",
        logoutTooltip: "Çıkış Yap",
        
        // Registration
        labelRegName: "İsim Soyisim",
        labelRegUsername: "E-posta veya Kullanıcı Adı",
        labelRegPassword: "Şifre",
        btnRegister: "Hesap Oluştur",
        txtNoAccount: "Hesabınız yok mu? ",
        goToRegisterLink: "Kayıt Ol",
        txtHaveAccount: "Zaten hesabınız var mı? ",
        backToLoginFromReg: "Giriş Yap",
        registerSuccess: "Hesap başarıyla oluşturuldu! Giriş ekranına yönlendiriliyorsunuz...",
        errorUserExists: "Bu kullanıcı adı veya e-posta zaten kayıtlı!",
        errorPasswordShort: "Şifre en az 4 karakter olmalıdır!",
        
        // Sidebar
        erpParams: "ERP Simülasyon Parametreleri",
        scenarioPresets: "Senaryo Şablonları",
        presetBalanced: "Dengeli",
        presetGrowth: "Büyüme",
        presetCrisis: "Kriz",
        presetCostCut: "Tasarruf",
        
        labelStock: "Hedef Stok Seviyesi (Adet)",
        labelMarketing: "Aylık Reklam Bütçesi ($)",
        labelSalary: "Maaş Artış Oranı (%)",
        labelPersonnel: "Personel Sayısı Değişimi (Aylık)",
        labelPrice: "Ürün Satış Fiyatı ($)",
        runSim: "Simülasyonu Çalıştır (Sonraki Ay)",
        resetSim: "Simülasyonu Sıfırla",
        
        // KPI Cards
        kpiProfit: "Net Kar / Zarar",
        kpiRevenue: "Aylık Ciro",
        kpiCustomer: "Müşteri Memnuniyeti",
        kpiEmployee: "Çalışan Memnuniyeti",
        salesQty: "Satış: {val} adet",
        empCount: "Çalışan Sayısı: {val}",
        
        // Middle Panel
        titleTrend: "Dijital İkiz Finansal ve Operasyonel Eğilimler",
        graphDesc: "Son 6 Aylık Simülasyon Verisi",
        titleOps: "Mevcut Durum Ayrıntıları (Ay {val})",
        statStock: "Depodaki Stok:",
        statDemand: "Müşteri Talebi:",
        statCapacity: "Max Üretim Kapasitesi:",
        statExpenses: "Aylık Toplam Gider:",
        miniMarket: "Pazar Payı",
        miniTurnover: "Personel Kaybı",
        
        // AI Insights Title
        titleInsights: "Dijital İkiz Yapay Zeka Öngörüleri ve Analizi",
        aiActive: "Aktif Analiz",
        aiReset: "Simülasyon sıfırlandı. Başlamak için parametreleri ayarlayıp simülasyonu çalıştırın.",
        
        // Chart Labels
        chartMonth: "Ay {val}",
        chartProfit: "Net Kar ($)",
        chartRevenue: "Ciro ($)",
        chartStock: "Stok Seviyesi (Adet)",
        chartEmployees: "Personel Sayısı",
        
        // AI Insight Texts
        insightStockout: "Kritik Stok Sıkıntısı: Yetersiz stok ve üretim nedeniyle {val} adet müşteri talebi karşılanamadı! Müşteri memnuniyeti düşüyor.",
        insightOverstock: "Yüksek Stok Maliyeti: Depodaki yüksek stok miktarı ({val} adet) depolama maliyetlerini artırıyor ve karlılığı olumsuz etkiliyor.",
        insightSalaryLow: "Düşük Maaş Politikası: Maaş artış oranı çok düşük. Çalışan memnuniyeti kritik düzeyde düşüşte. İstifa riski yüksek!",
        insightSalaryHigh: "Yüksek Personel Maliyeti: Yüksek maaş artışı çalışan memnuniyetini artırdı ancak işletme giderlerini ciddi oranda şişirdi.",
        insightLayoffs: "İşten Çıkarma Etkisi: Yapılan işten çıkarmalar mevcut personelin moralini bozdu ve çalışan memnuniyetini düşürdü.",
        insightHiring: "Hızlı Genişleme: İşe alımlar üretim kapasitesini {val} adete çıkardı. Ancak artan maaş yükü ciro ile dengelenmeli.",
        insightHighPrice: "Fiyat Direnci: Ürün fiyatı (${val}) yüksek olduğu için müşteri talebi azaldı. Pazar payınız daralıyor.",
        insightLowPrice: "Düşük Marj: Fiyat düşük tutulduğu için talep yüksek ({val} adet) fakat kar marjı çok dar. Fiyat artışı düşünülebilir.",
        insightMarketingGood: "Başarılı Reklam Kampanyası: Reklam bütçesi sayesinde müşteri talebi {val} adete ulaştı.",
        insightIdeal: "Dengeli Operasyon: Şirket verimliliği ve karlılığı optimize edilmiş durumda. Tebrikler!",
        insightBankruptcy: "İFLAS UYARISI: Şirket üst üste zarar ediyor. Acil mali tedbirler alınmalı, giderler kısılmalıdır!",
        insightHealthy: "Güçlü Kar: Bu ay ${val} net kar elde edildi. Finansal yapı oldukça sağlıklı."
    },
    en: {
        pageTitle: "CoTwin - Digital Twin Company Simulation",
        authSubtitle: "Simulate the future with your company's digital twin.",
        labelUsername: "Email or Username",
        labelPassword: "Password",
        forgotPasswordLink: "Forgot Password",
        btnLogin: "Log In",
        labelForgotEmail: "Registered Email Address",
        btnResetPassword: "Send Password Reset Link",
        backToLogin: "Back to Login Panel",
        forgotSuccess: "Password reset link sent to your email! (Demo)",
        invalidAuth: "Invalid email or password! Please try again.",
        ceoDisplayName: "CEO Demo",
        badgeDigitalTwin: "Digital Twin v1.0",
        logoutTooltip: "Log Out",
        
        // Registration
        labelRegName: "Full Name",
        labelRegUsername: "Email or Username",
        labelRegPassword: "Password",
        btnRegister: "Create Account",
        txtNoAccount: "Don't have an account? ",
        goToRegisterLink: "Sign Up",
        txtHaveAccount: "Already have an account? ",
        backToLoginFromReg: "Log In",
        registerSuccess: "Account successfully created! Redirecting to login...",
        errorUserExists: "This username or email is already registered!",
        errorPasswordShort: "Password must be at least 4 characters!",
        
        // Sidebar
        erpParams: "ERP Simulation Parameters",
        scenarioPresets: "Scenario Presets",
        presetBalanced: "Balanced",
        presetGrowth: "Growth",
        presetCrisis: "Crisis",
        presetCostCut: "Cost Saving",
        
        labelStock: "Target Stock Level (Units)",
        labelMarketing: "Monthly Ad Budget ($)",
        labelSalary: "Salary Increase Rate (%)",
        labelPersonnel: "Personnel Count Change (Monthly)",
        labelPrice: "Product Selling Price ($)",
        runSim: "Run Simulation (Next Month)",
        resetSim: "Reset Simulation",
        
        // KPI Cards
        kpiProfit: "Net Profit / Loss",
        kpiRevenue: "Monthly Revenue",
        kpiCustomer: "Customer Satisfaction",
        kpiEmployee: "Employee Satisfaction",
        salesQty: "Sales: {val} units",
        empCount: "Employee Count: {val}",
        
        // Middle Panel
        titleTrend: "Digital Twin Financial & Operational Trends",
        graphDesc: "Last 6 Months Simulation Data",
        titleOps: "Current State Details (Month {val})",
        statStock: "Warehouse Stock:",
        statDemand: "Customer Demand:",
        statCapacity: "Max Production Capacity:",
        statExpenses: "Total Monthly Expenses:",
        miniMarket: "Market Share",
        miniTurnover: "Employee Turnover",
        
        // AI Insights Title
        titleInsights: "Digital Twin AI Insights & Analysis",
        aiActive: "Active Analysis",
        aiReset: "Simulation reset. Set parameters and run the simulation to begin.",
        
        // Chart Labels
        chartMonth: "Month {val}",
        chartProfit: "Net Profit ($)",
        chartRevenue: "Revenue ($)",
        chartStock: "Stock Level (Units)",
        chartEmployees: "Employee Count",
        
        // AI Insight Texts
        insightStockout: "Critical Stock Shortage: {val} customer orders could not be met due to low stock/production! Customer satisfaction is dropping.",
        insightOverstock: "High Carrying Cost: The large warehouse inventory ({val} units) increases storage fees and reduces profit margins.",
        insightSalaryLow: "Low Wage Policy: Salary raise is too low. Employee satisfaction is in a critical decline. High resignation risk!",
        insightSalaryHigh: "High Personnel Cost: High salary raises boosted morale, but heavily inflated operating costs.",
        insightLayoffs: "Layoff Impact: Recent layoffs damaged remaining staff morale and reduced employee satisfaction.",
        insightHiring: "Rapid Expansion: Hiring has pushed production capacity to {val} units. Ensure revenue growth matches the new payroll.",
        insightHighPrice: "Price Resistance: High product price (${val}) restricted customer demand. Your market share is shrinking.",
        insightLowPrice: "Low Profit Margin: Low price generated high demand ({val} units) but tight margins. Consider raising prices.",
        insightMarketingGood: "Successful Marketing: Ad budget effectively boosted customer demand to {val} units.",
        insightIdeal: "Balanced Operations: Company productivity and profit margins are optimized. Excellent job!",
        insightBankruptcy: "BANKRUPTCY WARNING: Company is consistently losing money. Urgent budget cuts are required!",
        insightHealthy: "Morale Boost: A strong net profit of ${val} was recorded this month. Financial structure is healthy."
    }
};

// 2. STATE CONFIGURATION
let currentLang = 'tr';
let isAuthenticated = false;
let currentMonth = 0;
let simulationHistory = [];
let chartInstance = null;

// Mock database for users
const registeredUsers = [
    { username: "demo@company.com", password: "password", name: "CEO Demo" }
];

// Baseline starting metrics (Month 0)
const initialKPIState = {
    month: 0,
    profit: 0, // monthly net profit
    revenue: 375000, // 2500 sales * $150
    expenses: 320000,
    customerSat: 75,
    employeeSat: 70,
    employeeCount: 50,
    demand: 2800,
    capacity: 6000,
    currentStock: 4000,
    turnoverRate: 4.0,
    marketShare: 3.5,
    salesCount: 2500,
    cumulativeProfit: 0
};

// ERP Presets
const presets = {
    balanced: { stock: 5000, marketing: 2500, salary: 10, personnel: 0, price: 150 },
    growth: { stock: 12000, marketing: 8000, salary: 20, personnel: 4, price: 130 },
    crisis: { stock: 2500, marketing: 1000, salary: 0, personnel: -6, price: 185 },
    "cost-cut": { stock: 4000, marketing: 800, salary: 4, personnel: -2, price: 165 }
};

// 3. UI ELEMENT SELECTORS
const elements = {
    pageTitle: document.getElementById('page-title'),
    // Auth elements
    authContainer: document.getElementById('auth-container'),
    authSubtitle: document.getElementById('auth-subtitle'),
    labelUsername: document.getElementById('label-username'),
    labelPassword: document.getElementById('label-password'),
    forgotPasswordLink: document.getElementById('forgot-password-link'),
    btnLogin: document.getElementById('btn-login'),
    labelForgotEmail: document.getElementById('label-forgot-email'),
    btnResetPassword: document.getElementById('btn-reset-password'),
    backToLoginLink: document.getElementById('back-to-login-link'),
    loginForm: document.getElementById('login-form'),
    forgotForm: document.getElementById('forgot-form'),
    forgotMessage: document.getElementById('forgot-message'),
    
    // Register elements
    registerForm: document.getElementById('register-form'),
    registerMessage: document.getElementById('register-message'),
    labelRegName: document.getElementById('label-reg-name'),
    labelRegUsername: document.getElementById('label-reg-username'),
    labelRegPassword: document.getElementById('label-reg-password'),
    btnRegister: document.getElementById('btn-register'),
    txtNoAccount: document.getElementById('txt-no-account'),
    goToRegisterLink: document.getElementById('go-to-register-link'),
    txtHaveAccount: document.getElementById('txt-have-account'),
    backToLoginFromReg: document.getElementById('back-to-login-from-reg'),
    
    // Dashboard elements
    dashboardContainer: document.getElementById('dashboard-container'),
    userDisplayName: document.getElementById('user-display-name'),
    btnLogout: document.getElementById('btn-logout'),
    
    // Sidebar Labels
    txtErpParams: document.getElementById('txt-erp-params'),
    txtScenarioPresets: document.getElementById('txt-scenario-presets'),
    presetBalanced: document.getElementById('preset-balanced'),
    presetGrowth: document.getElementById('preset-growth'),
    presetCrisis: document.getElementById('preset-crisis'),
    presetCostCut: document.getElementById('preset-cost-cut'),
    
    labelParamStock: document.getElementById('label-param-stock'),
    labelParamMarketing: document.getElementById('label-param-marketing'),
    labelParamSalary: document.getElementById('label-param-salary'),
    labelParamPersonnel: document.getElementById('label-param-personnel'),
    labelParamPrice: document.getElementById('label-param-price'),
    txtRunSim: document.getElementById('txt-run-sim'),
    txtResetSim: document.getElementById('txt-reset-sim'),
    
    // Slider Inputs & Value Displays
    paramStock: document.getElementById('param-stock'),
    valStock: document.getElementById('val-stock'),
    paramMarketing: document.getElementById('param-marketing'),
    valMarketing: document.getElementById('val-marketing'),
    paramSalary: document.getElementById('param-salary'),
    valSalary: document.getElementById('val-salary'),
    paramPersonnel: document.getElementById('param-personnel'),
    valPersonnel: document.getElementById('val-personnel'),
    paramPrice: document.getElementById('param-price'),
    valPrice: document.getElementById('val-price'),
    
    // KPIs
    kpiTitleProfit: document.getElementById('kpi-title-profit'),
    kpiValProfit: document.getElementById('kpi-val-profit'),
    kpiTrendProfit: document.getElementById('kpi-trend-profit'),
    
    kpiTitleRevenue: document.getElementById('kpi-title-revenue'),
    kpiValRevenue: document.getElementById('kpi-val-revenue'),
    kpiSalesCount: document.getElementById('kpi-sales-count'),
    
    kpiTitleCustomer: document.getElementById('kpi-title-customer'),
    kpiValCustomer: document.getElementById('kpi-val-customer'),
    kpiTrendCustomer: document.getElementById('kpi-trend-customer'),
    
    kpiTitleEmployee: document.getElementById('kpi-title-employee'),
    kpiValEmployee: document.getElementById('kpi-val-employee'),
    kpiTrendEmployee: document.getElementById('kpi-trend-employee'),
    
    // Middle panel
    txtTitleTrend: document.getElementById('txt-title-trend'),
    txtGraphDesc: document.getElementById('txt-graph-desc'),
    txtTitleOps: document.getElementById('txt-title-ops'),
    simMonthVal: document.getElementById('sim-month-val'),
    
    lblStatStock: document.getElementById('lbl-stat-stock'),
    statValStock: document.getElementById('stat-val-stock'),
    lblStatDemand: document.getElementById('lbl-stat-demand'),
    statValDemand: document.getElementById('stat-val-demand'),
    lblStatCapacity: document.getElementById('lbl-stat-capacity'),
    statValCapacity: document.getElementById('stat-val-capacity'),
    lblStatExpenses: document.getElementById('lbl-stat-expenses'),
    statValExpenses: document.getElementById('stat-val-expenses'),
    
    txtMiniMarket: document.getElementById('txt-mini-market'),
    statValMarket: document.getElementById('stat-val-market'),
    txtMiniTurnover: document.getElementById('txt-mini-turnover'),
    statValTurnover: document.getElementById('stat-val-turnover'),
    
    // Insights
    txtTitleInsights: document.getElementById('txt-title-insights'),
    badgeAiStatus: document.getElementById('badge-ai-status'),
    insightsContainer: document.getElementById('insights-container')
};

// 4. TRANSLATION ENGINE FUNCTION
function updateLanguageUI(lang) {
    currentLang = lang;
    
    // Set active language button style
    document.querySelectorAll('.lang-btn').forEach(btn => {
        if (btn.getAttribute('data-lang') === lang) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });

    const dict = translations[lang];

    // Page titles
    elements.pageTitle.textContent = dict.pageTitle;
    elements.authSubtitle.textContent = dict.authSubtitle;
    elements.labelUsername.textContent = dict.labelUsername;
    elements.labelPassword.textContent = dict.labelPassword;
    elements.forgotPasswordLink.textContent = dict.forgotPasswordLink;
    elements.btnLogin.textContent = dict.btnLogin;
    elements.labelForgotEmail.textContent = dict.labelForgotEmail;
    elements.btnResetPassword.textContent = dict.btnResetPassword;
    elements.backToLoginLink.innerHTML = `<i class="fa-solid fa-arrow-left"></i> ${dict.backToLogin}`;
    
    // Register titles
    elements.labelRegName.textContent = dict.labelRegName;
    elements.labelRegUsername.textContent = dict.labelRegUsername;
    elements.labelRegPassword.textContent = dict.labelRegPassword;
    elements.btnRegister.textContent = dict.btnRegister;
    elements.txtNoAccount.textContent = dict.txtNoAccount;
    elements.goToRegisterLink.textContent = dict.goToRegisterLink;
    elements.txtHaveAccount.textContent = dict.txtHaveAccount;
    elements.backToLoginFromReg.textContent = dict.backToLoginFromReg;
    
    // Header
    elements.userDisplayName.textContent = dict.ceoDisplayName;
    elements.btnLogout.setAttribute('title', dict.logoutTooltip);
    
    // Sidebar
    elements.txtErpParams.textContent = dict.erpParams;
    elements.txtScenarioPresets.textContent = dict.scenarioPresets;
    elements.presetBalanced.textContent = dict.presetBalanced;
    elements.presetGrowth.textContent = dict.presetGrowth;
    elements.presetCrisis.textContent = dict.presetCrisis;
    elements.presetCostCut.textContent = dict.presetCostCut;
    
    elements.labelParamStock.textContent = dict.labelStock;
    elements.labelParamMarketing.textContent = dict.labelMarketing;
    elements.labelParamSalary.textContent = dict.labelSalary;
    elements.labelParamPersonnel.textContent = dict.labelPersonnel;
    elements.labelParamPrice.textContent = dict.labelPrice;
    elements.txtRunSim.textContent = dict.runSim;
    elements.txtResetSim.textContent = dict.resetSim;
    
    // KPIs
    elements.kpiTitleProfit.textContent = dict.kpiProfit;
    elements.kpiTitleRevenue.textContent = dict.kpiRevenue;
    elements.kpiTitleCustomer.textContent = dict.kpiCustomer;
    elements.kpiTitleEmployee.textContent = dict.kpiEmployee;
    
    // Middle panel
    elements.txtTitleTrend.textContent = dict.titleTrend;
    elements.txtGraphDesc.textContent = dict.graphDesc;
    elements.lblStatStock.textContent = dict.statStock;
    elements.lblStatDemand.textContent = dict.statDemand;
    elements.lblStatCapacity.textContent = dict.statCapacity;
    elements.lblStatExpenses.textContent = dict.statExpenses;
    elements.txtMiniMarket.textContent = dict.miniMarket;
    elements.txtMiniTurnover.textContent = dict.miniTurnover;
    elements.txtTitleInsights.textContent = dict.titleInsights;
    elements.badgeAiStatus.textContent = dict.aiActive;

    // Trigger update for active displays
    updateSlidersDisplay();
    renderActiveKPIs();
    updateChart();
}

// 5. SLIDER VALUES REFRESH
function updateSlidersDisplay() {
    const isEn = currentLang === 'en';
    
    elements.valStock.textContent = parseInt(elements.paramStock.value).toLocaleString(currentLang === 'tr' ? 'tr-TR' : 'en-US');
    elements.valMarketing.textContent = `${isEn ? '$' : ''}${parseInt(elements.paramMarketing.value).toLocaleString()}${isEn ? '' : ' $'}`;
    elements.valSalary.textContent = `%${elements.paramSalary.value}`;
    
    const persChange = parseInt(elements.paramPersonnel.value);
    elements.valPersonnel.textContent = persChange > 0 ? `+${persChange}` : persChange;
    
    elements.valPrice.textContent = `${isEn ? '$' : ''}${elements.paramPrice.value}${isEn ? '' : ' $'}`;
}

// 6. ROUTING / AUTHENTICATION EVENT LISTENERS
elements.loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const userVal = document.getElementById('login-username').value.trim();
    const passVal = document.getElementById('login-password').value;
    
    // Check in registered users list
    const foundUser = registeredUsers.find(u => u.username.toLowerCase() === userVal.toLowerCase() && u.password === passVal);
    
    if (foundUser) {
        isAuthenticated = true;
        elements.authContainer.classList.add('hidden');
        elements.dashboardContainer.classList.remove('hidden');
        
        // Dynamically set user display name
        elements.userDisplayName.textContent = foundUser.name;
        
        resetSimulation();
    } else {
        alert(translations[currentLang].invalidAuth);
    }
});

elements.forgotPasswordLink.addEventListener('click', (e) => {
    e.preventDefault();
    elements.loginForm.classList.add('hidden');
    elements.forgotForm.classList.remove('hidden');
    elements.forgotMessage.classList.add('hidden');
});

elements.backToLoginLink.addEventListener('click', (e) => {
    e.preventDefault();
    elements.forgotForm.classList.add('hidden');
    elements.loginForm.classList.remove('hidden');
});

elements.forgotForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('forgot-email').value;
    if (email) {
        elements.forgotMessage.textContent = translations[currentLang].forgotSuccess;
        elements.forgotMessage.classList.remove('hidden');
    }
});

elements.goToRegisterLink.addEventListener('click', (e) => {
    e.preventDefault();
    elements.loginForm.classList.add('hidden');
    elements.registerForm.classList.remove('hidden');
    elements.registerMessage.classList.add('hidden');
    
    // Clear registration fields
    document.getElementById('reg-name').value = '';
    document.getElementById('reg-username').value = '';
    document.getElementById('reg-password').value = '';
});

elements.backToLoginFromReg.addEventListener('click', (e) => {
    e.preventDefault();
    elements.registerForm.classList.add('hidden');
    elements.loginForm.classList.remove('hidden');
});

elements.registerForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const nameVal = document.getElementById('reg-name').value.trim();
    const userVal = document.getElementById('reg-username').value.trim();
    const passVal = document.getElementById('reg-password').value;
    const dict = translations[currentLang];
    
    if (passVal.length < 4) {
        alert(dict.errorPasswordShort);
        return;
    }
    
    const userExists = registeredUsers.some(u => u.username.toLowerCase() === userVal.toLowerCase());
    if (userExists) {
        alert(dict.errorUserExists);
        return;
    }
    
    // Save user
    registeredUsers.push({
        username: userVal,
        password: passVal,
        name: nameVal
    });
    
    // Show success message
    elements.registerMessage.textContent = dict.registerSuccess;
    elements.registerMessage.classList.remove('hidden');
    
    // Redirect after 1.5 seconds
    setTimeout(() => {
        elements.registerForm.classList.add('hidden');
        elements.loginForm.classList.remove('hidden');
        document.getElementById('login-username').value = userVal;
        document.getElementById('login-password').value = '';
    }, 1500);
});

elements.btnLogout.addEventListener('click', () => {
    isAuthenticated = false;
    elements.dashboardContainer.classList.add('hidden');
    elements.authContainer.classList.remove('hidden');
    document.getElementById('login-password').value = ''; // clear password
});

// Set up language switcher buttons
document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        updateLanguageUI(btn.getAttribute('data-lang'));
    });
});

// Set up scenario presets
document.querySelectorAll('[data-preset]').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('[data-preset]').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        const presetKey = btn.getAttribute('data-preset');
        const settings = presets[presetKey];
        if (settings) {
            elements.paramStock.value = settings.stock;
            elements.paramMarketing.value = settings.marketing;
            elements.paramSalary.value = settings.salary;
            elements.paramPersonnel.value = settings.personnel;
            elements.paramPrice.value = settings.price;
            updateSlidersDisplay();
        }
    });
});

// Slider inputs sync
[elements.paramStock, elements.paramMarketing, elements.paramSalary, elements.paramPersonnel, elements.paramPrice].forEach(input => {
    input.addEventListener('input', () => {
        updateSlidersDisplay();
        // Remove active preset highlight on manual tweak
        document.querySelectorAll('[data-preset]').forEach(b => b.classList.remove('active'));
    });
});

// 7. SIMULATION LOGIC ENGINE
function resetSimulation() {
    currentMonth = 0;
    simulationHistory = [];
    
    // Add month 0 (initial baseline state)
    const month0 = { ...initialKPIState };
    simulationHistory.push(month0);
    
    // Render
    renderActiveKPIs();
    renderInsights([]);
    initOrUpdateChart();
}

elements.btnResetSimulation.addEventListener('click', resetSimulation);

elements.btnRunSimulation.addEventListener('click', () => {
    runSimulationNextStep();
});

function runSimulationNextStep() {
    currentMonth++;
    
    // Retrieve previous state
    const prev = simulationHistory[simulationHistory.length - 1];
    
    // Fetch input parameters
    const targetStock = parseInt(elements.paramStock.value);
    const marketingBudget = parseInt(elements.paramMarketing.value);
    const salaryIncrease = parseInt(elements.paramSalary.value);
    const personnelChange = parseInt(elements.paramPersonnel.value);
    const productPrice = parseInt(elements.paramPrice.value);
    
    // --- 1. Employee Count & Morale Calculations ---
    const prevEmployees = prev.employeeCount;
    
    // Turnover calculation based on Employee Satisfaction
    const turnoverProbability = 0.02 + Math.max(0, (75 - prev.employeeSat) / 250); // range 2% - 35%
    const resignations = Math.round(prevEmployees * turnoverProbability);
    
    // Net employee count change
    let newEmployees = prevEmployees + personnelChange - resignations;
    newEmployees = Math.max(5, newEmployees); // Floor of 5 employees
    
    // Employee satisfaction updates
    // High raises increase it, layoffs decrease it, excessive workloads drop it.
    let salarySatDiff = (salaryIncrease - 10) * 1.6; // 10% is neutral
    let layoffMoralPenalty = personnelChange < 0 ? personnelChange * 4 : 0;
    
    let newEmployeeSat = prev.employeeSat + salarySatDiff + layoffMoralPenalty;
    newEmployeeSat = Math.max(10, Math.min(100, Math.round(newEmployeeSat)));
    
    // --- 2. Production Capacity ---
    // Standard employee produces 120 units at 100% satisfaction
    const productionPerEmployee = 120 * (newEmployeeSat / 100);
    const maxCapacity = Math.round(newEmployees * productionPerEmployee);
    
    // --- 3. Customer Demand ---
    // Sensitive to price, advertising budget, and historical customer satisfaction.
    const baseDemand = 3000;
    const priceRatio = 150 / productPrice; 
    const priceElasticity = productPrice > 150 ? 2.0 : 1.2; // higher price has high drop rate
    const priceFactor = Math.pow(priceRatio, priceElasticity);
    
    // Advertising multiplier (logarithmic return)
    const adFactor = 0.6 + Math.log10(marketingBudget / 500) * 0.7; 
    
    // Customer satisfaction effect
    const customerSatFactor = 0.5 + (prev.customerSat / 100) * 0.5;
    
    let demand = Math.round(baseDemand * priceFactor * adFactor * customerSatFactor);
    demand = Math.max(200, demand);
    
    // --- 4. Production & Stock Fulfillments ---
    // Inventory from last month
    const startingStock = prev.currentStock;
    
    // We try to produce enough to hit our target stock level, limited by capacity.
    const stockShortfall = Math.max(0, targetStock - startingStock);
    const actualProduction = Math.min(stockShortfall, maxCapacity);
    
    const totalAvailableStock = startingStock + actualProduction;
    
    // Actual Sales is capped by demand and total stock on hand
    const actualSales = Math.min(demand, totalAvailableStock);
    const remainingStock = totalAvailableStock - actualSales;
    
    // Customer Satisfaction update
    // Affected by unfulfilled demand (stockout penalty) and price level
    let stockoutRate = actualSales < demand ? (demand - actualSales) / demand : 0;
    let stockoutPenalty = stockoutRate * -45; // up to -45 points drop
    
    let priceMorale = productPrice > 220 ? -(productPrice - 220) / 4 : (180 - productPrice) / 10;
    
    let newCustomerSat = prev.customerSat + stockoutPenalty + priceMorale;
    newCustomerSat = Math.max(10, Math.min(100, Math.round(newCustomerSat)));
    
    // --- 5. Financial Modeling ---
    const revenue = actualSales * productPrice;
    
    // Expense calculation:
    const productionCost = actualProduction * 40; // $40 unit cost
    const holdingCost = remainingStock * 5; // $5 per unit storage fee
    const marketingCost = marketingBudget;
    
    // Payroll costs: $3,000 base + raise increments
    const averageWage = 3000 * (1 + (salaryIncrease - 10) / 100);
    const payrollCost = newEmployees * averageWage;
    
    // Hiring / Severance costs
    const hiringCost = personnelChange > 0 ? personnelChange * 1800 : 0;
    const severanceCost = personnelChange < 0 ? Math.abs(personnelChange) * 2200 : 0;
    
    const totalExpenses = Math.round(productionCost + holdingCost + marketingCost + payrollCost + hiringCost + severanceCost);
    const netProfit = revenue - totalExpenses;
    const cumulativeProfit = prev.cumulativeProfit + netProfit;
    
    // Market Share approximation
    const competitorTotalVolume = 95000;
    const marketShare = parseFloat(((actualSales / (competitorTotalVolume + actualSales)) * 100).toFixed(1));
    
    // Turnover rate
    const turnoverRate = parseFloat((turnoverProbability * 100).toFixed(1));

    // Save state
    const newState = {
        month: currentMonth,
        profit: netProfit,
        revenue: revenue,
        expenses: totalExpenses,
        customerSat: newCustomerSat,
        employeeSat: newEmployeeSat,
        employeeCount: newEmployees,
        demand: demand,
        capacity: maxCapacity,
        currentStock: remainingStock,
        turnoverRate: turnoverRate,
        marketShare: marketShare,
        salesCount: actualSales,
        cumulativeProfit: cumulativeProfit
    };
    
    simulationHistory.push(newState);
    
    // UI Updates
    renderActiveKPIs();
    generateAIRecommendations(newState, targetStock, stockoutRate, salaryIncrease, personnelChange, productPrice, marketingBudget);
    initOrUpdateChart();
}

// 8. RENDER ACTIVE KPIS TO SCREEN
function renderActiveKPIs() {
    const dict = translations[currentLang];
    const prev = simulationHistory.length > 1 ? simulationHistory[simulationHistory.length - 2] : null;
    const current = simulationHistory[simulationHistory.length - 1] || initialKPIState;
    
    elements.simMonthVal.textContent = current.month;
    elements.txtTitleOps.innerHTML = dict.titleOps.replace('{val}', current.month);
    
    // Set currency format
    const formatCurrency = (val) => {
        const isEn = currentLang === 'en';
        const formatted = Math.abs(val).toLocaleString(currentLang === 'tr' ? 'tr-TR' : 'en-US');
        const sign = val < 0 ? '-' : '';
        return `${sign}${isEn ? '$' : ''}${formatted}${isEn ? '' : ' $'}`;
    };
    
    // Net Profit
    elements.kpiValProfit.textContent = formatCurrency(current.profit);
    if (current.profit >= 0) {
        elements.kpiValProfit.className = "kpi-value text-success";
    } else {
        elements.kpiValProfit.className = "kpi-value text-danger";
    }
    
    // Profit Trend display
    if (prev) {
        const profitDiff = current.profit - prev.profit;
        if (profitDiff > 0) {
            elements.kpiTrendProfit.className = "kpi-trend up";
            elements.kpiTrendProfit.innerHTML = `<i class="fa-solid fa-arrow-trend-up"></i> +${formatCurrency(profitDiff)}`;
        } else if (profitDiff < 0) {
            elements.kpiTrendProfit.className = "kpi-trend down";
            elements.kpiTrendProfit.innerHTML = `<i class="fa-solid fa-arrow-trend-down"></i> -${formatCurrency(Math.abs(profitDiff))}`;
        } else {
            elements.kpiTrendProfit.className = "kpi-trend text-muted";
            elements.kpiTrendProfit.innerHTML = `<span>--</span>`;
        }
    } else {
        elements.kpiTrendProfit.className = "kpi-trend text-muted";
        elements.kpiTrendProfit.innerHTML = `<span>--</span>`;
    }
    
    // Revenue
    elements.kpiValRevenue.textContent = formatCurrency(current.revenue);
    elements.kpiSalesCount.textContent = dict.salesQty.replace('{val}', current.salesCount.toLocaleString());
    
    // Customer Satisfaction
    elements.kpiValCustomer.textContent = `${current.customerSat}%`;
    if (prev) {
        const diff = current.customerSat - prev.customerSat;
        if (diff > 0) {
            elements.kpiTrendCustomer.className = "kpi-trend up";
            elements.kpiTrendCustomer.innerHTML = `<i class="fa-solid fa-arrow-up"></i> +${diff}%`;
        } else if (diff < 0) {
            elements.kpiTrendCustomer.className = "kpi-trend down";
            elements.kpiTrendCustomer.innerHTML = `<i class="fa-solid fa-arrow-down"></i> ${diff}%`;
        } else {
            elements.kpiTrendCustomer.className = "kpi-trend text-muted";
            elements.kpiTrendCustomer.innerHTML = `<span>--</span>`;
        }
    } else {
        elements.kpiTrendCustomer.className = "kpi-trend text-muted";
        elements.kpiTrendCustomer.innerHTML = `<span>--</span>`;
    }
    
    // Employee Satisfaction
    elements.kpiValEmployee.textContent = `${current.employeeSat}%`;
    elements.kpiTrendEmployee.textContent = dict.empCount.replace('{val}', current.employeeCount);
    
    // Stats Details
    elements.statValStock.textContent = `${current.currentStock.toLocaleString()} / ${parseInt(elements.paramStock.value).toLocaleString()} Adet`;
    elements.statValDemand.textContent = `${current.demand.toLocaleString()} Adet`;
    elements.statValCapacity.textContent = `${current.capacity.toLocaleString()} Adet`;
    elements.statValExpenses.textContent = formatCurrency(current.expenses);
    elements.statValMarket.textContent = `${current.marketShare}%`;
    elements.statValTurnover.textContent = `${current.turnoverRate}%`;
}

// 9. AI INSIGHTS GENERATION ENGINE
function generateAIRecommendations(state, targetStock, stockoutRate, salaryIncrease, personnelChange, productPrice, marketingBudget) {
    const dict = translations[currentLang];
    const insights = [];
    
    // Financial State Check
    if (state.profit < -50000) {
        insights.push({
            type: 'danger',
            icon: 'fa-triangle-exclamation',
            text: dict.insightBankruptcy
        });
    } else if (state.profit > 100000) {
        insights.push({
            type: 'success',
            icon: 'fa-circle-check',
            text: dict.insightHealthy.replace('{val}', state.profit.toLocaleString())
        });
    }
    
    // Supply / Stock Check
    if (stockoutRate > 0.08) {
        const unfulfilled = Math.round(state.demand - state.salesCount);
        insights.push({
            type: 'danger',
            icon: 'fa-boxes-packing',
            text: dict.insightStockout.replace('{val}', unfulfilled.toLocaleString())
        });
    } else if (state.currentStock > targetStock * 0.9 && state.currentStock > 8000) {
        insights.push({
            type: 'warning',
            icon: 'fa-warehouse',
            text: dict.insightOverstock.replace('{val}', state.currentStock.toLocaleString())
        });
    }
    
    // Employee Satisfaction Check
    if (state.employeeSat < 45) {
        insights.push({
            type: 'danger',
            icon: 'fa-users-slash',
            text: dict.insightSalaryLow
        });
    } else if (salaryIncrease > 35) {
        insights.push({
            type: 'warning',
            icon: 'fa-coins',
            text: dict.insightSalaryHigh
        });
    }
    
    // Hiring / Layoff Actions
    if (personnelChange < 0) {
        insights.push({
            type: 'warning',
            icon: 'fa-user-minus',
            text: dict.insightLayoffs
        });
    } else if (personnelChange > 0) {
        insights.push({
            type: 'info',
            icon: 'fa-user-plus',
            text: dict.insightHiring.replace('{val}', state.capacity.toLocaleString())
        });
    }
    
    // Price elasticity insights
    if (productPrice > 250) {
        insights.push({
            type: 'warning',
            icon: 'fa-tags',
            text: dict.insightHighPrice.replace('{val}', productPrice)
        });
    } else if (productPrice < 90 && state.demand > state.capacity) {
        insights.push({
            type: 'info',
            icon: 'fa-arrow-trend-up',
            text: dict.insightLowPrice.replace('{val}', state.demand.toLocaleString())
        });
    }
    
    // Marketing Budget Check
    if (marketingBudget > 6000 && state.profit > 0) {
        insights.push({
            type: 'success',
            icon: 'fa-bullhorn',
            text: dict.insightMarketingGood.replace('{val}', state.demand.toLocaleString())
        });
    }
    
    // Default ideal operations state
    if (insights.length === 0) {
        insights.push({
            type: 'success',
            icon: 'fa-circle-check',
            text: dict.insightIdeal
        });
    }
    
    renderInsights(insights);
}

function renderInsights(insights) {
    elements.insightsContainer.innerHTML = '';
    
    if (insights.length === 0) {
        elements.insightsContainer.innerHTML = `
            <div class="insight-item info">
                <i class="fa-solid fa-circle-info insight-icon"></i>
                <div class="insight-text">${translations[currentLang].aiReset}</div>
            </div>
        `;
        return;
    }
    
    insights.forEach(item => {
        const div = document.createElement('div');
        div.className = `insight-item ${item.type}`;
        div.innerHTML = `
            <i class="fa-solid ${item.icon} insight-icon"></i>
            <div class="insight-text">${item.text}</div>
        `;
        elements.insightsContainer.appendChild(div);
    });
}

// 10. CHART.JS VISUALIZER
function initOrUpdateChart() {
    const ctx = document.getElementById('trend-chart').getContext('2d');
    const dict = translations[currentLang];
    
    // Prepare data labels and datasets
    const labels = simulationHistory.map(h => dict.chartMonth.replace('{val}', h.month));
    const profitData = simulationHistory.map(h => h.profit);
    const revenueData = simulationHistory.map(h => h.revenue);
    const stockData = simulationHistory.map(h => h.currentStock);
    const employeeData = simulationHistory.map(h => h.employeeCount);
    
    if (chartInstance) {
        // Update data values
        chartInstance.data.labels = labels;
        chartInstance.data.datasets[0].label = dict.chartProfit;
        chartInstance.data.datasets[0].data = profitData;
        
        chartInstance.data.datasets[1].label = dict.chartRevenue;
        chartInstance.data.datasets[1].data = revenueData;
        
        chartInstance.data.datasets[2].label = dict.chartStock;
        chartInstance.data.datasets[2].data = stockData;
        
        chartInstance.data.datasets[3].label = dict.chartEmployees;
        chartInstance.data.datasets[3].data = employeeData;
        
        chartInstance.update();
    } else {
        // Create new Chart.js instance
        chartInstance = new Chart(ctx, {
            type: 'line',
            data: {
                labels: labels,
                datasets: [
                    {
                        label: dict.chartProfit,
                        data: profitData,
                        borderColor: '#ff6b00',
                        backgroundColor: 'rgba(255, 107, 0, 0.08)',
                        borderWidth: 3,
                        tension: 0.35,
                        fill: true,
                        yAxisID: 'y'
                    },
                    {
                        label: dict.chartRevenue,
                        data: revenueData,
                        borderColor: '#e8590c',
                        backgroundColor: 'transparent',
                        borderWidth: 2.5,
                        borderDash: [5, 5],
                        tension: 0.35,
                        fill: false,
                        yAxisID: 'y'
                    },
                    {
                        label: dict.chartStock,
                        data: stockData,
                        borderColor: '#2b8a3e',
                        backgroundColor: 'transparent',
                        borderWidth: 2,
                        tension: 0.3,
                        fill: false,
                        yAxisID: 'y1'
                    },
                    {
                        label: dict.chartEmployees,
                        data: employeeData,
                        borderColor: '#1c7ed6',
                        backgroundColor: 'transparent',
                        borderWidth: 2,
                        tension: 0.3,
                        fill: false,
                        yAxisID: 'y1'
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'top',
                        labels: {
                            font: {
                                family: 'Inter',
                                size: 11
                            },
                            usePointStyle: true,
                            boxWidth: 8
                        }
                    },
                    tooltip: {
                        padding: 12,
                        cornerRadius: 8,
                        titleFont: { family: 'Outfit', size: 13, weight: 'bold' },
                        bodyFont: { family: 'Inter', size: 12 }
                    }
                },
                scales: {
                    x: {
                        grid: {
                            display: false
                        },
                        ticks: {
                            font: { family: 'Inter', size: 11 }
                        }
                    },
                    y: {
                        type: 'linear',
                        display: true,
                        position: 'left',
                        title: {
                            display: true,
                            text: 'Finansal ($)',
                            font: { family: 'Outfit', size: 12, weight: 'bold' }
                        },
                        ticks: {
                            font: { family: 'Inter', size: 10 }
                        },
                        grid: {
                            color: '#e9ecef'
                        }
                    },
                    y1: {
                        type: 'linear',
                        display: true,
                        position: 'right',
                        title: {
                            display: true,
                            text: 'Operasyonel Miktar',
                            font: { family: 'Outfit', size: 12, weight: 'bold' }
                        },
                        ticks: {
                            font: { family: 'Inter', size: 10 }
                        },
                        grid: {
                            drawOnChartArea: false // prevent grid overlap
                        }
                    }
                }
            }
        });
    }
}

// Simple chart update for language toggling
function updateChart() {
    if (chartInstance) {
        initOrUpdateChart();
    }
}

// 11. INITIALIZATION ON PAGE LOAD
window.addEventListener('DOMContentLoaded', () => {
    updateLanguageUI('tr'); // default language
    resetSimulation();
});
