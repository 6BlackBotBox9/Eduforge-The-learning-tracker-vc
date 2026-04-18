import { useState } from 'react';
import { useApp } from '../context/AppContext';

const defaultRoadmaps = [
  {
    _id: 'template-1',
    title: 'Frontend Developer',
    category: 'Web Development',
    description: 'Complete path to become a Frontend Developer',
    isTemplate: true,
    nodes: [
      { id: '1', label: 'HTML & CSS', description: 'Learn the fundamentals of HTML and CSS', completed: false, resources: [{ title: 'MDN HTML', link: 'https://developer.mozilla.org/en-US/docs/Web/HTML' }, { title: 'CSS Tricks', link: 'https://css-tricks.com/' }] },
      { id: '2', label: 'JavaScript', description: 'Master JavaScript fundamentals and ES6+', completed: false, resources: [{ title: 'JavaScript.info', link: 'https://javascript.info/' }] },
      { id: '3', label: 'DOM Manipulation', description: 'Learn to interact with the DOM', completed: false, resources: [] },
      { id: '4', label: 'React', description: 'Build interactive UIs with React', completed: false, resources: [{ title: 'React Docs', link: 'https://react.dev/' }] },
      { id: '5', label: 'State Management', description: 'Learn React state and context', completed: false, resources: [] },
      { id: '6', label: 'Build Tools', description: 'Vite, Webpack, Babel', completed: false, resources: [] }
    ]
  },
  {
    _id: 'template-2',
    title: 'Data Scientist',
    category: 'AI & Data Science',
    description: 'Path to become a Data Scientist',
    isTemplate: true,
    nodes: [
      { id: '1', label: 'Python', description: 'Learn Python programming', completed: false, resources: [{ title: 'Python.org', link: 'https://www.python.org/' }] },
      { id: '2', label: 'Statistics', description: 'Fundamentals of statistics', completed: false, resources: [] },
      { id: '3', label: 'NumPy & Pandas', description: 'Data manipulation libraries', completed: false, resources: [] },
      { id: '4', label: 'Data Visualization', description: 'Matplotlib, Seaborn', completed: false, resources: [] },
      { id: '5', label: 'Machine Learning', description: 'ML algorithms and techniques', completed: false, resources: [] },
      { id: '6', label: 'Deep Learning', description: 'Neural networks and TensorFlow', completed: false, resources: [] }
    ]
  },
  {
    _id: 'template-3',
    title: 'DevOps Engineer',
    category: 'Cloud Computing',
    description: 'Become a DevOps professional',
    isTemplate: true,
    nodes: [
      { id: '1', label: 'Linux', description: 'Linux fundamentals', completed: false, resources: [] },
      { id: '2', label: 'Networking', description: 'Basic networking concepts', completed: false, resources: [] },
      { id: '3', label: 'Docker', description: 'Containerization with Docker', completed: false, resources: [] },
      { id: '4', label: 'Kubernetes', description: 'Orchestration with K8s', completed: false, resources: [] },
      { id: '5', label: 'CI/CD', description: 'Jenkins, GitHub Actions', completed: false, resources: [] },
      { id: '6', label: 'Cloud (AWS)', description: 'Amazon Web Services', completed: false, resources: [] }
    ]
  }
];

const Roadmaps = () => {
  const { roadmaps, addRoadmap, updateRoadmap, deleteRoadmap } = useApp();
  const [showModal, setShowModal] = useState(false);
  const [selectedRoadmap, setSelectedRoadmap] = useState(null);
  const [formData, setFormData] = useState({ title: '', category: 'Web Development', description: '', nodes: [] });

  const allRoadmaps = [...defaultRoadmaps, ...roadmaps];

  const openModal = () => {
    setFormData({ title: '', category: 'Web Development', description: '', nodes: [] });
    setShowModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await addRoadmap({ ...formData, isTemplate: false });
    setShowModal(false);
  };

  const toggleNode = async (roadmapId, nodeId) => {
    if (roadmapId.startsWith('template-')) return;
    const roadmap = roadmaps.find(r => r._id === roadmapId);
    if (!roadmap) return;
    const updatedNodes = roadmap.nodes.map(n => n.id === nodeId ? { ...n, completed: !n.completed } : n);
    const completedCount = updatedNodes.filter(n => n.completed).length;
    const progress = Math.round((completedCount / updatedNodes.length) * 100);
    await updateRoadmap(roadmapId, { nodes: updatedNodes, progress });
  };

  const handleDelete = async (id) => {
    if (confirm('Delete this roadmap?')) await deleteRoadmap(id);
  };

  const categories = ['Web Development', 'AI & Data Science', 'Cloud Computing', 'Cybersecurity', 'Blockchain', 'Traditional Science', 'Commerce', 'Arts & Design'];

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Roadmaps</h1>
        <p className="page-subtitle">Follow structured learning paths</p>
      </div>

      <div className="card">
        <div className="card-header">
          <h2 className="card-title">Available Roadmaps</h2>
          <button className="btn btn-primary" onClick={openModal}>+ Create Roadmap</button>
        </div>

        <div className="grid">
          {allRoadmaps.map(roadmap => (
            <div key={roadmap._id} className="card" style={{ marginBottom: 0, cursor: 'pointer' }} onClick={() => setSelectedRoadmap(roadmap)}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
                <div>
                  <span className={`tag tag-${roadmap.category.split(' ')[0].toLowerCase()}`}>{roadmap.category}</span>
                  <h3 style={{ marginTop: '8px', fontSize: '18px' }}>{roadmap.title}</h3>
                </div>
                {roadmap.isTemplate && <span className="badge badge-active">Template</span>}
              </div>
              <p style={{ color: 'var(--text-muted)', fontSize: '14px', marginBottom: '12px' }}>{roadmap.description}</p>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{roadmap.nodes?.length || 0} topics</span>
                {!roadmap.isTemplate && (
                  <button className="btn btn-sm btn-danger" onClick={(e) => { e.stopPropagation(); handleDelete(roadmap._id); }}>Delete</button>
                )}
              </div>
              {!roadmap.isTemplate && roadmap.progress > 0 && (
                <>
                  <div className="progress-bar" style={{ marginTop: '12px' }}>
                    <div className="progress-fill" style={{ width: `${roadmap.progress}%` }}></div>
                  </div>
                  <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '4px' }}>{roadmap.progress}% complete</div>
                </>
              )}
            </div>
          ))}
        </div>
      </div>

      {selectedRoadmap && (
        <div className="modal-overlay" onClick={() => setSelectedRoadmap(null)}>
          <div className="modal" style={{ maxWidth: '700px' }} onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h2 className="modal-title">{selectedRoadmap.title}</h2>
              <button className="modal-close" onClick={() => setSelectedRoadmap(null)}>&times;</button>
            </div>
            <div className="roadmap">
              {selectedRoadmap.nodes?.map((node, idx) => (
                <div key={node.id} className={`roadmap-node ${node.completed ? 'completed' : ''}`}>
                  <div className="node-header">
                    <div className="node-title">
                      <span style={{ color: 'var(--primary)', marginRight: '8px' }}>{idx + 1}.</span>
                      {node.label}
                    </div>
                    {!selectedRoadmap.isTemplate && (
                      <div className="checkbox-wrapper" onClick={() => toggleNode(selectedRoadmap._id, node.id)}>
                        <div className={`checkbox ${node.completed ? 'checked' : ''}`}>
                          {node.completed && '✓'}
                        </div>
                      </div>
                    )}
                  </div>
                  <p className="node-description">{node.description}</p>
                  {node.resources?.length > 0 && (
                    <div className="node-resources">
                      {node.resources.map((r, i) => (
                        <a key={i} href={r.link} target="_blank" rel="noopener noreferrer" className="resource-link" onClick={e => e.stopPropagation()}>
                          📖 {r.title}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h2 className="modal-title">Create Roadmap</h2>
              <button className="modal-close" onClick={() => setShowModal(false)}>&times;</button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label">Title</label>
                <input className="form-input" value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} required />
              </div>
              <div className="form-group">
                <label className="form-label">Category</label>
                <select className="form-select" value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})}>
                  {categories.map(c => <option key={c}>{c}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Description</label>
                <textarea className="form-textarea" value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} />
              </div>
              <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>Create Roadmap</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Roadmaps;