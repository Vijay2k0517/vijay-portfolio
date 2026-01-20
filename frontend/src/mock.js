// Mock data for Vijay's Portfolio

export const portfolioData = {
  personal: {
    name: "Vijay",
    title: "Full-Stack Developer & Hackathon Builder",
    tagline: "I build scalable web applications, AI-powered systems, and real-world solutions.",
    email: "vijaynarayanancool@gmail.com",
    github: "https://github.com/Vijay2k0517",
    linkedin: "https://www.linkedin.com/in/vijaya-narayanan/",
    resumeUrl: "#", // Placeholder
    profileImage: "https://via.placeholder.com/400x400/6A1E55/ffffff?text=VN" // Placeholder
  },

  about: {
    description: "I'm a 3rd-year Information Technology student with a passion for building impactful solutions. As co-founder of TAEKNI, I lead software and website development projects while maintaining a strong foundation in AI/ML and system design. I thrive in hackathons and real-world problem-solving environments, transforming ideas into production-ready applications.",
    education: "3rd Year, Information Technology",
    company: "Co-founder, TAEKNI",
    focus: "Software & Website Solutions, AI/ML, System Design"
  },

  skills: {
    frontend: ["React", "Next.js", "HTML", "CSS", "JavaScript", "Flutter"],
    backend: ["Flask", "FastAPI", "Node.js"],
    database: ["MongoDB", "MySQL"],
    languages: ["Python", "JavaScript", "C"],
    aiml: ["Machine Learning", "Deep Learning", "TensorFlow"]
  },

  projects: [
    {
      id: 1,
      title: "Smart Ambulance System",
      description: "AI-based emergency routing system with intelligent traffic priority management. Real-time location tracking and automated signal control to reduce emergency response time by 40%.",
      problem: "Ambulances stuck in traffic during critical emergencies",
      solution: "AI-powered routing with IoT-enabled traffic signal override",
      techStack: ["Python", "Flask", "React", "MongoDB", "AI/ML", "IoT"],
      githubUrl: "", // Empty as requested
      liveUrl: "" // Empty as requested
    },
    {
      id: 2,
      title: "SHE Agent",
      description: "Tamil Nadu weather application with native Tamil language support. Provides hyperlocal weather forecasts, agricultural advisories, and disaster alerts in Tamil for rural communities.",
      problem: "Language barriers in accessing critical weather information",
      solution: "Native Tamil interface with region-specific weather intelligence",
      techStack: ["React", "FastAPI", "MongoDB", "Weather API", "NLP"],
      githubUrl: "",
      liveUrl: ""
    },
    {
      id: 3,
      title: "Alcohol-Detecting Smart Attendance System",
      description: "IoT-based safety solution that combines attendance tracking with alcohol detection. Ensures workplace safety by preventing intoxicated individuals from accessing sensitive areas.",
      problem: "Safety risks in industrial environments from impaired workers",
      solution: "Integrated attendance system with MQ-3 alcohol sensors and real-time alerts",
      techStack: ["Python", "Flask", "IoT", "Arduino", "MySQL", "React"],
      githubUrl: "",
      liveUrl: ""
    }
  ],

  experience: [
    {
      role: "Co-founder & Lead Developer",
      company: "TAEKNI",
      period: "2023 - Present",
      description: "Leading software development and web solutions for clients. Building scalable applications and managing technical architecture."
    }
  ],

  achievements: [
    "Multiple Hackathon Participations",
    "Led 5+ Real-world Project Implementations",
    "Co-founded Tech Solutions Startup"
  ]
};
