export type Discipline = "hardware" | "software";

export interface ArchitectureNode {
  layer: string;
  title: string;
  detail: string;
}

export interface ProjectMetric {
  label: string;
  value: string;
  note?: string;
}

export interface ProjectItem {
  slug: string;
  index: string;
  title: string;
  discipline: Discipline;
  category: string;
  tagline: string;
  image?: string;
  role?: string;
  team?: string;
  event?: string;
  achievement?: string;
  currentStatus: string;
  disclaimer?: string;
  problemStatement: string;
  motivation: string;
  proposedSolution: string;
  architectureSummary: string;
  architectureNodes: ArchitectureNode[];
  technologies: string[];
  plannedCapabilities?: string[];
  features?: string[];
  contributions: string[];
  developmentProcess: string[];
  resultsAndAchievements: string[];
  metrics?: ProjectMetric[];
  collaborators?: string[];
  mediaSlots: Array<{
    title: string;
    description: string;
  }>;
  links: Array<{
    label: string;
    href: string | null;
    placeholderNote: string;
  }>;
  requiredRoute: boolean;
}

export interface AchievementItem {
  id: string;
  title: string;
  award: string;
  event: string;
  projectTitle: string;
  projectSlug?: string;
  discipline: Discipline | "venture";
  summary: string;
}

export interface SkillGroup {
  id: string;
  name: string;
  discipline: Discipline | "core";
  summary: string;
  skills: Array<{
    name: string;
    context: string;
    relatedSlugs: string[];
  }>;
}

export interface PatentSlot {
  id: string;
  prototypeArea: string;
  statusNote: string;
  titlePlaceholder: string;
  applicationNumberPlaceholder: string;
  filingDatePlaceholder: string;
}

export const GITHUB_PROFILE_URL = "https://github.com/GHReddy456";

export const PROFILE = {
  name: "Gaddam Harieswar Reddy",
  shortMark: "HARI.",
  heroHeadline: "I BUILD AT THE INTERSECTION OF HARDWARE AND SOFTWARE.",
  heroSubtitle: "Software Engineer. Embedded Systems Developer. Researcher. Founder.",
  aboutIdentity: "Software Engineer | Embedded Systems Developer | Researcher | Student Founder",
  education: {
    degree: "Integrated M.Tech in Software Engineering",
    institution: "Vellore Institute of Technology, Andhra Pradesh",
    shortInstitution: "VIT-AP",
  },
  bioParagraphs: [
    "I am a Software Engineering student at VIT-AP with a strong interest in building technology that connects the digital and physical worlds.",
    "My work spans software engineering, embedded systems, IoT, artificial intelligence, computer vision and biotechnology.",
    "I enjoy approaching problems from an engineering perspective: understanding the underlying challenge, designing the architecture, building the system and testing it in the real world.",
    "Beyond individual projects, I am interested in developing products, leading teams, conducting research and exploring technologies that can create meaningful impact.",
    "I am currently building across multiple domains while developing ALGORA BIO SYSTEMS, a CleanTech venture exploring the intersection of microalgae biotechnology and environmental engineering.",
  ],
  hardwareIntro: {
    label: "THE HARDWARE GUY",
    headline: "I MAKE THINGS THAT EXIST.",
    description:
      "From microcontrollers and sensors to intelligent devices and physical prototypes, I enjoy turning ideas into working systems.",
    tags: [
      "Embedded Systems",
      "IoT Development",
      "ESP32 / ESP8266",
      "Robotics",
      "Electronics",
      "Sensor Integration",
      "Product Prototyping",
      "Biotechnology",
    ],
  },
  softwareIntro: {
    label: "THE SOFTWARE GUY",
    headline: "I BUILD THINGS THAT THINK.",
    description:
      "From intelligent applications and machine learning models to computer vision and AI powered systems, I build software that solves real world problems.",
    tags: [
      "Artificial Intelligence",
      "Machine Learning",
      "Computer Vision",
      "Full Stack Development",
      "Deep Learning",
      "Predictive Analytics",
      "Research",
      "Agentic Systems",
    ],
  },
};

export const PROJECTS: ProjectItem[] = [
  /* ----------------------------- HARDWARE ----------------------------- */
  {
    slug: "smart-grip",
    index: "01",
    title: "SMART GRIP",
    discipline: "hardware",
    category: "Assistive Technology / IoT / Embedded Systems",
    tagline: "Intelligent assistive glove ecosystem for hand movement and gesture interaction.",
    image: "/projects/smart-grip.png",
    currentStatus: "Active hardware prototype and companion mobile system architecture.",
    problemStatement:
      "People experiencing paralysis and motor related movement difficulties often struggle with everyday hand movements, object interaction, and operating household devices independently.",
    motivation:
      "Assistive wearables frequently treat every hand uniformly rather than adapting to individual hand geometry, side preference, and practical home control triggers.",
    proposedSolution:
      "A sensor integrated assistive glove combining multi finger flex sensing, inertial motion tracking, camera assisted hand measurement, gesture mapping, smart appliance control, and SOS alerting.",
    architectureSummary:
      "Five analog flex channels feed an ADS1115 ADC over I2C alongside an MPU6050 IMU connected to an ESP32 microcontroller, streaming calibrated telemetry through a Rust service layer, React Native client, and Firebase.",
    architectureNodes: [
      {
        layer: "Sensing Layer",
        title: "5 Flex Sensors + MPU6050",
        detail: "Captures per finger bending profiles and 6 axis wrist orientation on the glove.",
      },
      {
        layer: "Acquisition & Edge",
        title: "ADS1115 ADC + ESP32",
        detail: "Reads high resolution analog flex channels via I2C and transmits wireless gesture frames.",
      },
      {
        layer: "Sizing & Vision Pipeline",
        title: "Eight Photo Capture & Voxel Fit",
        detail: "Supports hand side selection, silhouette extraction, and voxel based measurement.",
      },
      {
        layer: "Control & Safety Layer",
        title: "React Native + Rust + Firebase",
        detail: "Maps calibrated gestures to smart appliance controls and emergency SOS notifications.",
      },
    ],
    technologies: ["ESP32", "Five Flex Sensors", "ADS1115", "MPU6050", "React Native", "Rust", "Firebase"],
    features: [
      "Hand side selection for left or right assistive configuration",
      "Eight photo hand capture workflow",
      "Hand silhouette extraction",
      "Voxel based measurement workflow",
      "Multi sensor integration and gesture mapping",
      "Smart appliance control and SOS functionality",
    ],
    contributions: [
      "Designed the embedded ESP32, ADS1115, flex sensor, and MPU6050 hardware wiring and telemetry pipeline.",
      "Architected the eight photo silhouette extraction and voxel based measurement workflow.",
      "Integrated gesture mapping with smart appliance triggers and SOS alert routing.",
    ],
    developmentProcess: [
      "Bench characterization of five flex sensors through the ADS1115 16 bit ADC.",
      "Sensor fusion pairing finger curvature with MPU6050 orientation gestures.",
      "Mobile workflow design for hand side selection, eight photo capture, and voxel estimation.",
      "Connected appliance actuation and SOS dispatch validation.",
    ],
    resultsAndAchievements: [
      "Integrated end to end sensing, calibration, gesture mapping, and SOS dispatch across embedded firmware and mobile UI.",
    ],
    mediaSlots: [
      { title: "Glove Prototype Hardware", description: "Photo slot for physical glove assembly, flex routing, and ESP32 enclosure." },
      { title: "Eight Photo Silhouette & Voxel View", description: "Media slot for hand silhouette extraction and voxel sizing captures." },
    ],
    links: [
      {
        label: "GitHub Repository",
        href: "https://github.com/GHReddy456/Smart_Grip",
        placeholderNote: "Public repository containing React Native Expo app, Stitch UI, backend, cv_service, and Docker Compose setup",
      },
      { label: "Hardware Documentation", href: null, placeholderNote: "Schematic and BOM document slot" },
    ],
    requiredRoute: true,
  },
  {
    slug: "algora",
    index: "02",
    title: "ALGORA BIO SYSTEMS",
    discipline: "hardware",
    category: "CleanTech / Biotechnology / Product Engineering",
    tagline: "Hybrid microalgae photobioreactor and multi stage air treatment system.",
    image: "/projects/algora.png",
    role: "Co founder",
    collaborators: ["Gaddam Harieswar Reddy", "Lingala Snigdha", "Anil Chowdary"],
    achievement: "Top 10 MSME recognition for ALGORA",
    currentStatus: "Venture prototype development, cultivation testing, and product enclosure engineering.",
    disclaimer:
      "Performance transparency notice: CO2 capture rates and air treatment throughput are actively under controlled testing and are not presented as independently verified metrics.",
    problemStatement:
      "Urban indoor and commercial spaces face accumulating particulate matter alongside elevated carbon dioxide, yet mechanical purifiers rely solely on passive filtration without biological carbon utilization.",
    motivation:
      "Combining biological microalgae cultivation with conventional particulate and gas filtration opens a path toward dual action environmental engineering.",
    proposedSolution:
      "A hybrid air treatment architecture uniting Chlorella vulgaris photobioreactor cultivation inside transparent PMMA columns with HEPA particulate filtration, activated carbon adsorption, controlled lighting, aeration, and ESP32 telemetry.",
    architectureSummary:
      "Ambient air passes through pre filtration, HEPA, and activated carbon stages while an aeration manifold circulates flow through illuminated transparent PMMA tanks housing Chlorella vulgaris monitored by ESP32 sensors.",
    architectureNodes: [
      {
        layer: "Biological Chamber",
        title: "Chlorella vulgaris + PMMA Tanks",
        detail: "Transparent polymethyl methacrylate reactor vessels supporting photosynthetic culture growth.",
      },
      {
        layer: "Filtration Stack",
        title: "HEPA + Activated Carbon",
        detail: "Mechanical particulate capture paired with porous adsorption before and around biological staging.",
      },
      {
        layer: "Life Support Subsystems",
        title: "Controlled Lighting & Aeration",
        detail: "Tuned illumination cycle and bubble aeration columns maintaining culture suspension.",
      },
      {
        layer: "Telemetry & Control",
        title: "ESP32 Environmental Monitoring",
        detail: "Tracks chamber conditions and orchestrates lighting and airflow inside the engineered enclosure.",
      },
    ],
    technologies: [
      "Chlorella vulgaris",
      "Photobioreactor Engineering",
      "Transparent PMMA Tanks",
      "HEPA Filtration",
      "Activated Carbon",
      "ESP32",
      "Environmental Monitoring",
      "Controlled Lighting",
      "Aeration Systems",
      "Product Enclosure Engineering",
    ],
    features: [
      "Desktop photobioreactor product concept",
      "Live Chlorella vulgaris algae cultivation experiments",
      "Layered HEPA and activated carbon filtration module",
      "ESP32 environmental sensor monitoring",
      "Scalable six foot algae tree architectural concept",
    ],
    contributions: [
      "Co founded ALGORA BIO SYSTEMS alongside Lingala Snigdha and Anil Chowdary.",
      "Engineered the ESP32 monitoring loop, lighting/aeration control, and physical enclosure architecture.",
      "Co developed both the compact desktop unit concept and the future six foot algae tree system vision.",
    ],
    developmentProcess: [
      "Laboratory cultivation trials observing Chlorella vulgaris growth under controlled lighting and aeration.",
      "Transparent PMMA tank sealing and manifold flow prototyping.",
      "Integration of HEPA and activated carbon stages within a unified industrial enclosure.",
      "Concept scaling from desktop air treatment unit to a six foot urban algae tree form factor.",
    ],
    resultsAndAchievements: [
      "Earned Top 10 MSME recognition for ALGORA.",
      "Completed desktop prototype concept and multi stage internal filtration architecture.",
    ],
    mediaSlots: [
      { title: "Desktop Photobioreactor Concept", description: "Media slot for enclosure renders and physical PMMA tank prototypes." },
      { title: "Cultivation Trials & Algae Tree Concept", description: "Media slot for Chlorella vulgaris flasks and six foot architectural concept." },
    ],
    links: [
      {
        label: "Algora Web Showcase",
        href: "https://algora-chi-mocha.vercel.app",
        placeholderNote: "Interactive React, Three.js, and GSAP showcase deployed on Vercel",
      },
      {
        label: "GitHub Repository",
        href: "https://github.com/GHReddy456/Algora",
        placeholderNote: "Public GitHub repository for the Algora interactive showcase",
      },
      { label: "Patent Status", href: "/research", placeholderNote: "See Research & IP section for verified filing placeholders" },
    ],
    requiredRoute: true,
  },
  {
    slug: "cabin-pulse",
    index: "03",
    title: "CABIN PULSE",
    discipline: "hardware",
    category: "IoT / Smart Campus",
    tagline: "Faculty availability and student notification ecosystem.",
    image: "/projects/cabin-pulse.jpg",
    achievement: "First Place · Engineering Clinics Expo Winter 2025–26",
    currentStatus: "Evolved from hardware prototype to software first campus availability architecture.",
    problemStatement:
      "Students routinely walk across campus to faculty cabins without knowing whether a professor is inside, in a meeting, or available for consultation.",
    motivation:
      "Eliminating wasted trips during busy academic hours improves student faculty coordination with minimal friction for instructors.",
    proposedSolution:
      "Started as a desk mounted IoT indicator node using ESP8266, capacitive touch, TFT display, and RGB indicator synced to Firebase Realtime Database, now evolving into a software first platform with authentication, office hour schedules, and live notifications.",
    architectureSummary:
      "Originally bridged ESP8266 touch input and cabin display hardware with Firebase Realtime Database; current architecture prioritizes verified student and faculty authentication and cloud driven office hour notifications.",
    architectureNodes: [
      {
        layer: "Original Cabin Node",
        title: "ESP8266 + TTP223 + TFT + RGB",
        detail: "Capacitive touch toggle updating cabin mounted TFT screen and RGB status light.",
      },
      {
        layer: "Realtime Sync",
        title: "Firebase Realtime Database",
        detail: "Low latency state synchronization between cabin status and client views.",
      },
      {
        layer: "Software First Evolution",
        title: "Role Based Auth & Office Hours",
        detail: "Dedicated faculty and student authentication removing mandatory hardware per door.",
      },
      {
        layer: "Notification Channel",
        title: "Live Availability Alerts",
        detail: "Instant updates when consultation windows open or change.",
      },
    ],
    technologies: [
      "ESP8266",
      "TTP223",
      "TFT Display",
      "RGB Indicator",
      "Firebase Realtime Database",
      "Authentication",
    ],
    contributions: [
      "Built the original ESP8266 hardware node with TTP223 touch sensor, TFT display, and RGB indicator.",
      "Connected hardware state updates to Firebase Realtime Database.",
      "Led the architectural transition toward a scalable software first campus deployment model.",
    ],
    developmentProcess: [
      "Prototyped the desk unit with instant tactile status switching.",
      "Synchronized real time cabin state through Firebase Realtime Database.",
      "Demonstrated at Engineering Clinics Expo Winter 2025–26.",
      "Refined roadmap into a zero friction software first availability system.",
    ],
    resultsAndAchievements: [
      "Awarded First Place at Engineering Clinics Expo Winter 2025–26.",
    ],
    mediaSlots: [
      { title: "ESP8266 Cabin Hardware Unit", description: "Media slot for TFT display, TTP223 touch pad, and RGB indicator hardware." },
      { title: "Software First Availability Portal", description: "Media slot for faculty office hour and student notification screens." },
    ],
    links: [
      {
        label: "GitHub Repository",
        href: "https://github.com/GHReddy456/CabinPulse",
        placeholderNote: "Public GitHub repository combining Next.js, Expo mobile workflows, vtop-bridge, and rust_vtop",
      },
      { label: "Expo Certificate / Showcase", href: null, placeholderNote: "Verification document slot" },
    ],
    requiredRoute: true,
  },
  {
    slug: "piezo-sos-shoes",
    index: "04",
    title: "PZT ENERGY STEP · PIEZO SOS SHOES",
    discipline: "hardware",
    category: "Wearable Technology / Piezoelectric & Emergency Systems",
    tagline: "Piezoelectric footwear architecture combining energy step sensing and stomp triggered distress concepts.",
    image: "/projects/pzt-shoes.png",
    currentStatus: "Experimental prototype with separate related button Telegram alert study.",
    disclaimer:
      "Note: The button triggered Telegram alert prototype is a separate related experiment and is documented distinctly from the stomp based piezoelectric sensing implementation.",
    problemStatement:
      "During high stress emergencies, pulling out a phone or unlocking a screen can be slow, conspicuous, or physically impossible.",
    motivation:
      "Footwear mounted input offers discreet, hands free emergency signaling triggered by intentional stomp cadence.",
    proposedSolution:
      "A piezoelectric sensing sole paired with ESP32 signal discrimination to recognize deliberate stomp signatures and transmit distress alerts, explored alongside a separate button triggered Telegram alert prototype.",
    architectureSummary:
      "Piezoelectric transducers embedded beneath the insole generate voltage spikes sampled by an ESP32 ADC to filter normal walking from deliberate multi stomp patterns before triggering wireless distress alerts.",
    architectureNodes: [
      {
        layer: "Input Transducer",
        title: "Piezoelectric Insole Array",
        detail: "Converts mechanical stomp impulses into measurable electrical pulses.",
      },
      {
        layer: "Signal Conditioning",
        title: "Threshold & Pattern Filtering",
        detail: "Separates rhythmic walking cadence from intentional emergency stomp sequences.",
      },
      {
        layer: "Microcontroller",
        title: "ESP32 Wireless Node",
        detail: "Evaluates impulse timing windows and dispatches emergency communication.",
      },
      {
        layer: "Related Experiment",
        title: "Button Triggered Telegram Bot",
        detail: "Independent hardware prototype testing rapid Telegram bot alert delivery.",
      },
    ],
    technologies: ["ESP32", "Piezoelectric Sensors", "Signal Thresholding", "Embedded C++", "Telegram Alert Prototype"],
    contributions: [
      "Explored stomp pattern detection logic and ESP32 communication pathways.",
      "Built and kept a clear engineering distinction between the stomp sensor concept and the standalone button Telegram prototype.",
    ],
    developmentProcess: [
      "Bench tested piezoelectric voltage responses across heel strike pressures.",
      "Designed debounce and sequence timing filters to reduce false triggers.",
      "Evaluated wireless Telegram alert delivery in a separate button based prototype.",
    ],
    resultsAndAchievements: [
      "Validated discrete emergency trigger mechanics across two complementary hardware experiments.",
    ],
    mediaSlots: [
      { title: "Sole Sensor Placement", description: "Media slot for piezoelectric element placement and wiring diagram." },
    ],
    links: [
      { label: "Experiment Notes", href: null, placeholderNote: "Hardware log slot" },
    ],
    requiredRoute: false,
  },
  {
    slug: "ai-faculty-pendant",
    index: "05",
    title: "AI FACULTY PENDANT",
    discipline: "hardware",
    category: "Wearable Computing / AI",
    tagline: "Wearable classroom audio capture pendant for structured student notes.",
    image: "/projects/ai-faculty-pendant.jpg",
    currentStatus: "Hardware research and wearable industrial design exploration.",
    problemStatement:
      "Students splitting attention between frantic manual note taking and live classroom dialogue frequently miss conceptual explanations.",
    motivation:
      "A lightweight, zero distraction wearable worn by an instructor can capture crisp near field audio for structured post lecture review.",
    proposedSolution:
      "An ESP32 based wearable pendant pairing compact microphone integration with an ergonomic magnetic charging case utilizing pogo pin contacts and an automated audio processing workflow.",
    architectureSummary:
      "Near field MEMS audio capture feeds an ESP32 wearable module housed in an unobtrusive pendant enclosure, recharging inside a custom magnetic dock via gold plated pogo pins before pushing audio into structured summarization.",
    architectureNodes: [
      {
        layer: "Acoustic Front End",
        title: "Microphone Integration",
        detail: "Captures directional lecture speech close to the speaker.",
      },
      {
        layer: "Wearable Core",
        title: "ESP32 Hardware Research",
        detail: "Low power capture, buffering, and wireless upload architecture.",
      },
      {
        layer: "Power & Dock",
        title: "Magnetic Case & Pogo Pin Charging",
        detail: "Self aligning magnetic dock for reliable daily classroom turnaround.",
      },
      {
        layer: "Post Processing",
        title: "Audio Processing Workflow",
        detail: "Transforms captured lecture recordings into structured student study notes.",
      },
    ],
    technologies: ["ESP32", "MEMS Microphone", "Pogo Pin Charging", "Magnetic Charging Case", "Wearable Design", "Audio Processing"],
    contributions: [
      "Researched ESP32 audio capture tradeoffs, battery budgets, and pogo pin magnetic dock ergonomics.",
      "Defined the lecture capture to structured student notes workflow.",
    ],
    developmentProcess: [
      "Evaluated microphone placement and ESP32 I2S audio buffering constraints.",
      "Sketched wearable pendant form factors alongside a magnetic pogo pin charging cradle.",
      "Mapped downstream transcription and structured note formatting stages.",
    ],
    resultsAndAchievements: [
      "Completed hardware feasibility research across acoustics, charging ergonomics, and note generation workflow.",
    ],
    mediaSlots: [
      { title: "Pendant & Pogo Pin Case Study", description: "Media slot for CAD shell concepts and charging pin layout." },
    ],
    links: [
      { label: "Hardware Research Brief", href: null, placeholderNote: "Concept specification slot" },
    ],
    requiredRoute: false,
  },
  {
    slug: "agentic-embedded-ide",
    index: "06",
    title: "AGENTIC EMBEDDED IDE",
    discipline: "hardware",
    category: "Developer Tools / Embedded Systems",
    tagline: "Hybrid agentic environment to automate microcontroller workflows.",
    currentStatus: "Architecture design and active development (all listed capabilities are planned or under development).",
    disclaimer:
      "Development notice: Capabilities listed below are planned or currently under active development and are not claimed as finished production features.",
    problemStatement:
      "Embedded developers waste significant time repeatedly copying compiler errors, pinouts, and boilerplate firmware back and forth between AI chat windows and microcontroller IDEs.",
    motivation:
      "Closing the loop between firmware generation, compilation diagnostics, and board flashing directly inside one agentic workspace removes manual friction.",
    proposedSolution:
      "A hybrid agentic development environment tailored for microcontrollers that connects AI assisted code generation directly to local compilation toolchains, error parsing, and iterative repair.",
    architectureSummary:
      "Planned multi stage loop linking an LLM firmware planner, board/pin constraint context, automated CLI compilation, compiler error diagnosis, and guided hardware project management.",
    architectureNodes: [
      {
        layer: "Authoring (Planned)",
        title: "Context Aware Code Generation",
        detail: "Generates pin safe firmware tailored to target MCU datasheets.",
      },
      {
        layer: "Toolchain Bridge (Under Dev)",
        title: "Automated Compilation",
        detail: "Invokes embedded build toolchains directly without manual copy paste.",
      },
      {
        layer: "Feedback Loop (Planned)",
        title: "Error Diagnosis & Correction",
        detail: "Parses linker and compiler errors to propose targeted patches.",
      },
      {
        layer: "Workspace (Planned)",
        title: "Embedded Project Management",
        detail: "Unifies board targets, serial monitors, and IDE interaction.",
      },
    ],
    technologies: ["Embedded Toolchains", "ESP32 / Arduino CLI", "Agentic Workflows", "TypeScript", "Compiler Diagnostics"],
    plannedCapabilities: [
      "Firmware code generation (Planned)",
      "Direct local compilation integration (Under development)",
      "Automated compiler error diagnosis (Planned)",
      "Iterative code correction loop (Planned)",
      "Tighter IDE interaction and serial telemetry (Planned)",
      "Embedded project management and hardware assistance (Planned)",
    ],
    contributions: [
      "Defined the core problem space from firsthand ESP32/ESP8266 iteration workflows.",
      "Architected the closed loop compile, diagnose, and patch agent workflow.",
    ],
    developmentProcess: [
      "Documented repetitive failure points in manual Arduino IDE / AI assistant workflows.",
      "Designed modular tool adapters separating code editing from toolchain execution.",
    ],
    resultsAndAchievements: [
      "Active prototype roadmap clearly separating planned specifications from implemented modules.",
    ],
    mediaSlots: [
      { title: "Agentic Loop Architecture", description: "Diagram slot for planned compile and error feedback loop." },
    ],
    links: [
      { label: "Design Specification", href: null, placeholderNote: "Roadmap documentation slot" },
    ],
    requiredRoute: false,
  },
  {
    slug: "smart-breeze-gun",
    index: "07",
    title: "SMART BREEZE GUN",
    discipline: "hardware",
    category: "Product Engineering / Embedded Hardware",
    tagline: "Ergonomic handheld multi nozzle hardware prototype with onboard OLED telemetry display.",
    image: "/projects/smart-breeze-gun.png",
    currentStatus: "3D industrial design concept and physical enclosure exploration.",
    problemStatement:
      "Handheld electromechanical consumer tools often lack balanced trigger ergonomics paired with direct onboard telemetry feedback.",
    motivation:
      "Combining custom contoured industrial grip geometry with an integrated side OLED display streamlines direct state inspection during handheld operation.",
    proposedSolution:
      "A rotary barrel handheld prototype featuring contoured grip curves, mechanical trigger actuation, and a side mounted microcontroller driven OLED status module.",
    architectureSummary:
      "Contoured dual tone polymer chassis housing a rotary multi barrel assembly, tactile trigger switch, internal wiring harness, and side mounted OLED display.",
    architectureNodes: [
      {
        layer: "Industrial Enclosure",
        title: "Ergonomic Contoured Shell",
        detail: "Balanced handheld grip geometry with contrast trigger accents.",
      },
      {
        layer: "Mechanical Assembly",
        title: "Rotary Multi Nozzle Drum",
        detail: "Indexed cylindrical barrel head mounted forward of the drive housing.",
      },
      {
        layer: "Status Readout",
        title: "Side Mounted OLED Display",
        detail: "Provides direct state visibility right at eye line during operation.",
      },
    ],
    technologies: ["Industrial Product Design", "3D Enclosure Modeling", "OLED Display", "Embedded Prototyping"],
    contributions: [
      "Designed the ergonomic handheld silhouette, barrel assembly layout, and integrated OLED mounting.",
    ],
    developmentProcess: [
      "Iterated grip curvature for balanced weight distribution and trigger reach.",
      "Integrated a recessed OLED module bay into the upper rear frame.",
    ],
    resultsAndAchievements: [
      "Completed 3D industrial concept visualization of the ergonomic handheld assembly.",
    ],
    mediaSlots: [
      { title: "3D Hardware Concept Render", description: "Industrial prototype render highlighting ergonomic curves and OLED placement." },
    ],
    links: [
      { label: "CAD & Spec Sheet", href: null, placeholderNote: "Hardware design documentation slot" },
    ],
    requiredRoute: false,
  },
  {
    slug: "lifi",
    index: "08",
    title: "LiFi ROUTER & RECEIVER",
    discipline: "hardware",
    category: "Optical Wireless / Networking Hardware",
    tagline: "High speed visible light optical data transmission concept from ceiling luminaire to receiver.",
    image: "/projects/lifi.png",
    currentStatus: "Hardware architecture visualization and optical communication concept.",
    problemStatement:
      "Crowded radio frequency channels face interference and localized security leakage in dense indoor workspaces.",
    motivation:
      "Modulating illumination LEDs for optical wireless communication confines data within line of sight light cones while leveraging existing room lighting geometry.",
    proposedSolution:
      "A dual unit LiFi router and optical receiver concept pairing an overhead modulated LED ceiling transmitter with a directional workspace optical receiver node.",
    architectureSummary:
      "An overhead LED luminaire driver modulates high frequency optical signals down a focused beam toward a desk receiver coupled to client computing hardware.",
    architectureNodes: [
      {
        layer: "Optical Transmitter",
        title: "Ceiling LiFi Router",
        detail: "Modulates digital data streams across high frequency visible illumination.",
      },
      {
        layer: "Optical Channel",
        title: "Directional Light Cone",
        detail: "Delivers localized line of sight optical packets across the desk zone.",
      },
      {
        layer: "Receiver Front End",
        title: "Photodiode Receiver Node",
        detail: "Captures and demodulates incoming optical pulses for connected devices.",
      },
    ],
    technologies: ["Optical Wireless (LiFi)", "LED Modulation", "Photodiode Receiver", "Embedded Hardware"],
    contributions: [
      "Conceptualized the ceiling transmitter and workspace receiver system architecture.",
    ],
    developmentProcess: [
      "Modeled overhead illumination cone coverage and desktop receiver placement.",
      "Visualized transmitter to receiver optical data pathway for indoor workstations.",
    ],
    resultsAndAchievements: [
      "Produced end to end architectural visualization of the optical router and receiver concept.",
    ],
    mediaSlots: [
      { title: "Optical Link Concept Render", description: "Ceiling LiFi luminaire transmitting modulated data beam to receiver." },
    ],
    links: [
      { label: "Optical Spec Brief", href: null, placeholderNote: "System specification slot" },
    ],
    requiredRoute: false,
  },

  /* ----------------------------- SOFTWARE ----------------------------- */
  {
    slug: "eadf-net",
    index: "01",
    title: "EADF-Net",
    discipline: "software",
    category: "Deep Learning / Research / Computer Vision",
    tagline: "Remote sensing semantic segmentation architecture benchmarked on LoveDA.",
    currentStatus: "Completed research evaluation on LoveDA validation split; publication details placeholder ready.",
    problemStatement:
      "High resolution remote sensing imagery mixes fine urban structures with irregular rural terrain, causing standard decoders to blur boundary edges and lose multi scale spatial context.",
    motivation:
      "Improving boundary fidelity and multi scale feature fusion while keeping parameter counts compact (~7.7M) enables practical deployment in geospatial analysis.",
    proposedSolution:
      "EADF-Net introduces an Edge Aware Dual Fusion architecture trained and evaluated on the LoveDA remote sensing benchmark, surpassing the SGDC-DeepLab baseline by 2.83 percentage points in mIoU.",
    architectureSummary:
      "Multi scale encoder features pass through parallel attention and edge refinement branches before dual fusion decoding into high resolution pixel wise semantic class maps.",
    architectureNodes: [
      {
        layer: "Dataset Pipeline",
        title: "LoveDA Benchmark Split",
        detail: "2,731 training aerial scenes paired with 304 validation scenes across urban and rural domains.",
      },
      {
        layer: "Feature Extraction",
        title: "Compact ~7.7M Backbone",
        detail: "Extracts multi resolution semantic representations under tight parameter efficiency.",
      },
      {
        layer: "Dual Fusion Module",
        title: "Edge & Context Fusion",
        detail: "Reconciles fine structural boundaries with global land cover semantics.",
      },
      {
        layer: "Evaluation",
        title: "64.03 mIoU vs 61.20 Baseline",
        detail: "Outperforms SGDC-DeepLab by +2.83 percentage points across LoveDA classes.",
      },
    ],
    technologies: ["PyTorch", "Computer Vision", "Semantic Segmentation", "Deep Learning", "LoveDA Dataset"],
    metrics: [
      { label: "EADF-Net mIoU", value: "64.03%", note: "LoveDA validation benchmark" },
      { label: "Baseline (SGDC-DeepLab)", value: "61.20%", note: "Comparative reference" },
      { label: "mIoU Improvement", value: "+2.83 pp", note: "Over SGDC-DeepLab baseline" },
      { label: "Model Parameters", value: "~7.7M", note: "Compact parameter footprint" },
      { label: "Training Images", value: "2,731", note: "LoveDA training split" },
      { label: "Validation Images", value: "304", note: "LoveDA validation split" },
    ],
    contributions: [
      "Designed, trained, and evaluated EADF-Net on the LoveDA dataset split.",
      "Conducted controlled comparisons against the SGDC-DeepLab baseline.",
      "Analyzed qualitative segmentation masks against ground truth labels.",
    ],
    developmentProcess: [
      "Prepared LoveDA training (2,731 images) and validation (304 images) evaluation splits.",
      "Implemented edge aware dual fusion blocks in PyTorch maintaining ~7.7M parameters.",
      "Benchmarked mIoU convergence against SGDC-DeepLab (61.20 mIoU baseline).",
      "Inspected boundary predictions versus ground truth masks across urban and rural tiles.",
    ],
    resultsAndAchievements: [
      "Achieved 64.03 mIoU on LoveDA, improving upon SGDC-DeepLab (61.20) by 2.83 percentage points.",
    ],
    mediaSlots: [
      { title: "Ground Truth vs Prediction Tiles", description: "Visual slot for LoveDA RGB inputs, ground truth masks, SGDC-DeepLab, and EADF-Net predictions." },
      { title: "Training & Loss Curves", description: "Visual slot for validation mIoU progression logs." },
    ],
    links: [
      { label: "Paper / Preprint", href: null, placeholderNote: "Publication details & DOI slot (pending verification)" },
      { label: "Model Checkpoint", href: null, placeholderNote: "Weights checkpoint URL slot (pending release)" },
      { label: "GitHub Code", href: null, placeholderNote: "Repository URL slot (pending public link)" },
    ],
    requiredRoute: true,
  },
  {
    slug: "medsage",
    index: "02",
    title: "MEDSAGE",
    discipline: "software",
    category: "Healthcare AI",
    tagline: "AI powered medical report analysis pairing MedSAM and Gemini reasoning.",
    event: "Radiothon Winter 2026",
    achievement: "Third Place · Radiothon Winter 2026",
    currentStatus: "Award winning hackathon clinical workflow prototype.",
    problemStatement:
      "Interpreting dense medical scans alongside unstructured diagnostic reports creates cognitive friction and slows initial review workflows.",
    motivation:
      "Pairing dedicated medical image segmentation with multimodal reasoning offers clearer visual localization alongside structured report summaries.",
    proposedSolution:
      "An AI powered medical report analysis application combining MedSAM segmentation masks with Gemini based multimodal interpretation to surface annotated imaging context and readable report breakdowns.",
    architectureSummary:
      "Medical scans pass through MedSAM for targeted anatomical region segmentation while extracted findings and scan context feed Gemini based analysis to synthesize structured review insights.",
    architectureNodes: [
      {
        layer: "Imaging Input",
        title: "Radiology Scan Ingestion",
        detail: "Accepts medical imaging frames and diagnostic text reports.",
      },
      {
        layer: "Vision Segmentation",
        title: "MedSAM Region Masking",
        detail: "Isolates clinically relevant structures directly on medical imagery.",
      },
      {
        layer: "Multimodal Synthesis",
        title: "Gemini Report Reasoning",
        detail: "Structures complex radiology findings into clear clinical summaries.",
      },
      {
        layer: "Clinician Interface",
        title: "Unified Review Dashboard",
        detail: "Displays segmented overlays beside generated analysis notes.",
      },
    ],
    technologies: ["MedSAM", "Gemini API", "Python", "Computer Vision", "Healthcare AI"],
    contributions: [
      "Integrated MedSAM segmentation workflows with Gemini multimodal report synthesis.",
      "Designed the end to end medical imaging and report inspection interface.",
    ],
    developmentProcess: [
      "Set up MedSAM inference masks for medical scan regions.",
      "Connected structured prompting pipelines for Gemini report breakdown.",
      "Presented live workflow to judging panel at Radiothon Winter 2026.",
    ],
    resultsAndAchievements: [
      "Won Third Place at Radiothon Winter 2026.",
    ],
    mediaSlots: [
      { title: "MedSAM Overlay & Report View", description: "Media slot for segmented radiology scan output and summary interface." },
    ],
    links: [
      {
        label: "Live Web App",
        href: "https://medi-sage-six.vercel.app",
        placeholderNote: "Deployed MedSage platform on Vercel",
      },
      {
        label: "GitHub Repository",
        href: "https://github.com/GHReddy456/MediSage1",
        placeholderNote: "MedSage application repository with Gemini 2.0 Flash and medical backend",
      },
      {
        label: "ML API Service",
        href: "https://github.com/GHReddy456/ML_API_MediSage-",
        placeholderNote: "Dedicated LiteMedSAM segmentation and Django integration API repository",
      },
    ],
    requiredRoute: true,
  },
  {
    slug: "crisisworld",
    index: "03",
    title: "CRISISWORLD",
    discipline: "software",
    category: "AI Simulation / Disaster Management",
    tagline: "Disaster simulation environment modeling scenarios and AI assisted response policies.",
    event: "Meta PyTorch OpenEnv × Scaler",
    achievement: "Finalist · Meta PyTorch OpenEnv × Scaler",
    currentStatus: "Competition finalist simulation environment.",
    problemStatement:
      "Emergency response planners lack safe, reproducible environments to test resource allocation and decision policies under rapidly shifting crisis dynamics.",
    motivation:
      "Open ended simulation environments allow autonomous agents and human planners to stress test response strategies before real world deployment.",
    proposedSolution:
      "An intelligent disaster simulation environment designed to model evolving crisis scenarios and evaluate AI assisted response strategies within an OpenEnv PyTorch ecosystem.",
    architectureSummary:
      "Discrete environment state engine modeling hazard propagation, resource constraints, and response actions, coupled with PyTorch agent observation and reward evaluation loops.",
    architectureNodes: [
      {
        layer: "Environment Core",
        title: "Scenario State Engine",
        detail: "Simulates cascading disaster conditions, affected zones, and resource availability.",
      },
      {
        layer: "Observation Space",
        title: "OpenEnv Agent Interface",
        detail: "Exposes structured crisis telemetry for AI policy evaluation.",
      },
      {
        layer: "Decision Engine",
        title: "AI Assisted Response Policies",
        detail: "Tests prioritization and dispatch actions under constrained timelines.",
      },
      {
        layer: "Telemetry",
        title: "Outcome Scoring & Replay",
        detail: "Tracks scenario stability and strategy tradeoffs across simulation rollouts.",
      },
    ],
    technologies: ["PyTorch", "OpenEnv", "FastAPI", "React", "WebSockets", "GRPO LLaMA", "Docker"],
    contributions: [
      "Architected the crisis simulation mechanics and AI response evaluation workflow.",
      "Built scenario dynamics tailored for Meta PyTorch OpenEnv × Scaler review.",
    ],
    developmentProcess: [
      "Modeled core disaster escalation rules and response action space.",
      "Integrated PyTorch OpenEnv observation and step loops.",
      "Advanced to Finalist stage at Meta PyTorch OpenEnv × Scaler.",
    ],
    resultsAndAchievements: [
      "Selected as a Finalist in Meta PyTorch OpenEnv × Scaler.",
    ],
    mediaSlots: [
      { title: "Simulation Rollout View", description: "Media slot for crisis grid state and policy telemetry." },
    ],
    links: [
      {
        label: "GitHub Repository",
        href: "https://github.com/GHReddy456/Vijayawada_MetaXScaler_City",
        placeholderNote: "Multi agent RL disaster simulator repository (FastAPI, React, WebSockets, GRPO LLaMA, Apache-2.0)",
      },
    ],
    requiredRoute: true,
  },
  {
    slug: "intelli-credit",
    index: "04",
    title: "INTELLI-CREDIT / CREDON",
    discipline: "software",
    category: "FinTech / Explainable AI",
    tagline: "Explainable credit appraisal uniting XGBoost, SHAP, NetworkX, and Ollama CAM drafting.",
    event: "Vivriti / IIT Hyderabad Challenge",
    currentStatus: "Full stack explainable credit appraisal prototype.",
    problemStatement:
      "Corporate credit appraisal requires synthesizing opaque risk scores, interconnected entity networks, and lengthy Credit Appraisal Memos (CAM), often lacking transparent explainability.",
    motivation:
      "Credit analysts need both quantitative explainability and structural network visibility before signing off on institutional lending decisions.",
    proposedSolution:
      "A credit appraisal and risk analysis platform uniting XGBoost scoring, SHAP feature attributions, NetworkX relationship graphs, and local Ollama CAM drafting inside a React and FastAPI stack.",
    architectureSummary:
      "React frontend communicates with FastAPI endpoints orchestrating XGBoost credit scoring, SHAP local explanations, NetworkX borrower relationship graphs, and Ollama assisted Credit Appraisal Memo generation.",
    architectureNodes: [
      {
        layer: "Client Workspace",
        title: "React Appraisal UI",
        detail: "Interactive dashboard displaying risk breakdown, graph topology, and CAM drafts.",
      },
      {
        layer: "API Orchestration",
        title: "FastAPI Backend",
        detail: "Coordinates inference, explainability computation, and document synthesis.",
      },
      {
        layer: "Explainable Risk Engine",
        title: "XGBoost + SHAP",
        detail: "Generates transparent feature level risk drivers behind every credit score.",
      },
      {
        layer: "Graph & Memo Layer",
        title: "NetworkX + Ollama",
        detail: "Maps entity relationships and drafts structured Credit Appraisal Memos locally.",
      },
    ],
    technologies: ["React", "FastAPI", "XGBoost", "SHAP", "NetworkX", "Ollama", "Python"],
    features: [
      "Quantitative credit risk modeling",
      "SHAP feature attribution explainability",
      "NetworkX entity relationship graph analysis",
      "Automated CAM generation workflow via Ollama",
    ],
    contributions: [
      "Built the end to end FastAPI and React pipeline unifying risk models, SHAP explanations, and NetworkX graphs.",
      "Integrated local Ollama inference into the Credit Appraisal Memo (CAM) workflow.",
    ],
    developmentProcess: [
      "Trained and calibrated XGBoost credit scoring baselines with SHAP explainability.",
      "Constructed NetworkX graph queries highlighting corporate counterparty exposures.",
      "Built automated CAM synthesis pipelines for the Vivriti / IIT Hyderabad challenge.",
    ],
    resultsAndAchievements: [
      "Delivered a complete explainable credit risk and CAM synthesis prototype for the Vivriti / IIT Hyderabad challenge.",
    ],
    mediaSlots: [
      { title: "SHAP & Relationship Graph Workspace", description: "Media slot for risk attribution plots and NetworkX topology views." },
    ],
    links: [
      {
        label: "GitHub Repository",
        href: "https://github.com/GHReddy456/intelli_credit",
        placeholderNote: "Public repository for Intelli Credit (credON) underwriting and CAM generation platform",
      },
    ],
    requiredRoute: true,
  },
  {
    slug: "india-post",
    index: "05",
    title: "INDIA POST DELAY PREDICTION",
    discipline: "software",
    category: "Predictive Analytics / Logistics",
    tagline: "Postal delivery delay prediction fusing XGBoost and Google Maps routing telemetry.",
    event: "Postathon 2025",
    team: "Smart Trackers / Team Pumpkin",
    role: "Team Leader",
    achievement: "Special Recognition · Postathon 2025",
    currentStatus: "Completed predictive logistics challenge submission.",
    problemStatement:
      "Postal and parcel delivery timelines vary across transit corridors, weather, and routing complexity, making accurate arrival forecasts difficult for logistics operators.",
    motivation:
      "Combining historical transit signatures with spatial route data empowers proactive delay flagging before bottlenecks cascade.",
    proposedSolution:
      "A machine learning delivery delay prediction system fusing gradient boosted tabular modeling in XGBoost with live route distance and corridor context from Google Maps.",
    architectureSummary:
      "Route origin, destination, and transit features enriched through Google Maps feed an XGBoost prediction pipeline outputting corridor delay probabilities and ETA risk windows.",
    architectureNodes: [
      {
        layer: "Spatial Enrichment",
        title: "Google Maps Route Signals",
        detail: "Extracts route geometry, transit corridor distance, and regional travel indicators.",
      },
      {
        layer: "Feature Engineering",
        title: "Corridor & Temporal Encoding",
        detail: "Combines dispatch timing, hub transitions, and route metrics.",
      },
      {
        layer: "Prediction Core",
        title: "XGBoost Delay Classifier",
        detail: "Estimates probability and severity of postal shipment delays.",
      },
      {
        layer: "Operations View",
        title: "Delay Risk Dashboard",
        detail: "Surfaces flagged shipments and route insights for logistics planning.",
      },
    ],
    technologies: ["XGBoost", "Google Maps API", "Python", "Predictive Analytics", "Machine Learning"],
    contributions: [
      "Led Team Smart Trackers / Team Pumpkin through model architecture, Google Maps integration, and presentation.",
      "Engineered XGBoost delay prediction pipelines and routing feature extraction.",
    ],
    developmentProcess: [
      "Led team ideation and problem scoping for national postal corridor bottlenecks.",
      "Fused route signals from Google Maps with XGBoost delay predictors.",
      "Pitched final solution at Postathon 2025.",
    ],
    resultsAndAchievements: [
      "Earned Special Recognition at Postathon 2025.",
    ],
    mediaSlots: [
      { title: "Route Delay Visualization", description: "Media slot for transit corridor mapping and model output screen." },
    ],
    links: [
      {
        label: "GitHub Repository",
        href: "https://github.com/GHReddy456/SmartPost-Post-Athon",
        placeholderNote: "Public SmartPost repository with Capacitor mobile wrapper and ETA analytics screens",
      },
    ],
    requiredRoute: true,
  },
  {
    slug: "virtual-chemistry-lab",
    index: "06",
    title: "VIRTUAL CHEMISTRY LAB",
    discipline: "software",
    category: "Educational Technology",
    tagline: "Interactive virtual chemistry laboratory simulating chemical experiments digitally.",
    event: "SimVerse 2025",
    role: "Team Leader",
    achievement: "First Place · SimVerse 2025",
    currentStatus: "First place winning interactive simulation platform.",
    problemStatement:
      "Many students lack consistent, safe laboratory access to repeat chemical experiments, test reagent proportions, and observe reaction dynamics firsthand.",
    motivation:
      "Interactive digital simulation lets learners experiment freely, test hypotheses safely, and grasp reaction mechanics visually.",
    proposedSolution:
      "An interactive virtual chemistry laboratory built to simulate chemistry experiments, procedural steps, and reaction behaviors inside a responsive digital environment.",
    architectureSummary:
      "Interactive state engine governing glassware, reagent mixing rules, reaction observations, and guided educational experiment modules.",
    architectureNodes: [
      {
        layer: "Experiment Engine",
        title: "Reaction State Rules",
        detail: "Models reagent combinations, visual color shifts, and procedural steps.",
      },
      {
        layer: "Interactive Bench",
        title: "Virtual Apparatus Controls",
        detail: "Lets students pour, heat, and mix virtual samples interactively.",
      },
      {
        layer: "Learning Guidance",
        title: "Observation & Feedback",
        detail: "Presents real time experiment outcomes and guided lab prompts.",
      },
    ],
    technologies: ["TypeScript", "Interactive Simulation", "Web UI", "Educational Technology"],
    contributions: [
      "Led the team architecture and interactive simulation design for SimVerse 2025.",
      "Coordinated user flow, visual reaction feedback, and live competition demonstration.",
    ],
    developmentProcess: [
      "Mapped core curriculum experiments into modular digital apparatus interactions.",
      "Built responsive reaction feedback and safety free exploration flows.",
      "Demonstrated live at SimVerse 2025.",
    ],
    resultsAndAchievements: [
      "Awarded First Place at SimVerse 2025.",
    ],
    mediaSlots: [
      { title: "Virtual Lab Bench Interface", description: "Media slot for interactive glassware and chemical reaction UI." },
    ],
    links: [
      {
        label: "SimVerse Live Lab",
        href: "https://simverse-vitap-chemlab.vercel.app/",
        placeholderNote: "Deployed interactive virtual chemistry laboratory on Vercel",
      },
      {
        label: "GitHub Repository",
        href: "https://github.com/GHReddy456/ChemistryLab-Virtual-Simulation-VIT-AP",
        placeholderNote: "Public repository for the VIT-AP Virtual Chemistry Simulation platform",
      },
    ],
    requiredRoute: true,
  },
  {
    slug: "dl-solar-panel-contamination",
    index: "07",
    title: "SOLAR PANEL CONTAMINATION AI",
    discipline: "software",
    category: "Computer Vision / Deep Learning",
    tagline: "Multi label solar panel contamination inspection pipeline comparing ResNet50, VGG16, and AlexNet with Grad-CAM spatial localization.",
    role: "Deep Learning Engineer",
    currentStatus: "Open Source Computer Vision Inspection Pipeline",
    problemStatement:
      "Photovoltaic arrays experience measurable efficiency losses from surface soiling and physical faults, requiring automated multi label visual triage before field maintenance dispatch.",
    motivation:
      "Standard single class classifiers miss co occurring contaminants such as simultaneous dust accumulation and bird droppings without explaining which module region triggered the alert.",
    proposedSolution:
      "Implemented a comparative deep learning pipeline evaluating ResNet50, VGG16, and AlexNet architectures with Grad-CAM heatmaps, contamination area estimation, and priority reporting.",
    architectureSummary:
      "Input panel image ingestion -> Multi label CNN feature extraction (ResNet50, VGG16, AlexNet) -> Grad-CAM localization heatmap generation -> Surface area estimation and cleaning priority report.",
    architectureNodes: [
      { layer: "01 · Backbone", title: "CNN Backbone Suite", detail: "Evaluates ResNet50, VGG16, and AlexNet for multi label defect and soiling classification." },
      { layer: "02 · Taxonomy", title: "Six State Classification", detail: "Identifies bird dropping, debris, dust, physical damage, snow, and clean panel states." },
      { layer: "03 · Explainability", title: "Grad-CAM Localization", detail: "Generates spatial class activation heatmaps pinpointing contaminated photovoltaic regions." },
      { layer: "04 · Reporting", title: "Area & Priority Output", detail: "Computes affected surface coverage estimates and assigns actionable cleaning priority tiers." },
    ],
    technologies: ["Python", "PyTorch", "ResNet50", "VGG16", "AlexNet", "Grad-CAM", "Computer Vision"],
    features: [
      "Multi label classification across bird dropping, debris, dust, physical damage, snow, and clean states",
      "Grad-CAM spatial activation overlays explaining prediction regions",
      "Automated contamination surface area estimation and cleaning priority scoring",
      "Structured inspection output comparing ResNet50, VGG16, and AlexNet behavior",
    ],
    contributions: [
      "Designed and implemented the complete multi label solar panel inspection and localization pipeline.",
      "Integrated Grad-CAM visualization alongside area estimation and priority classification logic.",
      "Documented comparative evaluation runs across ResNet50, VGG16, and AlexNet architectures.",
    ],
    developmentProcess: [
      "Curated multi label photovoltaic contamination categories and preprocessing transforms.",
      "Trained and benchmarked ResNet50, VGG16, and AlexNet inspection heads.",
      "Added Grad-CAM hooks and heuristic surface coverage estimation to produce field reports.",
    ],
    resultsAndAchievements: [
      "Delivered an end to end visual inspection and explainable localization pipeline hosted on GitHub.",
    ],
    mediaSlots: [
      { title: "Grad-CAM Localization Heatmap", description: "Overlay visualizing detected dust, debris, and damage zones across solar cells." },
    ],
    links: [
      {
        label: "GitHub Repository",
        href: "https://github.com/GHReddy456/DL_SolarPanel_Contamination",
        placeholderNote: "Public deep learning pipeline repository on GitHub",
      },
    ],
    requiredRoute: true,
  },
  {
    slug: "quantedge",
    index: "08",
    title: "QUANTEDGE",
    discipline: "software",
    category: "FinTech / Algorithmic Terminal",
    tagline: "Full stack financial research terminal and paper trading simulator for Indian NSE/BSE and US NASDAQ/NYSE equities.",
    role: "Full Stack & Algorithms Engineer",
    event: "STS3007 Advanced Competitive Coding I",
    achievement: "Academic Engineering Capstone · 13 CS Algorithms Integrated",
    currentStatus: "Full Stack Monorepo & Algorithmic Market Terminal",
    problemStatement:
      "Retail learners and algorithm engineers rarely see classical computer science algorithms connected directly to live candlestick terminals and simulated order execution.",
    motivation:
      "Bridge data structures and competitive algorithms with a responsive multi market equity workstation spanning Indian and US exchanges.",
    proposedSolution:
      "Engineered QuantEdge as a structured monorepo combining an interactive SVG candlestick charting terminal, stock screener, paper trading simulator, and 13 modular algorithms.",
    architectureSummary:
      "Monorepo workspace (apps frontend + packages/algorithms + docs) -> Multi market ticker screener -> Interactive SVG candlestick terminal (1m to 1W) -> Paper trading portfolio simulator.",
    architectureNodes: [
      { layer: "01 · Workspaces", title: "Monorepo Packages", detail: "Separates application UI under apps from reusable TypeScript algorithm engines under packages/algorithms." },
      { layer: "02 · Markets", title: "NSE/BSE & NASDAQ/NYSE", detail: "Supports cross exchange filtering and screening across Indian and US equity instruments." },
      { layer: "03 · Charting", title: "SVG Candlestick Engine", detail: "Renders interactive multi timeframe candlestick charts spanning 1m through 1W intervals." },
      { layer: "04 · Simulation", title: "Paper Trading & 13 Algorithms", detail: "Connects simulated portfolio execution with 13 integrated computer science algorithms." },
    ],
    technologies: ["TypeScript", "React", "SVG Charting", "Algorithms", "Paper Trading", "Monorepo"],
    features: [
      "Interactive SVG candlestick terminal with 1m to 1W timeframe switching",
      "Equity stock screener covering Indian NSE/BSE and US NASDAQ/NYSE symbols",
      "Simulated paper trading workflow with portfolio tracking",
      "Modular packages/algorithms library uniting 13 computer science algorithms",
    ],
    contributions: [
      "Architected the QuantEdge monorepo spanning application views, algorithm packages, and documentation.",
      "Implemented interactive SVG candlestick charts and multi market screening workflows.",
      "Integrated 13 computer science algorithms for STS3007 Advanced Competitive Coding I.",
    ],
    developmentProcess: [
      "Designed modular algorithm packages in TypeScript before binding chart and screener views.",
      "Constructed responsive terminal panels for OHLC candlestick rendering and order simulation.",
      "Documented architectural flows and algorithmic implementations inside the workspace docs.",
    ],
    resultsAndAchievements: [
      "Completed full stack STS3007 Advanced Competitive Coding I financial terminal integrating 13 algorithms.",
    ],
    mediaSlots: [
      { title: "QuantEdge Candlestick Workspace", description: "Multi timeframe equity terminal and paper trading order panel." },
    ],
    links: [
      {
        label: "GitHub Repository",
        href: "https://github.com/GHReddy456/QuantEdge",
        placeholderNote: "Public monorepo with apps, packages/algorithms, and engineering documentation",
      },
    ],
    requiredRoute: true,
  },
  {
    slug: "energenious-ai",
    index: "09",
    title: "ENERGENIOUS AI",
    discipline: "software",
    category: "CleanTech AI / Energy Optimization",
    tagline: "Full stack renewable energy platform forecasting generation and optimizing grid distribution with hybrid ML and Google OR-Tools.",
    role: "Full Stack & ML Systems Engineer",
    currentStatus: "Full Stack Hybrid ML Platform",
    problemStatement:
      "Renewable generation fluctuates with irradiance and load demand, creating grid imbalances unless short term forecasts feed directly into mathematical dispatch optimization.",
    motivation:
      "Combine deep sequence models, statistical forecasters, and constraint solvers in one cohesive web and API platform.",
    proposedSolution:
      "Built Energenious AI uniting a React 18 and Chart.js dashboard with a Python FastAPI service, Motor async MongoDB storage, hybrid forecasting (LSTM, Prophet, XGBoost, OpenSTEF), and OR-Tools optimization.",
    architectureSummary:
      "React 18 + Vite + Tailwind CSS + Chart.js client -> Python FastAPI orchestration -> Hybrid ML stack (LSTM TensorFlow, Prophet, XGBoost, OpenSTEF) + Google OR-Tools -> Async MongoDB persistence.",
    architectureNodes: [
      { layer: "01 · Frontend", title: "React 18 Telemetry UI", detail: "Visualizes generation curves and load profiles using Vite, Tailwind CSS, and Chart.js." },
      { layer: "02 · API Layer", title: "Python FastAPI + MongoDB", detail: "Serves low latency forecasting endpoints backed by MongoDB via the async Motor driver." },
      { layer: "03 · Forecasting", title: "Hybrid Ensemble Suite", detail: "Combines TensorFlow LSTM, Prophet, XGBoost, and OpenSTEF energy load pipelines." },
      { layer: "04 · Dispatch", title: "Google OR-Tools Solver", detail: "Optimizes renewable allocation and consumption schedules against grid constraints." },
    ],
    technologies: ["React", "Vite", "Tailwind CSS", "Chart.js", "Python", "FastAPI", "MongoDB", "TensorFlow", "Prophet", "XGBoost", "OpenSTEF", "Google OR-Tools"],
    features: [
      "Hybrid renewable forecasting using LSTM (TensorFlow), Prophet, XGBoost, and OpenSTEF",
      "Constraint based distribution scheduling powered by Google OR-Tools",
      "Asynchronous Python FastAPI backend persisted in MongoDB through Motor",
      "Interactive Chart.js operational visualizations styled with Tailwind CSS",
    ],
    contributions: [
      "Integrated frontend analytics, FastAPI backend endpoints, and MongoDB Motor persistence.",
      "Unified multi model forecasting workflows with Google OR-Tools dispatch optimization.",
    ],
    developmentProcess: [
      "Scaffolded React 18 and Chart.js renewable telemetry views.",
      "Built FastAPI inference routes interfacing with LSTM, Prophet, XGBoost, and OpenSTEF modules.",
      "Connected Google OR-Tools solver logic for automated energy allocation recommendations.",
    ],
    resultsAndAchievements: [
      "Shipped a complete hybrid ML and combinatorial optimization codebase on GitHub.",
    ],
    mediaSlots: [
      { title: "Grid Load & Forecast Dashboard", description: "Interactive Chart.js renewable generation and distribution curve interface." },
    ],
    links: [
      {
        label: "GitHub Repository",
        href: "https://github.com/GHReddy456/Energenious_AI",
        placeholderNote: "Public full stack renewable forecasting and OR-Tools repository",
      },
    ],
    requiredRoute: true,
  },
  {
    slug: "faculty-ranker",
    index: "10",
    title: "FACULTY RANKER",
    discipline: "software",
    category: "Web Platform / Campus Discovery",
    tagline: "Next.js web application for exploring faculty profiles, searching specializations, and browsing academic insights.",
    role: "Full Stack Web Developer",
    currentStatus: "Live Web Deployment on Vercel",
    problemStatement:
      "Students navigating large university departments need a fast, structured interface to look up faculty members by specialization and review academic profiles.",
    motivation:
      "Replace scattered spreadsheets and slow directory pages with an authenticated, responsive Next.js discovery platform.",
    proposedSolution:
      "Built Faculty Ranker using Next.js, Tailwind CSS, NextAuth authentication, and Firebase storage with name search, specialization filters, and paginated listings.",
    architectureSummary:
      "Next.js App Router + Tailwind CSS interface -> NextAuth session handling -> Search and specialization filtering -> Firebase backed faculty directory.",
    architectureNodes: [
      { layer: "01 · UI Layer", title: "Next.js & Tailwind CSS", detail: "Responsive directory layout designed for rapid faculty lookup across desktop and mobile." },
      { layer: "02 · Search", title: "Filter & Pagination", detail: "Supports instant filtering by faculty name and academic specialization with clean pagination." },
      { layer: "03 · Auth & Data", title: "NextAuth + Firebase", detail: "Manages authenticated access workflows and persistent profile rating records." },
    ],
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Firebase", "NextAuth", "Vercel"],
    features: [
      "Curated faculty profile browsing with structured department insights",
      "Search by faculty name and academic specialization",
      "Paginated directory navigation with NextAuth and Firebase integration",
    ],
    contributions: [
      "Engineered the Next.js frontend, search pagination experience, and Firebase / NextAuth wiring.",
      "Deployed production build to Vercel for instant student access.",
    ],
    developmentProcess: [
      "Modeled faculty records and specialization query patterns for fast client navigation.",
      "Implemented responsive UI components with Tailwind CSS and NextAuth flows.",
      "Deployed and verified live production bundle on Vercel.",
    ],
    resultsAndAchievements: [
      "Published live web platform at faculty-ranker-sand.vercel.app.",
    ],
    mediaSlots: [
      { title: "Faculty Directory & Profile View", description: "Searchable Next.js academic directory deployed on Vercel." },
    ],
    links: [
      {
        label: "Live Web App",
        href: "https://faculty-ranker-sand.vercel.app",
        placeholderNote: "Live Faculty Ranker deployment on Vercel",
      },
      {
        label: "GitHub Repository",
        href: "https://github.com/GHReddy456/Faculty_Ranker",
        placeholderNote: "Public Next.js, Firebase, and NextAuth source repository",
      },
    ],
    requiredRoute: true,
  },
  {
    slug: "sri-venkateswara-vegetables",
    index: "11",
    title: "SRI VENKATESWARA VEGETABLES",
    discipline: "software",
    category: "Commerce Ops / Ledger App",
    tagline: "Production web application for recording, searching, editing, and printing daily wholesale produce purchase records.",
    role: "Product & Full Stack Developer",
    currentStatus: "Production Commerce Application on Vercel",
    problemStatement:
      "Daily wholesale produce procurement relies on rapid entry across changing vendor rates and item weights where paper notebooks become hard to reconcile or audit.",
    motivation:
      "Deliver a dependable, zero friction digital ledger tailored specifically to Sri Venkateswara Vegetables daily operations.",
    proposedSolution:
      "Built a React, TypeScript, and Vite production application backed by Supabase Auth, React Hook Form + Zod validation, 30 day searchable history, and print ready vendor sheets.",
    architectureSummary:
      "Supabase Auth protected router -> Daily totals dashboard -> Zod validated entry & edit forms -> 30 day ledger search & print summary formatter.",
    architectureNodes: [
      { layer: "01 · Access", title: "Supabase Auth Protection", detail: "Protects business ledger routes with authenticated user sessions." },
      { layer: "02 · Operations", title: "Daily Totals Dashboard", detail: "Displays current day purchase totals, entries, vendors, and itemized counts at a glance." },
      { layer: "03 · Validation", title: "React Hook Form + Zod", detail: "Guarantees accurate vendor, item, quantity, and pricing entry plus inline record editing." },
      { layer: "04 · Audit", title: "30 Day History & Printing", detail: "Enables retrospective search over 30 day records and clean formatted print outs." },
    ],
    technologies: ["React", "TypeScript", "Vite", "Supabase", "React Hook Form", "Zod", "React Router", "Vercel"],
    features: [
      "Protected operational routes secured with Supabase Auth",
      "Dashboard summarizing daily spend, entries, vendors, and line items",
      "Schema validated record creation and editing with React Hook Form and Zod",
      "Searchable 30 day purchase history with print ready daily and vendor reports",
    ],
    contributions: [
      "Designed and shipped the production produce purchase ledger from authentication to print layouts.",
      "Built strict Zod form schemas eliminating manual calculation and entry mistakes.",
    ],
    developmentProcess: [
      "Mapped real world wholesale produce recording workflows into concise form steps.",
      "Integrated Supabase database persistence and protected client routing.",
      "Added print stylesheets for clean vendor and daily settlement summaries.",
    ],
    resultsAndAchievements: [
      "Deployed into active production use at sri-venkateswara-vegetables.vercel.app.",
    ],
    mediaSlots: [
      { title: "Daily Ledger & Print Sheet", description: "Live Supabase backed produce purchase workspace." },
    ],
    links: [
      {
        label: "Live Web App",
        href: "https://sri-venkateswara-vegetables.vercel.app",
        placeholderNote: "Live production ledger application on Vercel",
      },
      {
        label: "GitHub Repository",
        href: "https://github.com/GHReddy456/Sri-venkateswara-vegetables",
        placeholderNote: "Public React, TypeScript, and Supabase repository",
      },
    ],
    requiredRoute: true,
  },
  {
    slug: "facultyhub",
    index: "12",
    title: "FACULTYHUB",
    discipline: "software",
    category: "Cross Platform App / Rust Bridge",
    tagline: "Cross platform campus application combining Next.js, Capacitor Android and iOS builds, libSQL, and a Rust VTOP bridge.",
    role: "Mobile & Systems Developer",
    currentStatus: "Open Source Multi Platform Codebase",
    problemStatement:
      "University portals often lack fast native mobile experiences and reliable synchronization layers across Android, iOS, and web clients.",
    motivation:
      "Unify web UI speed with native device packaging and a compiled Rust data bridge.",
    proposedSolution:
      "Constructed FacultyHub using Next.js and Radix UI wrapped with Capacitor for Android and iOS targets, paired with @libsql/client persistence and a rust_vtop native module.",
    architectureSummary:
      "Next.js + TypeScript + Radix UI frontend -> Capacitor native runtime (Android & iOS) -> libSQL persistence + rust_vtop Rust service bridge.",
    architectureNodes: [
      { layer: "01 · UI System", title: "Next.js & Radix UI", detail: "Composable TypeScript interface styled with accessible Radix UI primitives." },
      { layer: "02 · Native Targets", title: "Capacitor Android & iOS", detail: "Packages the web interface cleanly for mobile platform builds." },
      { layer: "03 · Data & Bridge", title: "libSQL & Rust VTOP", detail: "Integrates @libsql/client storage alongside the rust_vtop/rust native layer." },
    ],
    technologies: ["Next.js", "TypeScript", "Capacitor", "Rust", "libSQL", "Radix UI", "Tailwind CSS"],
    features: [
      "Unified Next.js codebase targeting web, Android, and iOS via Capacitor",
      "Embedded rust_vtop native Rust integration directory",
      "Edge ready libSQL persistence via @libsql/client and accessible Radix UI components",
    ],
    contributions: [
      "Configured cross platform Next.js and Capacitor build pipelines for mobile deployment.",
      "Integrated libSQL storage bindings and the rust_vtop module structure.",
    ],
    developmentProcess: [
      "Built modular TypeScript views using Radix UI and Tailwind CSS.",
      "Configured Capacitor native Android and iOS project targets alongside rust_vtop.",
    ],
    resultsAndAchievements: [
      "Published cross platform FacultyHub architecture on GitHub.",
    ],
    mediaSlots: [
      { title: "Mobile & Web Workspace", description: "Cross platform UI backed by Capacitor and rust_vtop." },
    ],
    links: [
      {
        label: "GitHub Repository",
        href: "https://github.com/GHReddy456/FacultyHub",
        placeholderNote: "Public Next.js, Capacitor, Rust, and libSQL repository",
      },
    ],
    requiredRoute: true,
  },
  {
    slug: "pure-essencia",
    index: "13",
    title: "PURE ESSENCIA",
    discipline: "software",
    category: "Brand Platform / Web Engineering",
    tagline: "Next.js and TypeScript web platform combining Radix UI, Headless UI, and libSQL persistence for Pure Essencia.",
    role: "Web Application Engineer",
    currentStatus: "Open Source Next.js Platform",
    problemStatement:
      "Purpose driven consumer and clean water / coffee technology initiatives need responsive web platforms that communicate technical credibility alongside social impact.",
    motivation:
      "Build a fast, accessible Next.js foundation supporting interactive UI primitives and lightweight SQL persistence.",
    proposedSolution:
      "Developed Pure-Essencia in Next.js and TypeScript combining Tailwind CSS, Radix UI, Headless UI, and @libsql/client database connectivity.",
    architectureSummary:
      "Next.js App Router + TypeScript -> Tailwind CSS + Radix & Headless UI components -> libSQL client data layer.",
    architectureNodes: [
      { layer: "01 · Frontend", title: "Next.js & Tailwind CSS", detail: "Structured TypeScript pages focused on clarity, purity branding, and responsive layout." },
      { layer: "02 · Primitives", title: "Radix UI & Headless UI", detail: "Delivers accessible dialogs, menus, and interactive controls without locking design tokens." },
      { layer: "03 · Persistence", title: "libSQL Integration", detail: "Connects lightweight relational persistence through @libsql/client." },
    ],
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Radix UI", "Headless UI", "libSQL"],
    features: [
      "Next.js TypeScript architecture for Pure Essencia | Purity Meets Perfection",
      "Accessible interactive components combining Radix UI and Headless UI",
      "Relational data layer via @libsql/client",
    ],
    contributions: [
      "Built the Next.js application structure, accessible component primitives, and libSQL integration.",
    ],
    developmentProcess: [
      "Structured brand narrative and modular component library in TypeScript.",
      "Configured accessible UI interactions and libSQL client persistence.",
    ],
    resultsAndAchievements: [
      "Published complete Next.js codebase on GitHub under GHReddy456/Pure-Essencia.",
    ],
    mediaSlots: [
      { title: "Pure Essencia Web Experience", description: "Brand and social mission web architecture." },
    ],
    links: [
      {
        label: "GitHub Repository",
        href: "https://github.com/GHReddy456/Pure-Essencia",
        placeholderNote: "Public Next.js, Radix UI, Headless UI, and libSQL repository",
      },
    ],
    requiredRoute: true,
  },
  {
    slug: "helios-x",
    index: "14",
    title: "HELIOS-X",
    discipline: "software",
    category: "CleanTech Web / Process Showcase",
    tagline: "Interactive web showcase presenting Solar Assisted Plastic to Hydrogen conversion via Alkaline Thermal Treatment.",
    role: "Frontend Designer & Concept Developer",
    currentStatus: "Live Showcase Deployed on Vercel",
    problemStatement:
      "Complex thermochemical waste upcycling processes such as Alkaline Thermal Treatment are difficult for general stakeholders to grasp from dense technical whitepapers alone.",
    motivation:
      "Communicate how solar thermal energy converts mixed plastic waste into clean hydrogen with carbon capture through a clear web narrative.",
    proposedSolution:
      "Created the HELIOS-X responsive web showcase in HTML and Tailwind CSS detailing the 300 to 500 °C alkaline thermal pathway and carbon capture stages.",
    architectureSummary:
      "Static HTML document -> Tailwind CSS utility layout -> Process pathway walkthrough (plastic feedstock -> 300 to 500 °C alkaline thermal stage -> hydrogen & carbon capture) -> Vercel static hosting.",
    architectureNodes: [
      { layer: "01 · Narrative", title: "Process Pathway Story", detail: "Breaks down Solar Assisted Alkaline Thermal Treatment into clear visual stages." },
      { layer: "02 · Parameters", title: "Thermal Envelope Display", detail: "Highlights the 300 to 500 °C reaction window and integrated carbon capture mechanism." },
      { layer: "03 · Hosting", title: "Vercel Edge Delivery", detail: "Delivers zero build overhead static HTML and Tailwind CSS globally via Vercel." },
    ],
    technologies: ["HTML", "Tailwind CSS", "Responsive Design", "Vercel"],
    features: [
      "Clean technical explainer covering mixed waste plastic to hydrogen conversion",
      "Highlights 300 to 500 °C Alkaline Thermal Treatment process and carbon capture",
      "Lightweight responsive HTML and Tailwind CSS frontend deployed on Vercel",
    ],
    contributions: [
      "Designed, authored, and deployed the HELIOS-X web showcase to Vercel.",
    ],
    developmentProcess: [
      "Structured thermochemical process sections for immediate technical scannability.",
      "Styled responsive web views with Tailwind CSS and published to Vercel.",
    ],
    resultsAndAchievements: [
      "Launched live showcase at helios-x-topaz.vercel.app.",
    ],
    mediaSlots: [
      { title: "HELIOS-X Process Overview", description: "Interactive Solar Assisted Plastic to Hydrogen landing experience." },
    ],
    links: [
      {
        label: "Live Showcase",
        href: "https://helios-x-topaz.vercel.app",
        placeholderNote: "Live HELIOS-X CleanTech showcase on Vercel",
      },
      {
        label: "GitHub Repository",
        href: "https://github.com/GHReddy456/HELIOS-X",
        placeholderNote: "Public HELIOS-X repository on GitHub",
      },
    ],
    requiredRoute: true,
  },
  {
    slug: "say-no-to-drugs",
    index: "15",
    title: "SAY NO TO DRUGS",
    discipline: "software",
    category: "Editorial Web / Awareness Campaign",
    tagline: "Dark editorial web campaign built with HTML and Tailwind CSS promoting youth drug awareness and healthy choices.",
    role: "Web Designer & Developer",
    currentStatus: "Live Campaign Deployed on Vercel",
    problemStatement:
      "Public health and campus awareness campaigns often suffer from dated layouts that fail to engage student audiences visually.",
    motivation:
      "Apply high contrast editorial typography and disciplined web layout to make an unmistakable prevention message.",
    proposedSolution:
      "Built the SAY NO TO DRUGS | Choose Life dark editorial campaign website using HTML and Tailwind CSS and deployed it on Vercel.",
    architectureSummary:
      "Editorial HTML document -> Dark high contrast Tailwind CSS layout -> Responsive messaging sections -> Vercel static CDN.",
    architectureNodes: [
      { layer: "01 · Editorial UI", title: "Dark Campaign Aesthetic", detail: "Uses high contrast typography and structured spacing to center the prevention message." },
      { layer: "02 · Delivery", title: "Fast Static Hosting", detail: "Served globally via Vercel with minimal page weight and responsive mobile support." },
    ],
    technologies: ["HTML", "Tailwind CSS", "Responsive Design", "Vercel"],
    features: [
      "High contrast dark editorial layout for SAY NO TO DRUGS | Choose Life",
      "Responsive reading flow across mobile and desktop viewports",
      "Deployed publicly via Vercel static hosting",
    ],
    contributions: [
      "Designed and developed the campaign web layout and deployed it to Vercel.",
    ],
    developmentProcess: [
      "Composed editorial typography and awareness sections in semantic HTML.",
      "Styled responsive dark theme classes with Tailwind CSS and published on Vercel.",
    ],
    resultsAndAchievements: [
      "Deployed live campaign at say-no-to-drugs-rust.vercel.app.",
    ],
    mediaSlots: [
      { title: "Editorial Campaign Layout", description: "Live dark awareness site hosted on Vercel." },
    ],
    links: [
      {
        label: "Live Campaign",
        href: "https://say-no-to-drugs-rust.vercel.app",
        placeholderNote: "Live Say No To Drugs awareness web app on Vercel",
      },
      {
        label: "GitHub Repository",
        href: "https://github.com/GHReddy456/SayNoToDrugs",
        placeholderNote: "Public campaign repository on GitHub",
      },
    ],
    requiredRoute: true,
  },
  {
    slug: "sstv-decoder",
    index: "16",
    title: "SSTV DECODER",
    discipline: "software",
    category: "Signal Processing / Early Repository",
    tagline: "Early stage Slow Scan Television signal decoding repository initialized under GHReddy456.",
    role: "Creator",
    currentStatus: "Early Stage Repository Initialized on GitHub",
    problemStatement:
      "Slow Scan Television (SSTV) audio transmissions from amateur radio and orbital passes require software demodulation to reconstruct telemetry and imagery.",
    motivation:
      "Establish a dedicated repository workspace for exploring SSTV audio demodulation and image reconstruction workflows.",
    proposedSolution:
      "Initialized the public SSTV_Decoder repository structure under GHReddy456 as the starting point for upcoming signal decoding implementation.",
    architectureSummary:
      "Repository initialization complete -> Pending public commit of audio DSP demodulation and scanline sync modules.",
    architectureNodes: [
      { layer: "01 · Repository", title: "Public GitHub Workspace", detail: "Initialized under GHReddy456/SSTV_Decoder awaiting core DSP source commits." },
    ],
    technologies: ["Signal Processing", "SSTV", "GitHub"],
    plannedCapabilities: [
      "Planned: SSTV audio demodulation and VIS header mode detection",
      "Planned: Scanline synchronization and image buffer reconstruction",
    ],
    contributions: [
      "Initialized the public SSTV_Decoder repository on GitHub.",
    ],
    developmentProcess: [
      "Created the public repository baseline (# SSTV_Decoder) prior to pushing signal processing modules.",
    ],
    resultsAndAchievements: [
      "Public repository initialized and tracked in GitHub portfolio index.",
    ],
    mediaSlots: [
      { title: "SSTV Decode Pipeline Placeholder", description: "Reserved slot for spectrogram and reconstructed image frames once modules are published." },
    ],
    links: [
      {
        label: "GitHub Repository",
        href: "https://github.com/GHReddy456/SSTV_Decoder",
        placeholderNote: "Initialized early stage SSTV_Decoder repository on GitHub",
      },
    ],
    requiredRoute: true,
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: "simverse-2025",
    title: "SimVerse 2025",
    award: "First Place",
    event: "SimVerse 2025",
    projectTitle: "Virtual Chemistry Lab",
    projectSlug: "virtual-chemistry-lab",
    discipline: "software",
    summary: "Led the team building an interactive virtual chemistry laboratory simulating hands on experiments digitally.",
  },
  {
    id: "clinics-expo-2025-26",
    title: "Engineering Clinics Expo Winter 2025–26",
    award: "First Place",
    event: "Engineering Clinics Expo Winter 2025–26",
    projectTitle: "Cabin Pulse",
    projectSlug: "cabin-pulse",
    discipline: "hardware",
    summary: "Built a faculty availability and student notification system combining ESP8266 hardware and realtime cloud state.",
  },
  {
    id: "radiothon-2026",
    title: "Radiothon Winter 2026",
    award: "Third Place",
    event: "Radiothon Winter 2026",
    projectTitle: "MedSage",
    projectSlug: "medsage",
    discipline: "software",
    summary: "Developed an AI medical report analysis tool integrating MedSAM segmentation with Gemini multimodal synthesis.",
  },
  {
    id: "postathon-2025",
    title: "Postathon 2025",
    award: "Special Recognition",
    event: "Postathon 2025",
    projectTitle: "India Post Delay Prediction",
    projectSlug: "india-post",
    discipline: "software",
    summary: "Served as Team Leader for Smart Trackers / Team Pumpkin on XGBoost and Google Maps delivery delay forecasting.",
  },
  {
    id: "openenv-scaler",
    title: "Meta PyTorch OpenEnv × Scaler",
    award: "Finalist",
    event: "Meta PyTorch OpenEnv × Scaler",
    projectTitle: "CrisisWorld",
    projectSlug: "crisisworld",
    discipline: "software",
    summary: "Designed an intelligent disaster simulation environment evaluating AI assisted emergency response strategies.",
  },
  {
    id: "algora-msme",
    title: "MSME Recognition",
    award: "Top 10 Recognition",
    event: "MSME Innovation Recognition",
    projectTitle: "ALGORA BIO SYSTEMS",
    projectSlug: "algora",
    discipline: "venture",
    summary: "Recognized among Top 10 MSME ventures for hybrid microalgae photobioreactor and air treatment engineering.",
  },
];

export const RESEARCH_TRACKS = [
  {
    id: "eadf-net-track",
    title: "EADF-Net Remote Sensing Semantic Segmentation",
    domain: "Computer Vision & Deep Learning",
    summary:
      "Investigating compact edge aware dual fusion architectures (~7.7M parameters) for aerial land cover segmentation on the LoveDA dataset (2,731 training images, 304 validation images), achieving 64.03 mIoU compared to the 61.20 SGDC-DeepLab baseline (+2.83 pp).",
    projectSlug: "eadf-net",
  },
  {
    id: "healthcare-ai-track",
    title: "Multimodal Healthcare Imaging & Report Synthesis",
    domain: "Medical AI",
    summary:
      "Exploring anatomical mask localization via MedSAM paired with structured diagnostic reasoning in MedSage to assist radiology workflow clarity.",
    projectSlug: "medsage",
  },
  {
    id: "microalgae-pbr-track",
    title: "Microalgae Photobioreactor & Air Treatment Engineering",
    domain: "Biotechnology & CleanTech",
    summary:
      "Investigating Chlorella vulgaris cultivation dynamics inside transparent PMMA reactors integrated with HEPA, activated carbon, controlled lighting, aeration, and ESP32 environmental telemetry at ALGORA BIO SYSTEMS.",
    projectSlug: "algora",
  },
];

export const PATENT_SLOTS: PatentSlot[] = [
  {
    id: "patent-slot-1",
    prototypeArea: "Hardware Prototype Filing 01",
    statusNote: "Patent application filed (verified filing metadata slot)",
    titlePlaceholder: "{{Verified Patent Application Title 01}}",
    applicationNumberPlaceholder: "{{Application Number Pending Entry}}",
    filingDatePlaceholder: "{{Filing Date Pending Entry}}",
  },
  {
    id: "patent-slot-2",
    prototypeArea: "Hardware Prototype Filing 02",
    statusNote: "Patent application filed (verified filing metadata slot)",
    titlePlaceholder: "{{Verified Patent Application Title 02}}",
    applicationNumberPlaceholder: "{{Application Number Pending Entry}}",
    filingDatePlaceholder: "{{Filing Date Pending Entry}}",
  },
];

export const TECHNICAL_ARSENAL: SkillGroup[] = [
  {
    id: "programming",
    name: "Programming",
    discipline: "core",
    summary: "Systems, embedded firmware, web services, and data science languages.",
    skills: [
      { name: "C", context: "Low level firmware and sensor interfaces", relatedSlugs: ["smart-grip", "cabin-pulse"] },
      { name: "C++", context: "ESP32 / ESP8266 microcontroller logic", relatedSlugs: ["smart-grip", "piezo-sos-shoes", "algora"] },
      { name: "Python", context: "Deep learning, FastAPI services, and ML pipelines", relatedSlugs: ["eadf-net", "medsage", "intelli-credit", "india-post"] },
      { name: "JavaScript", context: "Interactive web applications and tooling", relatedSlugs: ["virtual-chemistry-lab", "intelli-credit"] },
      { name: "TypeScript", context: "Type safe React and simulation architectures", relatedSlugs: ["virtual-chemistry-lab", "agentic-embedded-ide"] },
      { name: "Rust", context: "High reliability backend and device bridge services", relatedSlugs: ["smart-grip"] },
      { name: "Dart", context: "Cross platform mobile interface development", relatedSlugs: ["cabin-pulse"] },
    ],
  },
  {
    id: "embedded",
    name: "Embedded Systems",
    discipline: "hardware",
    summary: "Microcontrollers, analog/digital buses, actuators, and physical instrumentation.",
    skills: [
      { name: "ESP32", context: "Primary Wi-Fi / BLE microcontroller platform", relatedSlugs: ["smart-grip", "algora", "piezo-sos-shoes", "ai-faculty-pendant"] },
      { name: "ESP8266", context: "Compact campus IoT node hardware", relatedSlugs: ["cabin-pulse"] },
      { name: "Arduino", context: "Rapid hardware prototyping and peripheral bringup", relatedSlugs: ["agentic-embedded-ide", "smart-grip"] },
      { name: "NodeMCU", context: "Connected sensor node prototyping", relatedSlugs: ["cabin-pulse"] },
      { name: "GPIO", context: "Digital switches, LEDs, and actuation lines", relatedSlugs: ["cabin-pulse", "algora"] },
      { name: "PWM", context: "Controlled lighting and driver modulation", relatedSlugs: ["algora"] },
      { name: "I²C", context: "Multi sensor peripheral bus communication", relatedSlugs: ["smart-grip"] },
      { name: "ADC", context: "ADS1115 and analog flex/piezo sampling", relatedSlugs: ["smart-grip", "piezo-sos-shoes"] },
      { name: "Sensor Integration", context: "Flex, IMU, piezo, microphone, environmental probes", relatedSlugs: ["smart-grip", "algora", "ai-faculty-pendant"] },
    ],
  },
  {
    id: "software",
    name: "Software",
    discipline: "software",
    summary: "Web, mobile, real time databases, and API backends.",
    skills: [
      { name: "React", context: "Component interfaces and analytical dashboards", relatedSlugs: ["intelli-credit", "virtual-chemistry-lab", "quantedge", "energenious-ai", "sri-venkateswara-vegetables"] },
      { name: "Next.js", context: "Full stack SSR applications and campus platforms", relatedSlugs: ["cabin-pulse", "faculty-ranker", "facultyhub", "pure-essencia"] },
      { name: "React Native", context: "Assistive glove companion mobile interface", relatedSlugs: ["smart-grip"] },
      { name: "Capacitor", context: "Cross platform mobile wrapping for Android and iOS", relatedSlugs: ["india-post", "facultyhub"] },
      { name: "Node.js", context: "Backend orchestration and developer tooling", relatedSlugs: ["agentic-embedded-ide"] },
      { name: "FastAPI", context: "High throughput Python ML serving endpoints", relatedSlugs: ["intelli-credit", "medsage", "crisisworld", "energenious-ai"] },
      { name: "Firebase", context: "Realtime Database and auth sync", relatedSlugs: ["smart-grip", "cabin-pulse", "faculty-ranker"] },
      { name: "Supabase", context: "Authenticated PostgreSQL persistence and row ledgers", relatedSlugs: ["sri-venkateswara-vegetables"] },
      { name: "MongoDB", context: "Async Motor document storage for energy pipelines", relatedSlugs: ["energenious-ai"] },
      { name: "HTML", context: "Accessible semantic document structure", relatedSlugs: ["virtual-chemistry-lab", "helios-x", "say-no-to-drugs"] },
      { name: "CSS", context: "Responsive layout and Tailwind design tokens", relatedSlugs: ["virtual-chemistry-lab", "intelli-credit", "helios-x", "say-no-to-drugs"] },
    ],
  },
  {
    id: "ai-ml",
    name: "AI / ML",
    discipline: "software",
    summary: "Deep learning architectures, tabular explainability, and vision models.",
    skills: [
      { name: "PyTorch", context: "EADF-Net research, solar CV, and OpenEnv simulations", relatedSlugs: ["eadf-net", "crisisworld", "dl-solar-panel-contamination"] },
      { name: "XGBoost", context: "Credit risk modeling, forecasting, and delay prediction", relatedSlugs: ["intelli-credit", "india-post", "energenious-ai"] },
      { name: "SHAP", context: "Model explainability and credit factor attribution", relatedSlugs: ["intelli-credit"] },
      { name: "MedSAM", context: "Anatomical medical scan segmentation", relatedSlugs: ["medsage"] },
      { name: "Grad-CAM", context: "Visual spatial activation heatmaps on solar panels", relatedSlugs: ["dl-solar-panel-contamination"] },
      { name: "Computer Vision", context: "Remote sensing, solar defect inspection, and hand silhouette extraction", relatedSlugs: ["eadf-net", "smart-grip", "medsage", "dl-solar-panel-contamination"] },
      { name: "Semantic Segmentation", context: "Pixel dense aerial classification on LoveDA", relatedSlugs: ["eadf-net"] },
      { name: "Deep Learning", context: "Multi scale encoder decoder neural design", relatedSlugs: ["eadf-net", "medsage", "dl-solar-panel-contamination", "energenious-ai"] },
    ],
  },
  {
    id: "tools",
    name: "Tools",
    discipline: "core",
    summary: "Engineering simulation, version control, AI workflows, and deployment.",
    skills: [
      { name: "MATLAB", context: "Numerical analysis and engineering simulation", relatedSlugs: ["eadf-net"] },
      { name: "Git", context: "Distributed version control across experiments", relatedSlugs: ["eadf-net", "smart-grip"] },
      { name: "GitHub", context: "Collaborative repository and issue tracking", relatedSlugs: ["eadf-net", "intelli-credit"] },
      { name: "Cursor", context: "AI assisted software engineering environment", relatedSlugs: ["agentic-embedded-ide"] },
      { name: "Claude Code", context: "Agentic codebase iteration and tooling", relatedSlugs: ["agentic-embedded-ide"] },
      { name: "Arduino IDE", context: "Embedded board flashing and serial debugging", relatedSlugs: ["cabin-pulse", "smart-grip", "agentic-embedded-ide"] },
      { name: "Vercel", context: "Frontend web deployment pipeline", relatedSlugs: ["virtual-chemistry-lab"] },
    ],
  },
];

export const LANDING_FAQ = [
  {
    q: "What makes working across both hardware and software valuable?",
    a: "Products rarely fail only in code or only in circuitry; they fail where sensors, firmware timing, cloud APIs, and user interfaces meet. Building across every layer prevents translation gaps.",
  },
  {
    q: "What stage is ALGORA BIO SYSTEMS currently in?",
    a: "ALGORA BIO SYSTEMS is in active prototype development and microalgae cultivation testing, backed by Top 10 MSME recognition, exploring desktop units and a six foot algae tree concept.",
  },
  {
    q: "Are the CO2 capture claims for ALGORA independently certified yet?",
    a: "No. In keeping with strict technical transparency, no independently verified CO2 reduction or air cleaning performance metrics are claimed until validated.",
  },
  {
    q: "How was EADF-Net evaluated in computer vision research?",
    a: "EADF-Net was trained on 2,731 LoveDA images and evaluated on 304 validation images with roughly 7.7M parameters, achieving 64.03 mIoU compared to the 61.20 SGDC-DeepLab baseline.",
  },
  {
    q: "Which features in the Agentic Embedded IDE are finished versus planned?",
    a: "Code generation, automated compilation, error diagnosis, code correction, IDE interaction, and embedded project management are explicitly documented as planned or under active development.",
  },
  {
    q: "How can collaborators, researchers, or founders reach out?",
    a: "Use the Contact page to send a structured project inquiry or reach out directly via the verified communication channel slots.",
  },
];

export function getProjectBySlug(slug: string | undefined): ProjectItem | undefined {
  if (!slug) return undefined;
  return PROJECTS.find((p) => p.slug === slug);
}

export function getProjectsByDiscipline(discipline: Discipline): ProjectItem[] {
  return PROJECTS.filter((p) => p.discipline === discipline);
}
