export type JourneyScreenKey = 'aarsaar' | 'metromax' | 'starkin'

export interface ProjectLink {
  label: string
  href: string
  icon?: string
}

export interface JourneyRole {
  id: JourneyScreenKey
  period: string
  yearLabel: string
  title: string
  company: string
  shortCompany: string
  mode: string
  current?: boolean
  screen: JourneyScreenKey
  finish: string
  accent: string
  icon?: string
  lines: string[]
  metric: { label: string; value: string }
  tags: string[]
  links?: ProjectLink[]
}

export interface FeaturedProject {
  id: 'driver-quest' | 'lono-pravisto' | 'yatri-cabs'
  name: string
  subtitle: string
  period: string
  role: string
  washClass: string
  badgeColor: string
  icon?: string
  framelessPhones?: boolean
  description: string
  highlights: string[]
  tags: string[]
  links: ProjectLink[]
}

export interface EarlierProject {
  id: 'weather-app' | 'drive-safe' | 'kisanmart' | 'facefit'
  monogram: string
  name: string
  year: string
  washClass: string
  summary: string
  details: string[]
  tags: string[]
  note?: string
  links?: ProjectLink[]
}

export interface SkillGroup {
  category: string
  items: string[]
}

export interface EducationItem {
  institution: string
  degree: string
  score: string
  location: string
  period: string
}

export const APP_LINKS = {
  pravistoUser:
    'https://play.google.com/store/apps/details?id=com.pravisto.user&hl=en_IN&pli=1',
  pravistoPartner:
    'https://play.google.com/store/apps/details?id=com.pravisto.partner&hl=en_IN',
  driveqwest: 'https://www.driveqwest.app/',
  yatriWeb: 'https://www.yatricabs.com/',
  yatriUser:
    'https://play.google.com/store/apps/details?id=com.yatricabs.yatricarrental',
  yatriDriver:
    'https://play.google.com/store/apps/details?id=com.yatricabs.driver',
  kisanmart: 'https://kisanmarttools.com/',
  gautamPortfolio: 'https://www.gautamgiri.dev/',
}

export const PROFILE = {
  name: 'Vishal Kumar',
  shortName: 'Vishal',
  role: 'Software Engineer',
  headline: 'Software Engineer.',
  tagline: 'One year. Real-time systems. Production apps.',
  location: 'Lucknow, Uttar Pradesh, India',
  email: 'maurayavishal47@gmail.com',
  phone: '+91 92649 24169',
  phoneHref: 'tel:+919264924169',
  // Update these with your exact profile URLs when ready
  linkedin: 'https://www.linkedin.com/',
  github: 'https://github.com/',
  summary:
    'Software Engineer with 1+ years of experience in software development, specializing in C++, Python, Java, and Dart. Experienced in developing application logic, handling real-time sensor data, stream-based processing, API integrations, and socket-based communication. Strong programming background with experience in debugging, problem-solving, and developing scalable software solutions. Interested in software development, system-level programming, networking, and system validation.',
}

export const PHONE_FINISHES: Record<'intro' | JourneyScreenKey, string> = {
  intro: '#2c2c2e',
  aarsaar: '#2f4b3c',
  metromax: '#1f4f8c',
  starkin: '#d9752f',
}

export const JOURNEY_ROLES: JourneyRole[] = [
  {
    id: 'aarsaar',
    period: 'Dec 2024 – Sep 2025',
    yearLabel: '2024',
    title: 'Software Developer – Flutter',
    company: 'Aarsaar Technologies Pvt. Ltd.',
    shortCompany: 'Aarsaar Tech',
    mode: 'Remote',
    screen: 'aarsaar',
    finish: PHONE_FINISHES.aarsaar,
    accent: '#2d7a10',
    icon: '/images/yatri-user-icon.webp',
    metric: { label: 'Shipped', value: 'Yatri Cabs Suite' },
    lines: [
      'Developed Yatri Cabs Rider & Driver Partner apps using Flutter and Dart',
      'Integrated REST APIs, MongoDB, sockets & Firebase Cloud Messaging',
      'Collaborated across teams to ship, debug, and polish both apps',
    ],
    tags: ['Flutter', 'Riverpod', 'REST APIs', 'MongoDB', 'Sockets', 'FCM'],
    links: [
      { label: 'Yatri Cabs Website', href: APP_LINKS.yatriWeb },
      {
        label: 'Rider App',
        href: APP_LINKS.yatriUser,
        icon: '/images/yatri-user-icon.webp',
      },
      {
        label: 'Driver Partner',
        href: APP_LINKS.yatriDriver,
        icon: '/images/yatri-driver-icon.webp',
      },
    ],
  },
  {
    id: 'metromax',
    period: 'Oct 2025 – Jun 2026',
    yearLabel: '2025',
    title: 'Software Developer – Flutter',
    company: 'The MetroMax Group',
    shortCompany: 'MetroMax Group',
    mode: 'Remote',
    screen: 'metromax',
    finish: PHONE_FINISHES.metromax,
    accent: '#2f4636',
    metric: { label: 'Core System', value: 'DriveQwest' },
    lines: [
      'Engineered Drive Safe driver behavior monitoring logic',
      'Implemented background sensor streams for continuous capture',
      'Built low-latency UI updates for live telemetry streams',
    ],
    tags: ['Sensors', 'Stream Processing', 'Flutter', 'Real-Time'],
    links: [{ label: 'Visit DriveQwest', href: APP_LINKS.driveqwest }],
  },
  {
    id: 'starkin',
    period: 'Aug 2026 – Present',
    yearLabel: '2026',
    title: 'Software Developer – Full Stack',
    company: 'Starkin Solutions Pvt. Ltd.',
    shortCompany: 'Starkin Solutions',
    mode: 'Hybrid',
    current: true,
    screen: 'starkin',
    finish: PHONE_FINISHES.starkin,
    accent: '#d94f1e',
    icon: '/images/pravisto-user-icon.webp',
    metric: { label: 'Production', value: 'Play & App Store' },
    lines: [
      'Building LONO digital loan workflows & backend integrations',
      'Contributed to Pravisto User & Partner apps on Google Play & App Store',
      'Developing e-commerce & booking apps with React.js & PERN',
    ],
    tags: ['Flutter', 'React.js', 'PERN Stack', 'REST APIs'],
    links: [
      {
        label: 'Pravisto User',
        href: APP_LINKS.pravistoUser,
        icon: '/images/pravisto-user-icon.webp',
      },
      {
        label: 'Pravisto Partner',
        href: APP_LINKS.pravistoPartner,
        icon: '/images/pravisto-partner-icon.webp',
      },
      {
        label: 'Kisanmart Tools',
        href: APP_LINKS.kisanmart,
      },
    ],
  },
]

export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    id: 'driver-quest',
    name: 'Driver Quest (DriveQwest)',
    subtitle: 'Real-time telemetry & driver scoring platform',
    period: 'Oct 2025 – Jun 2026',
    role: 'Application Logic & Stream Processing',
    washClass: 'bg-sky-wash',
    badgeColor: '#1f4f8c',
    description:
      'Monitors and evaluates driver behavior continuously using real-time driving sensor streams, asynchronous event pipelines, and Google Maps polyline route tracking — shipped as DriveQwest.',
    highlights: [
      'Real-time accelerometer & GPS sensor stream ingestion',
      'Event-by-event braking, acceleration & driver safety scoring',
      'Smooth asynchronous state updates powered by Riverpod',
    ],
    tags: ['C++', 'Python', 'Flutter', 'Riverpod', 'Google Maps API'],
    links: [{ label: 'Visit DriveQwest', href: APP_LINKS.driveqwest }],
  },
  {
    id: 'lono-pravisto',
    name: 'Pravisto & LONO',
    subtitle: 'Production apps on Google Play & Apple App Store',
    period: 'Aug 2026 – Present',
    role: 'Full Stack Software Developer · Starkin Solutions',
    washClass: 'bg-sage-wash',
    badgeColor: '#245f35',
    icon: '/images/pravisto-user-icon.webp',
    framelessPhones: true,
    description:
      'End-to-end engineering across Pravisto — a live dual-app spiritual services & commerce platform (User + Partner) on Google Play & Apple App Store — and LONO, a digital loan application platform.',
    highlights: [
      'Shipped production workflows for both Pravisto User & Partner apps',
      'Digital loan origination flows, validations & REST integrations on LONO',
      'PostgreSQL operations & full-stack PERN e-commerce/booking services',
    ],
    tags: ['Flutter', 'Dart', 'React.js', 'PERN Stack', 'PostgreSQL'],
    links: [
      {
        label: 'Pravisto User · Play Store',
        href: APP_LINKS.pravistoUser,
        icon: '/images/pravisto-user-icon.webp',
      },
      {
        label: 'Pravisto Partner · Play Store',
        href: APP_LINKS.pravistoPartner,
        icon: '/images/pravisto-partner-icon.webp',
      },
    ],
  },
  {
    id: 'yatri-cabs',
    name: 'Yatri Cabs App',
    subtitle: 'Dual rider & driver ride-sharing suite',
    period: '2024',
    role: 'Mobile & Real-Time Networking',
    washClass: 'bg-slate-wash',
    badgeColor: '#2d7a10',
    icon: '/images/yatri-user-icon.webp',
    description:
      'Two live Flutter applications on Google Play for passengers and driver partners featuring socket-based live ride communication, MongoDB persistence, and push alerts via Firebase Cloud Messaging.',
    highlights: [
      'Outstation, local & airport booking flows synced over live sockets',
      'Separate Driver Partner app for onboarding, alerts & trip dispatch',
      'Firebase Cloud Messaging for instant ride notifications',
    ],
    tags: ['Flutter', 'Riverpod', 'REST APIs', 'MongoDB', 'Sockets', 'FCM'],
    links: [
      { label: 'Yatri Cabs Website', href: APP_LINKS.yatriWeb },
      {
        label: 'Rider App · Play Store',
        href: APP_LINKS.yatriUser,
        icon: '/images/yatri-user-icon.webp',
      },
      {
        label: 'Driver App · Play Store',
        href: APP_LINKS.yatriDriver,
        icon: '/images/yatri-driver-icon.webp',
      },
    ],
  },
]

export const EARLIER_PROJECTS: EarlierProject[] = [
  {
    id: 'kisanmart',
    monogram: 'KM',
    name: 'Kisanmart Tools',
    year: '2026',
    washClass: 'bg-sage-wash',
    summary:
      'Production web platform for agricultural machinery and farm equipment — browse by category, compare products, and connect with suppliers for modern Indian farming.',
    details: [
      'Designed responsive category browsing and product comparison flows for agricultural tools and farm machinery.',
      'Built clean customer inquiry and contact pathways optimized for mobile and desktop farmers across India.',
      'Delivered fast SPA experience engineered with React.js, modern CSS, and production deployment.',
    ],
    tags: ['React.js', 'Web App', 'E-Commerce'],
    note: 'Live website · kisanmarttools.com',
    links: [{ label: 'Visit kisanmarttools.com', href: APP_LINKS.kisanmart }],
  },
  {
    id: 'facefit',
    monogram: 'FF',
    name: 'FaceFit — AI Beauty & Balance',
    year: 'Nov 2024',
    washClass: 'bg-rose-wash',
    summary:
      'B.Tech AI project for facial beauty prediction & symmetry analysis using dlib 68-landmark detection, GLCM/Hu Moments, fine-tuned ResNet50, and a Flask API + Android app.',
    details: [
      'Built on SCUT-FBP5500 (5,500 labeled faces) with dlib frontal face detection, 68-point landmarks, and eye-aligned 224×224 preprocessing.',
      'Engineered 19 geometric ratios (14 facial + 5 symmetry), GLCM texture descriptors (contrast, energy, homogeneity, correlation), and 7 Hu Moments.',
      'Fine-tuned ResNet50 with ImageNet weights + feature fusion — lowering validation MSE from 0.3737 (RandomForest) to 0.2717 (RMSE 0.5213, MAE 0.4355).',
      'Served predictions, symmetry overlays, and exercise guidance via a RESTful Flask API connected to an Android app and web interface.',
    ],
    tags: ['Python', 'ResNet50', 'dlib', 'Flask API', 'Android'],
    note: 'Central University of Haryana · Built with Gautam Kumar Giri & Aastha Jha · Supervised by Mr. Anant Rajee Bara',
    links: [
      { label: 'Collaborator: Gautam Giri', href: APP_LINKS.gautamPortfolio },
    ],
  },
  {
    id: 'weather-app',
    monogram: 'Wx',
    name: 'Weather App',
    year: '2025',
    washClass: 'bg-amber-wash',
    summary:
      'Location-aware weather application fetching live forecasts, temperature, humidity, and sunrise/sunset cycles using BLoC architecture.',
    details: [
      'Retrieved and processed real-time weather telemetry via external REST APIs.',
      'Implemented automatic geolocation lookup with dynamic temperature, humidity, and solar timing cards.',
      'Applied BLoC state management for predictable business logic and responsive UI transitions.',
    ],
    tags: ['Flutter', 'BLoC', 'REST APIs'],
  },
  {
    id: 'drive-safe',
    monogram: 'DS',
    name: 'Drive Safe Engine',
    year: '2025 – 2026',
    washClass: 'bg-slate-wash',
    summary:
      'Background sensor monitoring and stream-based processing module built at The MetroMax Group for continuous driver activity capture.',
    details: [
      'Maintained resilient background data collection streams during active trips.',
      'Converted high-frequency motion and location deltas into readable UI indicators.',
      'Focused on stability, responsiveness, and continuous real-time state updates.',
    ],
    tags: ['Sensor Streams', 'Flutter', 'Real-Time'],
    note: 'Built during tenure at The MetroMax Group (Remote)',
    links: [{ label: 'Visit DriveQwest', href: APP_LINKS.driveqwest }],
  },
]

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Languages',
    items: ['C++', 'Python', 'Java', 'Dart', 'JavaScript'],
  },
  {
    category: 'Real-Time & Systems',
    items: [
      'Stream Processing',
      'Sensor Data Handling',
      'Socket-Based Communication',
      'Real-Time Updates',
    ],
  },
  {
    category: 'Frameworks & State',
    items: ['Flutter', 'Riverpod', 'Provider', 'BLoC', 'GetX', 'React.js'],
  },
  {
    category: 'Databases & Cloud',
    items: ['MySQL', 'MongoDB', 'PostgreSQL', 'Firebase'],
  },
  {
    category: 'Engineering & Tools',
    items: ['OOP', 'REST APIs', 'Git & GitHub', 'Linux', 'Android Studio', 'VS Code', 'Xcode'],
  },
]

export const EDUCATION: EducationItem[] = [
  {
    institution: 'Central University of Haryana',
    degree: 'B.Tech — Computer Science & Engineering',
    score: '74.4%',
    location: 'Mahendragarh, India',
    period: '2021 – 2025',
  },
  {
    institution: 'Lucknow Public College',
    degree: 'Class XII — U.P. Board',
    score: '89.6%',
    location: 'Lucknow, India',
    period: '2020 – 2021',
  },
]

export const CHAT_SUGGESTIONS = [
  "What's your tech stack?",
  'Tell me about DriveQwest',
  'Live apps on Play Store?',
  'Education & location',
]

export function getAssistantReply(query: string): string {
  const q = query.toLowerCase().trim()
  if (q.includes('stack') || q.includes('skill') || q.includes('tech') || q.includes('lang') || q.includes('c++') || q.includes('python') || q.includes('flutter')) {
    return "I work primarily with C++, Python, Java, Dart, and JavaScript. On the app & web side I use Flutter (Riverpod, BLoC, Provider, GetX) and React.js with PERN — backed by PostgreSQL, MongoDB, MySQL, and Firebase. I also specialize in real-time sensor streams and socket-based communication."
  }
  if (q.includes('driver') || q.includes('quest') || q.includes('qwest') || q.includes('drive safe') || q.includes('sensor')) {
    return "Driver Quest / DriveQwest (driveqwest.app, Oct 2025 – Jun 2026) uses C++, Python, Flutter, Riverpod, and Google Maps APIs to evaluate driving behavior in real time. I handled sensor data streams, event-by-event braking/acceleration scoring, and polyline route tracking."
  }
  if (q.includes('lono') || q.includes('pravisto') || q.includes('starkin') || q.includes('current') || q.includes('now') || q.includes('play')) {
    return "At Starkin Solutions (Aug 2026 – Present), I build LONO (digital loan platform) and contributed to both Pravisto User and Pravisto Partner apps — live on Google Play Store and Apple App Store! You can also find Yatri Cabs (Rider + Driver apps) live on Google Play."
  }
  if (q.includes('yatri') || q.includes('cab') || q.includes('socket') || q.includes('ride')) {
    return "Yatri Cabs (yatricabs.com) is a dual rider + driver ride-sharing suite live on Google Play, built with Flutter, Riverpod, REST APIs, and MongoDB. It features socket-based live updates and Firebase Cloud Messaging notifications."
  }
  if (q.includes('facefit') || q.includes('ai') || q.includes('deep learning') || q.includes('resnet') || q.includes('symmetry') || q.includes('graduation') || q.includes('minor') || q.includes('gautam') || q.includes('aastha')) {
    return "FaceFit (Nov 2024) was my B.Tech project at Central University of Haryana built with Gautam Kumar Giri (gautamgiri.dev) and Aastha Jha under Mr. Anant Rajee Bara. It combines dlib 68-point facial landmarks, 19 symmetry/facial ratios, GLCM & Hu Moments, and a fine-tuned ResNet50 model (MSE 0.2717, RMSE 0.5213, MAE 0.4355) served through a Flask API to an Android app."
  }
  if (q.includes('kisan') || q.includes('agri') || q.includes('farm') || q.includes('tool') || q.includes('website')) {
    return "I also developed Kisanmart Tools (kisanmarttools.com), a web platform for agricultural machinery and farm equipment where Indian farmers can browse equipment by category, compare products, and reach suppliers directly."
  }
  if (q.includes('weather') || q.includes('bloc')) {
    return "My Weather App (2025) is built with Flutter, BLoC state management, and external REST APIs for location-aware temperature, humidity, and sunrise/sunset tracking."
  }
  if (q.includes('experience') || q.includes('work') || q.includes('job') || q.includes('compan') || q.includes('metromax') || q.includes('aarsaar')) {
    return "I have 1+ years across three roles: Starkin Solutions Pvt. Ltd. (Full Stack, Aug 2026 – Present), The MetroMax Group (Flutter & live sensor streams, Oct 2025 – Jun 2026), and Aarsaar Technologies (Flutter & REST APIs, Dec 2024 – Sep 2025)."
  }
  if (q.includes('edu') || q.includes('college') || q.includes('degree') || q.includes('university') || q.includes('location') || q.includes('where') || q.includes('lucknow')) {
    return "I completed my B.Tech in Computer Science & Engineering from Central University of Haryana (2021–2025, 74.4%) and Class XII from Lucknow Public College (89.6%). I'm based in Lucknow, Uttar Pradesh, India."
  }
  if (q.includes('hire') || q.includes('contact') || q.includes('email') || q.includes('phone') || q.includes('reach') || q.includes('talk') || q.includes('available')) {
    return "You can reach me directly at maurayavishal47@gmail.com or +91 92649 24169. I'm excited to talk software development, real-time systems, networking, or system validation."
  }
  if (q.includes('hi') || q.includes('hello') || q.includes('hey')) {
    return "Hey! I'm Vishal's portfolio assistant. Ask me about live Play Store apps like Pravisto & Yatri Cabs, DriveQwest telemetry, or his C++ / Flutter / full-stack skills."
  }
  return "Good question! You can ask about my tech stack (C++, Python, Flutter, React/PERN), my roles at Starkin Solutions, MetroMax Group, and Aarsaar Tech, or live apps like Pravisto, DriveQwest, and Yatri Cabs. Or email maurayavishal47@gmail.com directly!"
}
