import { useState } from 'react';
import { useApp } from '../context/AppContext';

const Courses = () => {
  const { courses, addCourse, updateCourse, deleteCourse } = useApp();
  const [showModal, setShowModal] = useState(false);
  const [editingCourse, setEditingCourse] = useState(null);
  const [filter, setFilter] = useState('All');
  const [formData, setFormData] = useState({
    title: '', description: '', category: 'AI & Data Science', difficulty: 'Beginner', status: 'Not Started', progress: 0
  });

  const categories = ['AI & Data Science', 'Web Development', 'Cloud Computing', 'Cybersecurity', 'Blockchain', 'Traditional Science', 'Commerce', 'Arts & Design'];

  const openModal = (course = null) => {
    if (course) {
      setEditingCourse(course);
      setFormData(course);
    } else {
      setEditingCourse(null);
      setFormData({ title: '', description: '', category: 'AI & Data Science', difficulty: 'Beginner', status: 'Not Started', progress: 0 });
    }
    setShowModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editingCourse) {
      await updateCourse(editingCourse._id, formData);
    } else {
      await addCourse(formData);
    }
    setShowModal(false);
  };

  const handleDelete = async (id) => {
    if (confirm('Delete this course?')) await deleteCourse(id);
  };

  const filteredCourses = filter === 'All' ? courses : courses.filter(c => c.status === filter);

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Courses</h1>
        <p className="page-subtitle">Track your learning progress</p>
      </div>

      <div className="card">
        <div className="card-header">
          <div style={{ display: 'flex', gap: '10px' }}>
            {['All', 'Not Started', 'In Progress', 'Completed'].map(f => (
              <button key={f} className={`btn btn-sm ${filter === f ? 'btn-primary' : 'btn-secondary'}`} onClick={() => setFilter(f)}>{f}</button>
            ))}
          </div>
          <button className="btn btn-primary" onClick={() => openModal()}>+ Add Course</button>
        </div>

        <div className="grid">
          {filteredCourses.map(course => (
            <div key={course._id} className="card" style={{ marginBottom: 0 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
                <div>
                  <span className={`tag tag-${course.category.split(' ')[0].toLowerCase()}`}>{course.category}</span>
                  <h3 style={{ marginTop: '8px', fontSize: '18px' }}>{course.title}</h3>
                </div>
                <span className={`course-status status-${course.status.toLowerCase().replace(' ', '-')}`}>{course.status}</span>
              </div>
              <p style={{ color: 'var(--text-muted)', fontSize: '14px', marginBottom: '12px' }}>{course.description || 'No description'}</p>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{course.difficulty}</span>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <button className="btn btn-sm btn-secondary" onClick={() => openModal(course)}>Edit</button>
                  <button className="btn btn-sm btn-danger" onClick={() => handleDelete(course._id)}>Delete</button>
                </div>
              </div>
              <div className="progress-bar" style={{ marginTop: '12px' }}>
                <div className="progress-fill" style={{ width: `${course.progress}%` }}></div>
              </div>
              <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '4px' }}>{course.progress}% complete</div>
            </div>
          ))}
        </div>

        {filteredCourses.length === 0 && (
          <div className="empty-state">
            <div className="empty-icon">📚</div>
            <div className="empty-text">No courses found. Add your first course!</div>
          </div>
        )}
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h2 className="modal-title">{editingCourse ? 'Edit Course' : 'Add Course'}</h2>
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
                <label className="form-label">Category</label>
                <select className="form-select" value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})}>
                  {categories.map(c => <option key={c}>{c}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Difficulty</label>
                <select className="form-select" value={formData.difficulty} onChange={e => setFormData({...formData, difficulty: e.target.value})}>
                  <option>Beginner</option>
                  <option>Intermediate</option>
                  <option>Advanced</option>
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Status</label>
                <select className="form-select" value={formData.status} onChange={e => setFormData({...formData, status: e.target.value})}>
                  <option>Not Started</option>
                  <option>In Progress</option>
                  <option>Completed</option>
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Progress: {formData.progress}%</label>
                <input type="range" min="0" max="100" value={formData.progress} onChange={e => setFormData({...formData, progress: parseInt(e.target.value)})} style={{ width: '100%' }} />
              </div>
              <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>{editingCourse ? 'Update' : 'Add'} Course</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Courses;