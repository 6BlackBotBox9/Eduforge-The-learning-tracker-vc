import { useApp } from '../context/AppContext';

const Analytics = () => {
  const { courses, goals, roadmaps, getStats } = useApp();
  const stats = getStats();

  const getCategoryStats = () => {
    const categories = {};
    courses.forEach(c => {
      if (!categories[c.category]) categories[c.category] = { total: 0, completed: 0 };
      categories[c.category].total++;
      if (c.status === 'Completed') categories[c.category].completed++;
    });
    return categories;
  };

  const getGoalStats = () => {
    const statuses = { Active: 0, Completed: 0, Paused: 0 };
    goals.forEach(g => statuses[g.status]++);
    return statuses;
  };

  const categoryStats = getCategoryStats();
  const goalStats = getGoalStats();

  const categoryColors = {
    'AI & Data Science': '#7c3aed',
    'Web Development': '#0891b2',
    'Cloud Computing': '#0284c7',
    'Cybersecurity': '#dc2626',
    'Blockchain': '#ea580c',
    'Traditional Science': '#059669',
    'Commerce': '#d97706',
    'Arts & Design': '#db2777'
  };

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Analytics</h1>
        <p className="page-subtitle">Track your learning progress and performance</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-value">{courses.length}</div>
          <div className="stat-label">Total Courses</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{stats.completedCourses}</div>
          <div className="stat-label">Completed</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{goals.length}</div>
          <div className="stat-label">Total Goals</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{roadmaps.length}</div>
          <div className="stat-label">Custom Roadmaps</div>
        </div>
      </div>

      <div className="grid">
        <div className="card">
          <h2 className="card-title" style={{ marginBottom: '20px' }}>Course Progress by Category</h2>
          {Object.keys(categoryStats).length > 0 ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {Object.entries(categoryStats).map(([cat, data]) => {
                const percentage = data.total > 0 ? Math.round((data.completed / data.total) * 100) : 0;
                return (
                  <div key={cat}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                      <span>{cat}</span>
                      <span style={{ color: 'var(--text-muted)' }}>{data.completed}/{data.total} ({percentage}%)</span>
                    </div>
                    <div className="progress-bar">
                      <div 
                        className="progress-fill" 
                        style={{ 
                          width: `${percentage}%`,
                          background: categoryColors[cat] || 'var(--primary)'
                        }}
                      ></div>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="empty-state" style={{ padding: '20px' }}>
              <div className="empty-text">No course data yet</div>
            </div>
          )}
        </div>

        <div className="card">
          <h2 className="card-title" style={{ marginBottom: '20px' }}>Goal Status</h2>
          {goals.length > 0 ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                  <span>Active</span>
                  <span style={{ color: 'var(--primary)' }}>{goalStats.Active}</span>
                </div>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: `${(goalStats.Active / goals.length) * 100}%`, background: 'var(--primary)' }}></div>
                </div>
              </div>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                  <span>Completed</span>
                  <span style={{ color: 'var(--success)' }}>{goalStats.Completed}</span>
                </div>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: `${(goalStats.Completed / goals.length) * 100}%`, background: 'var(--success)' }}></div>
                </div>
              </div>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                  <span>Paused</span>
                  <span style={{ color: 'var(--warning)' }}>{goalStats.Paused}</span>
                </div>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: `${(goalStats.Paused / goals.length) * 100}%`, background: 'var(--warning)' }}></div>
                </div>
              </div>
            </div>
          ) : (
            <div className="empty-state" style={{ padding: '20px' }}>
              <div className="empty-text">No goal data yet</div>
            </div>
          )}
        </div>
      </div>

      <div className="card">
        <h2 className="card-title" style={{ marginBottom: '20px' }}>Overall Progress</h2>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '40px 0' }}>
          <div style={{ position: 'relative', width: '200px', height: '200px' }}>
            <svg viewBox="0 0 100 100" style={{ transform: 'rotate(-90deg)' }}>
              <circle
                cx="50"
                cy="50"
                r="40"
                fill="none"
                stroke="var(--bg-light)"
                strokeWidth="10"
              />
              <circle
                cx="50"
                cy="50"
                r="40"
                fill="none"
                stroke="url(#gradient)"
                strokeWidth="10"
                strokeDasharray={`${stats.totalProgress * 2.51} 251`}
                strokeLinecap="round"
              />
              <defs>
                <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="var(--primary)" />
                  <stop offset="100%" stopColor="var(--secondary)" />
                </linearGradient>
              </defs>
            </svg>
            <div style={{ 
              position: 'absolute', 
              top: '50%', 
              left: '50%', 
              transform: 'translate(-50%, -50%)',
              textAlign: 'center'
            }}>
              <div style={{ fontSize: '36px', fontWeight: '700' }}>{stats.totalProgress}%</div>
              <div style={{ fontSize: '14px', color: 'var(--text-muted)' }}>Complete</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;