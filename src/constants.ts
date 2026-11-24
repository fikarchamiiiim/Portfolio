const BASE = import.meta.env.BASE_URL;
export const asset = (path: string) => `${BASE}${path.replace(/^\/+/, "")}`;

export interface ProjectItem {
  id: string;
  title: string;
  shortTitle: string;
  year: string;
  category: "AI & Vision" | "Full-Stack & IoT" | "Defense & Systems";
  description: string;
  highlights: string[];
  tags: string[];
  link: string;
  image: string;
  aspect: "landscape" | "portrait";
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  initials: string;
  quote: string;
}

export const PORTFOLIO_DATA = {
  name: "Zulfikar Chamim",
  firstName: "Zulfikar",
  roleTop: "FULL-STACK",
  roleBottom: "AI ENGINEER",
  heroImage: asset("photo-cutout.png"),
  bio: "As a Full-Stack & AI Engineer, I thrive on connecting ideas with innovation, transforming complex concepts into robust, intelligent, and user-friendly solutions.",
  shortBio:
    "Full-Stack & AI Engineer focused on intelligent systems, computer vision, and scalable web architecture.",
  about:
    "I've been designing and developing websites and intelligent systems for over 6 years. I love working at the intersection of technology and creativity, always striving to deliver exceptional user experiences.",
  philosophy:
    "Focused on clean architecture, measurable impact, and human-centered interfaces—bridging deep learning research with production-grade full-stack engineering.",
  email: "fikarchamiiiim@gmail.com",
  formspreeEndpoint: "https://formspree.io/f/xlgzdgyn",
  socials: {
    github: "https://github.com/fikarchamiiiim",
    linkedin: "https://linkedin.com/in/zulfikar-chamim",
  },
  skills: [
    "Python",
    "FastAPI",
    "Django",
    "React",
    "Next.js",
    "React Native",
    "Kotlin",
    "TensorFlow",
    "PyTorch",
    "Scikit-learn",
    "Keras",
    "Docker",
    "Kubernetes",
    "CI/CD",
    "GCP",
    "Google Gemini",
  ],
  skillGroups: [
    {
      label: "BACKEND & APIS",
      items: ["Python", "FastAPI", "Django", "REST APIs", "Telemetry Pipelines"],
    },
    {
      label: "FRONTEND & MOBILE",
      items: ["React", "Next.js", "React Native", "Kotlin", "TypeScript"],
    },
    {
      label: "AI & COMPUTER VISION",
      items: ["PyTorch", "TensorFlow", "Keras", "Scikit-learn", "Google Gemini"],
    },
    {
      label: "CLOUD & DEVOPS",
      items: ["Docker", "Kubernetes", "CI/CD", "GCP", "Hardware Integration"],
    },
  ],
  projects: [
    {
      id: "1",
      title: "Military Grade Bombing Scoring System",
      shortTitle: "BOMBING SCORING SYSTEM",
      year: "2024",
      category: "Defense & Systems",
      description:
        "An advanced hardware-integrated scoring platform for Indonesian Air Force (LITBANG AU). Developed a real-time GUI and REST API to process ballistic calculations and synchronize training data with a centralized web dashboard.",
      highlights: [
        "Real-time ballistic impact calculation & telemetry sync",
        "Custom PyQT desktop command interface + REST API",
        "Centralized mission analytics dashboard for LITBANG AU",
      ],
      tags: ["Python", "PyQT", "REST API", "Hardware Integration", "Data Analytics"],
      link: "https://github.com/fikarchamiiiim",
      image: asset("images/project-defense.jpg"),
      aspect: "landscape",
    },
    {
      id: "2",
      title: "Smart City IoT: Singapore Street Lighting Dashboard",
      shortTitle: "SINGAPORE SMART LIGHTING",
      year: "2024",
      category: "Full-Stack & IoT",
      description:
        "An end-to-end monitoring solution for Singapore's urban infrastructure. Built a robust backend and interactive dashboard to visualize sensor data from street lights, providing real-time reporting and maintenance insights.",
      highlights: [
        "High-throughput FastAPI ingestion for urban IoT nodes",
        "Live fault diagnostics and predictive maintenance views",
        "Interactive geospatial reporting across city zones",
      ],
      tags: ["Python", "FastAPI", "IoT", "Data Visualization", "Backend"],
      link: "https://github.com/fikarchamiiiim",
      image: asset("images/project-smart-city.jpg"),
      aspect: "portrait",
    },
    {
      id: "3",
      title: "AI Visual Action Narrator (Video Captioning)",
      shortTitle: "AI VISUAL ACTION NARRATOR",
      year: "2023",
      category: "AI & Vision",
      description:
        "An intelligent computer vision application that utilizes Deep Learning to analyze video streams and automatically generate descriptive text captions of human actions in real-time.",
      highlights: [
        "Real-time spatio-temporal human action recognition",
        "Automated natural-language narration from live video feeds",
        "Optimized deep learning inference pipeline in Python",
      ],
      tags: ["Python", "AI", "Machine Learning", "Deep Learning", "Computer Vision"],
      link: "https://github.com/fikarchamiiiim",
      image: asset("images/project-ai-vision.jpg"),
      aspect: "portrait",
    },
    {
      id: "4",
      title: "Biometric Facial Symmetry Engine",
      shortTitle: "BIOMETRIC SYMMETRY ENGINE",
      year: "2023",
      category: "AI & Vision",
      description:
        "A high-precision biometric tool using Face Landmark models to detect and calculate facial patterns. Features a custom-built GUI for detailed symmetry analysis and pattern mapping.",
      highlights: [
        "Sub-pixel facial landmark extraction & geometric ratios",
        "Custom PySide/PyQT workstation GUI for live inspection",
        "Automated symmetry scoring and structural mapping",
      ],
      tags: ["Python", "Computer Vision", "Face Landmark", "PySide/PyQT"],
      link: "https://github.com/fikarchamiiiim",
      image: asset("images/project-biometric.jpg"),
      aspect: "landscape",
    },
    {
      id: "5",
      title: "Universal PTZ Camera Control Library",
      shortTitle: "UNIVERSAL PTZ LIBRARY",
      year: "2023",
      category: "Defense & Systems",
      description:
        "Developed a custom Python module to unify hardware communication protocols for industrial PTZ cameras (OKAF & Hikvision), enabling seamless automation and control integration.",
      highlights: [
        "Unified protocol abstraction across OKAF & Hikvision hardware",
        "Low-latency pan, tilt, zoom, and preset automation",
        "Modular Python package built for industrial & field deployments",
      ],
      tags: ["Python", "Hardware Integration", "Library Development", "IoT"],
      link: "https://github.com/fikarchamiiiim",
      image: asset("images/project-ptz.jpg"),
      aspect: "landscape",
    },
    {
      id: "6",
      title: "Tacview Telemetry Data Exporter",
      shortTitle: "TACVIEW TELEMETRY EXPORTER",
      year: "2022",
      category: "Defense & Systems",
      description:
        "A specialized data processing utility designed to convert raw flight/simulation telemetry data into compatible formats for Tacview, facilitating advanced mission debriefing and analysis.",
      highlights: [
        "High-speed raw telemetry parsing and ACMI format conversion",
        "Accurate 3D trajectory reconstruction for debriefing",
        "Zero-loss batch processing for mission flight logs",
      ],
      tags: ["Python", "Data Processing", "Telemetry", "File Conversion"],
      link: "https://github.com/fikarchamiiiim",
      image: asset("images/project-tacview.jpg"),
      aspect: "landscape",
    },
  ] as ProjectItem[],
  workstation: {
    images: {
      topLeft: asset("images/workstation-laptop.jpg"),
      topRight: asset("images/workstation-desk.jpg"),
      bottomLeft: asset("images/workstation-dual.jpg"),
      bottomRight: asset("images/workstation-gear.jpg"),
    },
    captions: {
      topLeft:
        "Engineered for deep focus — clean editors, fast terminal workflows, and rapid prototyping.",
      topRight:
        "From training PyTorch models to deploying Kubernetes clusters on GCP, every tool earns its place.",
      bottomCenter:
        "Combining hardware telemetry, AI pipelines, and modern full-stack frameworks into reliable production systems.",
    },
  },
  aboutImages: {
    inlineCube: asset("images/iso-tech-cube.jpg"),
    leftLayers: asset("images/iso-ai-layers.jpg"),
    rightCube: asset("images/iso-tech-cube.jpg"),
  },
  testimonials: [
    {
      id: "t1",
      name: "Arief Hendrawan",
      role: "Systems Lead · Aerospace R&D",
      initials: "AH",
      quote:
        "Zulfikar delivered our real-time scoring and telemetry platform with remarkable precision. His ability to bridge low-level hardware protocols with a clean web dashboard exceeded every operational requirement.",
    },
    {
      id: "t2",
      name: "Daniel Tan",
      role: "Engineering Director · Smart Urban IoT",
      initials: "DT",
      quote:
        "Working with Zulfikar on the Singapore street lighting dashboard was seamless. He architected a fast, resilient FastAPI backend and translated complex sensor streams into actionable maintenance insights.",
    },
    {
      id: "t3",
      name: "Nadia Pratiwi",
      role: "Product Manager · Computer Vision Lab",
      initials: "NP",
      quote:
        "Rare combination of deep learning rigor and full-stack craft. From real-time video action narration to biometric landmark tools, Zulfikar consistently ships polished, production-ready AI products.",
    },
  ] as TestimonialItem[],
};
