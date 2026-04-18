import { useState } from 'react';
import { useApp } from '../context/AppContext';

const Goals = () => {
  const { goals, addGoal, updateGoal, deleteGoal } = useApp();
  const [showModal, setShowModal] = useState(false);
  const [editingGoal, setEditingGoal] = useState(null);
  const [filter, setFilter] = useState('All');
  const [formData, setFormData] = useState({
    title: '', description: '', targetDate: '', milestones: [], status: 'Active', progress: 0
  });

  const openModal = (goal = null) => {
    if (goal) {
      setEditingGoal(goal);
      setFormData({ ...goal, targetDate: goal.targetDate ? goal.targetDate.split('T')[0] : '' });
    } else {
      setEditingGoal(null);
      setFormData({ title: '', description: '', targetDate: '', milestones: [], status: 'Active', progress: 0 });
    }
    setShowModal(true);
  };

  const addMilestone = () => {
    setFormData({ ...formData, milestones: [...formData.milestones, { title: '', completed: false }] });
  };

  const updateMilestone = (index, field, value) => {
    const updated = [...formData.milestones];
    updated[index][field] = value;
    setFormData({ ...formData, milestones: updated });
  };

  const removeMilestone = (index) => {
    setFormData({ ...formData, milestones: formData.milestones.filter((_, i) => i !== index) });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = { ...formData, targetDate: formData.targetDate ? new Date(formData.targetDate) : null };
    if (editingGoal) {
      await updateGoal(editingGoal._id, data);
    } else {
      await addGoal(data);
    }
    setShowModal(false);
  };

  const toggleMilestone = async (goalId, milestoneIndex) => {
    const goal = goals.find(g => g._id === goalId);
    const updatedMilestones = [...goal.milestones];
    updatedMilestones[milestoneIndex] = {
      ...updatedMilestones[milestoneIndex],
      completed: !updatedMilestones[milestoneIndex].completed,
      completedAt: !updatedMilestones[milestoneIndex].completed ? new Date() : null
    };
    const completedCount = updatedMilestones.filter(m => m.completed).length;
    const progress = Math.round((completedCount / updatedMilestones.length) * 100);
    const status = progress === 100 ? 'Completed' : goal.status;
    await updateGoal(goalId, { milestones: updatedMilestones, progress, status });
  };

  const handleDelete = async (id) => {
    if (confirm('Delete this goal?')) await deleteGoal(id);
  };

  const filteredGoals = filter === 'All' ? goals : goals.filter(g => g.status === filter);

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Goals</h1>
        <p className="page-subtitle">Set and track your learning goals</p>
      </div>

      <div className="card">
        <div className="card-header">
          <div style={{ display: 'flex', gap: '10px' }}>
            {['All', 'Active', 'Completed', 'Paused'].map(f => (
              <button key={f} className={`btn btn-sm ${filter === f ? 'btn-primary' : 'btn-secondary'}`} onClick={() => setFilter(f)}>{f}</button>
            ))}
          </div>
          <button className="btn btn-primary" onClick={() => openModal()}>+ Add Goal</button>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {filteredGoals.map(goal => (
            <div key={goal._id} className="card" style={{ marginBottom: 0 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
                <div>
                  <h3 style={{ fontSize: '18px', marginBottom: '4px' }}>{goal.title}</h3>
                  <p style={{ color: 'var(--text-muted)', fontSize: '14px' }}>{goal.description || 'No description'}</p>
                </div>
                <span className={`badge badge-${goal.status.toLowerCase()}`}>{goal.status}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                <span style={{ fontSize: '14px', color: 'var(--text-muted)' }}>
                  {goal.targetDate ? `Target: ${new Date(goal.targetDate).toLocaleDateString()}` : 'No target date'}
                </span>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <button className="btn btn-sm btn-secondary" onClick={() => openModal(goal)}>Edit</button>
                  <button className="btn btn-sm btn-danger" onClick={() => handleDelete(goal._id)}>Delete</button>
                </div>
              </div>
              {goal.milestones?.length > 0 && (
                <div className="milestone-list">
                  {goal.milestones.map((milestone, idx) => (
                    <div key={idx} className="milestone-item" onClick={() => toggleMilestone(goal._id, idx)}>
                      <div className={`checkbox ${milestone.completed ? 'checked' : ''}`}>
                        {milestone.completed && '✓'}
                      </div>
                      <span style={{ flex: 1, textDecoration: milestone.completed ? 'line-through' : 'none', color: milestone.completed ? 'var(--text-muted)' : 'var(--text)' }}>
                        {milestone.title}
                      </span>
                    </div>
                  ))}
                </div>
              )}
              <div className="progress-bar" style={{ marginTop: '16px' }}>
                <div className="progress-fill" style={{ width: `${goal.progress}%` }}></div>
              </div>
              <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '4px' }}>
                {goal.milestones?.filter(m => m.completed).length || 0} of {goal.milestones?.length || 0} milestones completed ({goal.progress}%)
              </div>
            </div>
          ))}
        </div>

        {filteredGoals.length === 0 && (
          <div className="empty-state">
            <div className="empty-icon">🎯</div>
            <div className="empty-text">No goals found. Set your first goal!</div>
          </div>
        )}
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h2 className="modal-title">{editingGoal ? 'Edit Goal' : 'Add Goal'}</h2>
              <button className="modal-close" onClick={() => setShowModal(false)}>&times;</button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label">Title</label>
                <input className="form-input" value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} required />
              </div>
              <div className="form-group">
                <label className="form-label">Description</label>
                <textarea className="form-textarea" value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} />
              </div>
              <div className="form-group">
                <label className="form-label">Target Date</label>
                <input type="date" className="form-input" value={formData.targetDate} onChange={e => setFormData({...formData, targetDate: e.target.value})} />
              </div>
              <div className="form-group">
                <label className="form-label">Status</label>
                <select className="form-select" value={formData.status} onChange={e => setFormData({...formData, status: e.target.value})}>
                  <option>Active</option>
                  <option>Completed</option>
                  <option>Paused</option>
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Milestones</label>
                {formData.milestones.map((m, idx) => (
                  <div key={idx} style={{ display: 'flex', gap: '8px', marginBottom: '8px' }}>
                    <input className="form-input" value={m.title} onChange={e => updateMilestone(idx, 'title', e.target.value)} placeholder="Milestone title" />
                    <button type="button" className="btn btn-sm btn-danger" onClick={() => removeMilestone(idx)}>×</button>
                  </div>
                ))}
                <button type="button" className="btn btn-sm btn-secondary" onClick={addMilestone}>+ Add Milestone</button>
              </div>
              <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>{editingGoal ? 'Update' : 'Add'} Goal</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Goals;