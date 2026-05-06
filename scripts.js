let userRole = 'FREE_TRIAL';
let activeTab = 'tabHome';

function showPage(id) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.getElementById(id).classList.add('active');
    document.getElementById('dashTabs').style.display = id === 'dashboard' ? 'flex' : 'none';
    if (id === 'dashboard') {
        showDashTab(activeTab);
    }
}

function showDashTab(id) {
    document.querySelectorAll('.dash-tab').forEach(t => t.style.display = 'none');
    const el = document.getElementById(id);
    if (el) el.style.display = 'block';
    activeTab = id;
}

function switchDashTab(el, id) {
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    if (el) el.classList.add('active');
    showPage('dashboard');
    showDashTab(id);
}

function checkAndShowTab(id) {
    if (userRole !== 'PREMIUM_LIFETIME') {
        showPaywall();
    } else {
        switchDashTab(null, id);
    }
}

function showPaywall() {
    if (userRole === 'PREMIUM_LIFETIME') return;
    document.getElementById('paywallModal').classList.remove('hidden');
}

function closePaywall() {
    document.getElementById('paywallModal').classList.add('hidden');
}

function goToCheckout() {
    closePaywall();
    showPage('checkout');
}

function simulatePayment() {
    document.getElementById('paywallModal').classList.add('hidden');
    document.getElementById('successModal').classList.remove('hidden');
}

function activatePremium() {
    userRole = 'PREMIUM_LIFETIME';
    document.getElementById('successModal').classList.add('hidden');
    document.getElementById('userRole').textContent = 'PREMIUM ✓';
    document.getElementById('userRole').style.background = 'rgba(212,175,55,0.2)';
    document.getElementById('userRole').style.borderColor = 'rgba(212,175,55,0.4)';
    const sr = document.getElementById('sidebarRole');
    if (sr) sr.textContent = '✓ Acesso Vitalício';
    const uw = document.getElementById('upgradeWidget');
    if (uw) uw.style.display = 'none';
    ['lockCommunity', 'lockReading', 'lockAI'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.style.display = 'none';
    });
    showPage('dashboard');
    showDashTab('tabStudies');
}

document.querySelectorAll('.stripe-input').forEach(input => {
    input.addEventListener('focus', function () { this.style.borderColor = '#635BFF'; });
    input.addEventListener('blur', function () { this.style.borderColor = '#E5E7EB'; });
});
const cn = document.getElementById('cardNum');
if (cn) cn.addEventListener('input', function () {
    let v = this.value.replace(/\D/g, '').substring(0, 16);
    this.value = v.replace(/(.{4})/g, '$1 ').trim();
});