export interface ProjectIdea {
  id: string;
  title: string;
  category:
    | "AI & ML"
    | "IoT & Embedded"
    | "Biomedical"
    | "Robotics & Automation"
    | "Computer Vision";
  departments: string[];
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  status: "Concept / Sample Idea" | "Working Prototype";
  description: string;
  problemSolved: string;
  techStack: string[];
  hardware: string[];
  software: string[];
  learningOutcomes: string[];
  image: string;
}

export interface ProjectCenterService {
  slug: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  eyebrow: string;
  h1: string;
  intro: string;
  challenges: string[];
  howWeHelp: string[];
  technologies: string[];
  outcomes: string[];
  applications: string[];
  faqs: { q: string; a: string }[];
  notice?: string;
}

export const PROJECT_CENTER_SERVICES: ProjectCenterService[] = [
  {
    slug: "final-year-projects",
    title: "Final Year Projects",
    seoTitle: "Final Year Engineering Projects & Prototyping | Skillforge",
    seoDescription:
      "Final year engineering project guidance, hardware-software prototyping, and technical mentoring for BE, BTech, and Diploma students in Perundurai, Tamil Nadu.",
    eyebrow: "BE / BTECH / DIPLOMA",
    h1: "Final Year Engineering Projects & Prototype Development",
    intro:
      "SkillForge Technologies – Engineering Project Center mentors final-year engineering students from problem selection and system architecture to working hardware-software prototypes, testing, and demonstration readiness.",
    challenges: [
      "Selecting a practical, feasible problem statement with real-world relevance",
      "Integrating hardware sensors, microcontrollers, and cloud/AI software reliably",
      "Debugging embedded firmware and power/communication issues before review",
      "Understanding the full architecture to confidently present during viva voce",
    ],
    howWeHelp: [
      "Guided problem selection aligned with your department and career goals",
      "Hands-on hardware, firmware, and software co-development",
      "Structured testing, validation, and documentation support",
      "Complete walkthroughs so you understand and can demonstrate every module",
    ],
    technologies: ["ESP32", "STM32", "Python", "TensorFlow / PyTorch", "Next.js", "MQTT", "AWS"],
    outcomes: [
      "Working, testable hardware or software prototype",
      "Clear system block diagram and architecture understanding",
      "Confidence to explain design choices and live demo during evaluation",
    ],
    applications: [
      "Smart agriculture & environmental monitoring",
      "Industrial IoT predictive maintenance",
      "AI-powered document & vision inspection",
      "Assistive healthcare & biomedical monitoring prototypes",
    ],
    faqs: [
      {
        q: "Can students participate directly in building the project?",
        a: "Yes. Students are encouraged to understand, participate in, test, and confidently demonstrate every part of their engineering work.",
      },
      {
        q: "Which departments do you support for final-year projects?",
        a: "We support CSE, IT, ECE, EEE, Biomedical, Mechatronics, and Mechanical engineering students.",
      },
    ],
    notice:
      "Ethical Engineering Policy: Students are encouraged to understand, participate in, test, and confidently demonstrate their engineering work.",
  },
  {
    slug: "mini-projects",
    title: "Mini Projects",
    seoTitle: "Mini Projects for Engineering Students | Skillforge",
    seoDescription:
      "Practical, affordable mini projects for 2nd and 3rd year engineering and polytechnic students across IoT, AI, web, and embedded systems.",
    eyebrow: "FOUNDATION & SKILL BUILDING",
    h1: "Mini Projects for Engineering & Polytechnic Students",
    intro:
      "Build practical engineering fundamentals early with focused mini projects designed for 2nd and 3rd year students to learn sensors, microcontrollers, APIs, and applied AI.",
    challenges: [
      "Moving beyond textbook theory to hands-on hardware and coding",
      "Finding affordable, reliable component combinations that work together",
      "Completing a clean working demo within short semester timelines",
    ],
    howWeHelp: [
      "Beginner and intermediate project pathways with clear scope",
      "Component selection guidance and circuit-level mentoring",
      "Step-by-step firmware and dashboard integration",
    ],
    technologies: ["Arduino", "ESP8266", "ESP32", "React", "Python", "OpenCV"],
    outcomes: [
      "Hands-on experience with real sensors, actuators, and APIs",
      "Stronger portfolio foundation before final-year projects and internships",
    ],
    applications: [
      "Automated room/campus energy monitoring",
      "RFID attendance & access control",
      "Basic computer vision object counter",
    ],
    faqs: [
      {
        q: "What is the difference between a mini project and a final-year project?",
        a: "Mini projects focus on a single core subsystem or concept within a shorter timeline, while final-year major projects integrate multiple subsystems, deeper validation, and full documentation.",
      },
    ],
  },
  {
    slug: "ai-ml-projects",
    title: "AI & ML Projects",
    seoTitle: "AI & Machine Learning Projects for Students | Skillforge",
    seoDescription:
      "Hands-on AI, machine learning, computer vision, deep learning, and edge AI engineering projects for CSE, IT, and ECE students.",
    eyebrow: "ARTIFICIAL INTELLIGENCE",
    h1: "AI, Machine Learning & Computer Vision Projects",
    intro:
      "Design and train practical machine learning, computer vision, NLP, and edge AI systems with real datasets, evaluation metrics, and deployable web or embedded interfaces.",
    challenges: [
      "Selecting clean datasets and avoiding overfitting on small samples",
      "Deploying trained models into usable web apps or edge devices",
      "Understanding model evaluation metrics beyond simple accuracy",
    ],
    howWeHelp: [
      "End-to-end ML pipeline mentoring from preprocessing to inference",
      "Computer vision with YOLO/OpenCV and LLM/RAG application architecture",
      "Edge AI optimization for Raspberry Pi and constrained hardware",
    ],
    technologies: ["Python", "PyTorch", "OpenCV", "YOLO", "FastAPI", "LangChain", "Edge AI"],
    outcomes: [
      "Reproducible training and inference pipeline",
      "Interactive demo UI or edge deployment",
    ],
    applications: [
      "Automated defect detection in manufacturing",
      "Traffic & helmet compliance vision systems",
      "Document extraction & intelligent search assistants",
    ],
    faqs: [
      {
        q: "Do I need a high-end GPU laptop to build an AI project?",
        a: "Not necessarily. We guide students on using cloud notebooks, lightweight architectures, and pre-trained models efficiently.",
      },
    ],
  },
  {
    slug: "iot-embedded-projects",
    title: "IoT & Embedded Projects",
    seoTitle: "IoT & Embedded Systems Projects | Skillforge Technologies",
    seoDescription:
      "ESP32, STM32, Arduino, Raspberry Pi, MQTT, RFID/NFC, and cloud dashboard IoT engineering projects in Perundurai, Tamil Nadu.",
    eyebrow: "CONNECTED HARDWARE",
    h1: "IoT & Embedded Systems Engineering Projects",
    intro:
      "Build reliable connected hardware prototypes using ESP32, STM32, Arduino, and Raspberry Pi with real-time MQTT telemetry, RFID/NFC, and cloud dashboards.",
    challenges: [
      "Sensor calibration, noise filtering, and stable power delivery",
      "Reliable Wi-Fi, BLE, or LoRa communication with cloud backends",
    ],
    howWeHelp: [
      "Embedded C/C++ and MicroPython firmware development",
      "Real-time web dashboards for live telemetry and alerts",
      "PCB and hardware enclosure integration guidance",
    ],
    technologies: ["ESP32", "STM32", "Arduino", "Raspberry Pi", "MQTT", "RFID/NFC", "BLE"],
    outcomes: [
      "Stable hardware-to-cloud telemetry prototype",
      "Practical debugging skills with serial monitors and multimeters",
    ],
    applications: [
      "Industrial environmental & vibration monitoring",
      "Smart cold-chain & pharmaceutical RFID tracking",
      "Automated irrigation & soil telemetry",
    ],
    faqs: [
      {
        q: "Can beginners build ESP32 IoT projects?",
        a: "Yes. ESP32 has strong community support and built-in Wi-Fi/Bluetooth, making it ideal for both beginners and advanced embedded prototypes.",
      },
    ],
  },
  {
    slug: "biomedical-projects",
    title: "Biomedical Projects",
    seoTitle: "Biomedical Engineering Projects & Prototyping | Skillforge",
    seoDescription:
      "Biomedical instrumentation, physiological signal monitoring, assistive technology, and healthcare IoT prototypes for biomedical engineering students.",
    eyebrow: "BIOMEDICAL INSTRUMENTATION",
    h1: "Biomedical Engineering Projects & Healthcare Prototypes",
    intro:
      "Explore biomedical instrumentation, physiological signal acquisition, assistive devices, and healthcare IoT monitoring concepts designed for academic learning and prototype demonstration.",
    challenges: [
      "Acquiring clean physiological signals without electrical noise",
      "Designing safe, low-voltage educational prototypes",
    ],
    howWeHelp: [
      "Sensor interfacing for SpO2, heart rate, temperature, and EMG/ECG concepts",
      "Signal conditioning, filtering, and real-time visualization",
    ],
    technologies: ["ESP32", "Biomedical Sensors", "Signal Processing", "Python", "BLE"],
    outcomes: [
      "Working educational healthcare monitoring prototype",
      "Clear understanding of signal acquisition and safety boundaries",
    ],
    applications: [
      "Wearable vital-sign telemetry concept",
      "Fall detection & assistive mobility alert prototype",
      "Smart medication reminder & adherence tracker",
    ],
    faqs: [
      {
        q: "Are student biomedical prototypes certified medical devices?",
        a: "No. Educational prototypes are built strictly for academic demonstration and learning; they are not certified medical devices and must not be used for clinical diagnosis or treatment.",
      },
    ],
    notice:
      "Important: Educational biomedical prototypes are not certified medical devices and are intended strictly for academic learning and demonstration.",
  },
  {
    slug: "robotics-automation-projects",
    title: "Robotics & Automation",
    seoTitle: "Robotics & Automation Engineering Projects | Skillforge",
    seoDescription:
      "Autonomous robots, motor control, embedded control systems, sensor fusion, and computer-vision robotics projects for engineering students.",
    eyebrow: "MECHATRONICS & CONTROL",
    h1: "Robotics & Industrial Automation Projects",
    intro:
      "Build autonomous and semi-autonomous robotic prototypes combining motor drivers, PID control, ultrasonic/LiDAR sensing, and computer vision.",
    challenges: [
      "Power management between logic controllers and high-current motors",
      "Tuning motor control and sensor feedback loops",
    ],
    howWeHelp: [
      "Chassis, actuator, and motor-driver integration",
      "Autonomous navigation and vision-guided sorting prototypes",
    ],
    technologies: ["ESP32", "Raspberry Pi", "Motor Drivers", "OpenCV", "PID Control"],
    outcomes: [
      "Working robotic or automation prototype",
      "Practical understanding of actuators, sensors, and control logic",
    ],
    applications: [
      "Vision-guided pick-and-place sorting",
      "Autonomous warehouse/campus delivery rover",
      "Automated conveyor inspection",
    ],
    faqs: [
      {
        q: "Which departments can choose robotics projects?",
        a: "ECE, EEE, Mechatronics, Mechanical, and CSE/IT students interested in embedded control and computer vision.",
      },
    ],
  },
  {
    slug: "workshops",
    title: "Workshops & Training",
    seoTitle: "Engineering Workshops & Technical Training | Skillforge",
    seoDescription:
      "Hands-on technical workshops on ESP32 IoT, AI & Computer Vision, Full-Stack Web, and Embedded Systems for engineering colleges and students.",
    eyebrow: "HANDS-ON TRAINING",
    h1: "Engineering Workshops & Technical Training",
    intro:
      "Practical, hands-on workshops designed for engineering students and college departments to bridge classroom theory with real hardware, firmware, and software implementation.",
    challenges: [
      "Passive slide-based seminars that leave students without practical skills",
    ],
    howWeHelp: [
      "Live coding and hardware-in-the-loop sessions",
      "Department-level workshops hosted at SkillForge or on-campus",
    ],
    technologies: ["ESP32", "IoT", "Python", "AI / Computer Vision", "Next.js", "Cloud"],
    outcomes: [
      "Students build and test a working mini-module during the session",
    ],
    applications: [
      "1-day & 2-day college technical symposium workshops",
      "Department skill-development bootcamps",
    ],
    faqs: [
      {
        q: "How can a college department request a workshop?",
        a: "Faculty coordinators or HODs can reach out via our College Partnerships page or contact us directly to schedule a custom session.",
      },
    ],
  },
  {
    slug: "internships",
    title: "Student Internships",
    seoTitle: "Engineering Internships & Practical Training | Skillforge",
    seoDescription:
      "Practical engineering internship opportunities in software development, AI, embedded systems, and IoT at SkillForge Technologies, Perundurai.",
    eyebrow: "PRACTICAL EXPERIENCE",
    h1: "Engineering Internships & Practical Training",
    intro:
      "Gain real-world engineering exposure working alongside our software, AI, and embedded systems teams on structured learning tracks and prototype builds.",
    challenges: [
      "Lack of real-world codebase, Git, and hardware debugging exposure before graduation",
    ],
    howWeHelp: [
      "Mentored tasks in Web/Mobile, AI/ML, or Embedded/IoT",
      "Code reviews, architecture discussions, and practical deliverables",
    ],
    technologies: ["TypeScript", "Next.js", "Python", "ESP32", "Git", "Docker"],
    outcomes: [
      "Practical engineering workflow experience and portfolio-ready work",
    ],
    applications: [
      "Summer & semester-break engineering internships",
      "In-plant training for diploma and degree students",
    ],
    faqs: [
      {
        q: "Do internships guarantee job placement?",
        a: "No. Internships focus on practical skill development and real engineering experience; we do not make guaranteed placement claims.",
      },
    ],
  },
  {
    slug: "hardware-kits",
    title: "Hardware Kits & Components",
    seoTitle: "Engineering Hardware Kits & Components | Skillforge",
    seoDescription:
      "Microcontrollers, ESP32/STM32 boards, sensors, robotics actuators, and communication modules for student engineering prototypes.",
    eyebrow: "PROTOTYPING HARDWARE",
    h1: "Hardware Kits & Prototyping Components",
    intro:
      "Curated microcontroller boards, sensor modules, communication shields, and robotics components suited for student mini projects and final-year prototypes.",
    challenges: [
      "Ordering incompatible modules or counterfeit sensors online",
    ],
    howWeHelp: [
      "Guidance on selecting compatible boards, sensors, and power supplies",
      "Enquiry-based availability for project kits and lab requirements",
    ],
    technologies: ["ESP32", "Arduino", "Raspberry Pi", "RFID/NFC", "Sensors", "Actuators"],
    outcomes: [
      "Reliable, compatible hardware foundation for your prototype",
    ],
    applications: [
      "Student project kits",
      "Departmental workshop hardware sets",
    ],
    faqs: [
      {
        q: "How do I check kit availability?",
        a: "Submit an enquiry with your required components or project domain and our team will confirm availability.",
      },
    ],
  },
  {
    slug: "research-prototyping",
    title: "Research & Prototyping",
    seoTitle: "Research & Engineering Prototype Development | Skillforge",
    seoDescription:
      "Feasibility studies, proof-of-concept hardware, embedded firmware, and software integration for academic and R&D prototypes.",
    eyebrow: "R&D & PROOF OF CONCEPT",
    h1: "Research & Prototype Development",
    intro:
      "Turn novel engineering concepts and academic research ideas into testable proof-of-concept hardware and software prototypes.",
    challenges: [
      "Translating research papers into working physical or software systems",
    ],
    howWeHelp: [
      "Feasibility analysis, iterative prototyping, and validation testing",
      "Custom firmware, PCB integration, and data-logging software",
    ],
    technologies: ["STM32", "ESP32", "Python", "Custom PCBs", "Cloud Telemetry"],
    outcomes: [
      "Validated proof-of-concept prototype with documented test results",
    ],
    applications: [
      "Faculty-guided R&D prototypes",
      "Hackathon & innovation-cell hardware builds",
    ],
    faqs: [
      {
        q: "Can faculty collaborate on R&D prototypes?",
        a: "Yes. We welcome collaboration with college faculty, research scholars, and innovation cells.",
      },
    ],
  },
];

export const PROJECT_EXPLORER_ITEMS: ProjectIdea[] = [
  {
    id: "smart-grid-telemetry",
    title: "Industrial Power & Smart Grid IoT Monitor",
    category: "IoT & Embedded",
    departments: ["EEE", "ECE"],
    difficulty: "Intermediate",
    status: "Working Prototype",
    description:
      "Real-time voltage, current, and power-factor telemetry node with anomaly alerts over MQTT.",
    problemSolved: "Detects phase imbalances and overload conditions before equipment damage.",
    techStack: ["ESP32", "MQTT", "Next.js", "Current Sensors"],
    hardware: ["ESP32 DevKit", "ZMPT101B Voltage Sensor", "ACS712 / CT Sensor", "OLED Display"],
    software: ["Arduino/ESP-IDF Firmware", "MQTT Broker", "Web Telemetry Dashboard"],
    learningOutcomes: ["AC signal sampling", "MQTT telemetry", "Real-time alerting"],
    image: "/project-center-projects/automatic-remote-motor-control-hardware-relay.jpeg",
  },
  {
    id: "ai-helmet-ppe-vision",
    title: "AI PPE & Helmet Compliance Detection",
    category: "Computer Vision",
    departments: ["CSE", "IT", "ECE"],
    difficulty: "Intermediate",
    status: "Concept / Sample Idea",
    description:
      "Real-time camera feed analysis using YOLO to detect safety helmets and vests in industrial zones.",
    problemSolved: "Automates workplace safety compliance monitoring without manual supervision.",
    techStack: ["Python", "YOLOv8", "OpenCV", "FastAPI"],
    hardware: ["USB / IP Camera", "Edge Compute / Raspberry Pi or PC"],
    software: ["Python Inference Pipeline", "FastAPI Backend", "Alert Dashboard"],
    learningOutcomes: ["Object detection", "Frame preprocessing", "REST alert integration"],
    image: "/project-center-projects/ai-smart-waste-monitoring-system-dashboard.png",
  },
  {
    id: "biomedical-vitals-band",
    title: "Wearable Physiological Signal Monitor",
    category: "Biomedical",
    departments: ["Biomedical", "ECE"],
    difficulty: "Intermediate",
    status: "Concept / Sample Idea",
    description:
      "Educational prototype measuring heart rate, SpO2, and skin temperature with BLE mobile display.",
    problemSolved: "Demonstrates continuous non-invasive vital-sign acquisition for academic study.",
    techStack: ["ESP32", "MAX30102", "BLE", "Mobile UI"],
    hardware: ["ESP32", "MAX30102 Pulse Oximeter", "DS18B20 Temperature Sensor", "LiPo Battery"],
    software: ["BLE GATT Firmware", "Signal Filtering", "Companion Display"],
    learningOutcomes: ["I2C sensor interfacing", "Noise filtering", "BLE communication"],
    image: "/project-center-projects/eye-blink-car-obstacle-avoidance-front-view.jpeg",
  },
  {
    id: "rfid-pharma-coldchain",
    title: "RFID & Temperature Cold-Chain Tracker",
    category: "IoT & Embedded",
    departments: ["ECE", "CSE", "IT"],
    difficulty: "Beginner",
    status: "Concept / Sample Idea",
    description:
      "Tracks sensitive inventory using RFID tags and logs storage temperature excursions.",
    problemSolved: "Prevents unnoticed temperature spoilage in transit and storage.",
    techStack: ["ESP32", "RC522 RFID", "DHT22", "Cloud DB"],
    hardware: ["ESP32", "MFRC522 RFID Reader", "DHT22 / SHT31 Sensor"],
    software: ["Embedded Firmware", "Cloud Logging API"],
    learningOutcomes: ["SPI/I2C protocols", "RFID tag authentication", "Threshold alerting"],
    image: "/project-center-projects/alcohol-detection-engine-locking-system-esp32.jpeg",
  },
  {
    id: "vision-sorting-arm",
    title: "Vision-Guided Automated Sorting System",
    category: "Robotics & Automation",
    departments: ["Mechatronics", "Mechanical", "ECE"],
    difficulty: "Advanced",
    status: "Concept / Sample Idea",
    description:
      "Conveyor and servo actuator prototype that classifies and sorts objects by color or defect.",
    problemSolved: "Demonstrates automated quality sorting in small-scale production lines.",
    techStack: ["Raspberry Pi", "OpenCV", "Servo Motors", "ESP32"],
    hardware: ["Conveyor Frame", "Camera Module", "Servo / Stepper Actuators"],
    software: ["OpenCV Color/Shape Classifier", "Serial Actuator Control"],
    learningOutcomes: ["Computer vision", "Actuator timing", "Hardware-software sync"],
    image: "/project-center-projects/f450-quadcopter-drone-uav-assembly.jpeg",
  },
  {
    id: "rag-campus-assistant",
    title: "Domain-Specific RAG Knowledge Assistant",
    category: "AI & ML",
    departments: ["CSE", "IT"],
    difficulty: "Intermediate",
    status: "Concept / Sample Idea",
    description:
      "Retrieval-Augmented Generation assistant that answers questions from verified technical PDFs.",
    problemSolved: "Reduces hallucination by grounding LLM responses in indexed technical documents.",
    techStack: ["Python", "LangChain", "Vector DB", "Next.js"],
    hardware: ["Standard Development PC"],
    software: ["Document Chunker", "Embedding Pipeline", "Next.js Chat UI"],
    learningOutcomes: ["Vector embeddings", "RAG retrieval", "Prompt grounding"],
    image: "/project-center-projects/smart-irrigation-system-mobile-dashboard-iot.png",
  },
];

export const PROJECT_CENTER_SUPPORTING_ROUTES = [
  "/project-center",
  "/project-center/project-gallery",
  "/project-center/how-it-works",
  "/project-center/college-partnerships",
  "/project-center/faqs",
  "/project-center/contact",
];
