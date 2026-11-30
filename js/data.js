/**
 * ============================================================================
 * THE WOK — CHINESE KITCHEN BY THE SEA · SINGLE SOURCE OF TRUTH (js/data.js)
 * ============================================================================
 * HOW TO EDIT THIS FILE:
 * 1. DISHES & PRICES (`dishes`):
 *    Every dish lives once in `WOK_DATA.dishes` keyed by its unique `id`.
 *    Changing a `price`, `name`, `shortDesc`, `allergens`, or `veg` flag here
 *    automatically updates:
 *      - The Hero rotating table (Section 08)
 *      - "Set your own table" menu & live pre-order ticket (Section 09)
 *      - The 3D Menu Book & accessible menu list (Section 14)
 *      - The Booking pre-order summary & total (Section 18)
 *
 * 2. OPENING HOURS & TIMEZONE (`restaurant.timezone`, `openingHours`, `specialClosures`):
 *    Opening status & booking date chips evaluate against `restaurant.timezone`.
 *    Add YYYY-MM-DD entries to `specialClosures` for holidays or private buyouts.
 *
 * 3. BOOKING BACKEND (`bookingConfig.endpointUrl`):
 *    Set `endpointUrl` to your reservation API endpoint in production. When
 *    `null`, the form operates explicitly in Demo Preview Mode.
 * ============================================================================
 */

const dishes = {
  xlb: {
    id: 'xlb',
    name: 'Truffle Xiao Long Bao',
    titleLines: ['TRUFFLE XIAO', 'LONG BAO'],
    chapterId: 'dim-sum',
    chapterLabel: 'DIM SUM',
    tableCategory: 'to-start',
    price: 595,
    veg: false,
    heat: 0,
    shortDesc: 'Six hand-pleated soup dumplings with shaved black truffle and aged ginger vinegar.',
    menuDesc: 'Soup dumplings, black truffle, ginger vinegar',
    imgSmall: 'assets/dishes/xlb-480.webp',
    imgLarge: 'assets/dishes/xlb-1024.webp',
    props: ['ginger', 'spring-onion', 'bok-choy', 'garlic', 'lime'],
    tastingNotes: ['18-pleat wrapper', 'Black truffle', 'Pork & bone broth', 'Ginger vinegar'],
    allergens: ['Gluten (Wheat)', 'Soy', 'Sesame']
  },
  wontons: {
    id: 'wontons',
    name: 'Red Oil Wontons',
    titleLines: ['RED OIL', 'WONTONS'],
    chapterId: 'dim-sum',
    chapterLabel: 'DIM SUM',
    tableCategory: 'to-start',
    price: 475,
    veg: false,
    heat: 2,
    shortDesc: 'Silky pork wontons in glossy Sichuan chilli oil, black vinegar, crushed peanuts and sesame.',
    menuDesc: 'Pork & chive, Sichuan chilli oil, black vinegar',
    imgSmall: 'assets/dishes/wontons-480.webp',
    imgLarge: 'assets/dishes/wontons-1024.webp',
    props: ['dried-chilli', 'sichuan-pepper', 'garlic', 'spring-onion', 'fresh-chilli'],
    tastingNotes: ['Hand-folded wonton', 'House chilli oil', 'Chinkiang vinegar', 'Roasted peanuts'],
    allergens: ['Gluten (Wheat)', 'Peanuts', 'Sesame', 'Soy']
  },
  kungpao: {
    id: 'kungpao',
    name: 'Kung Pao Prawns',
    titleLines: ['KUNG PAO', 'PRAWNS'],
    chapterId: 'from-wok',
    chapterLabel: 'FROM THE WOK',
    tableCategory: 'from-wok',
    price: 895,
    veg: false,
    heat: 2,
    shortDesc: 'Tiger prawns tossed at full flame with dried chillies, cashews and numbing Sichuan pepper.',
    menuDesc: 'Wild tiger prawns, roasted cashews, Sichuan peppercorn',
    imgSmall: 'assets/dishes/kungpao-480.webp',
    imgLarge: 'assets/dishes/kungpao-1024.webp',
    props: ['dried-chilli', 'fresh-chilli', 'cashews', 'sichuan-pepper', 'spring-onion'],
    tastingNotes: ['400°C wok hei', 'Roasted cashews', 'Facing-heaven chilli', 'Red Sichuan pepper'],
    allergens: ['Shellfish (Prawns)', 'Tree Nuts (Cashews)', 'Soy']
  },
  greens: {
    id: 'greens',
    name: 'Charred Pak Choi',
    titleLines: ['CHARRED', 'PAK CHOI'],
    chapterId: 'from-wok',
    chapterLabel: 'FROM THE WOK',
    tableCategory: 'from-wok',
    price: 445,
    veg: true,
    heat: 1,
    shortDesc: 'Fire-tossed baby pak choi with wok-charred edges, crisp golden garlic and whole dried chillies.',
    menuDesc: 'Wok-blistered greens, crisp garlic, dried red chilli',
    imgSmall: 'assets/dishes/greens-480.webp',
    imgLarge: 'assets/dishes/greens-1024.webp',
    props: ['bok-choy', 'garlic', 'dried-chilli', 'ginger', 'coriander'],
    tastingNotes: ['High-flame blister', 'Crispy fried garlic', 'Light soy glaze', 'Smoked chilli'],
    allergens: ['Soy', 'Sesame']
  },
  duck: {
    id: 'duck',
    name: 'Cantonese Roast Duck',
    titleLines: ['CANTONESE', 'ROAST DUCK'],
    chapterId: 'roast',
    chapterLabel: 'ROAST',
    tableCategory: 'from-roast',
    price: 1395,
    veg: false,
    heat: 0,
    shortDesc: 'Crisp mahogany-lacquered duck fanned with house plum sauce, cucumber and scallion batons.',
    menuDesc: 'Five-spice lacquered skin, salted plum sauce, pancakes',
    imgSmall: 'assets/dishes/duck-480.webp',
    imgLarge: 'assets/dishes/duck-1024.webp',
    props: ['star-anise', 'spring-onion', 'ginger', 'lime', 'coriander'],
    tastingNotes: ['48-hr air dried', 'Maltose & star anise', 'House plum reduction', 'Cucumber batons'],
    allergens: ['Gluten (Wheat)', 'Soy', 'Sesame']
  },
  dandan: {
    id: 'dandan',
    name: 'Dan Dan Noodles',
    titleLines: ['DAN DAN', 'NOODLES'],
    chapterId: 'noodles-rice',
    chapterLabel: 'NOODLES & RICE',
    tableCategory: 'noodles-rice',
    price: 545,
    veg: false,
    heat: 2,
    shortDesc: 'Hand-pulled wheat noodles in toasted sesame-chilli broth with crispy minced chicken and peanuts.',
    menuDesc: 'Sesame paste, chilli oil, crispy chicken mince, bok choy',
    imgSmall: 'assets/dishes/dandan-480.webp',
    imgLarge: 'assets/dishes/dandan-1024.webp',
    props: ['sichuan-pepper', 'dried-chilli', 'bok-choy', 'spring-onion', 'garlic'],
    tastingNotes: ['Toasted sesame tahini', 'Yibin ya cai', 'Crispy spiced mince', 'Blanched bok choy'],
    allergens: ['Gluten (Wheat)', 'Peanuts', 'Sesame', 'Soy']
  },
  friedrice: {
    id: 'friedrice',
    name: 'Prawn XO Fried Rice',
    titleLines: ['PRAWN XO', 'FRIED RICE'],
    chapterId: 'noodles-rice',
    chapterLabel: 'NOODLES & RICE',
    tableCategory: 'noodles-rice',
    price: 695,
    veg: false,
    heat: 1,
    shortDesc: 'Smoky jasmine grains tossed with seared coastal prawns, golden egg ribbons and house XO sauce.',
    menuDesc: 'Aged jasmine rice, tiger prawns, golden egg, house XO',
    imgSmall: 'assets/dishes/friedrice-480.webp',
    imgLarge: 'assets/dishes/friedrice-1024.webp',
    props: ['spring-onion', 'garlic', 'fresh-chilli', 'ginger', 'lime'],
    tastingNotes: ['Cast-iron wok sear', 'Dried scallop XO', 'Coastal tiger prawns', 'Scallion aromatics'],
    allergens: ['Shellfish', 'Egg', 'Soy']
  },
  mango: {
    id: 'mango',
    name: 'Mango Pomelo Sago',
    titleLines: ['MANGO', 'POMELO SAGO'],
    chapterId: 'bar-tea',
    chapterLabel: 'SOMETHING SWEET',
    tableCategory: 'sweet',
    price: 395,
    veg: true,
    heat: 0,
    shortDesc: 'Chilled Alphonso mango cream studded with translucent sago pearls, ruby pomelo and fresh mint.',
    menuDesc: 'Alphonso purée, coconut cream, ruby pomelo, pearl sago',
    imgSmall: 'assets/dishes/mango-480.webp',
    imgLarge: 'assets/dishes/mango-1024.webp',
    props: ['mango', 'lychee', 'mint', 'lime', 'star-anise'],
    tastingNotes: ['Ratnagiri Alphonso', 'Ruby pomelo sacs', 'Chilled coconut milk', 'Garden mint'],
    allergens: ['Dairy-free · Vegan-friendly']
  },
  hargow: {
    id: 'hargow',
    name: 'Crystal Prawn Har Gow',
    titleLines: ['CRYSTAL', 'HAR GOW'],
    chapterId: 'dim-sum',
    chapterLabel: 'DIM SUM',
    tableCategory: 'to-start',
    price: 495,
    veg: false,
    heat: 0,
    shortDesc: 'Translucent crystal-skin dumplings filled with whole wild prawn and crisp bamboo shoot.',
    menuDesc: 'Translucent wheat-starch skin, bamboo shoot',
    imgSmall: 'assets/dishes/xlb-480.webp',
    imgLarge: 'assets/dishes/xlb-1024.webp',
    props: ['ginger', 'lime', 'spring-onion'],
    tastingNotes: ['Wheat-starch pleats', 'Wild prawn', 'Bamboo shoot'],
    allergens: ['Shellfish', 'Sesame']
  },
  springrolls: {
    id: 'springrolls',
    name: 'Crispy Spring Rolls',
    titleLines: ['CRISPY', 'SPRING ROLLS'],
    chapterId: 'dim-sum',
    chapterLabel: 'DIM SUM',
    tableCategory: 'to-start',
    price: 345,
    veg: true,
    heat: 0,
    shortDesc: 'Golden rolls of shaved cabbage, wood-ear mushroom and glass noodles with sweet chilli dip.',
    menuDesc: 'Shaved cabbage, shiitake, glass noodles, plum chilli dip',
    imgSmall: 'assets/dishes/wontons-480.webp',
    imgLarge: 'assets/dishes/wontons-1024.webp',
    props: ['fresh-chilli', 'coriander', 'garlic'],
    tastingNotes: ['Shatter-crisp pastry', 'Shiitake & glass noodle', 'Plum dip'],
    allergens: ['Gluten (Wheat)', 'Soy']
  },
  potstickers: {
    id: 'potstickers',
    name: 'Golden Pot Stickers',
    titleLines: ['GOLDEN', 'POT STICKERS'],
    chapterId: 'dim-sum',
    chapterLabel: 'DIM SUM',
    tableCategory: 'to-start',
    price: 445,
    veg: false,
    heat: 0,
    shortDesc: 'Pan-crisped chicken & water-chestnut dumplings with a delicate lacy skirt and soy dip.',
    menuDesc: 'Pan-crisped, lacy base, sesame soy dip',
    imgSmall: 'assets/dishes/wontons-480.webp',
    imgLarge: 'assets/dishes/wontons-1024.webp',
    props: ['spring-onion', 'garlic', 'ginger'],
    tastingNotes: ['Crisp skirt base', 'Juicy filling', 'Sesame-soy dip'],
    allergens: ['Gluten (Wheat)', 'Soy', 'Sesame']
  },
  jadedumplings: {
    id: 'jadedumplings',
    name: 'Jade Spinach Dumplings',
    titleLines: ['JADE SPINACH', 'DUMPLINGS'],
    chapterId: 'dim-sum',
    chapterLabel: 'DIM SUM',
    tableCategory: 'to-start',
    price: 425,
    veg: true,
    heat: 0,
    shortDesc: 'Emerald spinach wrappers steamed with crunchy water chestnut, shiitake and truffle oil.',
    menuDesc: 'Water chestnut, shiitake, glass noodle',
    imgSmall: 'assets/dishes/xlb-480.webp',
    imgLarge: 'assets/dishes/xlb-1024.webp',
    props: ['bok-choy', 'coriander', 'ginger'],
    tastingNotes: ['Spinach skin', 'Crunchy water chestnut', 'Shiitake aroma'],
    allergens: ['Gluten (Wheat)', 'Sesame']
  },
  peppercrab: {
    id: 'peppercrab',
    name: 'Black Pepper Mud Crab',
    titleLines: ['BLACK PEPPER', 'MUD CRAB'],
    chapterId: 'from-wok',
    chapterLabel: 'FROM THE WOK',
    tableCategory: 'from-wok',
    price: 1295,
    veg: false,
    heat: 2,
    shortDesc: 'Coastal mud crab claws wok-glaze tossed in crushed Sarawak black pepper and curry leaf butter.',
    menuDesc: 'Sarawak black peppercorn, shallots, curry leaf butter',
    imgSmall: 'assets/dishes/kungpao-480.webp',
    imgLarge: 'assets/dishes/kungpao-1024.webp',
    props: ['sichuan-pepper', 'garlic', 'fresh-chilli'],
    tastingNotes: ['Coastal mud crab', 'Cracked black pepper', 'Fragrant shallots'],
    allergens: ['Shellfish (Crab)', 'Dairy (Butter)', 'Soy']
  },
  mapotofu: {
    id: 'mapotofu',
    name: 'Silken Mapo Tofu',
    titleLines: ['SILKEN', 'MAPO TOFU'],
    chapterId: 'from-wok',
    chapterLabel: 'FROM THE WOK',
    tableCategory: 'from-wok',
    price: 525,
    veg: true,
    heat: 3,
    shortDesc: 'Custard-soft tofu simmered in fermented Pixian broad-bean paste, shiitake ragu and green peppercorn.',
    menuDesc: 'Pixian doubanjiang, braised shiitake, numbing oil',
    imgSmall: 'assets/dishes/greens-480.webp',
    imgLarge: 'assets/dishes/greens-1024.webp',
    props: ['dried-chilli', 'sichuan-pepper', 'spring-onion'],
    tastingNotes: ['Pixian bean paste', 'Silken tofu', 'Green Sichuan pepper'],
    allergens: ['Soy', 'Sesame']
  },
  lotusstem: {
    id: 'lotusstem',
    name: 'Smoky Chilli Lotus Stem',
    titleLines: ['SMOKY CHILLI', 'LOTUS STEM'],
    chapterId: 'from-wok',
    chapterLabel: 'FROM THE WOK',
    tableCategory: 'from-wok',
    price: 465,
    veg: true,
    heat: 2,
    shortDesc: 'Crisp honey-chilli lotus chips blistered in the wok with roasted sesame and spring onions.',
    menuDesc: 'Crisp lotus root, roasted sesame, spiced honey glaze',
    imgSmall: 'assets/dishes/greens-480.webp',
    imgLarge: 'assets/dishes/greens-1024.webp',
    props: ['dried-chilli', 'cashews', 'spring-onion'],
    tastingNotes: ['Crisp crunch', 'Sweet heat glaze', 'Toasted sesame'],
    allergens: ['Sesame', 'Soy']
  },
  charsiu: {
    id: 'charsiu',
    name: 'Honey Char Siu Belly',
    titleLines: ['HONEY', 'CHAR SIU'],
    chapterId: 'roast',
    chapterLabel: 'ROAST',
    tableCategory: 'from-roast',
    price: 845,
    veg: false,
    heat: 0,
    shortDesc: 'Slow-roasted pork belly lacquered in wildflower honey, red fermented bean curd and rose wine.',
    menuDesc: 'Wildflower honey glaze, pickled mustard greens',
    imgSmall: 'assets/dishes/duck-480.webp',
    imgLarge: 'assets/dishes/duck-1024.webp',
    props: ['star-anise', 'garlic', 'ginger'],
    tastingNotes: ['Caramelized char', 'Rose wine marinade', 'Pickled mustard'],
    allergens: ['Soy', 'Gluten (Wheat)']
  },
  crispychicken: {
    id: 'crispychicken',
    name: 'Five-Spice Crispy Chicken',
    titleLines: ['FIVE-SPICE', 'CHICKEN'],
    chapterId: 'roast',
    chapterLabel: 'ROAST',
    tableCategory: 'from-roast',
    price: 745,
    veg: false,
    heat: 1,
    shortDesc: 'Air-dried coastal free-range chicken flash-basted until glass-crisp with Sichuan pepper salt.',
    menuDesc: 'Glass-crisp skin, Sichuan pepper salt, lime wedge',
    imgSmall: 'assets/dishes/duck-480.webp',
    imgLarge: 'assets/dishes/duck-1024.webp',
    props: ['star-anise', 'sichuan-pepper', 'lime'],
    tastingNotes: ['Glass-crisp skin', 'Five-spice brine', 'Pepper salt'],
    allergens: ['Soy']
  },
  smokedeggplant: {
    id: 'smokedeggplant',
    name: 'Tea-Smoked Aubergine',
    titleLines: ['TEA-SMOKED', 'AUBERGINE'],
    chapterId: 'roast',
    chapterLabel: 'ROAST',
    tableCategory: 'from-roast',
    price: 495,
    veg: true,
    heat: 1,
    shortDesc: 'Char-roasted baby aubergine lacquered with white miso, black vinegar and smoked oolong leaves.',
    menuDesc: 'Oolong smoke, caramelized miso glaze, crisp shallots',
    imgSmall: 'assets/dishes/greens-480.webp',
    imgLarge: 'assets/dishes/greens-1024.webp',
    props: ['garlic', 'coriander', 'dried-chilli'],
    tastingNotes: ['Oolong tea smoke', 'Umami miso glaze', 'Crisp shallots'],
    allergens: ['Soy', 'Sesame']
  },
  biangbiang: {
    id: 'biangbiang',
    name: 'Biang Biang Chilli Noodles',
    titleLines: ['BIANG BIANG', 'NOODLES'],
    chapterId: 'noodles-rice',
    chapterLabel: 'NOODLES & RICE',
    tableCategory: 'noodles-rice',
    price: 495,
    veg: true,
    heat: 2,
    shortDesc: 'Wide hand-ripped belt noodles seared tableside with hot sizzling garlic-chilli oil and chive.',
    menuDesc: 'Hand-ripped belt noodles, sizzling chilli oil, black vinegar',
    imgSmall: 'assets/dishes/dandan-480.webp',
    imgLarge: 'assets/dishes/dandan-1024.webp',
    props: ['garlic', 'dried-chilli', 'spring-onion'],
    tastingNotes: ['Hand-ripped ribbon', 'Hot oil sizzle', 'Aged black vinegar'],
    allergens: ['Gluten (Wheat)', 'Soy', 'Sesame']
  },
  claypotrice: {
    id: 'claypotrice',
    name: 'Claypot Mushroom Rice',
    titleLines: ['CLAYPOT', 'MUSHROOM RICE'],
    chapterId: 'noodles-rice',
    chapterLabel: 'NOODLES & RICE',
    tableCategory: 'noodles-rice',
    price: 585,
    veg: true,
    heat: 0,
    shortDesc: 'Crisp-bottomed claypot jasmine rice crowned with shiitake, morels, black truffle soy and choy sum.',
    menuDesc: 'Crispy rice crust, wild mushrooms, aged soy',
    imgSmall: 'assets/dishes/friedrice-480.webp',
    imgLarge: 'assets/dishes/friedrice-1024.webp',
    props: ['bok-choy', 'garlic', 'ginger'],
    tastingNotes: ['Golden crust', 'Morel & shiitake', 'Sweet dark soy'],
    allergens: ['Soy', 'Sesame']
  },
  sesametart: {
    id: 'sesametart',
    name: 'Black Sesame Tart',
    titleLines: ['BLACK SESAME', 'TART'],
    chapterId: 'bar-tea',
    chapterLabel: 'SOMETHING SWEET',
    tableCategory: 'sweet',
    price: 425,
    veg: true,
    heat: 0,
    shortDesc: 'Warm roasted black sesame custard inside cacao shortcrust with sea-salt vanilla cream.',
    menuDesc: 'Toasted black sesame, cacao crust, sea-salt cream',
    imgSmall: 'assets/dishes/mango-480.webp',
    imgLarge: 'assets/dishes/mango-1024.webp',
    props: ['star-anise', 'mint', 'lychee'],
    tastingNotes: ['Nutty roasted sesame', 'Cacao shell', 'Flaky sea salt'],
    allergens: ['Sesame', 'Gluten (Wheat)', 'Dairy', 'Egg']
  },
  oolongbrulee: {
    id: 'oolongbrulee',
    name: 'Oolong Crème Brûlée',
    titleLines: ['OOLONG', 'BRÛLÉE'],
    chapterId: 'bar-tea',
    chapterLabel: 'SOMETHING SWEET',
    tableCategory: 'sweet',
    price: 415,
    veg: true,
    heat: 0,
    shortDesc: 'Silky custard steeped in roasted Tieguanyin oolong with caramelized palm sugar and lychee.',
    menuDesc: 'Tieguanyin oolong infusion, palm sugar snap, fresh lychee',
    imgSmall: 'assets/dishes/mango-480.webp',
    imgLarge: 'assets/dishes/mango-1024.webp',
    props: ['lychee', 'mint', 'mango'],
    tastingNotes: ['Roasted Tieguanyin', 'Palm sugar crust', 'Chilled lychee'],
    allergens: ['Dairy', 'Egg']
  }
};

export const WOK_DATA = {
  restaurant: {
    name: 'The Wok',
    fullName: 'The Wok – Chinese Kitchen by the Sea',
    subtitle: 'Chinese Kitchen by the Sea',
    credo: 'FIRE. FLAVOUR. THE SEA.',
    closingNote: 'GOOD FOOD. GREAT COMPANY. UNFORGETTABLE NIGHTS.',
    tableRingText: 'FIRE & SMOKE · THE SEA · ',
    currency: '₹',
    timezone: 'Asia/Kolkata',
    isSampleVenueInfo: true,
    address: 'Sample Location · Coastal Shorewalk Promenade (Update before launch)',
    directionsLabel: 'Directions available after venue verification',
    phone: 'Owner contact required before launch',
    email: 'reservations@thewok-demo.example',
    socialLabel: 'Social channels configured on launch',
    specialClosures: {},
    openingHours: {
      0: { day: 'Sunday', short: 'SUN', open: '12:00', close: '23:30', closed: false, slots: ['12:30', '14:00', '18:00', '19:30', '21:00', '22:15'] },
      1: { day: 'Monday', short: 'MON', open: null, close: null, closed: true, slots: [] },
      2: { day: 'Tuesday', short: 'TUE', open: '17:30', close: '23:30', closed: false, slots: ['17:45', '18:30', '19:30', '20:30', '21:30', '22:15'] },
      3: { day: 'Wednesday', short: 'WED', open: '17:30', close: '23:30', closed: false, slots: ['17:45', '18:30', '19:30', '20:30', '21:30', '22:15'] },
      4: { day: 'Thursday', short: 'THU', open: '17:30', close: '23:30', closed: false, slots: ['17:45', '18:30', '19:30', '20:30', '21:30', '22:15'] },
      5: { day: 'Friday', short: 'FRI', open: '12:00', close: '23:30', closed: false, slots: ['12:30', '18:00', '19:30', '20:30', '21:30', '22:30'] },
      6: { day: 'Saturday', short: 'SAT', open: '12:00', close: '23:30', closed: false, slots: ['12:30', '14:00', '18:00', '19:30', '21:00', '22:30'] }
    },
    footerHoursSummary: [
      { days: 'Tue – Thu', time: '5:30 PM – 11:30 PM' },
      { days: 'Fri – Sun', time: '12:00 PM – 11:30 PM' },
      { days: 'Monday', time: 'Closed (Kitchen Prep)' }
    ]
  },

  bookingConfig: {
    endpointUrl: null,
    demoMode: true,
    maxGuests: 20,
    advanceDays: 10
  },

  ticker: [
    'Sunset tables open from 5:45 PM',
    'Private beach cabanas for celebrations',
    'Tea pairing menu now pouring',
    'Live wok station every evening',
    'Dim sum brunch · Saturday & Sunday'
  ],

  dishes,

  signatureDishIds: [
    'xlb',
    'wontons',
    'kungpao',
    'greens',
    'duck',
    'dandan',
    'friedrice',
    'mango'
  ],

  propSprites: {
    'dried-chilli': { label: 'Dried Sichuan Chilli', src: 'assets/dishes/prop-dried-chilli.webp' },
    'fresh-chilli': { label: 'Fresh Red Chilli', src: 'assets/dishes/prop-fresh-chilli.webp' },
    'star-anise': { label: 'Whole Star Anise', src: 'assets/dishes/prop-star-anise.webp' },
    'garlic': { label: 'Roasted Garlic', src: 'assets/dishes/prop-garlic.webp' },
    'lime': { label: 'Coastal Lime', src: 'assets/dishes/prop-lime.webp' },
    'ginger': { label: 'Young Ginger', src: 'assets/dishes/prop-ginger.webp' },
    'spring-onion': { label: 'Spring Onion', src: 'assets/dishes/prop-spring-onion.webp' },
    'coriander': { label: 'Fresh Coriander', src: 'assets/dishes/prop-coriander.webp' },
    'bok-choy': { label: 'Baby Pak Choi', src: 'assets/dishes/prop-bok-choy.webp' },
    'sichuan-pepper': { label: 'Sichuan Peppercorn', src: 'assets/dishes/prop-sichuan-pepper.webp' },
    'cashews': { label: 'Roasted Cashews', src: 'assets/dishes/prop-cashews.webp' },
    'lychee': { label: 'Peeled Lychee', src: 'assets/dishes/prop-lychee.webp' },
    'mint': { label: 'Garden Mint', src: 'assets/dishes/prop-mint.webp' },
    'mango': { label: 'Alphonso Mango', src: 'assets/dishes/prop-mango.webp' }
  },

  tableCategories: [
    { id: 'to-start', label: 'To start', dishIds: ['xlb', 'wontons', 'springrolls', 'hargow', 'potstickers', 'jadedumplings'] },
    { id: 'from-wok', label: 'From the wok', dishIds: ['kungpao', 'greens', 'peppercrab', 'mapotofu', 'lotusstem'] },
    { id: 'from-roast', label: 'From the roast', dishIds: ['duck', 'charsiu', 'crispychicken', 'smokedeggplant'] },
    { id: 'noodles-rice', label: 'Noodles & rice', dishIds: ['dandan', 'friedrice', 'biangbiang', 'claypotrice'] },
    { id: 'sweet', label: 'Something sweet', dishIds: ['mango', 'sesametart', 'oolongbrulee'] }
  ],

  kitchenVideo: {
    poster: 'assets/video/wok-line-poster.webp',
    srcDesktop: 'assets/video/wok-line.mp4',
    srcMobile: 'assets/video/wok-line-540p.mp4'
  },

  combos: [
    {
      id: 'dimsum-box',
      tag: "CHEF'S PICK",
      category: 'STEAMER',
      metaPill: 'SERVES 2',
      title: 'DIM SUM PARTY BOX',
      subline: '4 dim sum plates · curated sharing set',
      price: 1690,
      img: 'assets/img/combo-dimsum.webp',
      dishIds: ['xlb', 'hargow', 'wontons', 'springrolls']
    },
    {
      id: 'roast-feast',
      tag: 'SIGNATURE',
      category: 'ROAST',
      metaPill: 'SERVES 2',
      title: 'ROAST DUCK FEAST',
      subline: 'Cantonese duck · XO fried rice · wok greens',
      price: 2290,
      img: 'assets/img/combo-duck.webp',
      dishIds: ['duck', 'friedrice', 'greens']
    },
    {
      id: 'wok-spritz',
      tag: 'DATE NIGHT',
      category: 'WOK',
      metaPill: 'SERVES 2',
      title: 'WOK & SPRITZ FOR TWO',
      subline: 'Kung Pao prawns · charred greens · dan dan',
      price: 1650,
      img: 'assets/img/combo-wok.webp',
      dishIds: ['kungpao', 'greens', 'dandan']
    },
    {
      id: 'sunset-six',
      tag: 'GROUP',
      category: 'SHARING',
      metaPill: 'SERVES 6',
      title: 'SUNSET TABLE FOR SIX',
      subline: 'XLB · roast duck · prawns · greens · rice · sago',
      price: 3990,
      img: 'assets/img/combo-group.webp',
      dishIds: ['xlb', 'duck', 'kungpao', 'greens', 'friedrice', 'mango']
    }
  ],

  diningStrips: [
    { id: 'roast-duck', label: 'ROAST DUCK', displayTitle: 'Roast Duck', kicker: 'THE WOK', caption: '48-hour air-dried duck glazed in maltose and star anise.', img: 'assets/img/strip-duck.webp' },
    { id: 'dim-sum', label: 'DIM SUM', displayTitle: 'Dim Sum', kicker: 'THE WOK', caption: 'Hand-pleated baskets steamed live to order every morning.', img: 'assets/img/strip-dimsum.webp', defaultOpen: true },
    { id: 'wok-station', label: 'WOK STATION', displayTitle: 'Wok Station', kicker: 'THE WOK', caption: 'Cast-iron kettles roaring at 400°C for authentic wok hei.', img: 'assets/img/strip-wok.webp' },
    { id: 'noodles', label: 'HAND-PULLED', displayTitle: 'Hand-Pulled', kicker: 'THE WOK', caption: 'Fresh alkaline wheat noodles stretched and tossed to order.', img: 'assets/img/strip-noodles.webp' },
    { id: 'oolong', label: 'OOLONG SERVICE', displayTitle: 'Oolong Service', kicker: 'THE WOK', caption: 'High-mountain Taiwanese oolongs brewed gongfu style.', img: 'assets/img/strip-tea.webp' },
    { id: 'pantry', label: 'SICHUAN PANTRY', displayTitle: 'Sichuan Pantry', kicker: 'THE WOK', caption: 'House-fermented chilli oils, aged black vinegar and peppercorns.', img: 'assets/img/strip-pantry.webp' },
    { id: 'dumpling-bar', label: 'DUMPLING BAR', displayTitle: 'Dumpling Bar', kicker: 'THE WOK', caption: 'Six front-row marble seats facing the bamboo steamers.', img: 'assets/img/strip-dumplingbar.webp' },
    { id: 'the-bar', label: 'THE BAR', displayTitle: 'The Bar', kicker: 'THE WOK', caption: 'Botanical baijiu cocktails, yuzu highballs and sunset pours.', img: 'assets/img/strip-bar.webp' },
    { id: 'long-tables', label: 'LONG TABLES', displayTitle: 'Long Tables', kicker: 'THE WOK', caption: 'Seaside communal feasts built for lazy sunset sharing.', img: 'assets/img/strip-tables.webp' }
  ],

  jellyRibbonText: 'NEGRONI  ◆  LYCHEE SPRITZ  ◆  CHAMPAGNE NIGHTS  ◆  SUNSET SESSIONS  ◆  NEON FRIDAYS  ◆  SICHUAN RITA  ◆  YUZU SUNSET  ◆  ',
  cocktails: [
    { num: '01', id: 'sichuan-rita', name: 'SICHUAN RITA', price: 745, desc: 'Blood orange, blanco tequila, Sichuan chilli salt rim.', img: 'assets/img/cocktail-01.webp' },
    { num: '02', id: 'neon-sour', name: 'NEON SOUR', price: 695, desc: 'Hibiscus botanical gin, calamansi lime, aromatic bitters.', img: 'assets/img/cocktail-02.webp' },
    { num: '03', id: 'jasmine-negroni', name: 'JASMINE NEGRONI', price: 795, desc: 'Cold-steeped jasmine gin, bitter rosso, aged vermouth.', img: 'assets/img/cocktail-03.webp' },
    { num: '04', id: 'oolong-fashioned', name: 'OOLONG FASHIONED', price: 845, desc: 'Roasted Wuyi oolong bourbon, palm sugar, star anise smoke.', img: 'assets/img/cocktail-04.webp' },
    { num: '05', id: 'yuzu-sunset', name: 'YUZU SUNSET', price: 725, desc: 'Japanese yuzu cordial, passionfruit, coastal spiced rum.', img: 'assets/img/cocktail-05.webp' },
    { num: '06', id: 'lychee-spritz', name: 'LYCHEE SPRITZ', price: 675, desc: 'Pressed lychee, dry coastal sparkling, elderflower mist.', img: 'assets/img/cocktail-06.webp' },
    { num: '07', id: 'pandan-fizz', name: 'PANDAN SMOKE FIZZ', price: 765, desc: 'Charred pandan leaf vodka, green cardamom, yuzu soda.', img: 'assets/img/cocktail-07.webp' },
    { num: '08', id: 'midnight-baijiu', name: 'MIDNIGHT BAIJIU', price: 825, desc: 'Single-origin espresso, aged baijiu, black sesame caramel.', img: 'assets/img/cocktail-08.webp' }
  ],

  offers: [
    {
      id: 'brunch',
      eyebrow: 'Hand-folded',
      titleMain: 'DIM SUM',
      titleSub: 'BRUNCH FEAST',
      schedule: 'Saturday & Sunday · 12:00 – 15:30',
      stampTop: 'SAMPLE',
      stampHighlight: 'BRUNCH',
      stampLeft: '',
      stampBottom: 'MENU',
      ctaText: 'EXPLORE DIM SUM',
      ctaAction: '#table-builder',
      noteTop: 'WEEKEND',
      noteBottom: 'Sample seasonal preview',
      dishImg: 'assets/dishes/xlb-480.webp',
      dishAlt: 'Bamboo steamer of truffle xiao long bao',
      props: ['ginger', 'garlic', 'bok-choy', 'spring-onion', 'lime']
    },
    {
      id: 'happy-hour',
      eyebrow: 'Golden hour by the tide',
      titleMain: 'SUNSET',
      titleSub: 'APÉRITIF HOUR',
      schedule: 'Tue – Fri · 5:45 – 7:30 PM',
      stampTop: 'SAMPLE',
      stampHighlight: 'BAR',
      stampLeft: '',
      stampBottom: 'PAIRING',
      ctaText: 'BOOK SUNSET',
      ctaAction: '#booking',
      noteTop: 'COASTAL',
      noteBottom: 'Sunset deck & bar',
      dishImg: 'assets/dishes/wontons-480.webp',
      dishAlt: 'Red oil Sichuan wontons',
      props: ['dried-chilli', 'sichuan-pepper', 'lime', 'spring-onion', 'fresh-chilli']
    },
    {
      id: 'wok-duo',
      eyebrow: 'Evening fire',
      titleMain: 'WOK & SPRITZ',
      titleSub: 'CHEF TABLE',
      schedule: 'Every Thu & Fri Evening',
      stampTop: 'SAMPLE',
      stampHighlight: 'TASTING',
      stampLeft: '',
      stampBottom: 'NIGHT',
      ctaText: 'RESERVE TABLE',
      ctaAction: '#booking',
      noteTop: 'UNTIL',
      noteBottom: '23:30 Live Wok',
      dishImg: 'assets/dishes/kungpao-480.webp',
      dishAlt: 'Kung Pao tiger prawns',
      props: ['dried-chilli', 'cashews', 'sichuan-pepper', 'garlic', 'fresh-chilli']
    }
  ],

  menuBook: {
    cover: {
      title: 'THE WOK',
      subtitle: 'CHINESE KITCHEN BY THE SEA',
      chinese: '镬气海鲜料理',
      edition: 'SEASONAL EDITION · COASTAL KITCHEN'
    },
    chapters: [
      {
        id: 'dim-sum',
        chipLabel: 'DIM SUM',
        chapterNum: 'CHAPTER I',
        title: 'DIM SUM',
        chinese: '点心',
        seal: '点',
        leftPhoto: 'assets/img/strip-dimsum.webp',
        leftChinese: '镬气',
        leftHeading: 'WELCOME TO THE WOK',
        leftBody: 'Wok hei is the smoky breath a seasoned wok gives food only at full fire. Everything on these pages is cooked for it: fast, hot, and to order.',
        tagline: 'Folded by hand every morning, steamed to order',
        dishIds: ['xlb', 'hargow', 'wontons', 'potstickers', 'jadedumplings', 'springrolls']
      },
      {
        id: 'from-wok',
        chipLabel: 'FROM THE WOK',
        chapterNum: 'CHAPTER II',
        title: 'FROM THE WOK',
        chinese: '镬炒',
        seal: '炒',
        leftPhoto: 'assets/img/strip-wok.webp',
        leftChinese: '猛火',
        leftHeading: 'BLISTER & BREATH',
        leftBody: 'Carbon steel meets 400°C jet flame. Coastal catch, crisp greens and whole toasted spices sear in seconds without losing crunch.',
        tagline: 'High flame, clean oils, bright coastal produce',
        dishIds: ['kungpao', 'peppercrab', 'greens', 'mapotofu', 'lotusstem']
      },
      {
        id: 'roast',
        chipLabel: 'ROAST',
        chapterNum: 'CHAPTER III',
        title: 'ROAST',
        chinese: '烧味',
        seal: '烧',
        leftPhoto: 'assets/img/strip-duck.webp',
        leftChinese: '炉烤',
        leftHeading: 'SLOW LACQUER',
        leftBody: 'Patience before fire. Air-dried for forty-eight hours, glazed in wildflower honey and five spice, then carved straight from the hook.',
        tagline: 'Crisp skin, aromatic smoke, house plum glazes',
        dishIds: ['duck', 'charsiu', 'crispychicken', 'smokedeggplant']
      },
      {
        id: 'noodles-rice',
        chipLabel: 'NOODLES & RICE',
        chapterNum: 'CHAPTER IV',
        title: 'NOODLES & RICE',
        chinese: '面饭',
        seal: '面',
        leftPhoto: 'assets/img/strip-noodles.webp',
        leftChinese: '拉面',
        leftHeading: 'SILK & GRAIN',
        leftBody: 'Hand-pulled alkaline dough and aged jasmine rice toasted dry in cast iron until every grain dances.',
        tagline: 'Pulled by hand, blistered in claypot and wok',
        dishIds: ['dandan', 'friedrice', 'biangbiang', 'claypotrice']
      },
      {
        id: 'bar-tea',
        chipLabel: 'BAR & TEA',
        chapterNum: 'CHAPTER V',
        title: 'BAR & TEA',
        chinese: '茶酒',
        seal: '茶',
        leftPhoto: 'assets/img/strip-bar.webp',
        leftChinese: '茶酒',
        leftHeading: 'BOTANICALS & BREW',
        leftBody: 'High-mountain Taiwanese oolongs cold-infused into gin, toasted spice syrups and bright citrus shaped for sea air.',
        tagline: 'Cocktails by the tide, gongfu teas, sweet finales',
        customItems: [
          { name: 'Sichuan Rita', desc: 'Blood orange, blanco tequila, chilli salt rim', price: 745, veg: true },
          { name: 'Jasmine Negroni', desc: 'Cold-steeped jasmine pearl gin, bitter rosso', price: 795, veg: true },
          { name: 'Oolong Old Fashioned', desc: 'Roasted Wuyi oolong bourbon, star anise smoke', price: 845, veg: true },
          { name: 'High-Mountain Alishan Pot', desc: 'Three gongfu infusions tableside', price: 420, veg: true },
          { name: 'Mango Pomelo Sago', desc: 'Alphonso cream, pearl sago, ruby pomelo', price: dishes.mango.price, veg: true, dishId: 'mango' }
        ]
      },
      {
        id: 'tasting',
        chipLabel: 'TASTING',
        chapterNum: 'CHAPTER VI',
        title: 'TASTING',
        chinese: '品鉴',
        seal: '宴',
        leftPhoto: 'assets/img/strip-tables.webp',
        leftChinese: '海宴',
        leftHeading: 'THE SUNSET FEAST',
        leftBody: 'Leave the evening to the kitchen. Seven courses moving from delicate steamed dim sum to roaring wok plates and chilled mango sago.',
        tagline: 'Designed for the full table, minimum two guests',
        customItems: [
          { name: 'Coastal Chef’s Tasting (7 Courses)', desc: 'Truffle XLB, red oil wontons, roast duck, kung pao prawns, XO rice, mango sago', price: 2950, veg: false },
          { name: 'Garden & Tea Tasting (7 Courses)', desc: 'Jade dumplings, charred pak choi, mapo tofu, tea aubergine, biang biang, sesame tart', price: 2450, veg: true },
          { name: 'Sommelier Cocktail & Tea Flight', desc: 'Five curated half-pours matched to each course', price: 1150, veg: true },
          { name: 'Gongfu Single-Estate Tea Pairing', desc: 'Four rare Taiwanese & Yunnan leaf infusions', price: 850, veg: true }
        ]
      }
    ]
  },

  fireAndSteam: {
    marquee: 'FIRE & STEAM · WOK HEI · DIM SUM · FLAME MADE TO ORDER · ',
    fire: {
      num: '02',
      title: 'FIRE',
      sub: 'WOK HEI AT 400°',
      poster: 'assets/video/fire-station-poster.webp',
      srcDesktop: 'assets/video/fire-station.mp4',
      srcMobile: 'assets/video/fire-station-540p.mp4'
    },
    steam: {
      num: '03',
      title: 'STEAM',
      sub: 'BAMBOO, SLOW & SOFT',
      poster: 'assets/video/steam-station-poster.webp',
      srcDesktop: 'assets/video/steam-station.mp4',
      srcMobile: 'assets/video/steam-station-540p.mp4'
    }
  },

  barNights: [
    { id: 'sunset-sessions', day: 'TUE – THU', title: 'SUNSET SESSIONS', when: 'TUE – THU · 17:45', desc: 'Golden hour cocktails on the sunset deck, warm vinyl grooves and curated bar dim sum.', img: 'assets/img/night-sunset.webp' },
    { id: 'red-room', day: 'THE LOUNGE', title: 'RED ROOM', when: 'THE LOUNGE', desc: 'Velvet booths, rare oolong highballs and late-night vinyl selectors under crimson light.', img: 'assets/img/night-redroom.webp' },
    { id: 'sichuan-rita-night', day: 'SIGNATURE', title: 'SICHUAN RITA', when: 'SIGNATURE', desc: 'Blood orange, chilli salt rim, a sprig of fire — paired with crispy Sichuan bar plates.', img: 'assets/img/night-rita.webp' },
    { id: 'late-night', day: 'WEEKENDS', title: 'LATE NIGHT', when: 'WEEKENDS', desc: 'Midnight dumplings, roaring wok line until 23:30 and sparkling pours under the palms.', img: 'assets/img/night-latenight.webp' },
    { id: 'neon-fridays', day: 'FRIDAY', title: 'NEON FRIDAYS', when: 'FRIDAY · 20:30', desc: 'Resident coastal DJs, illuminated botanical mixology and fiery late-night noodle bowls.', img: 'assets/img/night-neon.webp' },
    { id: 'ladies-night', day: 'WEDNESDAY', title: 'JASMINE NIGHTS', when: 'WEDNESDAY · 20:00', desc: 'Evening botanical spritz menu paired with crispy chef-curated dim sum platters.', img: 'assets/img/night-ladies.webp' },
    { id: 'live-sets', day: 'SATURDAY', title: 'LIVE SETS', when: 'SATURDAY · 21:00', desc: 'Percussion meets deep house overlooking the coastline with live cocktail theatrics.', img: 'assets/img/night-livesets.webp' }
  ],

  seatZones: [
    { id: 'bar', name: 'Bar Counter', seats: '2–4 guests', vibe: 'Front-row theatre to cocktail shakers & ice carving', img: 'assets/img/zone-bar.webp', mapPos: 'bar' },
    { id: 'terrace', name: 'Beach Terrace', seats: '2–8 guests', vibe: 'Open sea breeze steps from the shoreline', img: 'assets/img/zone-terrace.webp', mapPos: 'terrace' },
    { id: 'lounge', name: 'Red Lounge', seats: '2–6 guests', vibe: 'Crimson velvet booths beside the dim sum pass', img: 'assets/img/zone-lounge.webp', mapPos: 'lounge' },
    { id: 'sunset', name: 'Sunset Deck', seats: '2–12 guests', vibe: 'Elevated west-facing deck above the tide', img: 'assets/img/zone-sunset.webp', mapPos: 'sunset' },
    { id: 'cabana', name: 'Beach Cabana', seats: '6–16 guests', vibe: 'Private coastal canopy for celebrations by the sea', img: 'assets/img/strip-tables.webp', mapPos: 'cabana' }
  ]
};
