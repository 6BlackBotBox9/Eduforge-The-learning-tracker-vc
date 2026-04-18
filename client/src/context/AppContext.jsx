import { createContext, useContext, useState, useEffect } from 'react';

const AppContext = createContext();

export const useApp = () => useContext(AppContext);

const STORAGE_KEYS = {
  courses: 'eduforge_courses',
  goals: 'eduforge_goals',
  roadmaps: 'eduforge_roadmaps',
  profile: 'eduforge_profile',
  quizTaken: 'eduforge_quiz_taken',
  tasks: 'eduforge_tasks'
};

const loadFromStorage = (key, defaultValue) => {
  try {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : defaultValue;
  } catch {
    return defaultValue;
  }
};

const saveToStorage = (key, data) => {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch (e) {
    console.error('Storage error:', e);
  }
};

export const AppProvider = ({ children }) => {
  const [courses, setCourses] = useState(() => loadFromStorage(STORAGE_KEYS.courses, []));
  const [goals, setGoals] = useState(() => loadFromStorage(STORAGE_KEYS.goals, []));
  const [roadmaps, setRoadmaps] = useState(() => loadFromStorage(STORAGE_KEYS.roadmaps, []));
  const [tasks, setTasks] = useState(() => loadFromStorage(STORAGE_KEYS.tasks, []));
  const [profile, setProfile] = useState(() => loadFromStorage(STORAGE_KEYS.profile, null));
  const [quizTaken, setQuizTaken] = useState(() => loadFromStorage(STORAGE_KEYS.quizTaken, false));
  const [loading, setLoading] = useState(false);
  const [showQuiz, setShowQuiz] = useState(false);

  useEffect(() => {
    const hasData = courses.length > 0 || goals.length > 0 || roadmaps.length > 0 || profile;
    if (!hasData && !quizTaken) {
      setShowQuiz(true);
    }
  }, []);

  useEffect(() => { saveToStorage(STORAGE_KEYS.courses, courses); }, [courses]);
  useEffect(() => { saveToStorage(STORAGE_KEYS.goals, goals); }, [goals]);
  useEffect(() => { saveToStorage(STORAGE_KEYS.roadmaps, roadmaps); }, [roadmaps]);
  useEffect(() => { saveToStorage(STORAGE_KEYS.tasks, tasks); }, [tasks]);
  useEffect(() => { if (profile) saveToStorage(STORAGE_KEYS.profile, profile); }, [profile]);
  useEffect(() => { saveToStorage(STORAGE_KEYS.quizTaken, quizTaken); }, [quizTaken]);

  const addCourse = async (course) => {
    const newCourse = { ...course, _id: Date.now().toString(), createdAt: new Date().toISOString() };
    setCourses(prev => [newCourse, ...prev]);
    return newCourse;
  };

  const updateCourse = async (id, data) => {
    setCourses(prev => prev.map(c => c._id === id ? { ...c, ...data } : c));
    return { ...courses.find(c => c._id === id), ...data };
  };

  const deleteCourse = async (id) => {
    setCourses(prev => prev.filter(c => c._id !== id));
  };

  const addGoal = async (goal) => {
    const newGoal = { ...goal, _id: Date.now().toString(), createdAt: new Date().toISOString() };
    setGoals(prev => [newGoal, ...prev]);
    return newGoal;
  };

  const updateGoal = async (id, data) => {
    setGoals(prev => prev.map(g => g._id === id ? { ...g, ...data } : g));
    return { ...goals.find(g => g._id === id), ...data };
  };

  const deleteGoal = async (id) => {
    setGoals(prev => prev.filter(g => g._id !== id));
  };

  const addRoadmap = async (roadmap) => {
    const newRoadmap = { ...roadmap, _id: Date.now().toString(), createdAt: new Date().toISOString() };
    setRoadmaps(prev => [newRoadmap, ...prev]);
    return newRoadmap;
  };

  const updateRoadmap = async (id, data) => {
    setRoadmaps(prev => prev.map(r => r._id === id ? { ...r, ...data } : r));
    return { ...roadmaps.find(r => r._id === id), ...data };
  };

  const deleteRoadmap = async (id) => {
    setRoadmaps(prev => prev.filter(r => r._id !== id));
  };

  const addTask = async (task) => {
    const newTask = { 
      ...task, 
      _id: Date.now().toString(), 
      completed: false, 
      createdAt: new Date().toISOString() 
    };
    setTasks(prev => [newTask, ...prev]);
    return newTask;
  };

  const updateTask = async (id, data) => {
    setTasks(prev => prev.map(t => t._id === id ? { ...t, ...data } : t));
    return { ...tasks.find(t => t._id === id), ...data };
  };

  const toggleTaskComplete = async (id) => {
    const task = tasks.find(t => t._id === id);
    if (task) {
      setTasks(prev => prev.map(t => t._id === id ? { ...t, completed: !t.completed, completedAt: !t.completed ? new Date().toISOString() : null } : t));
    }
  };

  const deleteTask = async (id) => {
    setTasks(prev => prev.filter(t => t._id !== id));
  };

  const saveQuizResults = (results, answers) => {
    setProfile({ results, answers, completedAt: new Date().toISOString() });
    setQuizTaken(true);
    setShowQuiz(false);
  };

  const retakeQuiz = () => {
    setProfile(null);
    setQuizTaken(false);
    setShowQuiz(true);
  };

  const skipQuiz = () => {
    setQuizTaken(true);
    setShowQuiz(false);
  };

  const getStats = () => {
    const completedCourses = courses.filter(c => c.status === 'Completed').length;
    const inProgressCourses = courses.filter(c => c.status === 'In Progress').length;
    const completedGoals = goals.filter(g => g.status === 'Completed').length;
    const completedTasks = tasks.filter(t => t.completed).length;
    const totalProgress = courses.length > 0 
      ? Math.round(courses.reduce((acc, c) => acc + (c.progress || 0), 0) / courses.length)
      : 0;
    return { completedCourses, inProgressCourses, completedGoals, completedTasks, totalProgress };
  };

  const refreshData = () => {
    setCourses(loadFromStorage(STORAGE_KEYS.courses, []));
    setGoals(loadFromStorage(STORAGE_KEYS.goals, []));
    setRoadmaps(loadFromStorage(STORAGE_KEYS.roadmaps, []));
    setTasks(loadFromStorage(STORAGE_KEYS.tasks, []));
  };

  return (
    <AppContext.Provider value={{
      courses, goals, roadmaps, tasks, profile, quizTaken, showQuiz,
      addCourse, updateCourse, deleteCourse,
      addGoal, updateGoal, deleteGoal,
      addRoadmap, updateRoadmap, deleteRoadmap,
      addTask, updateTask, toggleTaskComplete, deleteTask,
      saveQuizResults, retakeQuiz, skipQuiz,
      getStats, refreshData
    }}>
      {children}
    </AppContext.Provider>
  );
};