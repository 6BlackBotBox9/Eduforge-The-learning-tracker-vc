import { useState } from 'react';
import { useApp } from '../context/AppContext';

const Tasks = () => {
  const { tasks, addTask, toggleTaskComplete, deleteTask, updateTask, profile } = useApp();
  const [showModal, setShowModal] = useState(false);
  const [filter, setFilter] = useState('all');
  const [formData, setFormData] = useState({ title: '', category: '', priority: 'medium', relatedGoal: '' });

  const getRecommendedTasks = () => {
    if (!profile || !profile.results) return [];
    const topResult = profile.results[0];
    if (!topResult) return [];
    
    return topResult.courses.map((course, idx) => ({
      title: `Learn ${course}`,
      category: topResult.name,
      priority: idx === 0 ? 'high' : 'medium',
      relatedGoal: `Become a ${topResult.careers[0].title}`
    }));
  };

  const recommendedTasks = getRecommendedTasks();

  const handleAddTask = async (e) => {
    e.preventDefault();
    await addTask(formData);
    setShowModal(false);
    setFormData({ title: '', category: '', priority: 'medium', relatedGoal: '' });
  };

  const handleToggle = async (id) => {
    await toggleTaskComplete(id);
  };

  const handleDelete = async (id) => {
    if (confirm('Delete this task?')) {
      await deleteTask(id);
    }
  };

  const filteredTasks = filter === 'all' 
    ? tasks 
    : filter === 'completed' 
      ? tasks.filter(t => t.completed)
      : tasks.filter(t => !t.completed);

  const categories = profile?.results?.map(r => r.name) || [];

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Learning Tasks</h1>
        <p className="page-subtitle">Track your daily learning activities</p>
      </div>

      {profile?.results && (
        <div className="card">
          <h2 className="card-title" style={{ marginBottom: '16px' }}>Recommended Tasks Based on Your Quiz</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {recommendedTasks.map((task, idx) => (
              <div key={idx} className="milestone-item" style={{ cursor: 'pointer' }} onClick={() => addTask(task)}>
                <div className="checkbox">
                  <span style={{ fontSize: '12px' }}>+</span>
                </div>
                <span style={{ flex: 1 }}>{task.title}</span>
                <span className="tag" style={{ background: 'var(--primary)', color: 'white', fontSize: '11px' }}>Add</span>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="card">
        <div className="card-header">
          <div style={{ display: 'flex', gap: '10px' }}>
            {['all', 'pending', 'completed'].map(f => (
              <button 
                key={f} 
                className={`btn btn-sm ${filter === f ? 'btn-primary' : 'btn-secondary'}`}
                onClick={() => setFilter(f)}
              >
                {f.charAt(0).toUpperCase() + f.slice(1)}
              </button>
            ))}
          </div>
          <button className="btn btn-primary" onClick={() => setShowModal(true)}>+ Add Task</button>
        </div>

        {filteredTasks.length > 0 ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {filteredTasks.map(task => (
              <div key={task._id} className="milestone-item" style={{ opacity: task.completed ? 0.6 : 1 }}>
                <div 
                  className={`checkbox ${task.completed ? 'checked' : ''}`}
                  onClick={() => handleToggle(task._id)}
                >
                  {task.completed && '✓'}
                </div>
                <div style={{ flex: 1, textDecoration: task.completed ? 'line-through' : 'none' }}>
                  <div style={{ fontWeight: 500 }}>{task.title}</div>
                  <div style={{ fontSize: '12px', color: 'var(--text-muted)', display: 'flex', gap: '12px', marginTop: '4px' }}>
                    {task.category && <span className="tag">{task.category}</span>}
                    {task.relatedGoal && <span>🎯 {task.relatedGoal}</span>}
                  </div>
                </div>
                <span className={`badge ${task.priority === 'high' ? 'badge-active' : 'badge-paused'}`} style={{ fontSize: '10px' }}>
                  {task.priority}
                </span>
                <button className="btn btn-sm btn-danger" onClick={() => handleDelete(task._id)}>×</button>
              </div>
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <div className="empty-icon">📋</div>
            <div className="empty-text">No tasks yet. Add your first task!</div>
          </div>
        )}
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h2 className="modal-title">Add Task</h2>
              <button className="modal-close" onClick={() => setShowModal(false)}>&times;</button>
            </div>
            <form onSubmit={handleAddTask}>
              <div className="form-group">
                <label className="form-label">Task Title</label>
                <input 
                  className="form-input" 
                  value={formData.title}
                  onChange={e => setFormData({...formData, title: e.target.value})}
                  required 
                />
              </div>
              <div className="form-group">
                <label className="form-label">Category</label>
                <select 
                  className="form-select"
                  value={formData.category}
                  onChange={e => setFormData({...formData, category: e.target.value})}
                >
                  <option value="">Select category</option>
                  {categories.map(c => <option key={c}>{c}</option>)}
                  <option>AI & Data Science</option>
                  <option>Engineering & Technology</option>
                  <option>Business & Finance</option>
                  <option>Creative & Design</option>
                  <option>Humanities & Social Sciences</option>
                  <option>Sports & Fitness</option>
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Priority</label>
                <select 
                  className="form-select"
                  value={formData.priority}
                  onChange={e => setFormData({...formData, priority: e.target.value})}
                >
                  <option>high</option>
                  <option>medium</option>
                  <option>low</option>
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Related Goal (optional)</label>
                <input 
                  className="form-input"
                  value={formData.relatedGoal}
                  onChange={e => setFormData({...formData, relatedGoal: e.target.value})}
                  placeholder="e.g., Become a Software Engineer"
                />
              </div>
              <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>Add Task</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Tasks;