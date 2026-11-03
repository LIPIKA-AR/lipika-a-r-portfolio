// ============================================================
// portfolioData.js
// This file controls all the text, links, and content for the portfolio.
// ============================================================

export const personalInfo = {
  name: "Lipika A R",
  firstName: "Lipika A R",
  brandName: "Lipika A R", // shown in preloader, navbar, and footer
  title: "Data Analyst",
  location: "Bengaluru, India",
  phone: "+91 9353748823",
  emails: {
    primary: "lipikaramesh04@gmail.com",
    secondary: "",
  },
  summary: "Information Science graduate with skills in SQL, Python, and data analytics, passionate about transforming data into meaningful insights.",
  resumeUrl: "/1NH22IS078_LIPIKA.pdf",
};

// TAP Academy — the academy you trained with. Used in the footer credit.
export const academy = {
  name: "TAP Academy",
  url: "https://thetapacademy.com/",
};

export const socialLinks = {
  github: "https://github.com/LIPIKA-AR",
  linkedin: "https://www.linkedin.com/in/lipikaar",
  instagram: "",
};

export const heroContent = {
  greeting: "Hi, I'm Lipika A R",
  titleHighlight: "Data Analyst",
  subtitle: "Transforming complex datasets into actionable business insights with SQL, Python, and interactive visualizations.",
  ctaPrimary: { text: "View My Work", href: "#projects" },
  ctaSecondary: {
    text: "Contact Me",
    href: "mailto:lipikaramesh04@gmail.com?subject=Hiring Inquiry – Portfolio&body=Hello,%0D%0A%0D%0AI came across your portfolio and would like to discuss an opportunity with you.%0D%0A%0D%0ABest Regards,",
  },
  ctaResume: { text: "Download Resume", href: "/1NH22IS078_LIPIKA.pdf" },
};

export const aboutContent = {
  heading: "Hello!",
  // HTML is allowed here (rendered with dangerouslySetInnerHTML)
  bio: `Hi, my name is <span class="text-black text-xl font-black mx-1 tracking-wide uppercase">Lipika A R</span>, a curious and adaptable Data Analyst based in Bengaluru, India. I specialize in transforming raw datasets into meaningful insights using SQL, Python, and data analytics, sharpening my skills through the placement training program at TAP Academy. My strengths include analytical problem-solving, rapid learning, and collaborative teamwork to drive data-informed decisions.`,
  techStack: ["Python", "SQL", "Data Analysis", "Excel"],
};

export const skillsContent = {
  badge: "My Process",
  heading: "Here's how I turn data into actionable insights",
  description: "A systematic approach to data extraction, cleaning, analysis, and visual storytelling.",
  cards: [
    { number: "01", title: "Research", text: "Understanding business objectives and identifying key performance indicators and data sources." },
    { number: "02", title: "Design", text: "Defining data pipelines, data models, and designing intuitive dashboard wireframes." },
    { number: "03", title: "Develop", text: "Cleaning, querying, and analyzing datasets using SQL and Python to uncover meaningful trends." },
    { number: "04", title: "Deploy", text: "Delivering clear visual dashboards, reports, and data-driven recommendations to stakeholders." },
  ],
  endText: "Ready to ship!",
};

export const technicalSkills = {
  categories: [
    {
      title: "Data Analytics",
      skills: [{ name: "Data Analysis" }, { name: "Data Visualization" }, { name: "Microsoft Excel" }],
    },
    {
      title: "Programming",
      skills: [{ name: "Python" }, { name: "Java" }, { name: "SQL" }],
    },
    {
      title: "Web Development",
      skills: [{ name: "HTML" }, { name: "CSS" }, { name: "JavaScript" }],
    },
    {
      title: "Tools & Technologies",
      skills: [{ name: "Git & GitHub" }, { name: "Postman" }, { name: "MongoDB" }],
    },
  ],
};

export const leadershipList = [];

export const internshipsList = [
  {
    organization: "Artsy Technology Private Limited",
    role: "Software Development Intern",
    duration: "Feb 2026 - Jun 2026",
    skills: ["Manual Testing", "API Testing", "Backend Development", "Teamwork"],
    tech: ["JavaScript", "Node.js", "REST APIs"],
  },
];

export const softSkillsList = [
  { name: "Team Collaboration", icon: "🤝", desc: "Thrives in cross-functional teams, communicating analytical findings and aligning goals." },
  { name: "Communication", icon: "💬", desc: "Articulates complex data narratives and findings clearly to technical and business stakeholders." },
  { name: "Adaptability", icon: "📈", desc: "Quickly learns and applies new analytical tools, libraries, and technologies as projects evolve." },
  { name: "Time Management", icon: "⏱️", desc: "Organizes and prioritizes critical data deliverables to meet project timelines consistently." },
];

export const projects = [
  {
    id: "voltelligence",
    number: "01",
    badge: "🚀 Flagship Project",
    title: "Voltelligence – Smart EV Charging Management Platform",
    description: "Helps users discover EV charging stations, schedule bookings, monitor charging, and receive notifications.",
    techTags: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT", "REST APIs"],
    links: { github: "https://github.com/LIPIKA-AR", demo: "" },
    isFlagship: true,
  },
  {
    id: "ai-mental-health-chatbot",
    number: "02",
    badge: null,
    title: "AI-Based Mental Health Chatbot",
    description: "Provides context-aware conversations, coping suggestions, and relevant mental health resources.",
    techTags: ["Python", "NLTK", "Dialogflow", "IBM Watson", "HTML", "CSS", "JavaScript"],
    links: { github: "https://github.com/LIPIKA-AR/AI_Based_Mental_Health_Chatbot", demo: "" },
    isFlagship: false,
  },
];

// Used only by the optional Certificates component
export const certificates = {
  featured: [],
  viewAllUrl: "https://www.linkedin.com/in/lipikaar",
};

export const education = {
  degree: "B.E - Information Science",
  institution: "New Horizon College of Engineering",
  cgpa: "2022 - 2026",
  graduation: "2026",
  twelfth: "",
  tenth: "",
};

export const footerContent = {
  taglines: ["Data Analyst", "Python · SQL · Data Visualization", "Turning data into strategic insights"],
  credential: "B.E - Information Science",
  copyright: `© ${new Date().getFullYear()} Lipika A R | Built with React`,
};

// EmailJS — read from .env.local (variables must start with VITE_)
export const emailjsConfig = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID || "YOUR_EMAILJS_SERVICE_ID",
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "YOUR_EMAILJS_TEMPLATE_ID",
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY || "YOUR_EMAILJS_PUBLIC_KEY",
};
