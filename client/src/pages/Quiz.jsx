import { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { quizQuestions, careerPaths, calculateResults } from '../data/quizData';
import './Quiz.css';

const Quiz = () => {
  const { saveQuizResults, skipQuiz, addGoal, addCourse, addTask } = useApp();
  const [started, setStarted] = useState(false);
  const [currentSection, setCurrentSection] = useState('welcome');
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [results, setResults] = useState(null);
  const [showResults, setShowResults] = useState(false);
  const [selectedOption, setSelectedOption] = useState(null);
  const [fadeIn, setFadeIn] = useState(true);

  const getQuestions = () => {
    switch (currentSection) {
      case 'section1': return quizQuestions.section1.questions;
      case 'section2': return quizQuestions.section2.questions;
      case 'section3': return quizQuestions.section3.questions;
      default: return [];
    }
  };

  const questions = getQuestions();
  const totalQuestions = quizQuestions.section1.questions.length + 
                        quizQuestions.section2.questions.length + 
                        quizQuestions.section3.questions.length;
  
  const answeredQuestions = Object.keys(answers).length;
  const progress = Math.round((answeredQuestions / totalQuestions) * 100);

  const handleStart = () => {
    setStarted(true);
    setCurrentSection('section1');
    setCurrentQuestion(0);
  };

  const handleAnswer = (option) => {
    const questionId = questions[currentQuestion].id;
    setAnswers(prev => ({ ...prev, [questionId]: option }));
    setSelectedOption(option);
  };

  const nextQuestion = () => {
    setFadeIn(false);
    setTimeout(() => {
      if (currentQuestion < questions.length - 1) {
        setCurrentQuestion(prev => prev + 1);
      } else {
        moveToNextSection();
      }
      setSelectedOption(null);
      setFadeIn(true);
    }, 200);
  };

  const moveToNextSection = () => {
    if (currentSection === 'section1') {
      setCurrentSection('section2');
      setCurrentQuestion(0);
    } else if (currentSection === 'section2') {
      setCurrentSection('section3');
      setCurrentQuestion(0);
    } else {
      const results = calculateResults(answers);
      setResults(results);
      setShowResults(true);
    }
  };

  const handleFinishAndCreatePlan = async () => {
    if (results && results.length > 0) {
      const topResult = results[0];
      
      const goalTitle = `Become a ${topResult.careers[0].title}`;
      await addGoal({
        title: goalTitle,
        description: `My career path: ${topResult.name}. This goal aligns with my quiz results showing ${topResult.matchScore}% match.`,
        targetDate: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString(),
        milestones: topResult.courses.map((course) => ({
          title: `Learn ${course}`,
          completed: false
        })),
        status: 'Active',
        progress: 0
      });

      for (const course of topResult.courses.slice(0, 4)) {
        await addCourse({
          title: course,
          description: `Recommended course from career quiz for ${topResult.name} path`,
          category: topResult.name,
          difficulty: 'Beginner',
          status: 'Not Started',
          progress: 0
        });
      }

      for (let i = 0; i < topResult.courses.length; i++) {
        await addTask({
          title: `Complete ${topResult.courses[i]} course`,
          category: topResult.name,
          relatedGoal: goalTitle,
          priority: i === 0 ? 'high' : 'medium'
        });
      }
      
      saveQuizResults(results, answers);
    }
    window.location.href = '/';
  };

  const handleSkip = () => {
    skipQuiz();
  };

  if (showResults && results) {
    return (
      <div className="quiz-container">
        <div className="results-page">
          <div className="results-header">
            <div className="results-icon">🎉</div>
            <h1>Your Career Profile</h1>
            <p>Based on your answers, here are your personalized career recommendations</p>
          </div>

          <div className="results-list">
            {results.map((result, idx) => (
              <div key={idx} className="result-card" style={{ '--accent-color': result.color }}>
                <div className="result-rank">{idx + 1}</div>
                <div className="result-content">
                  <div className="result-header">
                    <span className="result-icon">{result.icon}</span>
                    <div>
                      <h3>{result.name}</h3>
                      <span className="match-score">{result.matchScore}% Match</span>
                    </div>
                  </div>

                  <div className="result-section">
                    <h4>Why this fits you</h4>
                    <p>Based on your interests in {answers.s1q1?.label || 'various subjects'}, you show strong aptitude for {result.name.toLowerCase()} careers.</p>
                  </div>

                  <div className="result-section">
                    <h4>Top Career Options</h4>
                    <div className="career-list">
                      {result.careers.slice(0, 3).map((career, i) => (
                        <div key={i} className="career-item">
                          <span className="career-title">{career.title}</span>
                          <span className="career-salary">{career.salary}</span>
                          <div className="career-skills">
                            {career.skills.map((skill, j) => (
                              <span key={j} className="skill-tag">{skill}</span>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="result-section">
                    <h4>Suggested Streams</h4>
                    <div className="streams-list">
                      {result.streams.map((stream, i) => (
                        <span key={i} className="stream-tag">{stream}</span>
                      ))}
                    </div>
                  </div>

                  <div className="result-section">
                    <h4>Recommended Courses</h4>
                    <div className="courses-list">
                      {result.courses.map((course, i) => (
                        <span key={i} className="course-tag">{course}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="results-actions">
            <button className="btn btn-primary" onClick={handleFinishAndCreatePlan}>
              Create Learning Plan & Start
            </button>
            <button className="btn btn-secondary" onClick={handleSkip}>
              Skip & Explore App
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!started) {
    return (
      <div className="quiz-container">
        <div className="welcome-screen">
          <div className="welcome-icon">🎯</div>
          <h1>{quizQuestions.welcome.title}</h1>
          <p>{quizQuestions.welcome.description}</p>
          
          <div className="welcome-stats">
            <div className="stat-item">
              <span className="stat-icon">⏱️</span>
              <span>{quizQuestions.welcome.duration}</span>
            </div>
            <div className="stat-item">
              <span className="stat-icon">❓</span>
              <span>{quizQuestions.welcome.questionsCount} Questions</span>
            </div>
          </div>

          <button className="btn btn-primary btn-large" onClick={handleStart}>
            Start Quiz
          </button>
          <button className="btn btn-secondary btn-large" onClick={handleSkip} style={{ marginTop: '12px' }}>
            Skip for Now
          </button>
        </div>
      </div>
    );
  }

  const question = questions[currentQuestion];
  const allSections = [
    { key: 'section1', name: quizQuestions.section1.name },
    { key: 'section2', name: quizQuestions.section2.name },
    { key: 'section3', name: quizQuestions.section3.name }
  ];
  const currentSectionIndex = allSections.findIndex(s => s.key === currentSection);

  return (
    <div className="quiz-container">
      <div className="quiz-progress-bar">
        <div className="progress-fill" style={{ width: `${progress}%` }}></div>
      </div>
      
      <div className="quiz-header">
        <span className="section-label">{allSections[currentSectionIndex].name}</span>
        <span className="question-counter">Question {answeredQuestions + 1} of {totalQuestions}</span>
      </div>

      <div className={`quiz-question ${fadeIn ? 'fade-in' : 'fade-out'}`}>
        <h2>{question.question}</h2>

        <div className="options-list">
          {question.options.map((option, idx) => (
            <button
              key={idx}
              className={`option-btn ${selectedOption?.value === option.value ? 'selected' : ''}`}
              onClick={() => handleAnswer(option)}
            >
              <span className="option-letter">{String.fromCharCode(65 + idx)}</span>
              <span className="option-text">{option.label}</span>
            </button>
          ))}
        </div>

        {selectedOption && (
          <button className="btn btn-primary" onClick={nextQuestion}>
            {currentQuestion < questions.length - 1 ? 'Next Question' : 
             currentSection === 'section3' ? 'See Results' : 'Next Section'}
          </button>
        )}
      </div>
    </div>
  );
};

export default Quiz;