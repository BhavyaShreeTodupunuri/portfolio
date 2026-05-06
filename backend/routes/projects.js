const express = require('express');
const router = express.Router();

const fallbackProjects = [
  {
    title: "Enginnovative - Study Material Website",
    description: "Developed a structured platform to organize B.Tech study materials with easy navigation and user-friendly layout.",
    techStack: ["HTML", "CSS", "JavaScript"],
    githubLink: "",
    demoLink: "",
    category: "Web"
  },
  {
    title: "SkillMatch - AI Opportunity Matching Platform",
    description: "Conceptualized an AI-powered platform to match learners with opportunities based on verified skills.",
    techStack: ["Python", "AI", "Machine Learning"],
    githubLink: "",
    demoLink: "",
    category: "AI"
  },
  {
    title: "Money Mitra - Banking & Finance App",
    description: "Developing a finance app integrating AI features for personalized financial assistance.",
    techStack: ["Python", "AI", "Django"],
    githubLink: "",
    demoLink: "",
    category: "AI"
  },
  {
    title: "CommuteX - Smart Vehicle System",
    description: "Designed a smart transportation concept with real-time tracking, carpooling, and smart commuting.",
    techStack: ["Python", "IoT", "JavaScript"],
    githubLink: "",
    demoLink: "",
    category: "Smart Systems"
  },
  {
    title: "Whimsy - Lifestyle Brand & E-Commerce",
    description: "Built and managed an e-commerce website for lifestyle accessories.",
    techStack: ["HTML", "CSS", "JavaScript"],
    githubLink: "",
    demoLink: "",
    category: "Web"
  }
];

router.get('/', (req, res) => {
  res.json(fallbackProjects);
});

module.exports = router;