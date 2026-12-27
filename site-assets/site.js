/*
 * A.M.C KHATABOOK (AMC Khata Book) — Official Website script
 * Copyright © 2026 CHAUDHARI AKBARALI MAHAMMADBHAI. All rights reserved.
 * Proprietary and confidential. Unauthorized copying, modification,
 * distribution, or reverse-engineering is strictly prohibited and may
 * result in legal action under applicable copyright and other laws.
 * Contact: chaudhariakbar429@gmail.com
 *
 * Interactive demo (in-memory sample data only): hero totals, recent ledger,
 * expense breakdown, 3-step AI assistant demo, auto-debit reminder demo,
 * 4-tab screen preview + Chart.js charts, AI voice Shorts playlist player
 * (App Screen Shorts + App Facility Shorts), FAQ accordion, EN / हिंदी / ગુજરાતી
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
        nav_features: 'Features', nav_screens: 'Preview', nav_how: 'How it works', nav_faq: 'FAQ', nav_contact: 'Contact', nav_shorts: 'Shorts',
        btn_open_app: 'Open Web App', btn_download_apk: 'Download Android APK',
        hero_badge: 'Smart Wealth & Expense Tracker · Free Demo Mode',
        hero_title_1: 'Your Money.', hero_title_2: 'One Clean Khatabook.',
        hero_desc: 'A single dark-mode command center uniting <strong class="text-white">Cash in Hand</strong>, <strong class="text-white">Bank Accounts</strong>, <strong class="text-white">Investments</strong>, and <strong class="text-white">Expenses</strong> — with EMI &amp; SIP auto-debit reminders, clean ledgers, and a built-in AI assistant.',
        features_heading: 'Everything you need to <span class="text-gradient-gold">master your money</span>',
        nav_iphone: 'iPhone / Safari Guide',
        ios_hero_link: 'On iPhone? See the Safari step-by-step guide →',
        ios_badge: 'iPhone · iPad · Safari',
        ios_title: 'How to Download on iPhone (Safari)',
        ios_desc: 'The Android APK works only on Android phones. On iPhone and iPad, A.M.C KHATABOOK runs as a full-screen Web App — open it in Safari and add it to your Home Screen in 4 easy steps. No App Store needed.',
        ios_note: '<strong class="text-white">Note:</strong> iPhone cannot install .apk files. Safari\'s <strong class="text-white">Add to Home Screen</strong> creates an app icon that opens A.M.C KHATABOOK full-screen, just like a normal app.',
        ios_guide_btn: 'Step-by-Step Guide',
        ios_step1_title: 'Open Safari',
        ios_step1_desc: 'Open the <strong class="text-white">Safari</strong> browser on your iPhone and go to <code class="text-sky-300 break-all">chaudhariakbar429-web.github.io/app/</code>',
        ios_step2_title: 'Tap Share',
        ios_step2_desc: 'Tap the <strong class="text-white">Share</strong> icon (a square with an upward arrow ↑) in the bottom toolbar. On iPad it is at the top-right.',
        ios_step3_title: 'Add to Home Screen',
        ios_step3_desc: 'Scroll down the Share menu and tap <strong class="text-white">Add to Home Screen</strong>. If you do not see it, tap <strong class="text-white">Edit Actions…</strong> at the bottom first.',
        ios_step4_title: 'Tap Add & Open',
        ios_step4_desc: 'Tap <strong class="text-white">Add</strong> at the top-right. The A.M.C KHATABOOK icon appears on your Home Screen — open it full-screen and sign in with email &amp; password or Demo Mode.',
        ios_tip: 'Works on iOS 15 and later (iPhone &amp; iPad). Only Safari can add the app icon to the Home Screen on iPhone.',
        ios_modal_title: 'iPhone Safari Install Guide',
        ios_modal_note: 'iPhone cannot install the Android APK (.apk). In Safari, use <strong class="text-white">Add to Home Screen</strong> to install A.M.C KHATABOOK as a full-screen app icon — no App Store needed.',
        ios_m1: 'Use an iPhone or iPad and open the built-in <strong class="text-white">Safari</strong> browser (on iPhone, only Safari can add app icons to the Home Screen).',
        ios_m2: 'In Safari, open <code class="text-sky-300 break-all">https://chaudhariakbar429-web.github.io/app/</code> — the app loads instantly, no download needed.',
        ios_m3: 'Tap the <strong class="text-white">Share</strong> button (a square with an up arrow ↑) in the bottom toolbar. On iPad, tap Share at the top-right.',
        ios_m4: 'Scroll down the Share sheet and tap <strong class="text-white">Add to Home Screen</strong>. If you do not see it, tap <strong class="text-white">Edit Actions…</strong> at the bottom and enable it.',
        ios_m5: 'Keep the name <strong class="text-white">A.M.C KHATABOOK</strong> (or type any name) and tap <strong class="text-white">Add</strong> at the top-right.',
        ios_m6: 'Go back to your Home Screen and tap the new <strong class="text-white">A.M.C KHATABOOK</strong> icon — it opens full-screen like a native app.',
        ios_m7: 'Sign in with your email &amp; password, or explore in free <strong class="text-white">Demo Mode</strong>. Your data stays saved on the device.',
        ios_modal_copy: 'Copy App Link',
        shorts_eyebrow: 'AI Voice Shorts',
        shorts_heading: 'Watch the app in <br class="hidden sm:block"><span class="text-gradient-gold">vertical AI-voiced Shorts</span>',
        shorts_desc: 'Real app screens in 9:16 clips with AI narration and captions. App Screen Shorts tour the core money screens; App Facility Shorts show the smart features in action.',
        shorts_filter_all: 'All Shorts',
        shorts_filter_screen: 'App Screen Shorts',
        shorts_filter_facility: 'App Facility Shorts',
        shorts_badge_screen: 'App Screen Short',
        shorts_badge_facility: 'App Facility Short',
        shorts_voice_badge: 'AI Voice + Captions',
        shorts_playlist: 'Playlist',
        shorts_prev: 'Previous',
        shorts_next: 'Next',
        shorts_ai_voice: 'AI Voice',
        shorts_cta_title: 'Try it free — no install',
        shorts_cta_desc: 'Open the Web App in your browser or download the Android APK.',
        short_wealth_title: 'Wealth Dashboard',
        short_wealth_desc: 'Cash, bank, investments and expenses in one clean net-balance view.',
        short_bank_title: 'Bank & Cash Ledgers',
        short_bank_desc: 'Every account, every credit and debit, sorted in one tap.',
        short_invest_title: 'Investments Portfolio',
        short_invest_desc: 'FD, PPF, mutual funds and LIC with allocation and returns.',
        short_expense_title: 'Expense Ledger',
        short_expense_desc: 'Search, filter and understand where every rupee goes.',
        short_ai_title: 'AI Khata Bot',
        short_ai_desc: 'Type or say an expense in plain words. The bot saves it in seconds.',
        short_debit_title: 'Auto-Debit Reminders',
        short_debit_desc: 'Approve or cancel every EMI and SIP one day before it is due.',
        short_private_title: 'Private & 15 Languages',
        short_private_desc: 'On-device storage, offline access, light mode, CSV export, 15 Indian languages.'
      },
      hi: {
        nav_features: 'फ़ीचर्स', nav_screens: 'प्रीव्यू', nav_how: 'कैसे काम करता है', nav_faq: 'सवाल-जवाब', nav_contact: 'संपर्क', nav_shorts: 'शॉर्ट्स',
        btn_open_app: 'वेब ऐप खोलें', btn_download_apk: 'Android APK डाउनलोड करें',
        hero_badge: 'स्मार्ट वेल्थ और खर्च ट्रैकर · फ़्री डेमो मोड',
        hero_title_1: 'आपका पैसा।', hero_title_2: 'एक साफ़ खाता-बुक।',
        hero_desc: '<strong class="text-white">कैश इन हैंड</strong>, <strong class="text-white">बैंक अकाउंट</strong>, <strong class="text-white">निवेश</strong> और <strong class="text-white">खर्च</strong> — सब कुछ एक डार्क डैशबोर्ड में, EMI व SIP ऑटो-डेबिट रिमाइंडर और AI असिस्टेंट के साथ।',
        features_heading: 'अपने पैसे को संभालने के लिए <span class="text-gradient-gold">सब कुछ एक जगह</span>',
        nav_iphone: 'iPhone / Safari गाइड',
        ios_hero_link: 'iPhone पर हैं? Safari स्टेप-बाय-स्टेप गाइड देखें →',
        ios_badge: 'iPhone · iPad · Safari',
        ios_title: 'iPhone (Safari) पर डाउनलोड कैसे करें',
        ios_desc: 'Android APK सिर्फ़ Android फ़ोन पर चलता है। iPhone और iPad पर A.M.C KHATABOOK एक फुल-स्क्रीन Web App की तरह चलता है — Safari में खोलें और 4 आसान स्टेप्स में Home Screen पर जोड़ लें। App Store की ज़रूरत नहीं।',
        ios_note: '<strong class="text-white">ध्यान दें:</strong> iPhone पर .apk फ़ाइल इंस्टॉल नहीं होती। Safari का <strong class="text-white">Add to Home Screen</strong> ऐप आइकन बनाता है जो A.M.C KHATABOOK को नॉर्मल ऐप की तरह फुल-स्क्रीन खोलता है।',
        ios_guide_btn: 'स्टेप-बाय-स्टेप गाइड',
        ios_step1_title: 'Safari खोलें',
        ios_step1_desc: 'iPhone पर <strong class="text-white">Safari</strong> ब्राउज़र खोलें और <code class="text-sky-300 break-all">chaudhariakbar429-web.github.io/app/</code> पर जाएँ',
        ios_step2_title: 'Share दबाएँ',
        ios_step2_desc: 'नीचे टूलबार में <strong class="text-white">Share</strong> आइकन (ऊपर तीर वाला चौकोर ↑) दबाएँ। iPad में यह ऊपर दाईं तरफ़ होता है।',
        ios_step3_title: 'Add to Home Screen चुनें',
        ios_step3_desc: 'Share मेन्यू को नीचे स्क्रॉल करें और <strong class="text-white">Add to Home Screen</strong> दबाएँ। अगर न दिखे तो पहले नीचे <strong class="text-white">Edit Actions…</strong> दबाएँ।',
        ios_step4_title: 'Add दबाएँ और खोलें',
        ios_step4_desc: 'ऊपर दाईं तरफ़ <strong class="text-white">Add</strong> दबाएँ। A.M.C KHATABOOK आइकन Home Screen पर आ जाएगा — इसे खोलकर email &amp; password से साइन इन करें या Demo Mode चुनें।',
        ios_tip: 'iOS 15 और उससे नए वर्ज़न (iPhone और iPad) पर काम करता है। iPhone पर Home Screen पर ऐप आइकन सिर्फ़ Safari से ही जुड़ता है।',
        ios_modal_title: 'iPhone Safari इंस्टॉल गाइड',
        ios_modal_note: 'iPhone पर Android APK (.apk) इंस्टॉल नहीं हो सकता। Safari में <strong class="text-white">Add to Home Screen</strong> से A.M.C KHATABOOK को फुल-स्क्रीन ऐप आइकन की तरह जोड़ें — App Store की ज़रूरत नहीं।',
        ios_m1: 'iPhone या iPad पर बिल्ट-इन <strong class="text-white">Safari</strong> ब्राउज़र खोलें (iPhone पर Home Screen पर ऐप आइकन सिर्फ़ Safari से जुड़ता है)।',
        ios_m2: 'Safari में <code class="text-sky-300 break-all">https://chaudhariakbar429-web.github.io/app/</code> खोलें — ऐप तुरंत लोड होगा, कोई डाउनलोड नहीं करना।',
        ios_m3: 'नीचे टूलबार में <strong class="text-white">Share</strong> बटन (ऊपर तीर वाला चौकोर ↑) दबाएँ। iPad में Share ऊपर दाईं तरफ़ होता है।',
        ios_m4: 'Share शीट को नीचे स्क्रॉल करें और <strong class="text-white">Add to Home Screen</strong> दबाएँ। अगर न दिखे तो नीचे <strong class="text-white">Edit Actions…</strong> दबाकर उसे चालू करें।',
        ios_m5: 'नाम <strong class="text-white">A.M.C KHATABOOK</strong> रहने दें (या कोई भी नाम लिखें) और ऊपर दाईं तरफ़ <strong class="text-white">Add</strong> दबाएँ।',
        ios_m6: 'Home Screen पर वापस जाएँ और नया <strong class="text-white">A.M.C KHATABOOK</strong> आइकन दबाएँ — यह नॉर्मल ऐप की तरह फुल-स्क्रीन खुलेगा।',
        ios_m7: 'email &amp; password से साइन इन करें या फ़्री <strong class="text-white">Demo Mode</strong> में देखें। आपका डेटा डिवाइस पर सेव रहता है।',
        ios_modal_copy: 'ऐप लिंक कॉपी करें',
        shorts_eyebrow: 'AI वॉइस शॉर्ट्स',
        shorts_heading: 'ऐप को <br class="hidden sm:block"><span class="text-gradient-gold">वर्टिकल AI वॉइस शॉर्ट्स</span> में देखें',
        shorts_desc: 'AI नैरेशन और कैप्शन के साथ 9:16 क्लिप में असली ऐप स्क्रीन। App Screen Shorts में मुख्य पैसे वाली स्क्रीन और App Facility Shorts में स्मार्ट फ़ीचर्स दिखते हैं।',
        shorts_filter_all: 'सभी शॉर्ट्स',
        shorts_filter_screen: 'App Screen Shorts',
        shorts_filter_facility: 'App Facility Shorts',
        shorts_badge_screen: 'App Screen Short',
        shorts_badge_facility: 'App Facility Short',
        shorts_voice_badge: 'AI आवाज़ + कैप्शन',
        shorts_playlist: 'प्लेलिस्ट',
        shorts_prev: 'पिछला',
        shorts_next: 'अगला',
        shorts_ai_voice: 'AI आवाज़',
        shorts_cta_title: 'मुफ़्त आज़माएँ — इंस्टॉल की ज़रूरत नहीं',
        shorts_cta_desc: 'ब्राउज़र में Web App खोलें या Android APK डाउनलोड करें।',
        short_wealth_title: 'वेल्थ डैशबोर्ड',
        short_wealth_desc: 'कैश, बैंक, निवेश और खर्च — सब एक साफ़ नेट-बैलेंस व्यू में।',
        short_bank_title: 'बैंक और कैश खाता-बुक',
        short_bank_desc: 'हर अकाउंट, हर जमा और खर्च — एक टैप में साफ़।',
        short_invest_title: 'निवेश पोर्टफोलियो',
        short_invest_desc: 'FD, PPF, म्यूचुअल फंड और LIC — एलोकेशन और रिटर्न के साथ।',
        short_expense_title: 'खर्च खाता-बुक',
        short_expense_desc: 'हर रुपये का खर्च सर्च करें, फ़िल्टर करें और समझें।',
        short_ai_title: 'AI खाता बॉट',
        short_ai_desc: 'आम शब्दों में खर्च टाइप या बोलें — बॉट सेकंडों में सेव कर देता है।',
        short_debit_title: 'ऑटो-डेबिट रिमाइंडर',
        short_debit_desc: 'हर EMI और SIP को देय होने से एक दिन पहले Approve या Cancel करें।',
        short_private_title: 'प्राइवेट और 15 भाषाएँ',
        short_private_desc: 'डिवाइस पर स्टोरेज, ऑफ़लाइन एक्सेस, लाइट मोड, CSV एक्सपोर्ट, 15 भारतीय भाषाएँ।'
      },
      gu: {
        nav_features: 'ફીચર્સ', nav_screens: 'પ્રીવ્યૂ', nav_how: 'કેવી રીતે કામ કરે છે', nav_faq: 'પ્રશ્નો', nav_contact: 'સંપર્ક', nav_shorts: 'શોર્ટ્સ',
        btn_open_app: 'વેબ એપ ખોલો', btn_download_apk: 'Android APK ડાઉનલોડ કરો',
        hero_badge: 'સ્માર્ટ વેલ્થ અને ખર્ચ ટ્રેકર · ફ્રી ડેમો મોડ',
        hero_title_1: 'તમારા પૈસા.', hero_title_2: 'એક સાફ ખાતાબુક.',
        hero_desc: '<strong class="text-white">કેશ ઇન હેન્ડ</strong>, <strong class="text-white">બેંક એકાઉન્ટ</strong>, <strong class="text-white">રોકાણ</strong> અને <strong class="text-white">ખર્ચ</strong> — બધું એક જ ડાર્ક ડેશબોર્ડમાં, EMI અને SIP ઓટો-ડેબિટ રિમાઇન્ડર અને AI આસિસ્ટન્ટ સાથે.',
        features_heading: 'તમારા પૈસાનું સંચાલન કરવા <span class="text-gradient-gold">બધું એક જ જગ્યાએ</span>',
        nav_iphone: 'iPhone / Safari ગાઇડ',
        ios_hero_link: 'iPhone પર છો? Safari સ્ટેપ-બાય-સ્ટેપ ગાઇડ જુઓ →',
        ios_badge: 'iPhone · iPad · Safari',
        ios_title: 'iPhone (Safari) પર ડાઉનલોડ કેવી રીતે કરવું',
        ios_desc: 'Android APK ફક્ત Android ફોન પર જ ચાલે છે. iPhone અને iPad પર A.M.C KHATABOOK ફુલ-સ્ક્રીન Web App તરીકે ચાલે છે — Safari માં ખોલો અને 4 સહેલા સ્ટેપ્સમાં Home Screen પર ઉમેરો. App Store ની જરૂર નથી.',
        ios_note: '<strong class="text-white">નોંધ:</strong> iPhone પર .apk ફાઇલ ઇન્સ્ટોલ થતી નથી. Safari નું <strong class="text-white">Add to Home Screen</strong> એપ આઇકન બનાવે છે જે A.M.C KHATABOOK ને સામાન્ય એપની જેમ ફુલ-સ્ક્રીન ખોલે છે.',
        ios_guide_btn: 'સ્ટેપ-બાય-સ્ટેપ ગાઇડ',
        ios_step1_title: 'Safari ખોલો',
        ios_step1_desc: 'iPhone પર <strong class="text-white">Safari</strong> બ્રાઉઝર ખોલો અને <code class="text-sky-300 break-all">chaudhariakbar429-web.github.io/app/</code> પર જાઓ',
        ios_step2_title: 'Share દબાવો',
        ios_step2_desc: 'નીચે ટૂલબારમાં <strong class="text-white">Share</strong> આઇકન (ઉપર તીરવાળો ચોરસ ↑) દબાવો. iPad માં તે ઉપર જમણી બાજુ હોય છે.',
        ios_step3_title: 'Add to Home Screen પસંદ કરો',
        ios_step3_desc: 'Share મેનૂને નીચે સ્ક્રોલ કરો અને <strong class="text-white">Add to Home Screen</strong> દબાવો. ન દેખાય તો પહેલા નીચે <strong class="text-white">Edit Actions…</strong> દબાવો.',
        ios_step4_title: 'Add દબાવો અને ખોલો',
        ios_step4_desc: 'ઉપર જમણી બાજુ <strong class="text-white">Add</strong> દબાવો. A.M.C KHATABOOK આઇકન Home Screen પર આવી જશે — ખોલીને email &amp; password થી સાઇન ઇન કરો અથવા Demo Mode પસંદ કરો.',
        ios_tip: 'iOS 15 અને પછીના વર્ઝન (iPhone અને iPad) પર કામ કરે છે. iPhone પર Home Screen પર એપ આઇકન ફક્ત Safari થી જ ઉમેરાય છે.',
        ios_modal_title: 'iPhone Safari ઇન્સ્ટોલ ગાઇડ',
        ios_modal_note: 'iPhone પર Android APK (.apk) ઇન્સ્ટોલ થઈ શકતું નથી. Safari માં <strong class="text-white">Add to Home Screen</strong> થી A.M.C KHATABOOK ને ફુલ-સ્ક્રીન એપ આઇકન તરીકે ઉમેરો — App Store ની જરૂર નથી.',
        ios_m1: 'iPhone અથવા iPad પર બિલ્ટ-ઇન <strong class="text-white">Safari</strong> બ્રાઉઝર ખોલો (iPhone પર Home Screen પર એપ આઇકન ફક્ત Safari થી જ ઉમેરાય છે).',
        ios_m2: 'Safari માં <code class="text-sky-300 break-all">https://chaudhariakbar429-web.github.io/app/</code> ખોલો — એપ તરત લોડ થશે, કોઈ ડાઉનલોડ કરવાની જરૂર નથી.',
        ios_m3: 'નીચે ટૂલબારમાં <strong class="text-white">Share</strong> બટન (ઉપર તીરવાળો ચોરસ ↑) દબાવો. iPad માં Share ઉપર જમણી બાજુ હોય છે.',
        ios_m4: 'Share શીટને નીચે સ્ક્રોલ કરો અને <strong class="text-white">Add to Home Screen</strong> દબાવો. ન દેખાય તો નીચે <strong class="text-white">Edit Actions…</strong> દબાવીને ચાલુ કરો.',
        ios_m5: 'નામ <strong class="text-white">A.M.C KHATABOOK</strong> રહેવા દો (અથવા કોઈ પણ નામ લખો) અને ઉપર જમણી બાજુ <strong class="text-white">Add</strong> દબાવો.',
        ios_m6: 'Home Screen પર પાછા જાઓ અને નવો <strong class="text-white">A.M.C KHATABOOK</strong> આઇકન દબાવો — તે સામાન્ય એપની જેમ ફુલ-સ્ક્રીન ખૂલશે.',
        ios_m7: 'email &amp; password થી સાઇન ઇન કરો અથવા ફ્રી <strong class="text-white">Demo Mode</strong> માં જુઓ. તમારો ડેટા ડિવાઇસ પર સેવ રહે છે.',
        ios_modal_copy: 'એપ લિંક કોપી કરો',
        shorts_eyebrow: 'AI વોઇસ શોર્ટ્સ',
        shorts_heading: 'એપ જુઓ <br class="hidden sm:block"><span class="text-gradient-gold">વર્ટિકલ AI વોઇસ શોર્ટ્સ</span>માં',
        shorts_desc: 'AI નેરેશન અને કૅપ્શન સાથે 9:16 ક્લિપમાં અસલ એપ સ્ક્રીન. App Screen Shorts માં મુખ્ય પૈસાની સ્ક્રીન અને App Facility Shorts માં સ્માર્ટ ફીચર્સ દેખાય છે.',
        shorts_filter_all: 'બધા શોર્ટ્સ',
        shorts_filter_screen: 'App Screen Shorts',
        shorts_filter_facility: 'App Facility Shorts',
        shorts_badge_screen: 'App Screen Short',
        shorts_badge_facility: 'App Facility Short',
        shorts_voice_badge: 'AI અવાજ + કૅપ્શન',
        shorts_playlist: 'પ્લેલિસ્ટ',
        shorts_prev: 'પાછલું',
        shorts_next: 'આગળ',
        shorts_ai_voice: 'AI અવાજ',
        shorts_cta_title: 'મફત અજમાવો — ઇન્સ્ટોલની જરૂર નથી',
        shorts_cta_desc: 'બ્રાઉઝરમાં Web App ખોલો અથવા Android APK ડાઉનલોડ કરો.',
        short_wealth_title: 'વેલ્થ ડેશબોર્ડ',
        short_wealth_desc: 'કેશ, બેંક, રોકાણ અને ખર્ચ — બધું એક સાફ નેટ-બેલેન્સ વ્યૂમાં.',
        short_bank_title: 'બેંક અને કેશ ખાતાબુક',
        short_bank_desc: 'દરેક એકાઉન્ટ, દરેક જમા અને ઉપાડ — એક ટૅપમાં સાફ.',
        short_invest_title: 'રોકાણ પોર્ટફોલિયો',
        short_invest_desc: 'FD, PPF, મ્યુચ્યુઅલ ફંડ અને LIC — એલોકેશન અને રિટર્ન સાથે.',
        short_expense_title: 'ખર્ચ ખાતાબુક',
        short_expense_desc: 'દરેક રૂપિયાનો ખર્ચ શોધો, ફિલ્ટર કરો અને સમજો.',
        short_ai_title: 'AI ખાતા બોટ',
        short_ai_desc: 'સાદા શબ્દોમાં ખર્ચ લખો કે બોલો — બોટ સેકન્ડોમાં સેવ કરે છે.',
        short_debit_title: 'ઓટો-ડેબિટ રિમાઇન્ડર',
        short_debit_desc: 'દરેક EMI અને SIP ને ડ્યુ થવાના એક દિવસ પહેલા Approve કે Cancel કરો.',
        short_private_title: 'પ્રાઇવેટ અને 15 ભાષાઓ',
        short_private_desc: 'ડિવાઇસ પર સ્ટોરેજ, ઓફલાઇન એક્સેસ, લાઇટ મોડ, CSV એક્સપોર્ટ, 15 ભારતીય ભાષાઓ.'
      }
    };

    const faqData = [
      {
        q: 'Is A.M.C KHATABOOK free to use?',
        a: 'Yes — you can explore the full app in free demo mode. Create an account with your email to keep your ledgers saved to your profile.'
      },
      {
        q: 'What is the difference between the Web App and the Android APK?',
        a: 'The Web App runs instantly in any modern browser with zero installation (you can add it to your Chrome home screen, or on iPhone open it in Safari and tap Share → Add to Home Screen). The Android APK (~11 MB, Android 8.0+) gives you a signed, installable native mobile package. On iPhone, the APK cannot be installed — use the Safari Web App instead.'
      },
      {
        q: 'How do I download A.M.C KHATABOOK on iPhone (Safari)?',
        a: 'On iPhone, open <strong class="text-white">Safari</strong> and go to <code class="text-sky-300 break-all">chaudhariakbar429-web.github.io/app/</code>. Tap the <strong class="text-white">Share</strong> button (square with an up arrow), scroll down and tap <strong class="text-white">Add to Home Screen</strong>, then tap <strong class="text-white">Add</strong>. The A.M.C KHATABOOK icon appears on your Home Screen and opens full-screen like a normal app. The Android APK (.apk) cannot be installed on iPhone.'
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

    // ---------- AI Voice Shorts (App Screen Shorts + App Facility Shorts) ----------
    function initShorts() {
      const section = document.getElementById('shorts');
      const video = document.getElementById('shortsPlayer');
      const cards = Array.from(document.querySelectorAll('.short-card'));
      if (!section || !video || !cards.length) return;

      const badge = document.getElementById('shortsBadge');
      const badgeText = document.getElementById('shortsBadgeText');
      const badgeEp = document.getElementById('shortsBadgeEp');
      const nowTitle = document.getElementById('shortsNowTitle');
      const nowDesc = document.getElementById('shortsNowDesc');
      const filters = Array.from(document.querySelectorAll('.short-filter'));
      const prevBtn = document.getElementById('shortsPrevBtn');
      const nextBtn = document.getElementById('shortsNextBtn');
      let activeId = null;

      const visibleCards = () => cards.filter(c => !c.hidden);

      // Mirror the active card's (already localized) texts into the player panel.
      function updateNowInfo(card) {
        const titleKey = card.getAttribute('data-title-key');
        const descKey = card.getAttribute('data-desc-key');
        const titleEl = card.querySelector('[data-i18n="' + titleKey + '"]');
        const descEl = card.querySelector('[data-i18n="' + descKey + '"]');
        nowTitle.textContent = titleEl ? titleEl.textContent : '';
        nowDesc.textContent = descEl ? descEl.textContent : '';
        nowTitle.setAttribute('data-i18n', titleKey);
        nowDesc.setAttribute('data-i18n', descKey);

        const isScreen = card.getAttribute('data-short-category') === 'screen';
        const badgeKey = isScreen ? 'shorts_badge_screen' : 'shorts_badge_facility';
        const cardBadge = card.querySelector('[data-i18n="' + badgeKey + '"]');
        badgeText.textContent = cardBadge ? cardBadge.textContent : '';
        badgeText.setAttribute('data-i18n', badgeKey);
        badgeEp.textContent = card.getAttribute('data-short-ep') || '';
        badge.className = isScreen
          ? 'rounded-full border border-gold/25 bg-gold/15 px-2.5 py-0.5 text-gold-light'
          : 'rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-0.5 text-emerald-300';
      }

      function loadClip(card, autoplay) {
        if (!card) return;
        const id = card.getAttribute('data-short-id');
        activeId = id;
        cards.forEach(c => c.setAttribute('aria-pressed', c === card ? 'true' : 'false'));
        updateNowInfo(card);

        if (video.getAttribute('data-clip-id') !== id) {
          video.pause();
          video.setAttribute('data-clip-id', id);
          const src = card.getAttribute('data-short-src');
          const poster = card.getAttribute('data-short-poster');
          const vtt = card.getAttribute('data-short-vtt');
          if (poster) video.setAttribute('poster', poster);
          video.querySelectorAll('track').forEach(t => t.remove());
          if (vtt) {
            const track = document.createElement('track');
            track.kind = 'captions';
            track.label = 'English captions';
            track.srclang = 'en';
            track.src = vtt;
            video.appendChild(track);
          }
          video.setAttribute('src', src);
          video.load();
        }

        if (autoplay) {
          const p = video.play();
          if (p && typeof p.catch === 'function') p.catch(() => {});
        }
      }

      function stepClip(dir, autoplay) {
        const list = visibleCards();
        if (!list.length) return;
        let idx = list.findIndex(c => c.getAttribute('data-short-id') === activeId);
        if (idx < 0) idx = 0;
        loadClip(list[(idx + dir + list.length) % list.length], autoplay);
      }

      function setFilter(filter) {
        filters.forEach(btn => {
          const on = btn.getAttribute('data-short-filter') === filter;
          btn.classList.toggle('bg-gold', on);
          btn.classList.toggle('text-[#070B14]', on);
          btn.classList.toggle('text-slate-300', !on);
          btn.classList.toggle('hover:text-white', !on);
          btn.setAttribute('aria-pressed', on ? 'true' : 'false');
        });
        cards.forEach(card => {
          card.hidden = !(filter === 'all' || card.getAttribute('data-short-category') === filter);
        });
        const current = cards.find(c => c.getAttribute('data-short-id') === activeId);
        if (!current || current.hidden) {
          const first = visibleCards()[0];
          if (first) loadClip(first, false);
        }
      }

      cards.forEach(card => {
        card.addEventListener('click', () => loadClip(card, true));
      });
      filters.forEach(btn => {
        btn.addEventListener('click', () => setFilter(btn.getAttribute('data-short-filter') || 'all'));
      });
      if (prevBtn) prevBtn.addEventListener('click', () => stepClip(-1, true));
      if (nextBtn) nextBtn.addEventListener('click', () => stepClip(1, true));
      video.addEventListener('ended', () => stepClip(1, true));

      // Save battery/bandwidth: pause when the section scrolls out of view.
      if ('IntersectionObserver' in window) {
        const io = new IntersectionObserver((entries) => {
          entries.forEach(entry => {
            if (!entry.isIntersecting && !video.paused) video.pause();
          });
        }, { threshold: 0.08 });
        io.observe(section);
      }

      setFilter('all');
    }

    // ---------- Event Listeners ----------
    document.addEventListener('DOMContentLoaded', () => {
      renderFaq();
      renderAll();
      initCharts();
      initShorts();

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

      // iPhone Safari install modal
      const iosModal = document.getElementById('iosInstallModal');
      const iosGuideBtn = document.getElementById('iosGuideBtn');
      const closeIosModal = () => {
        if (!iosModal) return;
        iosModal.classList.add('hidden');
        iosModal.classList.remove('flex');
      };
      if (iosGuideBtn && iosModal) {
        iosGuideBtn.addEventListener('click', () => {
          iosModal.classList.remove('hidden');
          iosModal.classList.add('flex');
        });
        const closeIosBtn = document.getElementById('closeIosModalBtn');
        if (closeIosBtn) closeIosBtn.addEventListener('click', closeIosModal);
        iosModal.addEventListener('click', (e) => {
          if (e.target.id === 'iosInstallModal') closeIosModal();
        });
      }
      document.addEventListener('keydown', (e) => {
        if (e.key !== 'Escape') return;
        closeIosModal();
        installModal.classList.add('hidden');
        installModal.classList.remove('flex');
        closeAiModal();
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
