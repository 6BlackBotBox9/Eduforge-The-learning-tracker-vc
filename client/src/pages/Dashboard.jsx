import { useApp } from '../context/AppContext';

const Dashboard = () => {
  const { courses, goals, tasks, profile, getStats, loading } = useApp();
  const stats = getStats();

  if (loading) return <div className="main">Loading...</div>;

  const recentCourses = courses.slice(0, 4);
  const activeGoals = goals.filter(g => g.status === 'Active').slice(0, 3);
  const pendingTasks = tasks.filter(t => !t.completed).slice(0, 5);

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Welcome to EduForge</h1>
        <p className="page-subtitle">Track your learning journey and achieve your goals</p>
      </div>

      {profile?.results && (
        <div className="card" style={{ background: 'linear-gradient(135deg, rgba(79, 70, 229, 0.1), rgba(16, 185, 129, 0.1))' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div style={{ fontSize: '40px' }}>🎯</div>
            <div>
              <h3 style={{ marginBottom: '4px' }}>Your Career Path: {profile.results[0]?.name}</h3>
              <p style={{ fontSize: '14px', color: 'var(--text-muted)' }}>
                Top match: {profile.results[0]?.careers[0]?.title} ({profile.results[0]?.matchScore}% match)
              </p>
            </div>
          </div>
        </div>
      )}

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-value">{stats.completedCourses}</div>
          <div className="stat-label">Courses Completed</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{stats.inProgressCourses}</div>
          <div className="stat-label">In Progress</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{stats.completedGoals}</div>
          <div className="stat-label">Goals Achieved</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{stats.completedTasks}/{tasks.length}</div>
          <div className="stat-label">Tasks Done</div>
        </div>
      </div>

      <div className="grid">
        <div className="card">
          <div className="card-header">
            <h2 className="card-title">Pending Tasks</h2>
          </div>
          {pendingTasks.length > 0 ? (
            pendingTasks.map(task => (
              <div key={task._id} style={{ padding: '12px 0', borderBottom: '1px solid var(--border)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <div style={{ fontWeight: 500 }}>{task.title}</div>
                    <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{task.category || 'General'}</div>
                  </div>
                  <span className={`badge ${task.priority === 'high' ? 'badge-active' : 'badge-paused'}`} style={{ fontSize: '10px' }}>
                    {task.priority}
                  </span>
                </div>
              </div>
            ))
          ) : (
            <div className="empty-state" style={{ padding: '20px' }}>
              <div className="empty-text">No pending tasks. Great job!</div>
            </div>
          )}
        </div>

        <div className="card">
          <div className="card-header">
            <h2 className="card-title">Active Goals</h2>
          </div>
          {activeGoals.length > 0 ? (
            activeGoals.map(goal => (
              <div key={goal._id} style={{ padding: '12px 0', borderBottom: '1px solid var(--border)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <div style={{ fontWeight: 500 }}>{goal.title}</div>
                    <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
                      {goal.milestones?.filter(m => m.completed).length || 0}/{goal.milestones?.length || 0} milestones
                    </div>
                  </div>
                  <div className="progress-bar" style={{ width: '100px' }}>
                    <div className="progress-fill" style={{ width: `${goal.progress}%` }}></div>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="empty-state" style={{ padding: '20px' }}>
              <div className="empty-text">No active goals. Set your first goal!</div>
            </div>
          )}
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <h2 className="card-title">Recent Courses</h2>
        </div>
        {recentCourses.length > 0 ? (
          recentCourses.map(course => (
            <div key={course._id} style={{ padding: '12px 0', borderBottom: '1px solid var(--border)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <div style={{ fontWeight: 500 }}>{course.title}</div>
                  <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{course.category}</div>
                </div>
                <span className={`course-status status-${course.status.toLowerCase().replace(' ', '-')}`}>
                  {course.status}
                </span>
              </div>
              <div className="progress-bar" style={{ marginTop: '8px' }}>
                <div className="progress-fill" style={{ width: `${course.progress}%` }}></div>
              </div>
            </div>
          ))
        ) : (
          <div className="empty-state" style={{ padding: '20px' }}>
            <div className="empty-text">No courses yet. Add your first course!</div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;