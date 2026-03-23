// ========== APP STATE ==========
const AppState = {
    currentPage: 'splash',
    darkMode: false,
    balanceHidden: false,
    userData: {
        name: 'Harshal Kurrey',
        mobile: '98765 43210',
        upi: 'harshal@cgpay',
        balance: 24580,
        avatar: 'HK'
    }
};

// ========== INITIALIZATION ==========
document.addEventListener('DOMContentLoaded', function() {
    console.log('✅ App loaded successfully');
    initializeApp();
});

function initializeApp() {
    // Setup event listeners
    setupNavigationListeners();
    setupAuthListeners();
    setupDashboardListeners();
    setupActionListeners();
    setupModalListeners();
    
    // Load dark mode preference
    const savedDarkMode = localStorage.getItem('cgPayDarkMode');
    if (savedDarkMode === 'true') {
        AppState.darkMode = true;
        document.body.classList.add('dark-mode');
        const darkModeToggle = document.getElementById('darkModeToggle');
        if (darkModeToggle) {
            darkModeToggle.classList.add('active');
        }
    }
    
    // Update time
    updateTime();
    setInterval(updateTime, 60000);
    
    console.log('✅ App initialized');
}

// ========== NAVIGATION ==========
function setupNavigationListeners() {
    // Splash page
    const getStartedBtn = document.getElementById('getStartedBtn');
    const splashSigninLink = document.getElementById('splashSigninLink');
    if (getStartedBtn) getStartedBtn.addEventListener('click', () => goToPage('login'));
    if (splashSigninLink) splashSigninLink.addEventListener('click', (e) => {
        e.preventDefault();
        goToPage('login');
    });
    
    // Back buttons
    const backButtons = document.querySelectorAll('.header-back');
    backButtons.forEach(btn => {
        btn.addEventListener('click', goBack);
    });
    
    // Bottom navigation items
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        item.addEventListener('click', function() {
            const pageId = this.getAttribute('data-page');
            if (pageId) goToPage(pageId);
        });
    });
}

function goToPage(pageId) {
    if (!pageId) return;
    
    // Hide current page
    const currentPageEl = document.getElementById(AppState.currentPage);
    if (currentPageEl) currentPageEl.classList.remove('active');
    
    // Show new page
    const newPageEl = document.getElementById(pageId);
    if (newPageEl) {
        newPageEl.classList.add('active');
        AppState.currentPage = pageId;
    }
    
    // Show/hide bottom nav
    const bottomNav = document.getElementById('bottomNav');
    const hasBottomNav = ['dashboard', 'history', 'qrscan', 'profile'].includes(pageId);
    
    if (bottomNav) {
        if (hasBottomNav) {
            bottomNav.style.display = 'flex';
            updateActiveNav(pageId);
        } else {
            bottomNav.style.display = 'none';
        }
    }
    
    window.scrollTo(0, 0);
}

function goBack() {
    const pageMap = {
        'login': 'splash',
        'signup': 'login',
        'sendmoney': 'dashboard',
        'qrscan': 'dashboard',
        'billpay': 'dashboard',
        'history': 'dashboard',
        'profile': 'dashboard'
    };
    
    const backPage = pageMap[AppState.currentPage];
    if (backPage) goToPage(backPage);
}

function updateActiveNav(pageId) {
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        item.classList.remove('active');
        if (item.getAttribute('data-page') === pageId) {
            item.classList.add('active');
        }
    });
}

// ========== AUTH ==========
function setupAuthListeners() {
    // Login
    const loginBtn = document.getElementById('loginBtn');
    const fingerprintBtn = document.getElementById('fingerprintBtn');
    if (loginBtn) loginBtn.addEventListener('click', loginUser);
    if (fingerprintBtn) fingerprintBtn.addEventListener('click', () => goToPage('dashboard'));
    
    // Signup
    const signupBtn = document.getElementById('signupBtn');
    if (signupBtn) signupBtn.addEventListener('click', signupUser);
    
    // Links
    const createAccountLink = document.getElementById('createAccountLink');
    const signupToLoginLink = document.getElementById('signupToLoginLink');
    const forgotMpinLink = document.getElementById('forgotMpinLink');
    
    if (createAccountLink) createAccountLink.addEventListener('click', (e) => {
        e.preventDefault();
        goToPage('signup');
    });
    if (signupToLoginLink) signupToLoginLink.addEventListener('click', (e) => {
        e.preventDefault();
        goToPage('login');
    });
    if (forgotMpinLink) forgotMpinLink.addEventListener('click', (e) => {
        e.preventDefault();
        goToPage('dashboard');
    });
    
    // Logout
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function() {
            if (confirm('Are you sure you want to logout?')) {
                goToPage('login');
            }
        });
    }
}

function loginUser() {
    goToPage('dashboard');
}

function signupUser() {
    goToPage('dashboard');
}

// ========== DASHBOARD ==========
function setupDashboardListeners() {
    // Balance toggle
    const balanceEyeBtn = document.getElementById('balanceEyeBtn');
    if (balanceEyeBtn) {
        balanceEyeBtn.addEventListener('click', toggleBalance);
    }
    
    // Quick action buttons
    const sendMoneyBtn = document.getElementById('sendMoneyBtn');
    const requestBtn = document.getElementById('requestBtn');
    const rechargeBtn = document.getElementById('rechargeBtn');
    const addMoneyBtn = document.getElementById('addMoneyBtn');
    
    if (sendMoneyBtn) sendMoneyBtn.addEventListener('click', () => goToPage('sendmoney'));
    if (requestBtn) requestBtn.addEventListener('click', () => showModal('requestModal'));
    if (rechargeBtn) rechargeBtn.addEventListener('click', () => goToPage('billpay'));
    if (addMoneyBtn) addMoneyBtn.addEventListener('click', () => showModal('addmoneyModal'));
    
    // Service cards
    const serviceCards = document.querySelectorAll('#dashboard .service-card');
    serviceCards.forEach(card => {
        card.addEventListener('click', () => goToPage('billpay'));
    });
    
    // Offers banner
    const offersBanner = document.getElementById('offersBanner');
    if (offersBanner) {
        offersBanner.addEventListener('click', () => showModal('offersModal'));
    }
    
    // Notification button
    const notificationBellBtn = document.getElementById('notificationBellBtn');
    if (notificationBellBtn) {
        notificationBellBtn.addEventListener('click', () => showModal('notificationModal'));
    }
    
    // See all transactions link
    const seeAllTransactionsLink = document.getElementById('seeAllTransactionsLink');
    if (seeAllTransactionsLink) {
        seeAllTransactionsLink.addEventListener('click', (e) => {
            e.preventDefault();
            goToPage('history');
        });
    }
    
    // Transaction items
    const transactionItems = document.querySelectorAll('#recentTransactions .transaction-item');
    transactionItems.forEach(item => {
        item.addEventListener('click', function() {
            const expandable = this.nextElementSibling;
            if (expandable && expandable.classList.contains('expandable-content')) {
                expandable.classList.toggle('active');
            }
        });
    });
}

function toggleBalance() {
    AppState.balanceHidden = !AppState.balanceHidden;
    const balanceAmount = document.getElementById('balanceAmount');
    const balanceEye = document.getElementById('balanceEye');
    
    if (balanceAmount && balanceEye) {
        if (AppState.balanceHidden) {
            balanceAmount.textContent = '₹ ••••••';
            balanceEye.classList.remove('fa-eye');
            balanceEye.classList.add('fa-eye-slash');
        } else {
            balanceAmount.textContent = '₹ 24,580.00';
            balanceEye.classList.add('fa-eye');
            balanceEye.classList.remove('fa-eye-slash');
        }
    }
}

function updateTime() {
    const now = new Date();
    const hours = now.getHours();
    const minutes = now.getMinutes();
    const ampm = hours < 12 ? 'AM' : 'PM';
    const timeStr = `Today, ${hours}:${String(minutes).padStart(2, '0')} ${ampm}`;
    
    const currentTimeEl = document.getElementById('currentTime');
    const balanceTimeEl = document.getElementById('balanceTime');
    
    if (currentTimeEl) currentTimeEl.textContent = timeStr;
    if (balanceTimeEl) balanceTimeEl.textContent = `Last updated: ${timeStr}`;
}

// ========== SEND MONEY ==========
function setupActionListeners() {
    // Send money form
    const proceedPayBtn = document.getElementById('proceedPayBtn');
    if (proceedPayBtn) {
        proceedPayBtn.addEventListener('click', proceedToSendMoney);
    }
    
    // QR Pay button
    const qrPayBtn = document.getElementById('qrPayBtn');
    if (qrPayBtn) {
        qrPayBtn.addEventListener('click', proceedToQRPay);
    }
    
    // QR page buttons
    const flashlightBtn = document.getElementById('flashlightBtn');
    const galleryBtn = document.getElementById('galleryBtn');
    if (flashlightBtn) flashlightBtn.addEventListener('click', () => alert('Flashlight toggled (simulation)'));
    if (galleryBtn) galleryBtn.addEventListener('click', () => alert('Gallery opened (simulation)'));
    
    // Bill payment
    const billServiceCards = document.querySelectorAll('#billServices .service-card');
    billServiceCards.forEach(card => {
        card.addEventListener('click', function() {
            const billName = this.getAttribute('data-bill');
            const amount = this.getAttribute('data-amount');
            selectBillService(billName, amount);
        });
    });
    
    const payBillBtn = document.getElementById('payBillBtn');
    if (payBillBtn) {
        payBillBtn.addEventListener('click', payBill);
    }
    
    // Category tabs
    const categoryTabs = document.querySelectorAll('#categoryTabs .tab');
    categoryTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            document.querySelectorAll('#categoryTabs .tab').forEach(t => t.classList.remove('active'));
            this.classList.add('active');
        });
    });
    
    // History tabs
    const historyTabs = document.querySelectorAll('.tab-bar .tab');
    historyTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            const tabBar = this.parentElement;
            tabBar.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
            this.classList.add('active');
        });
    });
    
    // Transaction detail expansion
    const transactionDetails = document.querySelectorAll('.transaction-detail');
    transactionDetails.forEach(detail => {
        detail.addEventListener('click', function() {
            const expandable = this.nextElementSibling;
            if (expandable && expandable.classList.contains('expandable-content')) {
                document.querySelectorAll('.expandable-content.active').forEach(el => {
                    if (el !== expandable) el.classList.remove('active');
                });
                expandable.classList.toggle('active');
            }
        });
    });
    
    // Profile settings
    const toggles = document.querySelectorAll('.toggle-switch');
    toggles.forEach(toggle => {
        if (!toggle.id) {
            toggle.addEventListener('click', function(e) {
                e.stopPropagation();
                this.classList.toggle('active');
            });
        }
    });
    
    const darkModeItem = document.getElementById('darkModeItem');
    if (darkModeItem) {
        darkModeItem.addEventListener('click', toggleDarkMode);
    }
    
    const editProfileBtn = document.getElementById('editProfileBtn');
    if (editProfileBtn) {
        editProfileBtn.addEventListener('click', () => alert('Edit profile feature coming soon!'));
    }
    
    const settingsBtn = document.getElementById('settingsBtn');
    if (settingsBtn) {
        settingsBtn.addEventListener('click', () => goToPage('profile'));
    }
}

function proceedToSendMoney() {
    showModal('loadingModal');
    setTimeout(() => {
        closeModal('loadingModal');
        document.getElementById('successText').textContent = 'Money sent successfully to the recipient.';
        showModal('successModal');
    }, 2000);
}

function proceedToQRPay() {
    showModal('loadingModal');
    setTimeout(() => {
        closeModal('loadingModal');
        document.getElementById('successText').textContent = 'QR payment processed successfully.';
        showModal('successModal');
    }, 2000);
}

function selectBillService(billName, amount) {
    const billForm = document.getElementById('billForm');
    const selectedServiceIcon = document.getElementById('selectedServiceIcon');
    const selectedServiceName = document.getElementById('selectedServiceName');
    const billAmount = document.getElementById('billAmount');
    const payAmount = document.getElementById('payAmount');
    const payBillBtn = document.getElementById('payBillBtn');
    
    if (billForm) billForm.style.display = 'block';
    if (selectedServiceIcon) selectedServiceIcon.textContent = '🏷️';
    if (selectedServiceName) selectedServiceName.textContent = billName;
    if (billAmount) billAmount.value = amount;
    if (payAmount) payAmount.textContent = `₹${amount}`;
    if (payBillBtn) payBillBtn.textContent = `Pay ₹${amount}`;
    
    window.scrollTo(0, 0);
}

function payBill() {
    showModal('loadingModal');
    setTimeout(() => {
        closeModal('loadingModal');
        document.getElementById('successText').textContent = 'Your bill payment has been confirmed.';
        showModal('successModal');
    }, 2000);
}

// ========== MODAL ==========
function setupModalListeners() {
    // Modal close buttons
    const modalCloseButtons = document.querySelectorAll('.modal-close');
    modalCloseButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const modalId = this.getAttribute('data-modal');
            if (modalId) closeModal(modalId);
        });
    });
    
    // Modal action buttons
    const modalActionButtons = document.querySelectorAll('.modal-content .btn');
    modalActionButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const modalId = this.getAttribute('data-modal');
            const redirect = this.getAttribute('data-redirect');
            
            if (modalId) closeModal(modalId);
            if (redirect) goToPage(redirect);
        });
    });
    
    // Modal backdrop click
    const modals = document.querySelectorAll('.modal');
    modals.forEach(modal => {
        modal.addEventListener('click', function(e) {
            if (e.target === this) {
                this.classList.remove('active');
            }
        });
    });
}

function showModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add('active');
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('active');
    }
}

// ========== DARK MODE ==========
function toggleDarkMode() {
    AppState.darkMode = !AppState.darkMode;
    document.body.classList.toggle('dark-mode');
    
    const darkModeToggle = document.getElementById('darkModeToggle');
    if (darkModeToggle) {
        darkModeToggle.classList.toggle('active');
    }
    
    localStorage.setItem('cgPayDarkMode', AppState.darkMode);
}

// ========== NOTIFICATIONS ==========
function toggleNotifications() {
    showModal('notificationModal');
}

// ========== QR SCAN FUNCTIONS ==========
function toggleFlashlight() {
    alert('Flashlight toggled (simulation)');
}

function selectGallery() {
    alert('Gallery opened (simulation)');
}

// ========== BILL PAYMENT FUNCTIONS ==========
function filterServices(category, element) {
    // Mark active tab
    document.querySelectorAll('#categoryTabs .tab').forEach(tab => tab.classList.remove('active'));
    if (element) element.classList.add('active');
    
    // Filter would happen here (simulation for now)
    console.log('Filtering services by:', category);
}

// ========== TRANSACTION HISTORY FUNCTIONS ==========
function filterTransactions(type, element) {
    // Mark active tab
    const tabBar = element.parentElement;
    tabBar.querySelectorAll('.tab').forEach(tab => tab.classList.remove('active'));
    element.classList.add('active');
    
    console.log('Filtering transactions by:', type);
}

function toggleDetail(element) {
    const expandable = element.nextElementSibling;
    if (expandable && expandable.classList.contains('expandable-content')) {
        document.querySelectorAll('.expandable-content.active').forEach(el => {
            if (el !== expandable) el.classList.remove('active');
        });
        expandable.classList.toggle('active');
    }
}

function toggleTransactionDetail(element) {
    const expandable = element.nextElementSibling;
    if (expandable && expandable.classList.contains('expandable-content')) {
        expandable.classList.toggle('active');
    }
}

// ========== PROFILE FUNCTIONS ==========
function editProfile() {
    alert('Edit profile feature coming soon!');
}

function toggleSetting(element) {
    element.classList.toggle('active');
}

function redirectToDashboard() {
    closeModal('successModal');
    goToPage('dashboard');
}

function setActiveNav(element) {
    document.querySelectorAll('.nav-item').forEach(item => item.classList.remove('active'));
    element.classList.add('active');
}

function logout() {
    if (confirm('Are you sure you want to logout?')) {
        goToPage('splash');
    }
}

// ========== PROFILE SECTION ACTIONS ==========
function viewPersonalDetails() {
    alert('👤 Personal Details\n\nName: Harshal Kurrey\nDOB: 15 May 1998\nGender: Male\nAddress: Raipur, CG');
}

function viewBankAccounts() {
    alert('🏦 Linked Bank Accounts\n\n1. HDFC Bank (****5678)\n2. ICICI Bank (****1234)\n\nClick to manage');
}

function viewCards() {
    alert('💳 Cards\n\n1. VISA (****4567)\n2. Mastercard (****8901)\n\nClick to add more');
}

function viewAddress() {
    alert('📍 Address\n\nHome: Raipur, Chhattisgarh 492001\nWork: Naya Raipur, CG\n\nEdit or add more');
}

function changeMPIN() {
    alert('🔒 Change MPIN\n\nNew MPIN has been set successfully!\nYou can now use it to login.');
}

function toggleBiometric() {
    alert('🔐 Biometric Login\n\nFingerprint authentication is ready to use on next login!');
}

function toggle2FA() {
    alert('🛡️ Two-Factor Authentication\n\nOTP will be sent to your registered mobile for all transactions.');
}

function toggleNotifications() {
    alert('🔔 Notifications\n\nYou will receive alerts for all transactions and updates.');
}

function changeLanguage() {
    alert('🌐 Language Changed\n\nCG Pay is now available in:\n• English\n• हिंदी (Hindi)\n• ગુજરાતી (Gujarati)\n\nSelect from settings.');
}

function viewHelp() {
    alert('❓ Help & FAQ\n\n• How to send money?\n• How to pay bills?\n• How to add money?\n• Security tips\n• Contact support for more help.');
}

function contactSupport() {
    alert('📞 Contact Support\n\nEmail: support@cgpay.in\nPhone: +91 1234-567-890\nLive Chat: Available 24/7');
}

function rateApp() {
    alert('⭐ Rate CG Pay App\n\nThank you for rating us!\nYour feedback helps us improve. 🙏');
}

function toggleBalance() {
    AppState.balanceHidden = !AppState.balanceHidden;
    const balanceAmount = document.querySelector('.balance-amount');
    if (balanceAmount) {
        balanceAmount.textContent = AppState.balanceHidden ? '••••••' : '₹ ' + AppState.userData.balance.toLocaleString('en-IN');
    }
}

function toggleNotificationsBell() {
    alert('🔔 You have 3 new notifications!\n\n1. Transaction: +₹500 from Rahul\n2. Offer: 10% cashback on recharge\n3. Bill: Electricity bill due tomorrow');
}

console.log('✅ Script loaded');