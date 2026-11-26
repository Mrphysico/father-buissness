/**
 * Ambica Ladies Tailor - Data & Translations
 * Plain JS module with zero dependencies.
 */

const CONFIG = {
  BUSINESS_NAME: "Ambica Ladies Tailor",
  GUJARATI_NAME: "અંબિકા લેડીઝ ટેલર",
  PHONE_DISPLAY: "+91 98209 21522",
  PHONE_NUMBER: "919820921522", // wa.me target
  PHONE_DISPLAY_2: "+91 79773 08174",
  PHONE_NUMBER_2: "917977308174",
  ADDRESS_DISPLAY: "Shop No. 34, Rughania Arcade, Mathuradas Road, Kandivali West, Mumbai - 400067",
  ADDRESS_GUJARATI: "દુકાન નં. ૩૪, રુઘાણિયા આર્કેડ, મથુરાદાસ રોડ, કાંદિવલી વેસ્ટ, મુંબઈ - ૪૦૦૦૬૭",
  MAPS_DIRECTIONS_URL: "https://www.google.com/maps/search/?api=1&query=Rughania+Arcade+Mathuradas+Road+Kandivali+West+Mumbai",
  HOURS_DISPLAY: "Mon - Sat: 10:00 AM – 8:00 PM (Sunday Closed)",
  HOURS_GUJARATI: "સોમવાર થી શનિવાર: સવારે ૧૦ થી રાત્રે ૮ (રવિવારે રજા)",
  ADMIN_PASSWORD: "ambica123", // Basic password for admin demo
  STORAGE_KEY_DESIGNS: "ambica_designs_v2",
  STORAGE_KEY_PRICES: "ambica_prices_v2",
  STORAGE_KEY_LANG: "ambica_lang_pref",
  STORAGE_KEY_THEME: "ambica_theme_pref"
};

// Initial design catalog (7 core categories)
const INITIAL_DESIGNS = [
  {
    id: "des-01",
    title: "Everyday Normal Blouse",
    titleGu: "રોજિંદું સાદું બ્લાઉઝ",
    category: "normal-blouse",
    priceEstimate: "Ask for price",
    priceEstimateGu: "ભાવ માટે પૂછો",
    image: "images/placeholders/normal-blouse.svg",
    description: "Crisp, comfortable everyday blouse with clean round, U, or square neckline, standard cotton lining, smooth hook-eye or zip finish, and generous inside seam margins.",
    descriptionGu: "ગોળ, યુ અથવા ચોરસ ગળાની ડિઝાઇન, કોટન અસ્તર, હૂક-આઇ કે ઝિપ ફિનિશિંગ અને અંદર પૂરતા માર્જિન સાથે રોજિંદા પહેરવા માટે આરામદાયક સાદું બ્લાઉઝ."
  },
  {
    id: "des-02",
    title: "Designer Cut Fancy Blouse",
    titleGu: "ડિઝાઇનર કટ ફેન્સી બ્લાઉઝ",
    category: "fancy-blouse",
    priceEstimate: "Ask for price",
    priceEstimateGu: "ભાવ માટે પૂછો",
    image: "images/placeholders/fancy-blouse.svg",
    description: "Tailored princess-cut or padded fancy blouse featuring stylish boat neck, sweetheart or deep statement back, puff or elbow sleeves, potli buttons, and custom piping.",
    descriptionGu: "પ્રિન્સેસ કટ કે પેડેડ ફિટિંગ, બોટ નેક અથવા સ્વીટહાર્ટ ગળું, સ્ટાઇલિશ બેક ડિઝાઇન, પોટલી બટન અને પાઇપિંગ ફિનિશિંગ સાથે આકર્ષક ફેન્સી બ્લાઉઝ."
  },
  {
    id: "des-03",
    title: "Custom Resham & Zari Embroidery Work",
    titleGu: "કસ્ટમ રેશમ અને જરી એમ્બ્રોઇડરી વર્ક",
    category: "embroidery",
    priceEstimate: "Ask for price",
    priceEstimateGu: "ભાવ માટે પૂછો",
    image: "images/placeholders/embroidery.svg",
    description: "Fine machine and thread embroidery with floral vines, zari motifs, scalloped necklines, and neat sleeve borders customized to match your saree or suit.",
    descriptionGu: "તમારી સાડી કે સૂટને મેચ થાય તેવી સુંદર ફ્લોરલ વેલ, જરી બુટ્ટા, ગળાની ડિઝાઇન અને સ્લીવ બોર્ડર સાથે ઝીણવટભર્યું એમ્બ્રોઇડરી વર્ક."
  },
  {
    id: "des-04",
    title: "Intricate Beads & Mirror Handwork",
    titleGu: "મોતી, કસબ અને મિરર હેન્ડવર્ક",
    category: "handwork",
    priceEstimate: "Ask for price",
    priceEstimateGu: "ભાવ માટે પૂછો",
    image: "images/placeholders/handwork.svg",
    description: "Artisanal hand-stitched kasab, moti, cut-dana, sequin, and original mirror detailing crafted carefully by hand for festive and wedding-occasion blouses and suits.",
    descriptionGu: "તહેવારો અને ખાસ પ્રસંગો માટે બ્લાઉઝ અને સૂટ પર હાથેથી ગૂંથેલું મોતી, કસબ, કટ-દાણા, સીક્વન્સ અને અસલી મિરર હેન્ડવર્ક."
  },
  {
    id: "des-05",
    title: "Tailored Daily & Office Wear Kurtis",
    titleGu: "રોજિંદા અને ઓફિસ માટે સ્ટાઇલિશ કુર્તી",
    category: "kurtis",
    priceEstimate: "Ask for price",
    priceEstimateGu: "ભાવ માટે પૂછો",
    image: "images/placeholders/kurtis.svg",
    description: "Breathable straight-cut and A-line cotton or rayon kurtis with clean side slits, neat placket stitching, and flattering armhole fitting for all-day comfort.",
    descriptionGu: "કોટન કે રેયોન ફેબ્રિકમાં સ્ટ્રેટ કટ અને એ-લાઇન કુર્તી, પરફેક્ટ બગલ ફિટિંગ, સાઇડ કટ અને આખો દિવસ આરામદાયક રહે તેવી સિલાઈ."
  },
  {
    id: "des-06",
    title: "Festive Lace & Yoke Fancy Kurtis",
    titleGu: "લેસ અને યોક ડિઝાઇન ફેન્સી કુર્તી",
    category: "fancy-kurtis",
    priceEstimate: "Ask for price",
    priceEstimateGu: "ભાવ માટે પૂછો",
    image: "images/placeholders/fancy-kurtis.svg",
    description: "Graceful party and festive kurtis with mulmul lining, designer yoke patterns, scalloped lace borders, flared or bell sleeves, and custom tassel accents.",
    descriptionGu: "મલમલ અસ્તર, ડિઝાઇનર યોક પેટર્ન, લેસ બોર્ડર, બેલ સ્લીવ્સ અને સુંદર લટકણ સાથે તહેવાર અને પાર્ટી માટે ખાસ ફેન્સી કુર્તી."
  },
  {
    id: "des-07",
    title: "Custom Patiala & Straight Punjabi Suits",
    titleGu: "કસ્ટમ પટિયાલા અને સ્ટ્રેટ પંજાબી સૂટ",
    category: "punjabi-suits",
    priceEstimate: "Ask for price",
    priceEstimateGu: "ભાવ માટે પૂછો",
    image: "images/placeholders/punjabi-suits.svg",
    description: "Well-proportioned Punjabi suits tailored with pleated Patiala salwar, trouser pant, or churidar, neat piping finishes, and perfectly balanced kameez fitting.",
    descriptionGu: "ઘેરવાળી પટિયાલા સલવાર, પેન્ટ કે ચૂડીદાર સાથે પરફેક્ટ ફિટિંગ વાળો પંજાબી સૂટ, પાઇપિંગ અને દુપટ્ટા ફિનિશિંગ સાથે."
  }
];

// Initial starting prices (placeholder rates editable in Admin)
const INITIAL_PRICES = [
  {
    id: "pr-1",
    name: "Normal Blouse",
    nameGu: "સાદું બ્લાઉઝ (Normal Blouse)",
    price: 500,
    unit: "starting",
    details: "Placeholder rate (edit in Admin) — Round/square neck, hook-eye or zip, cotton lining",
    detailsGu: "અંદાજિત દર (એડમિનમાં બદલી શકાય) — ગોળ/ચોરસ ગળું, હૂક કે ઝિપ, કોટન અસ્તર"
  },
  {
    id: "pr-2",
    name: "Fancy Blouse",
    nameGu: "ફેન્સી બ્લાઉઝ (Fancy Blouse)",
    price: 850,
    unit: "starting",
    details: "Placeholder rate (edit in Admin) — Princess cut, boat neck, padded cups, back pattern, potli buttons",
    detailsGu: "અંદાજિત દર (એડમિનમાં બદલી શકાય) — પ્રિન્સેસ કટ, બોટ નેક, પેડેડ કપ્સ, બેક ડિઝાઇન, પોટલી બટન"
  },
  {
    id: "pr-3",
    name: "Embroidery Work",
    nameGu: "એમ્બ્રોઇડરી વર્ક (Embroidery Work)",
    price: 1200,
    unit: "starting",
    details: "Placeholder rate (edit in Admin) — Custom thread & zari embroidery motifs on neck, back & sleeves",
    detailsGu: "અંદાજિત દર (એડમિનમાં બદલી શકાય) — ગળા, પીઠ અને બાંય પર કસ્ટમ દોરા અને જરી એમ્બ્રોઇડરી વર્ક"
  },
  {
    id: "pr-4",
    name: "Handwork",
    nameGu: "હાથ વર્ક / હેન્ડવર્ક (Handwork)",
    price: 1500,
    unit: "starting",
    details: "Placeholder rate (edit in Admin) — Hand-stitched beads, moti, cut-dana, mirror & kasab detailing",
    detailsGu: "અંદાજિત દર (એડમિનમાં બદલી શકાય) — હાથથી ગૂંથેલા મોતી, કટ-દાણા, મિરર અને કસબ હેન્ડવર્ક"
  },
  {
    id: "pr-5",
    name: "Kurtis",
    nameGu: "કુર્તી (Kurtis)",
    price: 600,
    unit: "starting",
    details: "Placeholder rate (edit in Admin) — Straight cut or A-line kurti, side slits, neat neck & sleeve finish",
    detailsGu: "અંદાજિત દર (એડમિનમાં બદલી શકાય) — સ્ટ્રેટ કટ કે એ-લાઇન કુર્તી, સાઇડ કટ અને નેક-સ્લીવ ફિનિશિંગ"
  },
  {
    id: "pr-6",
    name: "Fancy Kurtis",
    nameGu: "ફેન્સી કુર્તી (Fancy Kurtis)",
    price: 900,
    unit: "starting",
    details: "Placeholder rate (edit in Admin) — Full lining, designer yoke, lace borders, stylish sleeves & latkans",
    detailsGu: "અંદાજિત દર (એડમિનમાં બદલી શકાય) — ફૂલ અસ્તર, ડિઝાઇનર યોક, લેસ બોર્ડર, સ્ટાઇલિશ સ્લીવ્સ અને લટકણ"
  },
  {
    id: "pr-7",
    name: "Punjabi Suits",
    nameGu: "પંજાબી સૂટ (Punjabi Suits)",
    price: 1100,
    unit: "starting",
    details: "Placeholder rate (edit in Admin) — Kameez with Patiala salwar, pant or churidar, lining & piping",
    detailsGu: "અંદાજિત દર (એડમિનમાં બદલી શકાય) — પટિયાલા સલવાર, પેન્ટ કે ચૂડીદાર સાથે કમીઝ, અસ્તર અને પાઇપિંગ"
  }
];

// Initial reviews
const INITIAL_REVIEWS = [
  {
    name: "Kinjal Shah",
    nameGu: "કિંજલ શાહ",
    outfit: "Fancy Blouse & Handwork",
    outfitGu: "ફેન્સી બ્લાઉઝ અને હાથ વર્ક",
    rating: 5,
    comment: "My fancy blouse fitting and handwork were 100% spotless on the very first try! Masterji has over 25 years of experience and it shows in every stitch. He patiently shaped the neckline exactly how I envisioned.",
    commentGu: "મારા ફેન્સી બ્લાઉઝનું ફિટિંગ અને હાથ વર્ક પહેલી જ ટ્રાયલમાં એકદમ પરફેક્ટ આવ્યું! માસ્ટરજી પાસે ૨૫+ વર્ષનો અનુભવ છે અને તેમની કારીગરીમાં તે સ્પષ્ટ દેખાય છે. ગળાની ડિઝાઇન બિલકુલ મેં કહી હતી તેવી જ બનાવી આપી."
  },
  {
    name: "Pooja Patel",
    nameGu: "પૂજા પટેલ",
    outfit: "Fancy Kurtis & Punjabi Suits",
    outfitGu: "ફેન્સી કુર્તી અને પંજાબી સૂટ",
    rating: 5,
    comment: "I showed him a Pinterest Punjabi suit and fancy kurti photo on my phone and he tailored it even better than the picture! The armhole cut and Patiala pleat fall are unmatched. Best tailor in Kandivali West.",
    commentGu: "મેં ફોનમાંથી પિન્ટરેસ્ટનો પંજાબી સૂટ અને ફેન્સી કુર્તીનો ફોટો બતાવ્યો હતો અને તેમણે ફોટા કરતાં પણ વધુ સુંદર સીવી આપ્યો! પટિયાલા ઘેર અને બગલનું ફિટિંગ લાજવાબ છે. કાંદિવલી વેસ્ટમાં બેસ્ટ ટેલર."
  },
  {
    name: "Meena Trivedi",
    nameGu: "મીના ત્રિવેદી",
    outfit: "Normal & Embroidery Blouses",
    outfitGu: "સાદું અને એમ્બ્રોઇડરી બ્લાઉઝ",
    rating: 5,
    comment: "He treats every single piece of fabric with royal care. My saree border and embroidery work were aligned with millimeter precision. Very polite, and always delivers on promised dates before festivals.",
    commentGu: "તેઓ દરેક કાપડની ખૂબ કાળજી રાખીને સિલાઈ કરે છે. મારી સાડીની બોર્ડર અને એમ્બ્રોઇડરી વર્ક એકદમ સચોટ ગોઠવ્યા. સમયસર અને વચન મુજબ તહેવાર પહેલાં કપડાં મળી જાય છે."
  }
];

// Initial FAQs
const INITIAL_FAQS = [
  {
    question: "How much time do you take to stitch an outfit?",
    questionGu: "કપડાં સીવવામાં કેટલો સમય લાગે છે?",
    answer: "Normal blouses and daily kurtis typically take 3 to 5 days. For fancy blouses, custom embroidery work, handwork, or Punjabi suits, we recommend 7 to 10 days. If you have an urgent function, let us know on WhatsApp—we accommodate rush orders whenever possible.",
    answerGu: "સાદું બ્લાઉઝ અને રોજિંદી કુર્તી ૩ થી ૫ દિવસમાં તૈયાર થઈ જાય છે. ફેન્સી બ્લાઉઝ, એમ્બ્રોઇડરી વર્ક, હાથ વર્ક કે પંજાબી સૂટ માટે ૭ થી ૧૦ દિવસ લાગે છે. જો તાત્કાલિક જરૂર હોય તો વોટ્સએપ પર જણાવો, અમે શક્ય તેટલો ઝડપી ઓર્ડર પણ સ્વીકારીએ છીએ."
  },
  {
    question: "Can you copy a design from an Instagram or Pinterest photo?",
    questionGu: "શું હું ઇન્સ્ટાગ્રામ કે પિન્ટરેસ્ટનો ફોટો બતાવીને ડિઝાઇન કરાવી શકું?",
    answer: "Yes, absolutely! Over 70% of our customers bring screenshots from Instagram, Pinterest, or boutique catalogues. You can simply WhatsApp us the photo, and Masterji will discuss the exact neck cut, back pattern, embroidery, and sleeve style suited for your fabric.",
    answerGu: "હા, ચોક્કસ! અમારા ૭૦% થી વધુ ગ્રાહકો ઇન્સ્ટાગ્રામ કે પિન્ટરેસ્ટના ફોટા લાવે છે. તમે વોટ્સએપ પર ફોટો મોકલી શકો છો, અને અમારા માસ્ટરજી તમારા કાપડ મુજબ ગળાની કટિંગ, પીઠની ડિઝાઇન, એમ્બ્રોઇડરી અને સ્લીવ્સ અંગે ચર્ચા કરીને બનાવી આપશે."
  },
  {
    question: "How do I give my measurements if I cannot visit the shop?",
    questionGu: "જો હું દુકાને રૂબરૂ ન આવી શકું તો માપ કેવી રીતે આપવું?",
    answer: "You have two easy choices: 1) Follow our visual Measurement Guide below and send your numbers on WhatsApp, or 2) Send an existing best-fitting sample blouse, kurti, or Punjabi suit to our Kandivali West shop.",
    answerGu: "તમારી પાસે બે સરળ રસ્તા છે: ૧) નીચે આપેલ અમારી માપ માર્ગદર્શિકા જોઈને તમારું માપ વોટ્સએપ કરી શકો છો, અથવા ૨) તમારું એકદમ પરફેક્ટ ફિટિંગ વાળું જૂનું બ્લાઉઝ, કુર્તી કે પંજાબી સૂટ અમારી કાંદિવલી વેસ્ટ દુકાને મોકલી શકો છો."
  },
  {
    question: "What is your alterations and fitting guarantee policy?",
    questionGu: "ફિટિંગમાં ફેરફાર (ઓલ્ટરેશન) માટેનો શું નિયમ છે?",
    answer: "We guarantee your satisfaction! We offer free minor fitting touch-ups and adjustments within 15 days of collection. We always leave sufficient margin inside every outfit so it can be loosened or tightened in the future.",
    answerGu: "અમે ૧૦૦% પરફેક્ટ ફિટિંગની ખાતરી આપીએ છીએ! કપડાં લીધા પછી ૧૫ દિવસ સુધી કોઈપણ નાનો ફેરફાર સંપૂર્ણપણે મફત કરી આપવામાં આવે છે. અમે અંદર પૂરતું માર્જિન પણ રાખીએ છીએ જેથી ભવિષ્યમાં છૂટું કે ફીટ કરી શકાય."
  },
  {
    question: "Do you take advance payment?",
    questionGu: "શું એડવાન્સ પેમેન્ટ આપવું પડે છે?",
    answer: "For standard orders, a small nominal token advance (or 30-50%) is appreciated when giving fabric. The remaining amount is paid at the time of trial/pickup. We accept Google Pay, PhonePe, Paytm, UPI, and Cash.",
    answerGu: "સામાન્ય ઓર્ડર માટે કાપડ આપતી વખતે સામાન્ય ટોકન અથવા ૩૦% થી ૫૦% એડવાન્સ લેવામાં આવે છે. બાકીની રકમ ટ્રાયલ અથવા ડિલિવરી વખતે આપવાની રહે છે. અમે Google Pay, PhonePe, UPI અને રોકડ સ્વીકારીએ છીએ."
  },
  {
    question: "How early should I book for wedding & festival seasons?",
    questionGu: "દિવાળી, નવરાત્રિ અને લગ્નસરા માટે કેટલું વહેલું બુકિંગ કરવું જોઈએ?",
    answer: "Festival seasons (Navratri, Diwali) and wedding months get booked very fast. We advise booking and giving fabric at least 2 to 3 weeks in advance to ensure our master craftsman can dedicate the utmost care to your attire.",
    answerGu: "નવરાત્રિ, દિવાળી અને લગ્નની સીઝનમાં ઓર્ડર ખૂબ ઝડપથી ભરાઈ જાય છે. દરેક કપડામાં ઝીણવટભરી કારીગરી મળી રહે તે માટે તહેવાર કે પ્રસંગના ઓછામાં ઓછા ૨ થી ૩ અઠવાડિયા પહેલાં કાપડ આપવાની વિનંતી છે."
  }
];

// Complete Bilingual Dictionary (English & Gujarati)
const TRANSLATIONS = {
  en: {
    // Header & Navigation
    shopName: "Ambica Ladies Tailor",
    tagline: "Colours stitched to fit you",
    navDesigns: "Designs",
    navPrices: "Prices",
    navGuide: "Measurement Guide",
    navHowItWorks: "How It Works",
    navOrder: "Order Now",
    navFitting: "Book a Fitting",
    navReviews: "Reviews",
    navFaq: "FAQ",
    navContact: "Contact",
    themeToggleAria: "Toggle light or dark theme",
    langToggleAria: "Switch language",
    menuOpenAria: "Open navigation menu",
    menuCloseAria: "Close navigation menu",

    // Hero
    heroBadge: "Kandivali West, Mumbai • 25+ Years Experience • Perfect Fit Guarantee",
    heroTitle: "Colours stitched to fit you.",
    heroSubtitle: "Handcrafted normal & fancy blouses, embroidery work, handwork, kurtis, fancy kurtis, and Punjabi suits in Kandivali West, Mumbai — cut and stitched with care by our experienced master tailor.",
    heroBtnOrder: "Order on WhatsApp",
    heroBtnDesigns: "Explore Designs ↓",
    heroFeature1: "Single Master Tailor",
    heroFeature1Sub: "Personal care for every stitch",
    heroFeature2: "Custom To Your Size",
    heroFeature2Sub: "Flattering cuts with inside margins",
    heroFeature3: "Photo To Reality",
    heroFeature3Sub: "Bring any Instagram/Pinterest photo",

    // Designs Section
    galleryTitle: "Our Bespoke Creations",
    gallerySubtitle: "Explore our 7 specialties — from everyday blouses and kurtis to intricate embroidery, handwork, and Punjabi suits.",
    filterAll: "All Designs",
    filterNormalBlouse: "Normal Blouse",
    filterFancyBlouse: "Fancy Blouse",
    filterEmbroidery: "Embroidery Work",
    filterHandwork: "Handwork",
    filterKurtis: "Kurtis",
    filterFancyKurtis: "Fancy Kurtis",
    filterPunjabiSuits: "Punjabi Suits",
    btnOrderThis: "Order This Design",
    btnEnquire: "Enquire on WhatsApp",
    lightboxPrev: "Previous design",
    lightboxNext: "Next design",
    lightboxClose: "Close lightbox",
    noDesignsFound: "No designs found matching this category.",

    // Prices Section
    pricesTitle: "Transparent Starting Prices",
    pricesSubtitle: "Honest craftsmanship at reasonable rates. Final prices depend on fabric intricacy, neck patterns, embroidery, and handwork.",
    priceNoteHeading: "Please Note:",
    priceNoteText: "The prices listed above are placeholder starting rates for standard stitching with plain lining (editable in the Admin Portal). Custom embroidery work, intricate handwork, mirror/maggam work, and specialized designer latkans will be estimated transparently after checking your fabric.",
    tableHeadItem: "Category",
    tableHeadPrice: "Starting From",
    tableHeadDetails: "Includes / Highlights",
    tableHeadAction: "Action",
    btnBookThisPrice: "Book Now",

    // Measurement Guide
    guideTitle: "Measurement Guide",
    guideSubtitle: "Need it stitched from home? Follow our simple illustrated guide below and send your exact measurements directly to our WhatsApp.",
    tabBlouse: "Blouse Measurements",
    tabKurtiSuit: "Kurti / Fancy Kurti / Punjabi Suit Measurements",
    guideNote: "Tip: Use a flexible measuring tape. Keep the tape comfortably snug without pulling too tight.",
    guideNoteKurti: "Tip: Stand straight in a natural posture while taking full kurti or Punjabi suit length measurements.",
    btnSendMeasurements: "Send My Measurements on WhatsApp",
    measureSuccessAlert: "Your measurements have been formatted! Opening WhatsApp...",

    // Measurement Fields
    mBust: "Bust / Chest",
    mBustHint: "Measure around the fullest part of the bust",
    mWaist: "Natural Waist",
    mWaistHint: "Measure around the narrowest part above navel",
    mHip: "Hip / Seat",
    mHipHint: "Measure around the widest part of your hips",
    mShoulder: "Shoulder Width",
    mShoulderHint: "From one shoulder tip edge to the other across back",
    mLength: "Full Garment Length",
    mLengthHint: "From highest shoulder point down to desired hem",
    mSleeve: "Sleeve Length",
    mSleeveHint: "From shoulder bone to desired length (short/elbow/full)",
    mArmhole: "Armhole Circumference",
    mArmholeHint: "Wrap comfortably around the arm socket",
    mFrontNeck: "Front Neck Depth",
    mFrontNeckHint: "Diagonal from shoulder inner to desired front dip",
    mBackNeck: "Back Neck Depth",
    mBackNeckHint: "From back neck bone down to desired back opening",
    customerNamePlaceholder: "Your Name (Optional)",

    // How an Order Works
    stepsTitle: "How an Order Works",
    stepsSubtitle: "4 simple, hassle-free steps from your idea to your finished, perfectly fitted outfit.",
    step1Num: "01",
    step1Title: "Share Your Idea",
    step1Desc: "Send us a photo from Instagram or Pinterest, pick from our gallery, or describe what you have in mind.",
    step2Num: "02",
    step2Title: "Give Measurements",
    step2Desc: "Visit our Kandivali West shop for exact tailoring measurements, send a well-fitted sample piece, or follow our easy guide.",
    step3Num: "03",
    step3Title: "Stitch & Shape",
    step3Desc: "Our master craftsman meticulously cuts, shapes, and stitches your garment with generous inside margins.",
    step4Num: "04",
    step4Title: "Trial & Pick Up",
    step4Desc: "Try your outfit in our shop. We do any minor touch-ups on the spot so you leave with 100% confidence.",

    // Order Form
    orderTitle: "Place an Order Online",
    orderSubtitle: "Fill in your details below and we will instantly prepare a ready-to-send WhatsApp message for you!",
    formName: "Full Name *",
    formNamePlaceholder: "Enter your name (e.g. Anjali Shah)",
    formPhone: "WhatsApp Phone Number *",
    formPhonePlaceholder: "10-digit mobile number (e.g. 9820921522)",
    formItemType: "What would you like stitched? *",
    formItemOptionSelect: "-- Select Category --",
    formItemNormalBlouse: "Normal Blouse",
    formItemFancyBlouse: "Fancy Blouse",
    formItemEmbroidery: "Embroidery Work",
    formItemHandwork: "Handwork",
    formItemKurtis: "Kurtis",
    formItemFancyKurtis: "Fancy Kurtis",
    formItemPunjabiSuits: "Punjabi Suits",
    formItemOther: "Other / Multiple items",
    formDate: "When do you need it by? *",
    formNotes: "Design Idea, Fabric Details & Neck Style",
    formNotesPlaceholder: "Describe your fabric type, neck pattern (boat neck, sweetheart, deep back), sleeve length, embroidery, or reference design...",
    formPhotoRef: "Do you have a photo reference?",
    formPhotoRefYes: "I have a design reference photo (I will attach it in WhatsApp after clicking submit)",
    formPhotoRefNo: "No, I will describe or visit the shop",
    btnSubmitOrder: "Send Order on WhatsApp",
    orderHelpNotice: "Clicking opens WhatsApp with all your details pre-formatted. You can review and attach photos before hitting send.",

    // Book a Fitting
    bookingTitle: "Book a Fitting or Shop Visit",
    bookingSubtitle: "Schedule a relaxed 1-on-1 consultation with our master tailor at our Kandivali West shop. We will keep your slot reserved.",
    bookDate: "Select Date *",
    bookDateHint: "Mon to Sat only (Shop closed on Sundays)",
    bookTime: "Select Preferred Time Slot *",
    bookTimeOptionSelect: "-- Choose Hourly Slot (10 AM to 7 PM) --",
    bookName: "Your Name *",
    bookNamePlaceholder: "Enter your name",
    bookPhone: "Phone / WhatsApp *",
    bookPhonePlaceholder: "10-digit number",
    bookPurpose: "Purpose of Visit",
    bookPurposeMeasurements: "New order & measurements",
    bookPurposeTrial: "Fitting / Trial of stitched outfit",
    bookPurposeDiscussion: "Discuss fancy blouse, embroidery, handwork or Punjabi suit order",
    btnSubmitBooking: "Book Slot on WhatsApp",

    // Reviews Section
    reviewsTitle: "Loved by Women Across Generations",
    reviewsSubtitle: "From everyday wear to festive celebrations, customers across Kandivali West trust Ambica Ladies Tailor.",
    ratingSummary: "From 3 customer reviews",

    // FAQ Section
    faqTitle: "Frequently Asked Questions",
    faqSubtitle: "Everything you need to know about our stitching process, timing, alterations and pricing.",

    // Contact Section
    contactTitle: "Visit or Contact Us",
    contactSubtitle: "Located conveniently on Mathuradas Road, Kandivali West, Mumbai. Drop by or give us a quick call!",
    contactAddressLabel: "Shop Address",
    contactHoursLabel: "Business Hours",
    contactPhoneLabel: "Phone & WhatsApp",
    btnCallNow1: "Call +91 98209 21522",
    btnCallNow2: "Call +91 79773 08174",
    btnWhatsAppDirect: "Chat on WhatsApp",
    btnGetDirections: "Get Directions",
    socialFollow: "Follow our new creations on Instagram:",
    socialInstagramLink: "@ambica_ladies_tailor",

    // Footer
    footerDesc: "Handcrafted women's tailoring in Kandivali West, Mumbai. Specializing in normal & fancy blouses, embroidery work, handwork, kurtis, fancy kurtis, and Punjabi suits stitched with perfection.",
    footerQuickLinks: "Quick Navigation",
    footerHoursTitle: "Visiting Hours",
    footerCopyright: "© 2026 Ambica Ladies Tailor. All rights reserved. Handcrafted with care.",
    footerAdminLink: "Tailor Admin Portal 🔒",

    // Floating Button
    floatingWhatsAppText: "Chat on WhatsApp",

    // Validation & Alerts
    errNameRequired: "Please enter your name.",
    errPhoneInvalid: "Please enter a valid 10-digit Indian phone number.",
    errDatePast: "The needed-by date cannot be in the past.",
    errDateSunday: "Our shop is closed on Sundays. Please select Monday to Saturday.",
    errItemRequired: "Please select a category.",
    errSlotRequired: "Please pick an hourly time slot.",
    copiedToast: "Copied to clipboard!",
    savedToast: "Saved successfully!"
  },

  gu: {
    // Header & Navigation
    shopName: "અંબિકા લેડીઝ ટેલર",
    tagline: "તમારા માપ અને મનપસંદ રંગોની સિલાઈ",
    navDesigns: "ડિઝાઇન્સ",
    navPrices: "કિંમત દર",
    navGuide: "માપ માર્ગદર્શિકા",
    navHowItWorks: "કેવી રીતે કામ થાય છે",
    navOrder: "ઓર્ડર કરો",
    navFitting: "ફિટિંગ બુક કરો",
    navReviews: "ગ્રાહકોના અભિપ્રાય",
    navFaq: "પ્રશ્નોતરી (FAQ)",
    navContact: "સંપર્ક",
    themeToggleAria: "લાઇટ કે ડાર્ક મોડ બદલો",
    langToggleAria: "ભાષા બદલો",
    menuOpenAria: "મેનુ ખોલો",
    menuCloseAria: "મેનુ બંધ કરો",

    // Hero
    heroBadge: "કાંદિવલી વેસ્ટ, મુંબઈ • ૨૫+ વર્ષનો અનુભવ • ૧૦૦% પરફેક્ટ ફિટિંગ ગેરંટી",
    heroTitle: "તમારા માપ અને મનપસંદ રંગોની સિલાઈ.",
    heroSubtitle: "કાંદિવલી વેસ્ટ, મુંબઈમાં સાદું અને ફેન્સી બ્લાઉઝ, એમ્બ્રોઇડરી વર્ક, હાથ વર્ક, કુર્તી, ફેન્સી કુર્તી અને પંજાબી સૂટની સુંદર અને પરફેક્ટ ફિટિંગ સિલાઈ — અમારા અનુભવી માસ્ટર કારીગર દ્વારા પ્રેમપૂર્વક તૈયાર.",
    heroBtnOrder: "વોટ્સએપ પર ઓર્ડર કરો",
    heroBtnDesigns: "ડિઝાઇન્સ જુઓ ↓",
    heroFeature1: "એક જ અનુભવી કારીગર",
    heroFeature1Sub: "દરેક ટાંકામાં અંગત કાળજી",
    heroFeature2: "પરફેક્ટ બોડી ફિટિંગ",
    heroFeature2Sub: "અંદર પૂરતા માર્જિન સાથે સિલાઈ",
    heroFeature3: "ફોટો જોઈને સેમ ડિઝાઇન",
    heroFeature3Sub: "ઇન્સ્ટા કે પિન્ટરેસ્ટનો ફોટો લાવો",

    // Designs Section
    galleryTitle: "અમારી અનોખી ડિઝાઇન્સ",
    gallerySubtitle: "અમારી ૭ ખાસિયતો જુઓ — રોજિંદા બ્લાઉઝ અને કુર્તીથી માંડીને એમ્બ્રોઇડરી વર્ક, હાથ વર્ક અને પંજાબી સૂટ.",
    filterAll: "બધી ડિઝાઇન્સ",
    filterNormalBlouse: "સાદું બ્લાઉઝ",
    filterFancyBlouse: "ફેન્સી બ્લાઉઝ",
    filterEmbroidery: "એમ્બ્રોઇડરી વર્ક",
    filterHandwork: "હાથ વર્ક / હેન્ડવર્ક",
    filterKurtis: "કુર્તી",
    filterFancyKurtis: "ફેન્સી કુર્તી",
    filterPunjabiSuits: "પંજાબી સૂટ",
    btnOrderThis: "આ ડિઝાઇન સીવડાવો",
    btnEnquire: "વોટ્સએપ પર પૂછપરછ કરો",
    lightboxPrev: "પાછલી ડિઝાઇન",
    lightboxNext: "આગલી ડિઝાઇન",
    lightboxClose: "લાઈટબોક્સ બંધ કરો",
    noDesignsFound: "આ કેટેગરીમાં કોઈ ડિઝાઇન મળી નથી.",

    // Prices Section
    pricesTitle: "સ્પષ્ટ અને વ્યાજબી કિંમતો",
    pricesSubtitle: "કોઈ છૂપો ચાર્જ નહીં, ચોખ્ખી અને ટકાઉ સિલાઈ. આખરી કિંમત કાપડ, એમ્બ્રોઇડરી અને વર્કના આધારે નક્કી થશે.",
    priceNoteHeading: "ખાસ નોંધ:",
    priceNoteText: "ઉપર જણાવેલ કિંમતો સાદા અસ્તર સાથેની સિલાઈના અંદાજિત શરૂઆતી દર છે જે એડમિન પોર્ટલમાંથી બદલી શકાય છે. હેવી એમ્બ્રોઇડરી વર્ક, ઝીણવટભર્યું હેન્ડવર્ક, મિરર/મગ્ગમ વર્ક અથવા સ્પેશિયલ હેન્ડમેડ લટકણનો ચાર્જ કાપડ જોયા પછી પારદર્શક રીતે જણાવવામાં આવશે.",
    tableHeadItem: "કેટેગરી",
    tableHeadPrice: "શરૂઆતી કિંમત",
    tableHeadDetails: "વિગત / ખાસિયત",
    tableHeadAction: "પસંદગી",
    btnBookThisPrice: "ઓર્ડર કરો",

    // Measurement Guide
    guideTitle: "માપ લેવાની માર્ગદર્શિકા",
    guideSubtitle: "દુકાને આવ્યા વગર ઘરેથી માપ આપવું છે? નીચે આપેલી સચિત્ર માર્ગદર્શિકા મુજબ માપ લઈ સીધા વોટ્સએપ પર મોકલો.",
    tabBlouse: "બ્લાઉઝનું માપ",
    tabKurtiSuit: "કુર્તી / ફેન્સી કુર્તી / પંજાબી સૂટનું માપ",
    guideNote: "ટીપ: માપ લેવા માટે નરમ મેઝરિંગ ટેપ વાપરો. ટેપને બહુ ઢીલી કે વધુ પડતી ખેંચીને ન પકડો.",
    guideNoteKurti: "ટીપ: કુર્તી અથવા પંજાબી સૂટની પૂરી લંબાઈનું માપ લેતી વખતે સીધા ઊભા રહો.",
    btnSendMeasurements: "મારું માપ વોટ્સએપ પર મોકલો",
    measureSuccessAlert: "માપ ફોર્મેટ થઈ ગયું છે! વોટ્સએપ ખુલી રહ્યું છે...",

    // Measurement Fields
    mBust: "છાતીનું માપ (Bust)",
    mBustHint: "છાતીના સૌથી ઊંચા ભાગ ફરતે ટેપ ફેરવો",
    mWaist: "કમરનું માપ (Waist)",
    mWaistHint: "દૂંટીની બરાબર ઉપર પાતળી કમરનું માપ",
    mHip: "સીટ / હિપનું માપ (Hip)",
    mHipHint: "હિપ્સના સૌથી પહોળા ભાગ પરથી માપ લો",
    mShoulder: "ખભાનું માપ (Shoulder)",
    mShoulderHint: "પાછળથી એક ખભાના છેડાથી બીજા ખભા સુધી",
    mLength: "કુલ લંબાઈ (Length)",
    mLengthHint: "ખભાની ટોચ પરથી ઇચ્છિત લંબાઈ સુધી",
    mSleeve: "સ્લીવ / બાંયની લંબાઈ (Sleeve)",
    mSleeveHint: "ખભાના હાડકાથી ઇચ્છિત લંબાઈ (ટૂંકી/કોણી/આખી)",
    mArmhole: "બગલનું માપ (Armhole)",
    mArmholeHint: "હાથના મૂળ ફરતે આરામદાયક રીતે ટેપ ફેરવો",
    mFrontNeck: "આગળના ગળાની ઊંડાઈ (Front Neck)",
    mFrontNeckHint: "ખભાથી આગળ ઇચ્છિત ગળાના કટ સુધી",
    mBackNeck: "પાછળના ગળાની ઊંડાઈ (Back Neck)",
    mBackNeckHint: "પાછળ ગરદનથી નીચે ઇચ્છિત ડીપ કટ સુધી",
    customerNamePlaceholder: "તમારું નામ (મરજિયાત)",

    // How an Order Works
    stepsTitle: "ઓર્ડર કેવી રીતે થાય છે?",
    stepsSubtitle: "તમારા મનના વિચારથી લઈને તૈયાર પોશાક સુધીના ૪ સરળ અને ભરોસાપાત્ર તબક્કા.",
    step1Num: "૦૧",
    step1Title: "તમારો વિચાર જણાવો",
    step1Desc: "ઇન્સ્ટા કે પિન્ટરેસ્ટનો ફોટો મોકલો, અમારી ગેલેરીમાંથી પસંદ કરો અથવા તમારી જરૂરિયાત સમજાવો.",
    step2Num: "૦૨",
    step2Title: "માપ આપો",
    step2Desc: "કાંદિવલી વેસ્ટ દુકાને રૂબરૂ આવો, તમારું જૂનું ઉત્તમ ફિટિંગ વાળું કપડું મોકલો અથવા અમારી માર્ગદર્શિકા મુજબ માપ આપો.",
    step3Num: "૦૩",
    step3Title: "કટિંગ અને સિલાઈ",
    step3Desc: "અમારા માસ્ટર કારીગર ચોકસાઈથી કટિંગ કરી અંદર પૂરતા માર્જિન સાથે મજબૂત સિલાઈ કરશે.",
    step4Num: "૦૪",
    step4Title: "ટ્રાયલ અને ડિલિવરી",
    step4Desc: "દુકાને આવીને ટ્રાયલ કરો. કોઈપણ નાનો ફેરફાર હોય તો તરત કરી આપવામાં આવશે જેથી તમને પૂરો સંતોષ મળે.",

    // Order Form
    orderTitle: "ઓનલાઇન ઓર્ડર શરૂ કરો",
    orderSubtitle: "નીચે તમારી વિગત ભરો અને અમે તમારા માટે વોટ્સએપ પર મોકલવા માટે તૈયાર મેસેજ બનાવી આપીશું!",
    formName: "પૂરું નામ *",
    formNamePlaceholder: "તમારું નામ લખો (દા.ત. અંજલિ શાહ)",
    formPhone: "વોટ્સએપ મોબાઇલ નંબર *",
    formPhonePlaceholder: "૧૦ અંકનો મોબાઇલ નંબર (દા.ત. 9820921522)",
    formItemType: "શું સીવડાવવું છે? *",
    formItemOptionSelect: "-- કેટેગરી પસંદ કરો --",
    formItemNormalBlouse: "સાદું બ્લાઉઝ (Normal Blouse)",
    formItemFancyBlouse: "ફેન્સી બ્લાઉઝ (Fancy Blouse)",
    formItemEmbroidery: "એમ્બ્રોઇડરી વર્ક (Embroidery Work)",
    formItemHandwork: "હાથ વર્ક / હેન્ડવર્ક (Handwork)",
    formItemKurtis: "કુર્તી (Kurtis)",
    formItemFancyKurtis: "ફેન્સી કુર્તી (Fancy Kurtis)",
    formItemPunjabiSuits: "પંજાબી સૂટ (Punjabi Suits)",
    formItemOther: "અન્ય / એક કરતાં વધુ",
    formDate: "કઈ તારીખ સુધીમાં જોઈએ છે? *",
    formNotes: "ડિઝાઇનનો આઈડિયા, કાપડની વિગત અને ગળાની સ્ટાઇલ",
    formNotesPlaceholder: "કાપડનો પ્રકાર, ગળાની ડિઝાઇન (બોટ નેક, સ્વીટહાર્ટ, ડીપ બેક), સ્લીવની લંબાઈ, એમ્બ્રોઇડરી કે વર્કની વિગત લખો...",
    formPhotoRef: "શું તમારી પાસે ડિઝાઇનનો ફોટો છે?",
    formPhotoRefYes: "હા, સબમિટ કર્યા પછી વોટ્સએપમાં ફોટો જોડી દઈશ",
    formPhotoRefNo: "ના, હું દુકાને આવીશ અથવા વિગત સમજાવીશ",
    btnSubmitOrder: "વોટ્સએપ પર ઓર્ડર મોકલો",
    orderHelpNotice: "સબમિટ કરવાથી તમારા વિગતવાર મેસેજ સાથે સીધું વોટ્સએપ ખુલશે. તમે ફોટો પણ સાથે મોકલી શકશો.",

    // Book a Fitting
    bookingTitle: "રૂબરૂ મુલાકાત / ફિટિંગ બુક કરો",
    bookingSubtitle: "કાંદિવલી વેસ્ટ દુકાને માસ્ટરજી સાથે રૂબરૂ વાતચીત અને માપ માટે તમારો અનુકૂળ સમય બુક કરો.",
    bookDate: "તારીખ પસંદ કરો *",
    bookDateHint: "સોમવાર થી શનિવાર (રવિવારે રજા હોય છે)",
    bookTime: "અનુકૂળ સમય પસંદ કરો *",
    bookTimeOptionSelect: "-- કલાકનો સ્લોટ પસંદ કરો (સવારે ૧૦ થી સાંજે ૭) --",
    bookName: "તમારું નામ *",
    bookNamePlaceholder: "તમારું નામ લખો",
    bookPhone: "મોબાઇલ નંબર *",
    bookPhonePlaceholder: "૧૦ અંકનો નંબર",
    bookPurpose: "મુલાકાતનો હેતુ",
    bookPurposeMeasurements: "નવો ઓર્ડર અને માપ આપવા",
    bookPurposeTrial: "સીવેલા કપડાંની ટ્રાયલ / ફિટિંગ માટે",
    bookPurposeDiscussion: "ફેન્સી બ્લાઉઝ, એમ્બ્રોઇડરી, હાથ વર્ક કે પંજાબી સૂટના ઓર્ડરની ચર્ચા",
    btnSubmitBooking: "વોટ્સએપ પર સ્લોટ બુક કરો",

    // Reviews Section
    reviewsTitle: "ગ્રાહકોનો અતૂટ વિશ્વાસ",
    reviewsSubtitle: "રોજિંદા પહેરવાથી લઈને તહેવાર અને પ્રસંગો સુધી, કાંદિવલી વેસ્ટના ગ્રાહકોનો અતૂટ વિશ્વાસ.",
    ratingSummary: "૩ ગ્રાહક રિવ્યુમાંથી",

    // FAQ Section
    faqTitle: "વારંવાર પૂછાતા પ્રશ્નો (FAQ)",
    faqSubtitle: "સિલાઈનો સમય, ડિઝાઇન, માપ, ફિટિંગ અને પેમેન્ટ સંબંધિત મહત્વપૂર્ણ માહિતી.",

    // Contact Section
    contactTitle: "અમારી મુલાકાત લો અથવા સંપર્ક કરો",
    contactSubtitle: "મથુરાદાસ રોડ, કાંદિવલી વેસ્ટ, મુંબઈમાં સ્થિત. રૂબરૂ પધારો અથવા ફોન કરો!",
    contactAddressLabel: "દુકાનનું સરનામું",
    contactHoursLabel: "સમયપત્રક",
    contactPhoneLabel: "ફોન અને વોટ્સએપ",
    btnCallNow1: "કોલ: +91 98209 21522",
    btnCallNow2: "કોલ: +91 79773 08174",
    btnWhatsAppDirect: "વોટ્સએપ પર વાત કરો",
    btnGetDirections: "દિશા મેળવો (Google Maps)",
    socialFollow: "અમારી નવી ડિઝાઇન્સ ઇન્સ્ટાગ્રામ પર જુઓ:",
    socialInstagramLink: "@ambica_ladies_tailor",

    // Footer
    footerDesc: "કાંદિવલી વેસ્ટ, મુંબઈમાં અનુભવી માસ્ટર કારીગર દ્વારા હાથે સીવેલા ઉત્કૃષ્ટ સ્ત્રી પોશાક — સાદું અને ફેન્સી બ્લાઉઝ, એમ્બ્રોઇડરી વર્ક, હાથ વર્ક, કુર્તી, ફેન્સી કુર્તી અને પંજાબી સૂટ.",
    footerQuickLinks: "ઝડપી નેવિગેશન",
    footerHoursTitle: "દુકાનનો સમય",
    footerCopyright: "© ૨૦૨૬ અંબિકા લેડીઝ ટેલર. સર્વાધિકાર સુરક્ષિત. પ્રેમ અને ચોકસાઈથી સિલાઈ.",
    footerAdminLink: "ટેલર એડમિન પોર્ટલ 🔒",

    // Floating Button
    floatingWhatsAppText: "વોટ્સએપ ચેટ",

    // Validation & Alerts
    errNameRequired: "કૃપા કરીને તમારું નામ દાખલ કરો.",
    errPhoneInvalid: "કૃપા કરીને સાચો ૧૦ અંકનો મોબાઇલ નંબર દાખલ કરો.",
    errDatePast: "પસંદ કરેલી તારીખ વીતી ગયેલી ન હોવી જોઈએ.",
    errDateSunday: "રવિવારે અમારી દુકાન બંધ હોય છે. કૃપા કરીને સોમવાર થી શનિવારની તારીખ પસંદ કરો.",
    errItemRequired: "કૃપા કરીને કેટેગરી પસંદ કરો.",
    errSlotRequired: "કૃપા કરીને સમયનો સ્લોટ પસંદ કરો.",
    copiedToast: "ક્લિપબોર્ડ પર કોપી થઈ ગયું!",
    savedToast: "સફળતાપૂર્વક સેવ થઈ ગયું!"
  }
};

// Storage helper functions
function getStoredDesigns() {
  try {
    const raw = localStorage.getItem(CONFIG.STORAGE_KEY_DESIGNS);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch (e) {
    console.warn("Could not read stored designs:", e);
  }
  return INITIAL_DESIGNS;
}

function saveStoredDesigns(designs) {
  try {
    localStorage.setItem(CONFIG.STORAGE_KEY_DESIGNS, JSON.stringify(designs));
    return true;
  } catch (e) {
    console.error("Could not save designs to localStorage:", e);
    return false;
  }
}

function getStoredPrices() {
  try {
    const raw = localStorage.getItem(CONFIG.STORAGE_KEY_PRICES);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch (e) {
    console.warn("Could not read stored prices:", e);
  }
  return INITIAL_PRICES;
}

function saveStoredPrices(prices) {
  try {
    localStorage.setItem(CONFIG.STORAGE_KEY_PRICES, JSON.stringify(prices));
    return true;
  } catch (e) {
    console.error("Could not save prices to localStorage:", e);
    return false;
  }
}

function getSavedLanguage() {
  return localStorage.getItem(CONFIG.STORAGE_KEY_LANG) || "en";
}

function saveLanguage(lang) {
  localStorage.setItem(CONFIG.STORAGE_KEY_LANG, lang);
}

function getSavedTheme() {
  return localStorage.getItem(CONFIG.STORAGE_KEY_THEME) || "light";
}

function saveTheme(theme) {
  localStorage.setItem(CONFIG.STORAGE_KEY_THEME, theme);
}
