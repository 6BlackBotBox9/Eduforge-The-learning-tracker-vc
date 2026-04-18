export const quizQuestions = {
  welcome: {
    title: "Welcome to EduForge Career Quiz!",
    description: "This interactive quiz will help you discover suitable career paths based on your interests, skills, and personality. Answer honestly to get personalized recommendations that match your strengths.",
    duration: "3-4 minutes",
    questionsCount: 8
  },
  section1: {
    name: "Subject Interest",
    questions: [
      {
        id: "s1q1",
        question: "what are you persuing right now ?",
        options: [
          { value: "science", label: "Science (Physics, Chemistry, Biology)", scores: { science: 3, engineering: 2 } },
          { value: "math", label: "Mathematics", scores: { engineering: 3, business: 2, science: 1 } },
          { value: "computer", label: "Computer / IT", scores: { engineering: 3, tech: 2 } },
          { value: "commerce", label: "Commerce (Business, Economics, Accounts)", scores: { business: 3 } },
          { value: "arts", label: "Arts / Humanities", scores: { humanities: 3, creative: 2 } },
          { value: "creative", label: "Creative Fields (Design, Music, Writing)", scores: { creative: 3, humanities: 1 } },
          { value: "sports", label: "Sports / Physical Activities", scores: { sports: 3 } },
          { value: "unsure", label: "Not sure yet", scores: {} }
        ]
      }
    ]
  },
  section2: {
    name: "Interest-Based Questions",
    questions: [
      {
        id: "s2q1",
        question: "What activities do you enjoy the most?",
        options: [
          { value: "experiments", label: "Conducting experiments and researching", scores: { science: 3 } },
          { value: "coding", label: "Building websites, apps, or games", scores: { engineering: 3, tech: 2 } },
          { value: "numbers", label: "Analyzing numbers and finding patterns", scores: { business: 2, science: 2, engineering: 1 } },
          { value: "creating", label: "Drawing, designing, or creating art", scores: { creative: 3 } },
          { value: "helping", label: "Helping others and making a difference", scores: { humanities: 2, sports: 1 } },
          { value: "leading", label: "Leading teams and organizing events", scores: { business: 3 } },
          { value: "sports", label: "Playing sports or staying active", scores: { sports: 3 } }
        ]
      },
      {
        id: "s2q2",
        question: "What type of problems do you like solving?",
        options: [
          { value: "logical", label: "Logical and technical puzzles", scores: { engineering: 3, science: 2 } },
          { value: "creative", label: "Creative and open-ended challenges", scores: { creative: 3, humanities: 2 } },
          { value: "business", label: "Business problems and strategy", scores: { business: 3 } },
          { value: "social", label: "Social and interpersonal issues", scores: { humanities: 3 } },
          { value: "physical", label: "Physical and athletic challenges", scores: { sports: 3 } },
          { value: "scientific", label: "Complex scientific theories", scores: { science: 3 } }
        ]
      },
      {
        id: "s2q4",
        question: "What motivates you the most?",
        options: [
          { value: "money", label: "High salary and financial stability", scores: { business: 2, engineering: 2 } },
          { value: "creativity", label: "Creative freedom and expression", scores: { creative: 3 } },
          { value: "impact", label: "Making a positive impact on society", scores: { humanities: 3, science: 1 } },
          { value: "innovation", label: "Innovation and building new things", scores: { engineering: 3, tech: 2 } },
          { value: "recognition", label: "Fame and public recognition", scores: { sports: 2, creative: 1 } },
          { value: "knowledge", label: "Learning and discovering new things", scores: { science: 3 } }
        ]
      },
      {
        id: "s2q5",
        question: "Do you prefer working alone or in a team?",
        options: [
          { value: "alone", label: "I prefer working alone", scores: { science: 2, engineering: 1 } },
          { value: "team", label: "I love working in teams", scores: { business: 2, humanities: 2, sports: 2 } },
          { value: "both", label: "Both - depends on the task", scores: { engineering: 2, creative: 2 } }
        ]
      }
    ]
  },
  section3: {
    name: "Skills & Personality",
    questions: [
      {
        id: "s3q1",
        question: "How would you describe your analytical thinking?",
        options: [
          { value: "excellent", label: "Excellent - I love analyzing complex problems", scores: { science: 3, engineering: 2, business: 1 } },
          { value: "good", label: "Good - I can analyze when needed", scores: { business: 2, engineering: 1 } },
          { value: "average", label: "Average - I prefer practical over analytical", scores: { creative: 2, sports: 2 } },
          { value: "low", label: "Not my strength - I think more creatively", scores: { creative: 2, humanities: 1 } }
        ]
      },
      {
        id: "s3q2",
        question: "How creative are you?",
        options: [
          { value: "very", label: "Very creative - I love coming up with new ideas", scores: { creative: 3, humanities: 2 } },
          { value: "somewhat", label: "Somewhat creative", scores: { business: 2, engineering: 1 } },
          { value: "practical", label: "Not really - I prefer practical solutions", scores: { engineering: 2, business: 2, sports: 1 } },
          { value: "analytical", label: "I prefer analytical over creative", scores: { science: 2, engineering: 2 } }
        ]
      },
      {
        id: "s3q3",
        question: "How would you rate your leadership skills?",
        options: [
          { value: "natural", label: "Natural leader - I often take charge", scores: { business: 3, sports: 2 } },
          { value: "developing", label: "Good in leadership situations", scores: { business: 2, humanities: 1 } },
          { value: "follower", label: "I prefer being a team member", scores: { science: 2, engineering: 2, creative: 1 } },
          { value: "independent", label: "I work best independently", scores: { science: 2, creative: 2 } }
        ]
      }
    ]
  }
};

export const careerPaths = {
  science: {
    name: "Science & Medical",
    icon: "🔬",
    color: "#10b981",
    careers: [
      { title: "Research Scientist", salary: "$60k-120k", skills: ["Research", "Analytical Thinking", "Patience"] },
      { title: "Doctor/Physician", salary: "$100k-200k", skills: ["Biology", "Communication", "Empathy"] },
      { title: "Pharmacist", salary: "$80k-120k", skills: ["Chemistry", "Attention to Detail", "Science"] },
      { title: "Biotechnologist", salary: "$50k-100k", skills: ["Biology", "Lab Work", "Research"] },
      { title: "Geologist", salary: "$50k-90k", skills: ["Earth Science", "Field Work", "Analysis"] }
    ],
    streams: ["Science (PCB/PCM)", "Medical", "Biotechnology", "Chemistry"],
    courses: ["Physics", "Chemistry", "Biology", "Mathematics"]
  },
  engineering: {
    name: "Engineering & Technology",
    icon: "⚙️",
    color: "#3b82f6",
    careers: [
      { title: "Software Engineer", salary: "$80k-150k", skills: ["Programming", "Problem Solving", "Logic"] },
      { title: "Data Engineer", salary: "$90k-160k", skills: ["SQL", "Python", "Data Structures"] },
      { title: "Civil Engineer", salary: "$60k-100k", skills: ["Math", "Physics", "Project Management"] },
      { title: "Mechanical Engineer", salary: "$60k-110k", skills: ["Physics", "Design", "Problem Solving"] },
      { title: "AI/ML Engineer", salary: "$100k-180k", skills: ["Python", "Math", "Machine Learning"] }
    ],
    streams: ["Engineering", "Computer Science", "IT", "Mathematics"],
    courses: ["Python", "JavaScript", "Data Structures", "Machine Learning"]
  },
  business: {
    name: "Business & Finance",
    icon: "💼",
    color: "#f59e0b",
    careers: [
      { title: "Financial Analyst", salary: "$60k-120k", skills: ["Excel", "Analytics", "Finance"] },
      { title: "Marketing Manager", salary: "$50k-100k", skills: ["Creativity", "Communication", "Strategy"] },
      { title: "Entrepreneur", salary: "Variable", skills: ["Leadership", "Risk Taking", "Vision"] },
      { title: "Accountant", salary: "$50k-90k", skills: ["Accounting", "Attention to Detail", "Numbers"] },
      { title: "Business Analyst", salary: "$70k-110k", skills: ["Analysis", "Communication", "Strategy"] }
    ],
    streams: ["Commerce", "Business Studies", "Economics", "Finance"],
    courses: ["Accounting", "Economics", "Business Studies", "Mathematics"]
  },
  creative: {
    name: "Creative & Design",
    icon: "🎨",
    color: "#ec4899",
    careers: [
      { title: "UI/UX Designer", salary: "$70k-120k", skills: ["Design", "User Research", "Figma"] },
      { title: "Graphic Designer", salary: "$40k-80k", skills: ["Adobe Suite", "Creativity", "Typography"] },
      { title: "Video Editor", salary: "$40k-90k", skills: ["Video Editing", "Creativity", "Software"] },
      { title: "Content Creator", salary: "Variable", skills: ["Writing", "Video", "Social Media"] },
      { title: "Animation Artist", salary: "$50k-100k", skills: ["Animation", "Creativity", "Software"] }
    ],
    streams: ["Arts", "Design", "Multimedia", "Fine Arts"],
    courses: ["Design", "UI/UX", "Photography", "Video Editing"]
  },
  humanities: {
    name: "Humanities & Social Sciences",
    icon: "📚",
    color: "#8b5cf6",
    careers: [
      { title: "Psychologist", salary: "$50k-100k", skills: ["Empathy", "Analysis", "Communication"] },
      { title: "Teacher/Professor", salary: "$50k-100k", skills: ["Subject Knowledge", "Communication", "Patience"] },
      { title: "Social Worker", salary: "$40k-70k", skills: ["Empathy", "Communication", "Problem Solving"] },
      { title: "Lawyer", salary: "$60k-150k", skills: ["Research", "Communication", "Logic"] },
      { title: "Journalist", salary: "$40k-90k", skills: ["Writing", "Research", "Communication"] }
    ],
    streams: ["Arts", "Humanities", "Psychology", "Law"],
    courses: ["History", "Psychology", "Political Science", "English"]
  },
  sports: {
    name: "Sports & Fitness",
    icon: "🏆",
    color: "#ef4444",
    careers: [
      { title: "Professional Athlete", salary: "Variable", skills: ["Athletics", "Discipline", "Team Work"] },
      { title: "Sports Coach", salary: "$40k-80k", skills: ["Leadership", "Communication", "Sports Knowledge"] },
      { title: "Fitness Trainer", salary: "$30k-70k", skills: ["Fitness", "Motivation", "Knowledge"] },
      { title: "Sports Analyst", salary: "$50k-90k", skills: ["Analysis", "Sports Knowledge", "Data"] },
      { title: "Physical Therapist", salary: "$50k-90k", skills: ["Medical Knowledge", "Rehabilitation", "Patience"] }
    ],
    streams: ["Physical Education", "Sports Science", "Physiotherapy"],
    courses: ["Sports Training", "Physiology", "Nutrition", "Coaching"]
  }
};

export const calculateResults = (answers) => {
  const scores = {
    science: 0,
    engineering: 0,
    business: 0,
    creative: 0,
    humanities: 0,
    sports: 0
  };

  Object.values(answers).forEach(answer => {
    if (answer && answer.scores) {
      Object.entries(answer.scores).forEach(([category, score]) => {
        scores[category] = (scores[category] || 0) + score;
      });
    }
  });

  const sorted = Object.entries(scores)
    .filter(([_, score]) => score > 0)
    .sort((a, b) => b[1] - a[1]);

  const top3 = sorted.slice(0, 3).map(([path, score]) => ({
    path,
    ...careerPaths[path],
    matchScore: Math.min(100, Math.round((score / 15) * 100))
  }));

  return top3;
};