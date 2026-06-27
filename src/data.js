export const profile = {
  name: "Sinya KK",
  role: "Frontend Developer",
  tagline:
    "I build scalable, high-performance single-page apps — from interactive 2D CAD-like canvas tools to data-driven UIs.",
  location: "Kochi, Kerala, India",
  phone: "+91-9072054994",
  email: "sinyakk218@gmail.com",
  linkedin: "https://linkedin.com/in/sinya-k-k-45312b224",
  resume: "/Sinya_KK_Resume.pdf",
  summary:
    "Creative and detail-oriented Frontend Developer with 4+ years of experience building scalable, high-performance single page web applications. Specialized in React.js, JavaScript, HTML, CSS, and Tailwind with a strong background in interactive UI development, state management, and modular component architecture. I deliver robust, user-centric solutions through advanced problem-solving, clean code, and seamless integration of complex business logic and third-party libraries.",
  stats: [
    { value: "4+", label: "Years experience" },
    { value: "70%", label: "Faster roof drawing" },
    { value: "25%", label: "App performance gain" },
    { value: "20+", label: "Awards & honors" },
  ],
};

export const skills = [
  {
    group: "Languages",
    items: ["JavaScript (ES6+)", "HTML", "CSS"],
  },
  {
    group: "Frameworks & Libraries",
    items: [
      "React.js",
      "Redux Toolkit",
      "React-Konva",
      "Leaflet",
      "Weighted Straight Skeleton",
      "Turf.js",
      "Tailwind CSS",
      "React Flow",
      "Clipper.js",
    ],
  },
  {
    group: "Other Tools",
    items: ["Git", "REST APIs", "Material UI", "SVG", "HTML Canvas", "WASM"],
  },
];

export const experience = [
  {
    role: "Frontend Developer",
    company: "EnergyScape Renewables",
    location: "Kochi, Kerala",
    period: "January 2024 – Present",
    current: true,
    highlights: [
      "Developed a modular suite of React components for interactive 2D CAD-like drawing, leveraging react-konva for high-performance canvas rendering and real-time user feedback.",
      "Implemented advanced geometric algorithms in JavaScript for polygon manipulation, snapping (to vertices, edges, midpoints, angles), collision detection, and dynamic offsetting — improving design precision by 100%.",
      "Built custom hooks and state management patterns to coordinate complex multi-component interactions: drawing, editing, selection, and undo/redo workflows.",
      "Used Redux Toolkit for scalable global state, syncing drawing data and user actions with backend REST APIs.",
      "Integrated a MeshBuilder WASM pipeline to produce weighted straight-skeleton meshes from roof polygons, trace boundary loops (including holes/islands), and convert mesh vertices to world coordinates — reducing roof-drawing time by 70%.",
      "Transformed mesh faces into application-ready roof polygons exposed via an interactive react-konva UI with selectable faces, draggable vertices/edge-midpoints, and angle-adjustment workflows.",
      "Integrated SVG export and backend API communication for project persistence, supporting both vector output and cloud storage.",
      "Optimized rendering for large, complex drawings by minimizing re-renders and efficiently managing Konva layer updates.",
    ],
  },
  {
    role: "Frontend Developer",
    company: "Tata Consultancy Services",
    location: "Bangalore, Karnataka",
    period: "Jan 2021 – August 2023",
    current: false,
    highlights: [
      "Designed and developed a responsive medical application using React.js and REST APIs.",
      "Collaborated with backend teams to build data-driven visualization modules, improving insight clarity for end-users.",
      "Implemented A11Y-compliant UIs ensuring accessibility across all devices.",
      "Built modular component libraries and authored internal documentation for rapid team adoption.",
      "Optimized load time and interaction responsiveness, enhancing overall app performance by 25%.",
    ],
  },
];

export const projects = [
  {
    title: "Interactive 2D CAD Roof Designer",
    subtitle: "React · React-Konva · WASM · Turf.js",
    period: "2024 – Present",
    description:
      "Canvas-based drawing tool for solar roof design with snapping, collision detection, dynamic firepath/setback offsetting, and a WASM straight-skeleton mesh pipeline. Cut roof-drawing time by 70%.",
    tags: ["React-Konva", "WASM", "Geometry", "Redux Toolkit"],
  },
  {
    title: "Data-Driven Medical Application",
    subtitle: "React · REST APIs · A11Y",
    period: "2021 – 2023",
    description:
      "Responsive, accessibility-compliant medical platform with data visualization modules and a reusable component library, improving insight clarity and team velocity.",
    tags: ["React.js", "REST APIs", "Accessibility", "Data Viz"],
  },
  {
    title: "FingerSpell Using AVATARs",
    subtitle: "Natural Language Processing · Python · ISL",
    period: "May 2020",
    description:
      "Voice-to-Indian-Sign-Language conversion system that renders spoken input as animated avatar fingerspelling.",
    tags: ["Python", "NLP", "ISL"],
  },
  {
    title: "Density-Based Traffic Signal System",
    subtitle: "Microcontroller · ATmega",
    period: "May 2019",
    description:
      "Microcontroller-based dynamic traffic optimization that adjusts signal timing based on real-time vehicle density.",
    tags: ["Embedded", "ATmega", "Hardware"],
  },
];

export const education = [
  {
    school: "LBS College of Engineering",
    detail: "B.Tech. in Electronics and Communication Engineering",
    location: "Kasaragod, Kerala",
    period: "Aug 2016 – May 2020",
  },
  {
    school: "Jawahar Navodaya Vidyalaya",
    detail: "Senior Secondary — Science, CBSE",
    location: "Kasaragod, Kerala",
    period: "June 2015 – March 2016",
  },
];

export const certifications = [
  "Web Development Bootcamp — Udemy, 2023",
  "HTML5 / CSS3 Intermediate — TCS, 2023",
  "Principles of Communication — NPTEL, 2019",
  "LinkedIn Skill Badge — HTML",
];

export const awards = [
  "Star of the Month (2×), TCS",
  "Special Initiative Award (2×), TCS",
  "On the Spot Award (3×), TCS",
  "Appreciation Certificates (3×), TCS",
  "Innovation Spark Award, TCS",
  "On the Spot Team Award (2×), TCS",
  "Learning Achievement Award (4×), TCS",
  "Applause for Team Award, TCS",
];

export const strengths = ["Team Work", "Time Management", "Quick Learner"];
