export const BRAND = {
  name: "Crunch Fitness — Tulsa Midtown",
  tagline: "#NoJudgments",
  logo: "https://dj7w0h47bhjwk.cloudfront.net/assets/core/logo-f0321dadbee0b6b8ec6d98159305c76e56590ff97a88d28d4eb2400b3baafe49.svg",
  logoLocal: "/images/crunch-logo.svg",
  crunchPlusLogo: "https://dj7w0h47bhjwk.cloudfront.net/assets/crunch-plus-598cc294028bdf3c3faf23ed756553fcb4099e0217cd52efb5caa3423eed450d.svg",
  ogImage: "https://www.crunch.com/og-image.jpg",
  heroImage: "https://dj7w0h47bhjwk.cloudfront.net/assets/hero--about-2b7de5ff2914e978f94ed18c70aaf79ea461056ea886a788c775413e66ef4807.jpg",
  aboutImage: "https://dj7w0h47bhjwk.cloudfront.net/assets/about/about--why-we-do-what-we-do-3d662e0acf492cd3defdf5ae541dc74f16249eea4fe05e1d430606875cb3e156.jpg",
  galleryImages: [
    { src: "https://dj7w0h47bhjwk.cloudfront.net/assets/about/about--crunch-fitness-8412c12814dd6fb3dd4933c1edbf4655e03e965c53c4d557a90aeb3abe0b8822.jpg", alt: "Crunch Fitness equipment" },
    { src: "https://dj7w0h47bhjwk.cloudfront.net/assets/about/about--crunch-signature-6f7079c4416359a8b209ed909201e6f7acf216eb1c467435b92ece284f0d50ab.jpg", alt: "Crunch Signature studio" },
    { src: "https://dj7w0h47bhjwk.cloudfront.net/assets/about/about--why-we-do-what-we-do-3d662e0acf492cd3defdf5ae541dc74f16249eea4fe05e1d430606875cb3e156.jpg", alt: "Crunch gym floor" },
    { src: "https://dj7w0h47bhjwk.cloudfront.net/assets/hero--about-2b7de5ff2914e978f94ed18c70aaf79ea461056ea886a788c775413e66ef4807.jpg", alt: "Crunch training area" },
  ],
  positivityIllustration: "https://dj7w0h47bhjwk.cloudfront.net/assets/illustration--positivity-light-93e6eaa31ffe5bf8c0f80e0a7f15f90c64f6a82737a11e6b2a510500e137c016.png",
  inclusivityIllustration: "https://dj7w0h47bhjwk.cloudfront.net/assets/illustration--inclusivity-light-09aff2bed351817c782bd57695ad13ffd31e2b5f6a311c4169e92c087bd1aa95.png",
  funIllustration: "https://dj7w0h47bhjwk.cloudfront.net/assets/illustration--fun-light-1ab8ad2a8f2e1c05f1b5191853e02fb11e9e7f9eab61cc560b2a9eec0cf8a9ef.png",
  videoId: "bEsr0ue33k4",
  trainerTipsVideoId: "KFSsMS2mZkM",
  trainingHero: "https://dj7w0h47bhjwk.cloudfront.net/assets/hero--training-34ce58a01d12d51cd32e2c309f050cc66de97c2299f88ec7d958466db70388ac.jpg",
} as const;

export const LOCATION = {
  address: "5103 East 21st Street Suite A, Tulsa, OK 74114",
  phone: "539-314-0130",
  email: "manager@crunchtulsamidtown.com",
  hours: "Mon–Fri 5:00 AM–11:00 PM | Sat–Sun 7:00 AM–9:00 PM",
  hoursStructured: [
    { day: "Mon–Fri", hours: "5:00 AM – 11:00 PM" },
    { day: "Sat–Sun", hours: "7:00 AM – 9:00 PM" },
  ],
} as const;

export const SOCIALS = {
  instagram: "https://www.instagram.com/crunchtulsamidtown",
  facebook: "https://www.facebook.com/CrunchTulsaMidtown",
  youtube: "https://www.youtube.com/@crunchfitness",
} as const;

export const LINKS = {
  join: "https://www.crunch.com/join",
  freeTrial: "https://www.crunch.com/free-trial",
  memberLogin: "https://members.crunch.com/",
  classes: "https://www.crunch.com/classes",
  terms: "https://www.crunch.com/terms-of-use",
  privacy: "https://www.crunch.com/privacy-policy",
  faq: "https://www.crunch.com/faq",
  careers: "https://www.crunch.com/careers",
} as const;

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Classes", href: "/classes" },
  { label: "Membership", href: "/membership" },
  { label: "Trainers", href: "/trainers" },
  { label: "Free Trial", href: "/free-trial" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

export const MEMBERSHIP_PLANS = [
  {
    name: "BASE",
    price: "$9.99",
    per: "mo",
    description: "Everything you need to get started on your fitness journey.",
    featured: false,
    features: [
      { name: "Cardio/Weights/Machines", included: true },
      { name: "Dumbbells 120lbs", included: true },
      { name: "Kettlebells 50lbs", included: true },
      { name: "Power Half Hour Circuit", included: true },
      { name: "Locker Rooms + Showers", included: true },
      { name: "Free Wi-Fi", included: true },
      { name: "Olympic Lifting Platform", included: true },
      { name: "CrunchONE Kickoff", included: true },
      { name: "Sauna", included: true },
      { name: "Group Fitness Classes", included: false },
      { name: "Online Class Reservations", included: false },
      { name: "Guest Privileges", included: false },
      { name: "Hydromassage®", included: false },
      { name: "Tanning", included: false },
      { name: "Red Light Therapy", included: false },
      { name: "Access to 300+ clubs", included: false },
      { name: "Ride Classes", included: false },
      { name: "Kid's Crunch Babysitting", included: false },
      { name: "Hot Studio", included: false },
      { name: "HIIT Training", included: false },
    ],
  },
  {
    name: "PEAK",
    price: "$25.99",
    per: "mo",
    description: "Our most popular plan with group fitness and recovery.",
    featured: true,
    features: [
      { name: "Cardio/Weights/Machines", included: true },
      { name: "Dumbbells 120lbs", included: true },
      { name: "Kettlebells 50lbs", included: true },
      { name: "Power Half Hour Circuit", included: true },
      { name: "Locker Rooms + Showers", included: true },
      { name: "Free Wi-Fi", included: true },
      { name: "Olympic Lifting Platform", included: true },
      { name: "CrunchONE Kickoff", included: true },
      { name: "Sauna", included: true },
      { name: "Group Fitness Classes", included: true },
      { name: "Online Class Reservations", included: true },
      { name: "Guest Privileges", included: true },
      { name: "Hydromassage®", included: true },
      { name: "Tanning", included: true },
      { name: "Red Light Therapy", included: true },
      { name: "Access to 300+ clubs", included: true },
      { name: "Ride Classes", included: false },
      { name: "Kid's Crunch Babysitting", included: false },
      { name: "Hot Studio", included: false },
      { name: "HIIT Training", included: false },
    ],
  },
  {
    name: "PEAK RESULTS",
    price: "$29.99",
    per: "mo",
    description: "Our premium plan with everything included.",
    featured: false,
    features: [
      { name: "Cardio/Weights/Machines", included: true },
      { name: "Dumbbells 120lbs", included: true },
      { name: "Kettlebells 50lbs", included: true },
      { name: "Power Half Hour Circuit", included: true },
      { name: "Locker Rooms + Showers", included: true },
      { name: "Free Wi-Fi", included: true },
      { name: "Olympic Lifting Platform", included: true },
      { name: "CrunchONE Kickoff", included: true },
      { name: "Sauna", included: true },
      { name: "Group Fitness Classes", included: true },
      { name: "Online Class Reservations", included: true },
      { name: "Guest Privileges", included: true },
      { name: "Hydromassage®", included: true },
      { name: "Tanning", included: true },
      { name: "Red Light Therapy", included: true },
      { name: "Access to 300+ clubs", included: true },
      { name: "Ride Classes", included: true },
      { name: "Kid's Crunch Babysitting", included: true },
      { name: "Hot Studio", included: true },
      { name: "HIIT Training", included: true },
    ],
  },
] as const;

export const TRAINERS = [
  {
    name: "Coach Alex",
    role: "Strength & Conditioning",
    certifications: ["NASM-CPT", "CSCS"],
    avatar: "https://dj7w0h47bhjwk.cloudfront.net/assets/training/training--one-on-wonderful-new-4277e8e45f7f8bad8fd48454e30a2b7c54d1fe7c56ffec50ea1db9d09a44bb53.jpg",
    bio: "Coach Alex brings over a decade of strength coaching experience to Crunch Tulsa Midtown. His passion is helping members build raw strength through proper form, progressive overload, and disciplined programming.",
    instagram: "@coachalex_crunch",
  },
  {
    name: "Coach Maria",
    role: "Cardio & HIIT",
    certifications: ["ACE-CPT", "Spinning Certified"],
    avatar: "https://dj7w0h47bhjwk.cloudfront.net/assets/training/training--personal-training-new-471cec6e95a60f80f46d1e977169f87fd774b5b46576a6db721f7def163221d7.jpg",
    bio: "Coach Maria went from fitness enthusiast to certified trainer after Crunch's Ride program transformed her own health. She specializes in high-energy cardio sessions that make you forget you're exercising.",
    instagram: "@coachmaria_crunch",
  },
  {
    name: "Coach Damon",
    role: "Flexibility & Yoga",
    certifications: ["RYT-200", "FMS Certified"],
    avatar: "https://dj7w0h47bhjwk.cloudfront.net/assets/training/training--nutrition-d5aa4e1d926db81bd230fb7053c53c4f49c51dd1fa06ee579eedb6a4ecbf54c9.jpg",
    bio: "With a background in professional dance and rehabilitation science, Coach Damon brings a unique movement-based approach to yoga and flexibility training. He believes every body is a yoga body.",
    instagram: "@coachdamon_crunch",
  },
] as const;

export const CLASSES = [
  {
    name: "HIIT Training",
    instructor: "Coach Alex",
    schedule: "Mon/Wed/Fri 6:00 AM",
    duration: "45 min",
    level: "All Levels",
    type: "Cardio",
    color: "#FF6B35",
    description: "High-intensity interval training to maximize calorie burn and build cardiovascular endurance.",
  },
  {
    name: "Ride",
    instructor: "Coach Maria",
    schedule: "Tue/Thu 7:00 AM",
    duration: "50 min",
    level: "All Levels",
    type: "Cardio",
    color: "#E94057",
    description: "Indoor cycling class set to high-energy music that pushes your limits.",
  },
  {
    name: "Hot Studio Yoga",
    instructor: "Coach Damon",
    schedule: "Daily 8:30 AM",
    duration: "60 min",
    level: "All Levels",
    type: "Mind & Body",
    color: "#8B5CF6",
    description: "Heated yoga practice that builds flexibility, strength, and mental clarity.",
  },
  {
    name: "Zumba",
    instructor: "Coach Maria",
    schedule: "Mon/Wed 5:30 PM",
    duration: "55 min",
    level: "All Levels",
    type: "Cardio",
    color: "#F59E0B",
    description: "Dance fitness class blending Latin and international music with infectious energy.",
  },
  {
    name: "CrunchONE Kickoff",
    instructor: "Coach Alex",
    schedule: "Sat 9:00 AM",
    duration: "30 min",
    level: "Beginner",
    type: "Strength",
    color: "#10B981",
    description: "A beginner-friendly introduction to the CrunchONE system and functional training.",
  },
  {
    name: "Strength Circuit",
    instructor: "Coach Damon",
    schedule: "Tue/Thu/Sat 6:00 PM",
    duration: "40 min",
    level: "Intermediate",
    type: "Strength",
    color: "#3B82F6",
    description: "Full-body circuit training using free weights, machines, and bodyweight exercises.",
  },
] as const;

export const AMENITIES = [
  { icon: "🏋️", label: "Free Weights", desc: "Dumbbells up to 120lbs and full rack of free weights" },
  { icon: "🔥", label: "HIIT Zone", desc: "Dedicated space for high-intensity interval training" },
  { icon: "🛁", label: "Sauna", desc: "Relax and recover in our premium dry sauna" },
  { icon: "💆", label: "Hydromassage®", desc: "Post-workout water massage for muscle recovery" },
  { icon: "☀️", label: "Tanning", desc: "State-of-the-art tanning beds available" },
  { icon: "🔴", label: "Red Light Therapy", desc: "Advanced light therapy for recovery and wellness" },
  { icon: "🚴", label: "Ride Classes", desc: "High-energy indoor cycling experiences" },
  { icon: "🧘", label: "Hot Studio", desc: "Heated studio for yoga and flexibility work" },
  { icon: "👶", label: "Kid's Crunch", desc: "Supervised babysitting while you work out" },
  { icon: "🌐", label: "Free Wi-Fi", desc: "Stay connected throughout your workout" },
  { icon: "🏆", label: "Olympic Platform", desc: "Full Olympic lifting platform with bumper plates" },
  { icon: "🔑", label: "300+ Clubs", desc: "Access to Crunch locations nationwide" },
] as const;

export const TESTIMONIALS = [
  {
    name: "Jake R.",
    rating: 5,
    text: "Best gym in Tulsa, period. The equipment is always clean, the staff knows your name, and the #NoJudgments vibe is real.",
    memberSince: "2023",
    avatar: "https://dj7w0h47bhjwk.cloudfront.net/assets/hero--training-34ce58a01d12d51cd32e2c309f050cc66de97c2299f88ec7d958466db70388ac.jpg",
  },
  {
    name: "Maria S.",
    rating: 5,
    text: "Coach Maria's Ride classes changed my life. I went from barely walking on a treadmill to completing my first 5K.",
    memberSince: "2022",
    avatar: "https://dj7w0h47bhjwk.cloudfront.net/assets/about/about--crunch-fitness-8412c12814dd6fb3dd4933c1edbf4655e03e965c53c4d557a90aeb3abe0b8822.jpg",
  },
  {
    name: "Tyler M.",
    rating: 5,
    text: "The PEAK RESULTS membership is worth every penny. Hot Studio + Hydromassage after a heavy lift is something else.",
    memberSince: "2024",
    avatar: "https://dj7w0h47bhjwk.cloudfront.net/assets/about/about--crunch-signature-6f7079c4416359a8b209ed909201e6f7acf216eb1c467435b92ece284f0d50ab.jpg",
  },
] as const;

export const STATS = [
  { number: "500+", label: "Members" },
  { number: "6", label: "Group Classes" },
  { number: "3", label: "Expert Trainers" },
  { number: "$9.99", label: "Starting Price" },
] as const;

export const FAQS = [
  { q: "Can I cancel anytime?", a: "Yes, your membership is month-to-month with no long-term commitment. Simply give us 30 days notice and you're all set." },
  { q: "Is there a joining fee?", a: "We occasionally run promotions with $0 join fees. Standard joining fee is $49.99. Check our current offers for details." },
  { q: "Can I freeze my membership?", a: "Absolutely. You can freeze your membership for up to 3 months per year for $10/month. Medical freezes are free with a doctor's note." },
  { q: "Do I get guest passes?", a: "PEAK and PEAK RESULTS members enjoy guest privileges. BASE members can bring a guest for a $5 day fee." },
  { q: "What's included in the free trial?", a: "Your free trial includes full access to all cardio, strength, and machine equipment, plus one group fitness class and a CrunchONE Kickoff session." },
] as const;

export const WEEKLY_SCHEDULE = [
  { time: "6:00 AM", mon: "HIIT Training", tue: "", wed: "HIIT Training", thu: "", fri: "HIIT Training", sat: "", sun: "" },
  { time: "7:00 AM", mon: "", tue: "Ride", wed: "", thu: "Ride", fri: "", sat: "", sun: "" },
  { time: "8:30 AM", mon: "Hot Studio Yoga", tue: "Hot Studio Yoga", wed: "Hot Studio Yoga", thu: "Hot Studio Yoga", fri: "Hot Studio Yoga", sat: "Hot Studio Yoga", sun: "Hot Studio Yoga" },
  { time: "9:00 AM", mon: "", tue: "", wed: "", thu: "", fri: "", sat: "CrunchONE Kickoff", sun: "" },
  { time: "5:30 PM", mon: "Zumba", tue: "", wed: "Zumba", thu: "", fri: "", sat: "", sun: "" },
  { time: "6:00 PM", mon: "", tue: "Strength Circuit", wed: "", thu: "Strength Circuit", fri: "", sat: "Strength Circuit", sun: "" },
] as const;

export const TIMELINE = [
  { year: "1989", title: "Founded", desc: "Crunch is founded in New York City, redefining what a gym can be." },
  { year: "2007", title: "Franchise Launch", desc: "Crunch launches its franchise program, bringing the #NoJudgments philosophy nationwide." },
  { year: "2020", title: "500+ Locations", desc: "Crunch surpasses 500 gyms across the United States and internationally." },
  { year: "2024", title: "Tulsa Midtown Opens", desc: "Crunch Fitness arrives in Tulsa, bringing premium fitness to the Midtown community." },
] as const;

export const VALUES = [
  {
    icon: "😊",
    image: BRAND.positivityIllustration,
    title: "Positivity",
    desc: "We are nurturers: we seek only to encourage, entertain, and empower. Every workout is a chance to lift each other up.",
  },
  {
    icon: "🌈",
    image: BRAND.inclusivityIllustration,
    title: "Inclusivity",
    desc: "Here we keep open minds. There is no one type or way in our diverse community. Come as you are!",
  },
  {
    icon: "🎉",
    image: BRAND.funIllustration,
    title: "Fun",
    desc: "We know serious fitness is hard, but that doesn't mean it can't be an edge-of-your-seat, can't-get-enough, look-forward-to-your-workouts party.",
  },
] as const;

export const CRUNCHISMS = [
  {
    index: "#1",
    title: "Our Gym is Your Gym",
    desc: "Kick your feet up! With a gym designed around you, we think you'll love it here.",
    features: [
      { emoji: "🏋️", label: "Group Fitness Classes" },
      { emoji: "🏋️", label: "Things to Lift" },
      { emoji: "🏃", label: "Miles of Cardio" },
      { emoji: "❤️", label: "People who Care" },
      { emoji: "✨", label: "Sparkling Clean" },
    ],
  },
  {
    index: "#2",
    title: "Embrace a #NoJudgments Philosophy",
    titleBefore: "Embrace a ",
    titleHash: "#",
    titleAfter: "NoJudgments Philosophy",
    desc: "No judgments means room for everyone, regardless of shape, size, age, race, gender or fitness level.",
    features: [
      { emoji: "😊", label: "Positivity" },
      { emoji: "🌈", label: "Inclusivity" },
      { emoji: "🎉", label: "Fun" },
    ],
  },
  {
    index: "#3",
    title: "Energy is for Everyone",
    titlePart1: "Energy is for ",
    titlePart2: "Everyone",
    desc: "Believe in the power of a motivating group fitness community.",
    categories: [
      "Strength", "Ride", "Mind Body", "Dance", "Cardio", "Specialty",
    ],
  },
] as const;

export const PARTNER_LOGOS = [
  "Forbes", "Men's Health", "Women's Health", "Shape",
] as const;
