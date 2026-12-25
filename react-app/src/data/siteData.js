export const NAV_LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#courses', label: 'Courses' },
  { href: '#insurance', label: 'Insurance 🛡️' },
  { href: '#rto-services', label: 'RTO Works 📑' },
  { href: '#rto-challenge', label: 'RTO Exam 🧠' },
  { href: '#faq', label: 'FAQ ❓' },
  { href: '#contact', label: 'Contact' },
];

export const MARQUEE_ITEMS = [
  '🚗 Light Motor Vehicle',
  '📋 License Assistance',
  '⭐ Expert RTO Instructors',
  '🛡️ Safety First Approach',
  '🏍️ Two Wheeler Training',
  '🚛 Heavy Vehicle (HMV)',
  '🏆 #1 in Srinivasapura',
  '✅ 100% Transparent Fees',
];

export const FLEET_ITEMS = [
  {
    icon: '🚘',
    title: 'Maruti Suzuki Swift',
    tag: 'Dual-Control Hatchback',
    desc: 'Modern dual-control Swift equipped with power steering, AC, and instructor emergency safety pedals.',
  },
  {
    icon: '🚗',
    title: 'Maruti Suzuki Alto 800',
    tag: 'Beginner Friendly City Car',
    desc: 'Compact, easy-to-handle dual-control Alto 800 — ideal for first-time learners to master clutch & gears.',
  },
  {
    icon: '🔑',
    title: 'Learn on Your Own Vehicle',
    tag: 'Personal Car / Bike Training',
    desc: 'Get customized 1-on-1 training on your own personal car or motorcycle with instructor guidance.',
  },
];

export const COURSES = [
  {
    id: '2w',
    icon: '🛵',
    badge: 'Popular',
    title: 'Two Wheeler Training',
    sub: 'Gear & Non-Gear Motorcycles',
    price: '₹2,499',
    duration: '10 Days Course',
    featured: false,
    features: [
      'Balance & Traffic Control',
      'RTO License Test Prep',
      'Dual Control Safety Bikes',
      'Flexible Morning/Evening Slots',
    ],
    waText: 'Hello Sri Sapthagiri, I want to enroll in the Two Wheeler Training.',
  },
  {
    id: 'lmv',
    icon: '🚗',
    badge: '★ Best Seller',
    title: 'Car Driving (LMV)',
    sub: 'Light Motor Vehicle Full Training',
    price: '₹4,999',
    duration: '15 Days Course',
    featured: true,
    features: [
      'Dual-Control Modern Cars (Swift/Alto)',
      'Traffic, Hill & Highway Practice',
      'RTO DL Test Assistance Included',
      'Personal 1-on-1 Instructor',
      'Free 3D Simulator Sessions',
    ],
    waText: 'Hello Sri Sapthagiri, I want to enroll in the Car Driving (LMV).',
  },
  {
    id: 'combo',
    icon: '🏆',
    badge: 'Best Value',
    title: 'Combo (Bike + Car)',
    sub: 'Two-Wheeler + LMV Special Package',
    price: '₹6,999',
    duration: '20 Days Complete Course',
    featured: false,
    features: [
      'Complete Bike & Car Mastery',
      'Both RTO Driving Licenses (2W + 4W)',
      'Unlimited Practice Sessions',
      'Priority RTO Test Scheduling',
      'Lifetime Driving Refresher Tips',
    ],
    waText: 'Hello Sri Sapthagiri, I want to enroll in the Combo (Bike + Car).',
  },
];

export const INSURANCE_STATES = [
  'Karnataka',
  'Andhra Pradesh',
  'Telangana',
  'Tamil Nadu',
  'Kerala',
  'Puducherry',
];

export const INSURANCE_CARDS = [
  {
    icon: '🚗',
    title: 'Car & LMV Insurance',
    desc: 'Comprehensive Third-Party & Zero Depreciation coverage for personal and luxury cars across all South India states.',
    features: ['Zero Depreciation Cover', 'Engine & Gearbox Protection', 'South India Cashless Network'],
    waText: 'Hello Sri Sapthagiri Driving School, I want a United India Insurance quote for my Car & LMV.',
  },
  {
    icon: '🏍️',
    title: 'Two-Wheeler Insurance',
    desc: 'Instant multi-year insurance policies for motorbikes, scooters, and premium EV two-wheelers with maximum NCB.',
    features: ['Instant Policy Download', 'Personal Accident Cover', 'No Claim Bonus Transfer'],
    waText: 'Hello Sri Sapthagiri Driving School, I want a United India Insurance quote for my Two-Wheeler.',
  },
  {
    icon: '🚛',
    title: 'Heavy Vehicle (HMV) Insurance',
    desc: 'Commercial carrier, trucks, tippers, passenger buses, and dual-control training fleet protection policies.',
    features: ['All South India Permit Cover', 'Passenger Safety Liabilities', 'Fast Claims Settlement'],
    waText: 'Hello Sri Sapthagiri Driving School, I want a United India Insurance quote for my Heavy Vehicle.',
  },
  {
    icon: '⚡',
    title: 'Paperless Renewal & Claims',
    desc: 'Renew your expired vehicle insurance from anywhere in South India within 5 minutes without physical vehicle inspection.',
    features: ['Instant WhatsApp PDF Policy', 'Lowest Premium Guaranteed', 'Hassle-Free Cashless Claims'],
    waText: 'Hello Sri Sapthagiri Driving School, I want to renew my vehicle insurance online.',
  },
];

export const RTO_SERVICES = [
  {
    icon: '🪪',
    chip: 'DL Renewal & Duplicate',
    title: 'Driving License (DL) Renewal',
    desc: 'Renew your expired driving license or obtain a duplicate DL copy without waiting in RTO queues.',
    features: ['DL Renewal (Any Age)', 'Duplicate DL (Lost/Damaged)', 'Address Change in DL'],
    cta: 'Apply for DL Renewal →',
    waText: 'Hello Sri Sapthagiri, I need RTO assistance for Driving License Renewal.',
  },
  {
    icon: '🚗',
    chip: 'RC Renewal & Fitness',
    title: 'Vehicle RC Renewal & FC',
    desc: '15-Year RC re-registration, Fitness Certificate (FC) renewal for cars, bikes & commercial vehicles.',
    features: ['RC Re-Registration (15 Yrs)', 'Fitness Certificate (FC)', 'Duplicate RC Book'],
    cta: 'Apply for RC Renewal & FC →',
    waText: 'Hello Sri Sapthagiri, I need RTO assistance for Vehicle RC Renewal & FC.',
  },
  {
    icon: '🔄',
    chip: 'RC / Name Transfer',
    title: 'Vehicle Ownership Transfer',
    desc: 'Hassle-free vehicle name transfer (Form 29 & 30) when buying or selling used cars and bikes.',
    features: ['Buyer-Seller Ownership Transfer', 'Hypothecation (HP) Removal', 'Bank Loan HP Addition'],
    cta: 'Apply for Ownership Transfer →',
    waText: 'Hello Sri Sapthagiri, I need RTO assistance for Vehicle Ownership Transfer.',
  },
  {
    icon: '💸',
    chip: 'Karnataka Road Tax',
    title: 'Road Tax Payment & Clearance',
    desc: 'Online payment of road tax, state tax clearance, penalty waiver guidance, and tax receipts.',
    features: ['Lifetime Road Tax Payment', 'Commercial Vehicle Tax', 'Tax Exemption Assistance'],
    cta: 'Apply for Road Tax →',
    waText: 'Hello Sri Sapthagiri, I need RTO assistance for Road Tax Payment.',
  },
  {
    icon: '📜',
    chip: 'Inter-State Transfer NOC',
    title: 'NOC (No Objection Certificate)',
    desc: 'Issue RTO NOC for transferring cars or bikes to another district or state across India.',
    features: ['Inter-District RTO NOC', 'Inter-State Vehicle NOC', 'NOC Cancellation'],
    cta: 'Apply for NOC →',
    waText: 'Hello Sri Sapthagiri, I need RTO assistance for NOC.',
  },
  {
    icon: '🌐',
    chip: 'LLR & IDP',
    title: 'Learner License & IDP',
    desc: 'Online slot booking for LLR test and International Driving Permit (IDP) for abroad driving.',
    features: ['LLR Application & Slots', 'International Permit (IDP)', 'Address & Name Correction'],
    cta: 'Apply for LLR & IDP →',
    waText: 'Hello Sri Sapthagiri, I need RTO assistance for Learner License & IDP.',
  },
];

export const QUIZ_QUESTIONS = [
  {
    sign: '🛑',
    q: 'What does a red octagonal traffic sign mean?',
    options: ['Give Way', 'Stop and Proceed Safely', 'No Entry', 'Speed Limit 50 km/h'],
    answer: 1,
    tip: 'A red octagon always means STOP completely before the stop line and proceed only when safe.',
  },
  {
    sign: '⭕',
    q: 'What shape are mandatory/regulatory signs in India (except Stop & Give Way)?',
    options: ['Triangle', 'Square', 'Circle', 'Diamond'],
    answer: 2,
    tip: 'Mandatory signs are circular; cautionary signs are triangular; informatory signs are rectangular.',
  },
  {
    sign: '🅿️',
    q: 'What does a blue rectangular sign with a white "P" indicate?',
    options: ['Pedestrian Crossing', 'Parking Allowed', 'Petrol Pump Ahead', 'Police Station'],
    answer: 1,
    tip: 'A blue board with white "P" means authorized parking is permitted at that spot.',
  },
  {
    sign: '🚶',
    q: 'When approaching a pedestrian zebra crossing with people waiting to cross, what must you do?',
    options: [
      'Honk and pass quickly',
      'Stop and give way to pedestrians',
      'Flash headlights and continue',
      'Overtake from the left',
    ],
    answer: 1,
    tip: 'Pedestrians always have the right of way at zebra crossings.',
  },
];

export const FEATURES = [
  {
    icon: '🧑‍🏫',
    title: 'Expert RTO Instructors',
    desc: 'All our trainers have 10+ years of experience and are RTO certified, patient, and professional for maximum confidence on the road.',
  },
  {
    icon: '🚘',
    title: 'Modern Dual-Control Fleet',
    desc: 'Train on latest Maruti Swift, Alto 800 & dual-control cars equipped with advanced safety systems so you learn in total security.',
  },
  {
    icon: '⏰',
    title: 'Flexible Class Timings',
    desc: 'Morning, afternoon, and evening batches available from 6 AM to 8 PM — 7 days a week to fit your busy schedule perfectly.',
  },
  {
    icon: '📋',
    title: 'Complete License Assistance',
    desc: 'We guide you through every step of the RTO license process — from learner’s permit to final driving test and permanent DL.',
  },
  {
    icon: '🛡️',
    title: 'Defensive Driving & Safety First',
    desc: 'Road safety and hazard avoidance are core to our curriculum. We prepare you for unexpected road hazards and traffic emergencies.',
  },
  {
    icon: '💰',
    title: 'Transparent Flat Pricing',
    desc: 'Transparent pricing with zero hidden fees. Best value driving education in Srinivasapura, KGF, and Kolar district.',
  },
];

export const FALLBACK_REVIEWS = [
  {
    name: 'Priya K.',
    course: 'LMV Student',
    rating: 5,
    avatar: 'P',
    text: 'The instructor was incredibly patient and made me feel comfortable behind the wheel. I passed my test on the first try! Highly recommend Sri Sapthagiri Driving School to everyone.',
  },
  {
    name: 'Arun Kumar',
    course: 'Two+LMV Student',
    rating: 5,
    avatar: 'A',
    text: 'Very supportive coaching from Raghunath Reddy sir on dual-control Swift. Got both bike and car licenses smoothly without stress.',
  },
  {
    name: 'Kavya R.',
    course: 'LMV Student',
    rating: 5,
    avatar: 'K',
    text: 'Flexible morning timings and clear guidance for hill starts and reverse parking. Best driving school in Srinivasapura!',
  },
  {
    name: 'Manjunath S.',
    course: 'Two Wheeler Student',
    rating: 5,
    avatar: 'M',
    text: 'Excellent RTO assistance and fast insurance renewal too. Honest flat pricing and friendly trainers.',
  },
];

export const FAQ_GROUPS = [
  {
    emoji: '🧠',
    title: 'RTO Examination & LLR',
    items: [
      {
        q: 'How do I prepare for the Karnataka RTO Learner’s License (LLR) exam?',
        a: 'Practice traffic signs, road rules, and speed limits using our interactive RTO Traffic Signs Mini-Challenge above. Our instructors also provide mock tests and guidance so you clear your Parivahan computer exam on the first attempt.',
      },
      {
        q: 'What is the passing mark for the Parivahan RTO computer exam?',
        a: 'You typically need to answer at least 60% of the questions correctly (9 out of 15 in standard Karnataka LL tests) to pass and receive your Learner’s License.',
      },
      {
        q: 'When can I apply for a Permanent Driving License (DL) after getting an LLR?',
        a: 'You can apply and take the practical driving test after completing 30 days from the date of issue of your Learner’s License, and before its 6-month validity expires.',
      },
    ],
  },
  {
    emoji: '🛡️',
    title: 'Vehicle Insurance',
    items: [
      {
        q: 'How quickly can I renew my Car, Bike, or Commercial Vehicle Insurance with United India Insurance?',
        a: 'We provide 5-minute instant paperless vehicle insurance renewal. Share a photo of your RC copy on WhatsApp to +91 9945997639 for immediate United India Insurance policy renewal.',
      },
      {
        q: 'What types of vehicle insurance policies are available at Sri Sapthagiri?',
        a: 'We offer Third-Party, Comprehensive, and Zero Depreciation policies for cars, two-wheelers, EVs, and commercial heavy vehicles (trucks, buses, tippers) across South India.',
      },
      {
        q: 'Can I renew an expired vehicle insurance policy without physical inspection?',
        a: 'Yes, in many cases Third-Party and eligible renewals can be processed online quickly via WhatsApp. Message your RC copy and we will confirm instantly.',
      },
    ],
  },
  {
    emoji: '📑',
    title: 'RTO Services & Documentation',
    items: [
      {
        q: 'What RTO documentation services does Sri Sapthagiri handle in Srinivasapura and Kolar?',
        a: 'We handle DL Renewal, Duplicate DL, RC Renewal (15 years), Fitness Certificate (FC), Ownership Transfer (Form 29/30), Hypothecation removal/addition, Road Tax payment, NOC, and IDP.',
      },
      {
        q: 'What documents are required for Vehicle Ownership Transfer (RC Transfer)?',
        a: 'Typically: original RC, signed Form 29 & Form 30, valid insurance copy, PUC certificate, and address/ID proofs of both buyer and seller (plus Form 35 if financed).',
      },
      {
        q: 'How do I renew an expired Driving License in Karnataka?',
        a: 'Share your existing DL copy and Aadhaar details with us — we assist with Form 1/1A, Parivahan online submission, fee payment, and RTO appointment scheduling.',
      },
    ],
  },
  {
    emoji: '🚗',
    title: 'Driving Classes & Training',
    items: [
      {
        q: 'Why is Sri Sapthagiri the best driving school in Srinivasapura, Kolar, and KGF?',
        a: 'Led by Head Instructor Raghunath Reddy C T since 2018 with 10,000+ trained students, a 98% pass rate, dual-control Swift AC & Alto cars, and end-to-end RTO license assistance.',
      },
      {
        q: 'Can I learn driving on my own personal car or motorcycle?',
        a: 'Yes! We offer specialized 1-on-1 defensive driving instruction on your own car or motorcycle so you build confidence on the exact vehicle you drive every day.',
      },
      {
        q: 'What are the batch timings for driving classes?',
        a: 'We run flexible morning, afternoon, and evening batches from 6:00 AM to 8:00 PM (Mon–Sat) and Sunday 7:00 AM to 1:00 PM.',
      },
    ],
  },
];

export const AI_CHIPS = [
  {
    label: '📝 Karnataka LL Test Tips',
    prompt: "How do I pass the Karnataka RTO Learner's License computer test on the first attempt?",
  },
  {
    label: '📑 RC Transfer Documents',
    prompt: 'What documents are required for RC ownership transfer (Form 29 and 30) in Karnataka?',
  },
  {
    label: '⛰️ Hill Start Tips',
    prompt: 'Give me step-by-step hill start and clutch control tips for a beginner learning on a manual car.',
  },
  {
    label: '🚗 Courses & Fees',
    prompt: 'What courses, fees, and batch timings does Sri Sapthagiri Driving School offer?',
  },
];
