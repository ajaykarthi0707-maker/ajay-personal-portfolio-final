/*
 * All editable portfolio content lives in this file.
 * Rule: anything left empty ("" or []) is simply not shown on the site.
 * Fill a field in and it appears automatically.
 */
const PORTFOLIO = {
  // Path to a profile photo, e.g. "assets/profile.jpg". Empty = no photo shown.
  photo: "assets/profile.jpg",


  skills: [
    { category: "Programming Languages", items: ["Python", "Java"] },
    { category: "Web Technologies", items: ["HTML", "CSS"] },
    { category: "Artificial Intelligence and Machine Learning", items: [] },
    { category: "Database Management", items: ["SQL"] },
    { category: "Development Tools", items: [] },
    { category: "Core Computer Science Subjects", items: [] }
  ],

  // A project is shown only when it has a description.
  projects: [
    {
      title: "Personal Portfolio Website",
      description:
        "A professional website showcasing my technical skills, projects, achievements, education and career interests. Built to highlight my profile, demonstrate my work and give recruiters an easy way to explore my professional background and contact me.",
      tech: ["HTML", "CSS", "JavaScript"],
      image: "",   // e.g. "assets/portfolio.png"
      github: "https://github.com/ajaykarthi0707-maker/ajay-personal-portfolio-final",
      live: ""     // live demo URL
    },
    { title: "Fake News Detection System", description: "", tech: [], image: "", github: "", live: "" },
    { title: "AI-Based Lost and Found System", description: "", tech: [], image: "", github: "", live: "" },
    { title: "Gold Price Prediction Using LSTM", description: "", tech: [], image: "", github: "", live: "" },
    { title: "Maze Solver Visualizer", description: "", tech: [], image: "", github: "", live: "" }
  ],

  // Example entry:
  // { name: "", issuer: "", date: "", verifyUrl: "", image: "", qr: "" }
  certifications: [],

  // Example entry:
  // { company: "", role: "", duration: "", domain: "", responsibilities: [""], learnings: [""] }
  experience: [],

  achievements: [
    {
      category: "Inline Hockey",
      title: "State and district medals, national participation",
      detail: "Won gold and silver medals at state and district level and participated at the national level."
    },
    {
      category: "Skating",
      title: "District and state medals",
      detail: "Won gold, silver and bronze medals at district and state level."
    },
    {
      category: "Sport",
      title: "A passion since childhood",
      detail: "Sports has been an integral part of my life since childhood, especially skating and inline hockey. My journey in sports has strengthened my determination, leadership, team spirit and ability to face challenges with confidence."
    }
  ]
};
