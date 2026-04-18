const express = require('express');
const router = express.Router();

const careerPaths = {
  'ai-ds': {
    name: 'AI & Data Science',
    careers: [
      { title: 'Machine Learning Engineer', salary: '$120k-180k', skills: ['Python', 'TensorFlow', 'ML Algorithms'] },
      { title: 'Data Scientist', salary: '$100k-150k', skills: ['Python', 'Statistics', 'SQL', 'Visualization'] },
      { title: 'AI Researcher', salary: '$130k-200k', skills: ['Deep Learning', 'Research', 'Math'] },
      { title: 'Data Analyst', salary: '$60k-90k', skills: ['Excel', 'SQL', 'Python', 'Visualization'] }
    ],
    courses: ['Python', 'Machine Learning', 'Deep Learning', 'Data Science', 'Statistics']
  },
  'web-dev': {
    name: 'Web Development',
    careers: [
      { title: 'Frontend Developer', salary: '$70k-120k', skills: ['React', 'JavaScript', 'CSS', 'HTML'] },
      { title: 'Backend Developer', salary: '$80k-130k', skills: ['Node.js', 'Database', 'API', 'Python'] },
      { title: 'Full Stack Developer', salary: '$90k-150k', skills: ['React', 'Node.js', 'Database', 'DevOps'] },
      { title: 'DevOps Engineer', salary: '$100k-160k', skills: ['Docker', 'AWS', 'CI/CD', 'Linux'] }
    ],
    courses: ['JavaScript', 'React', 'Node.js', 'HTML/CSS', 'Database']
  },
  'cloud': {
    name: 'Cloud Computing',
    careers: [
      { title: 'Cloud Architect', salary: '$130k-180k', skills: ['AWS', 'Azure', 'Architecture'] },
      { title: 'Cloud Developer', salary: '$90k-140k', skills: ['Cloud Services', 'Programming', 'DevOps'] },
      { title: 'Site Reliability Engineer', salary: '$110k-160k', skills: ['Linux', 'Monitoring', 'Automation'] }
    ],
    courses: ['AWS', 'Cloud Computing', 'Docker', 'Kubernetes']
  },
  'cybersecurity': {
    name: 'Cybersecurity',
    careers: [
      { title: 'Security Analyst', salary: '$70k-110k', skills: ['Network Security', 'SIEM', 'Python'] },
      { title: 'Penetration Tester', salary: '$80k-130k', skills: ['Ethical Hacking', 'Tools', 'Linux'] },
      { title: 'Security Engineer', salary: '$100k-160k', skills: ['Security Architecture', 'Risk Assessment'] }
    ],
    courses: ['Network Security', 'Ethical Hacking', 'Python', 'Linux']
  },
  'blockchain': {
    name: 'Blockchain',
    careers: [
      { title: 'Blockchain Developer', salary: '$90k-150k', skills: ['Solidity', 'Web3', 'Smart Contracts'] },
      { title: 'Smart Contract Developer', salary: '$80k-140k', skills: ['Solidity', 'Ethereum', 'Testing'] }
    ],
    courses: ['Blockchain', 'Solidity', 'Web3', 'Smart Contracts']
  },
  'science': {
    name: 'Traditional Science',
    careers: [
      { title: 'Research Scientist', salary: '$60k-120k', skills: ['Research', 'Lab Work', 'Analysis'] },
      { title: 'Teacher/Professor', salary: '$50k-100k', skills: ['Subject Expertise', 'Communication'] },
      { title: 'Lab Technician', salary: '$40k-70k', skills: ['Lab Skills', 'Equipment', 'Analysis'] }
    ],
    courses: ['Physics', 'Chemistry', 'Biology', 'Mathematics']
  },
  'commerce': {
    name: 'Commerce',
    careers: [
      { title: 'Accountant', salary: '$50k-90k', skills: ['Accounting', 'Excel', 'Finance'] },
      { title: 'Financial Analyst', salary: '$60k-120k', skills: ['Finance', 'Excel', 'Analysis'] },
      { title: 'Business Analyst', salary: '$70k-110k', skills: ['Analysis', 'SQL', 'Business'] }
    ],
    courses: ['Accounting', 'Economics', 'Business Studies', 'Finance']
  },
  'arts': {
    name: 'Arts & Design',
    careers: [
      { title: 'Graphic Designer', salary: '$40k-80k', skills: ['Figma', 'Adobe', 'Design'] },
      { title: 'UX Designer', salary: '$70k-120k', skills: ['Figma', 'User Research', 'Prototyping'] },
      { title: 'Content Creator', salary: '$40k-100k', skills: ['Writing', 'Video', 'Social Media'] }
    ],
    courses: ['Design', 'UI/UX', 'Photography', 'Video Editing']
  }
};

router.get('/paths', (req, res) => {
  const paths = Object.entries(careerPaths).map(([key, value]) => ({
    id: key,
    name: value.name,
    careers: value.careers.length,
    courses: value.courses
  }));
  res.json(paths);
});

router.get('/recommend', (req, res) => {
  const { interests } = req.query;
  if (!interests) return res.json({ recommendations: [] });
  
  const userInterests = interests.toLowerCase().split(',').map(i => i.trim());
  const recommendations = [];
  
  Object.entries(careerPaths).forEach(([key, value]) => {
    const matchScore = value.courses.filter(course => 
      userInterests.some(interest => course.toLowerCase().includes(interest) || interest.includes(course.toLowerCase()))
    ).length;
    
    if (matchScore > 0) {
      recommendations.push({
        path: key,
        name: value.name,
        matchScore,
        careers: value.careers,
        courses: value.courses
      });
    }
  });
  
  recommendations.sort((a, b) => b.matchScore - a.matchScore);
  res.json({ recommendations: recommendations.slice(0, 3) });
});

router.get('/:pathId', (req, res) => {
  const path = careerPaths[req.params.pathId];
  if (!path) return res.status(404).json({ error: 'Path not found' });
  res.json(path);
});

module.exports = router;