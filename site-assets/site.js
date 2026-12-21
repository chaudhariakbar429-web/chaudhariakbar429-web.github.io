/*
 * A.M.C KHATABOOK (AMC Khata Book) — Official Website script
 * Copyright © 2026 CHAUDHARI AKBARALI MAHAMMADBHAI. All rights reserved.
 * Proprietary and confidential. Unauthorized copying, modification,
 * distribution, or reverse-engineering is strictly prohibited and may
 * result in legal action under applicable copyright and other laws.
 * Contact: chaudhariakbar429@gmail.com | 9724633253
 *
 * Interactive demo (in-memory sample data only): hero totals, recent ledger,
 * expense breakdown, 3-step AI assistant demo, auto-debit reminder demo,
 * 4-tab screen preview + Chart.js charts, FAQ accordion, EN / हिंदी / ગુજરાતી
 * language switcher, install guide modal, copy-to-clipboard toasts.
 *
 * Loaded as a classic script at the end of <body>, so its DOMContentLoaded
 * handler is registered before the event fires.
 */
(() => {
  try {
// ---------- State ----------
    const state = {
      cash: 42500,
      bank: 682700,
      investments: 1120000,
      expenses: [
        { category: 'Groceries', amount: 9850, color: '#10B981' },
        { category: 'Bills & EMI', amount: 11200, color: '#38BDF8' },
        { category: 'Transport', amount: 4200, color: '#E5C170' },
        { category: 'Dining', amount: 3200, color: '#FB7185' },
      ],
      ledger: [
        { title: 'Mutual Fund SIP (Demo)', mode: 'Primary Savings Bank', date: 'Dec 18', amount: -5000 },
        { title: 'Cash Wallet Top-Up', mode: 'Cash in Hand', date: 'Dec 15', amount: 10000 },
        { title: 'Grocery Market', mode: 'UPI / Online', date: 'Dec 12', amount: -2450 },
        { title: 'Salary Credit (Demo)', mode: 'Primary Savings Bank', date: 'Dec 01', amount: 65000 },
      ],
      aiDraft: { amount: 0, category: '', mode: '' }
    };

    const translations = {
      en: {
        nav_features: 'Features', nav_screens: 'Preview', nav_how: 'How it works', nav_faq: 'FAQ', nav_contact: 'Contact',
        btn_open_app: 'Open Web App', btn_download_apk: 'Download Android APK',
        hero_badge: 'Smart Wealth & Expense Tracker · Free Demo Mode',
        hero_title_1: 'Your Money.', hero_title_2: 'One Clean Khatabook.',
        hero_desc: 'A single dark-mode command center uniting <strong class="text-white">Cash in Hand</strong>, <strong class="text-white">Bank Accounts</strong>, <strong class="text-white">Investments</strong>, and <strong class="text-white">Expenses</strong> — with EMI &amp; SIP auto-debit reminders, clean ledgers, and a built-in AI assistant.',
        features_heading: 'Everything you need to <span class="text-gradient-gold">master your money</span>'
      },
      hi: {
        nav_features: 'फ़ीचर्स', nav_screens: 'प्रीव्यू', nav_how: 'कैसे काम करता है', nav_faq: 'सवाल-जवाब', nav_contact: 'संपर्क',
        btn_open_app: 'वेब ऐप खोलें', btn_download_apk: 'Android APK डाउनलोड करें',
        hero_badge: 'स्मार्ट वेल्थ और खर्च ट्रैकर · फ़्री डेमो मोड',
        hero_title_1: 'आपका पैसा।', hero_title_2: 'एक साफ़ खाता-बुक।',
        hero_desc: '<strong class="text-white">कैश इन हैंड</strong>, <strong class="text-white">बैंक अकाउंट</strong>, <strong class="text-white">निवेश</strong> और <strong class="text-white">खर्च</strong> — सब कुछ एक डार्क डैशबोर्ड में, EMI व SIP ऑटो-डेबिट रिमाइंडर और AI असिस्टेंट के साथ।',
        features_heading: 'अपने पैसे को संभालने के लिए <span class="text-gradient-gold">सब कुछ एक जगह</span>'
      },
      gu: {
        nav_features: 'ફીચર્સ', nav_screens: 'પ્રીવ્યૂ', nav_how: 'કેવી રીતે કામ કરે છે', nav_faq: 'પ્રશ્નો', nav_contact: 'સંપર્ક',
        btn_open_app: 'વેબ એપ ખોલો', btn_download_apk: 'Android APK ડાઉનલોડ કરો',
        hero_badge: 'સ્માર્ટ વેલ્થ અને ખર્ચ ટ્રેકર · ફ્રી ડેમો મોડ',
        hero_title_1: 'તમારા પૈસા.', hero_title_2: 'એક સાફ ખાતાબુક.',
        hero_desc: '<strong class="text-white">કેશ ઇન હેન્ડ</strong>, <strong class="text-white">બેંક એકાઉન્ટ</strong>, <strong class="text-white">રોકાણ</strong> અને <strong class="text-white">ખર્ચ</strong> — બધું એક જ ડાર્ક ડેશબોર્ડમાં, EMI અને SIP ઓટો-ડેબિટ રિમાઇન્ડર અને AI આસિસ્ટન્ટ સાથે.',
        features_heading: 'તમારા પૈસાનું સંચાલન કરવા <span class="text-gradient-gold">બધું એક જ જગ્યાએ</span>'
      }
    };

    const faqData = [
      {
        q: 'Is A.M.C KHATABOOK free to use?',
        a: 'Yes — you can explore the full app in free demo mode. Create an account with your email to keep your ledgers saved to your profile.'
      },
      {
        q: 'What is the difference between the Web App and the Android APK?',
        a: 'The Web App runs instantly in any modern browser with zero installation (you can add it to your Chrome home screen). The Android APK (~11 MB, Android 8.0+) gives you a signed, installable native mobile package.'
      },
      {
        q: 'Where is my data stored?',
        a: 'By default, 100% of your data stays on your own device for privacy and offline access, with optional cloud sync when you create an account.'
      },
      {
        q: 'Which languages are supported?',
        a: 'A.M.C KHATABOOK supports three languages: English, हिंदी (Hindi), and ગુજરાતી (Gujarati).'
      },
      {
        q: 'How do Auto Debit reminders work?',
        a: 'For recurring EMI, SIP, bank mandates, and scheduled expenses, the app shows a reminder as soon as an installment is due (due tomorrow, today, or overdue) where you can quickly Approve or Cancel the debit.'
      },
      {
        q: 'Is this an official app?',
        a: 'Yes — this is the official website of A.M.C KHATABOOK by CHAUDHARI AKBARALI MAHAMMADBHAI.'
      }
    ];

    const formatINR = (n) => '₹' + Math.round(n).toLocaleString('en-IN');

    // ---------- Toast ----------
    let toastTimer = null;
    function showToast(msg) {
      const el = document.getElementById('toast');
      el.textContent = msg;
      el.classList.remove('hidden');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => el.classList.add('hidden'), 2600);
    }

    // ---------- Render Totals & Lists ----------
    function renderAll() {
      const totalAssets = state.cash + state.bank + state.investments;
      const totalExp = state.expenses.reduce((s, x) => s + x.amount, 0);

      document.getElementById('heroTotalBalance').textContent = formatINR(totalAssets);
      document.getElementById('heroCashVal').textContent = formatINR(state.cash);
      document.getElementById('heroBankVal').textContent = formatINR(state.bank);
      document.getElementById('heroExpenseVal').textContent = formatINR(totalExp);
      document.getElementById('panelDashExpense').textContent = formatINR(totalExp);
      document.getElementById('panelCashBal').textContent = formatINR(state.cash);
      document.getElementById('expensePanelTotal').textContent = formatINR(totalExp);

      // Ledger
      const ledgerEl = document.getElementById('ledgerRows');
      ledgerEl.innerHTML = state.ledger.slice(0, 6).map(item => `
        <div class="py-3 flex items-center justify-between gap-3">
          <div>
            <div class="font-semibold text-white">${item.title}</div>
            <div class="text-xs text-slate-400">${item.mode} · ${item.date}</div>
          </div>
          <div class="font-bold ${item.amount >= 0 ? 'text-emerald-400' : 'text-rose-300'} whitespace-nowrap">
            ${item.amount >= 0 ? '+' : ''}${formatINR(Math.abs(item.amount))}
          </div>
        </div>
      `).join('');

      // Expense Bars
      const q = (document.getElementById('expenseSearch').value || '').trim().toLowerCase();
      const filtered = state.expenses.filter(e => e.category.toLowerCase().includes(q));
      const barsEl = document.getElementById('expenseBars');
      if (!filtered.length) {
        barsEl.innerHTML = '<div class="text-sm text-slate-400 py-4 text-center">No matching categories.</div>';
      } else {
        barsEl.innerHTML = filtered.map(e => {
          const pct = totalExp > 0 ? Math.round((e.amount / totalExp) * 100) : 0;
          return `
            <div class="space-y-1.5">
              <div class="flex items-center justify-between text-xs sm:text-sm">
                <span class="font-semibold text-white">${e.category}</span>
                <span class="text-slate-300">${formatINR(e.amount)} <span class="text-slate-500">(${pct}%)</span></span>
              </div>
              <div class="h-2.5 w-full rounded-full bg-white/10 overflow-hidden">
                <div class="h-full rounded-full transition-all duration-500" style="width:${pct}%; background:${e.color};"></div>
              </div>
            </div>`;
        }).join('');
      }
    }

    // ---------- FAQ ----------
    function renderFaq() {
      const list = document.getElementById('faqList');
      list.innerHTML = faqData.map((item, idx) => `
        <div class="faq-item glass rounded-2xl overflow-hidden border border-white/10" data-open="${idx === 0 ? 'true' : 'false'}">
          <button type="button" class="faq-toggle w-full px-5 sm:px-6 py-4 flex items-center justify-between gap-4 text-left hover:bg-white/[0.03] transition-colors">
            <span class="text-sm sm:text-base font-semibold text-white">${item.q}</span>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="faq-chevron w-4 h-4 text-gold shrink-0" aria-hidden="true"><path d="m6 9 6 6 6-6"></path></svg>
          </button>
          <div class="faq-body">
            <div class="faq-inner">
              <p class="px-5 sm:px-6 pb-5 text-sm text-slate-300 leading-relaxed">${item.a}</p>
            </div>
          </div>
        </div>
      `).join('');
      list.querySelectorAll('.faq-toggle').forEach(btn => {
        btn.addEventListener('click', () => {
          const parent = btn.closest('.faq-item');
          const isOpen = parent.getAttribute('data-open') === 'true';
          list.querySelectorAll('.faq-item').forEach(el => el.setAttribute('data-open', 'false'));
          parent.setAttribute('data-open', isOpen ? 'false' : 'true');
        });
      });
    }

    // ---------- Charts ----------
    let trendChart = null;
    let allocChart = null;
    function initCharts() {
      const trendCtx = document.getElementById('trendChart');
      if (trendCtx) {
        trendChart = new Chart(trendCtx, {
          type: 'line',
          data: {
            labels: ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
            datasets: [{
              label: 'Net Balance (₹)',
              data: [1520000, 1585000, 1630000, 1712000, 1784000, 1845200],
              borderColor: '#E5C170',
              backgroundColor: 'rgba(229, 193, 112, 0.14)',
              borderWidth: 2.5,
              fill: true,
              tension: 0.38,
              pointRadius: 3.5,
              pointBackgroundColor: '#F6DF9F'
            }]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
              legend: { display: false },
              tooltip: {
                backgroundColor: '#0B1222',
                borderColor: 'rgba(229,193,112,0.4)',
                borderWidth: 1,
                callbacks: { label: (ctx) => formatINR(ctx.parsed.y) }
              }
            },
            scales: {
              x: { grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#94A3B8' } },
              y: {
                grid: { color: 'rgba(255,255,255,0.05)' },
                ticks: { color: '#94A3B8', callback: (v) => '₹' + (v / 100000).toFixed(1) + 'L' }
              }
            }
          }
        });
      }

      const allocCtx = document.getElementById('allocChart');
      if (allocCtx) {
        allocChart = new Chart(allocCtx, {
          type: 'doughnut',
          data: {
            labels: ['Mutual Funds', 'Fixed Deposit (FD)', 'PPF', 'LIC'],
            datasets: [{
              data: [480000, 320000, 210000, 110000],
              backgroundColor: ['#10B981', '#E5C170', '#38BDF8', '#818CF8'],
              borderColor: '#060A14',
              borderWidth: 3,
              hoverOffset: 6
            }]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            cutout: '66%',
            plugins: {
              legend: {
                position: 'bottom',
                labels: { color: '#CBD5E1', padding: 14, boxWidth: 12 }
              },
              tooltip: {
                backgroundColor: '#0B1222',
                callbacks: { label: (ctx) => `${ctx.label}: ${formatINR(ctx.parsed)}` }
              }
            }
          }
        });
      }
    }

    // ---------- Language Switcher ----------
    function applyLanguage(lang) {
      const dict = translations[lang] || translations.en;
      document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (dict[key]) el.innerHTML = dict[key];
      });
      document.querySelectorAll('.lang-btn').forEach(btn => {
        const active = btn.getAttribute('data-lang') === lang;
        btn.classList.toggle('bg-gold', active);
        btn.classList.toggle('text-[#070B14]', active);
        btn.classList.toggle('text-slate-300', !active);
      });
      try { localStorage.setItem('amc_lang', lang); } catch (e) {}
    }

    // ---------- Modal Helpers ----------
    function openAiModal() {
      setAiStep(1);
      document.getElementById('aiAmountInput').value = '';
      const m = document.getElementById('aiModal');
      m.classList.remove('hidden');
      m.classList.add('flex');
    }
    function closeAiModal() {
      const m = document.getElementById('aiModal');
      m.classList.add('hidden');
      m.classList.remove('flex');
    }
    function setAiStep(step) {
      [1, 2, 3].forEach(i => {
        document.getElementById('aiStep' + i).classList.toggle('hidden', i !== step);
        const pill = document.getElementById('aiStepPill' + i);
        const active = i === step;
        pill.className = active
          ? 'py-1.5 rounded-lg bg-gold text-[#070B14]'
          : 'py-1.5 rounded-lg bg-white/5 text-slate-400';
      });
    }

    // ---------- Copy Helper ----------
    function copyText(text) {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => showToast('Copied: ' + text)).catch(() => fallbackCopy(text));
      } else {
        fallbackCopy(text);
      }
    }
    function fallbackCopy(text) {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); showToast('Copied: ' + text); } catch (e) { showToast('Copy failed'); }
      document.body.removeChild(ta);
    }

    // ---------- Event Listeners ----------
    document.addEventListener('DOMContentLoaded', () => {
      renderFaq();
      renderAll();
      initCharts();

      // Restore saved lang
      try {
        const saved = localStorage.getItem('amc_lang');
        if (saved && translations[saved]) applyLanguage(saved);
      } catch (e) {}

      // Language buttons
      document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.addEventListener('click', () => applyLanguage(btn.getAttribute('data-lang')));
      });

      // Mobile menu
      const mobileMenu = document.getElementById('mobileMenu');
      document.getElementById('mobileMenuBtn').addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
      });
      document.querySelectorAll('.mobile-nav-link').forEach(a => {
        a.addEventListener('click', () => mobileMenu.classList.add('hidden'));
      });

      // Auto-debit reminder buttons
      const actions = document.getElementById('autoDebitActions');
      const statusBadge = document.getElementById('autoDebitStatus');
      document.getElementById('approveDebitBtn').addEventListener('click', () => {
        actions.classList.add('hidden');
        statusBadge.textContent = 'Approved';
        statusBadge.className = 'px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30';
        showToast('Auto-debit SIP reminder approved (demo)');
      });
      document.getElementById('cancelDebitBtn').addEventListener('click', () => {
        actions.classList.add('hidden');
        statusBadge.textContent = 'Cancelled';
        statusBadge.className = 'px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-rose-500/20 text-rose-300 border border-rose-500/30';
        showToast('Auto-debit SIP reminder cancelled (demo)');
      });

      // Screen preview tabs
      document.querySelectorAll('.screen-tab').forEach(tab => {
        tab.addEventListener('click', () => {
          const target = tab.getAttribute('data-screen');
          document.querySelectorAll('.screen-tab').forEach(t => {
            const active = t === tab;
            t.classList.toggle('bg-gold', active);
            t.classList.toggle('text-[#070B14]', active);
            t.classList.toggle('text-slate-300', !active);
          });
          document.querySelectorAll('.screen-panel').forEach(p => {
            p.classList.toggle('hidden', p.id !== 'panel-' + target);
          });
          if (target === 'dashboard' && trendChart) trendChart.resize();
          if (target === 'investments' && allocChart) allocChart.resize();
        });
      });

      // Expense search
      document.getElementById('expenseSearch').addEventListener('input', renderAll);

      // AI Modal triggers
      document.getElementById('openAiModalBtn').addEventListener('click', openAiModal);
      document.getElementById('tryAiFeatureBtn').addEventListener('click', openAiModal);
      document.getElementById('openAiExpenseTabBtn').addEventListener('click', openAiModal);
      document.getElementById('closeAiModalBtn').addEventListener('click', closeAiModal);
      document.getElementById('aiModal').addEventListener('click', (e) => {
        if (e.target.id === 'aiModal') closeAiModal();
      });

      document.querySelectorAll('.quick-amt').forEach(b => {
        b.addEventListener('click', () => {
          document.getElementById('aiAmountInput').value = b.getAttribute('data-quick');
        });
      });
      document.getElementById('aiNext1').addEventListener('click', () => {
        const val = parseFloat(document.getElementById('aiAmountInput').value);
        if (!val || val <= 0) {
          showToast('Please enter a valid amount');
          return;
        }
        state.aiDraft.amount = val;
        setAiStep(2);
      });
      document.getElementById('aiBack2').addEventListener('click', () => setAiStep(1));
      document.querySelectorAll('.ai-cat-btn').forEach(b => {
        b.addEventListener('click', () => {
          state.aiDraft.category = b.getAttribute('data-cat');
          setAiStep(3);
        });
      });
      document.getElementById('aiBack3').addEventListener('click', () => setAiStep(2));
      document.querySelectorAll('.ai-mode-btn').forEach(b => {
        b.addEventListener('click', () => {
          const mode = b.getAttribute('data-mode');
          const { amount, category } = state.aiDraft;
          if (mode === 'Cash') state.cash = Math.max(0, state.cash - amount);
          else state.bank = Math.max(0, state.bank - amount);

          const found = state.expenses.find(e => e.category === category);
          if (found) found.amount += amount;
          state.ledger.unshift({ title: category + ' (AI Entry)', mode, date: 'Today', amount: -amount });

          renderAll();
          if (trendChart) {
            const newTotal = state.cash + state.bank + state.investments;
            trendChart.data.datasets[0].data[5] = newTotal;
            trendChart.update();
          }
          closeAiModal();
          showToast(`Added ${formatINR(amount)} to ${category} via ${mode}`);
        });
      });

      // Install modal
      const installModal = document.getElementById('installModal');
      document.getElementById('installGuideBtn').addEventListener('click', () => {
        installModal.classList.remove('hidden');
        installModal.classList.add('flex');
      });
      document.getElementById('closeInstallModalBtn').addEventListener('click', () => {
        installModal.classList.add('hidden');
        installModal.classList.remove('flex');
      });
      installModal.addEventListener('click', (e) => {
        if (e.target.id === 'installModal') {
          installModal.classList.add('hidden');
          installModal.classList.remove('flex');
        }
      });

      // Copy buttons
      document.querySelectorAll('.copy-btn').forEach(btn => {
        btn.addEventListener('click', () => copyText(btn.getAttribute('data-copy')));
      });
    });
  } catch (err) {
    // Never let a demo-script error break the marketing page.
    console.error("AMC site demo script error:", err);
  }
})();
