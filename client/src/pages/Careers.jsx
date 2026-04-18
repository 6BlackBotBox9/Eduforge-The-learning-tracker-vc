import { useState, useEffect } from 'react';

const careerPaths = [
  { id: 'ai-ds', name: 'AI & Data Science', icon: '🤖', color: 'purple' },
  { id: 'web-dev', name: 'Web Development', icon: '🌐', color: 'cyan' },
  { id: 'cloud', name: 'Cloud Computing', icon: '☁️', color: 'blue' },
  { id: 'cybersecurity', name: 'Cybersecurity', icon: '🔒', color: 'red' },
  { id: 'blockchain', name: 'Blockchain', icon: '⛓️', color: 'orange' },
  { id: 'science', name: 'Traditional Science', icon: '🔬', color: 'green' },
  { id: 'commerce', name: 'Commerce', icon: '📊', color: 'yellow' },
  { id: 'arts', name: 'Arts & Design', icon: '🎨', color: 'pink' }
];

const allInterests = [
  'Python', 'JavaScript', 'React', 'Machine Learning', 'Data Science', 'Deep Learning',
  'HTML', 'CSS', 'Node.js', 'AWS', 'Docker', 'Kubernetes', 'Linux', 'Security',
  'Blockchain', 'Smart Contracts', 'Math', 'Physics', 'Chemistry', 'Biology',
  'Accounting', 'Economics', 'Design', 'UI/UX', 'Photography', 'Video Editing'
];

const Careers = () => {
  const [selectedInterests, setSelectedInterests] = useState([]);
  const [recommendations, setRecommendations] = useState(null);
  const [selectedPath, setSelectedPath] = useState(null);
  const [loading, setLoading] = useState(false);

  const toggleInterest = (interest) => {
    setSelectedInterests(prev => 
      prev.includes(interest) 
        ? prev.filter(i => i !== interest)
        : [...prev, interest]
    );
  };

  const getRecommendations = async () => {
    if (selectedInterests.length === 0) return;
    setLoading(true);
    try {
      const res = await fetch(`/api/careers/recommend?interests=${selectedInterests.join(',')}`);
      const data = await res.json();
      setRecommendations(data);
    } catch (err) {
      const interestsLower = selectedInterests.map(i => i.toLowerCase());
      const recs = [];
      
      if (interestsLower.some(i => ['python', 'machine learning', 'data science', 'deep learning'].includes(i))) {
        recs.push({ path: 'ai-ds', name: 'AI & Data Science', matchScore: 3, careers: [
          { title: 'Machine Learning Engineer', salary: '$120k-180k', skills: ['Python', 'TensorFlow', 'ML'] },
          { title: 'Data Scientist', salary: '$100k-150k', skills: ['Python', 'SQL', 'Statistics'] }
        ], courses: ['Python', 'ML', 'Deep Learning', 'Data Science'] });
      }
      if (interestsLower.some(i => ['javascript', 'react', 'html', 'css', 'node.js'].includes(i))) {
        recs.push({ path: 'web-dev', name: 'Web Development', matchScore: 3, careers: [
          { title: 'Frontend Developer', salary: '$70k-120k', skills: ['React', 'JavaScript', 'CSS'] },
          { title: 'Full Stack Developer', salary: '$90k-150k', skills: ['React', 'Node.js', 'Database'] }
        ], courses: ['JavaScript', 'React', 'Node.js', 'HTML/CSS'] });
      }
      if (interestsLower.some(i => ['aws', 'docker', 'kubernetes', 'linux'].includes(i))) {
        recs.push({ path: 'cloud', name: 'Cloud Computing', matchScore: 2, careers: [
          { title: 'Cloud Developer', salary: '$90k-140k', skills: ['AWS', 'Docker', 'DevOps'] },
          { title: 'DevOps Engineer', salary: '$100k-160k', skills: ['Docker', 'K8s', 'CI/CD'] }
        ], courses: ['AWS', 'Docker', 'Kubernetes', 'Cloud'] });
      }
      if (interestsLower.some(i => ['security', 'linux'].includes(i))) {
        recs.push({ path: 'cybersecurity', name: 'Cybersecurity', matchScore: 2, careers: [
          { title: 'Security Analyst', salary: '$70k-110k', skills: ['Network Security', 'SIEM', 'Python'] },
          { title: 'Penetration Tester', salary: '$80k-130k', skills: ['Ethical Hacking', 'Tools'] }
        ], courses: ['Network Security', 'Ethical Hacking', 'Python'] });
      }
      if (interestsLower.some(i => ['blockchain', 'smart contracts'].includes(i))) {
        recs.push({ path: 'blockchain', name: 'Blockchain', matchScore: 2, careers: [
          { title: 'Blockchain Developer', salary: '$90k-150k', skills: ['Solidity', 'Web3', 'Smart Contracts'] }
        ], courses: ['Blockchain', 'Solidity', 'Web3'] });
      }
      if (interestsLower.some(i => ['math', 'physics', 'chemistry', 'biology'].includes(i))) {
        recs.push({ path: 'science', name: 'Traditional Science', matchScore: 2, careers: [
          { title: 'Research Scientist', salary: '$60k-120k', skills: ['Research', 'Lab Work', 'Analysis'] },
          { title: 'Teacher/Professor', salary: '$50k-100k', skills: ['Subject Expertise', 'Communication'] }
        ], courses: ['Physics', 'Chemistry', 'Biology', 'Mathematics'] });
      }
      if (interestsLower.some(i => ['accounting', 'economics'].includes(i))) {
        recs.push({ path: 'commerce', name: 'Commerce', matchScore: 2, careers: [
          { title: 'Financial Analyst', salary: '$60k-120k', skills: ['Finance', 'Excel', 'Analysis'] },
          { title: 'Business Analyst', salary: '$70k-110k', skills: ['Analysis', 'SQL', 'Business'] }
        ], courses: ['Accounting', 'Economics', 'Business'] });
      }
      if (interestsLower.some(i => ['design', 'ui/ux', 'photography'].includes(i))) {
        recs.push({ path: 'arts', name: 'Arts & Design', matchScore: 2, careers: [
          { title: 'UX Designer', salary: '$70k-120k', skills: ['Figma', 'User Research', 'Prototyping'] },
          { title: 'Graphic Designer', salary: '$40k-80k', skills: ['Figma', 'Adobe', 'Design'] }
        ], courses: ['Design', 'UI/UX', 'Photography'] });
      }
      
      setRecommendations({ recommendations: recs.slice(0, 3) });
    }
    setLoading(false);
  };

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Career Explorer</h1>
        <p className="page-subtitle">Discover your ideal career path based on your interests</p>
      </div>

      <div className="card">
        <h2 className="card-title" style={{ marginBottom: '16px' }}>Select Your Interests</h2>
        <div className="interests-input">
          {allInterests.map(interest => (
            <button
              key={interest}
              className={`interest-tag ${selectedInterests.includes(interest) ? 'selected' : ''}`}
              onClick={() => toggleInterest(interest)}
            >
              {interest}
            </button>
          ))}
        </div>
        <button 
          className="btn btn-primary" 
          style={{ marginTop: '20px' }}
          onClick={getRecommendations}
          disabled={selectedInterests.length === 0 || loading}
        >
          {loading ? 'Analyzing...' : 'Get Career Recommendations'}
        </button>
      </div>

      {recommendations && recommendations.recommendations?.length > 0 && (
        <div className="card">
          <h2 className="card-title" style={{ marginBottom: '20px' }}>Recommended Career Paths</h2>
          <div className="grid">
            {recommendations.recommendations.map((rec, idx) => (
              <div key={idx} className="career-card" onClick={() => setSelectedPath(rec)}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
                  <span style={{ fontSize: '24px' }}>{careerPaths.find(p => p.path === rec.path)?.icon}</span>
                  <div>
                    <h3 className="career-title">{rec.name}</h3>
                    <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Match Score: {rec.matchScore}/3</span>
                  </div>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '12px' }}>
                  {rec.courses?.slice(0, 3).map((c, i) => (
                    <span key={i} className="skill-tag">{c}</span>
                  ))}
                </div>
                <p style={{ fontSize: '14px', color: 'var(--text-muted)' }}>
                  {rec.careers?.length} career options available
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="card">
        <h2 className="card-title" style={{ marginBottom: '20px' }}>All Career Paths</h2>
        <div className="grid">
          {careerPaths.map(path => (
            <div key={path.id} className="career-card" onClick={() => {
              const rec = recommendations?.recommendations?.find(r => r.path === path.id);
              setSelectedPath(rec || { path: path.id, name: path.name, careers: [], courses: [] });
            }}>
              <span style={{ fontSize: '32px' }}>{path.icon}</span>
              <h3 className="career-title" style={{ marginTop: '12px' }}>{path.name}</h3>
              <p style={{ fontSize: '14px', color: 'var(--text-muted)', marginTop: '8px' }}>
                Click to explore career options
              </p>
            </div>
          ))}
        </div>
      </div>

      {selectedPath && (
        <div className="modal-overlay" onClick={() => setSelectedPath(null)}>
          <div className="modal" style={{ maxWidth: '600px' }} onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h2 className="modal-title">{selectedPath.name}</h2>
              <button className="modal-close" onClick={() => setSelectedPath(null)}>&times;</button>
            </div>
            {selectedPath.careers?.length > 0 ? (
              <>
                <h3 style={{ marginBottom: '16px' }}>Career Options</h3>
                {selectedPath.careers.map((career, idx) => (
                  <div key={idx} className="card" style={{ marginBottom: '12px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                      <div>
                        <h4 className="career-title">{career.title}</h4>
                        <p className="career-salary">{career.salary}</p>
                      </div>
                    </div>
                    <div className="career-skills">
                      {career.skills.map((skill, i) => (
                        <span key={i} className="skill-tag">{skill}</span>
                      ))}
                    </div>
                  </div>
                ))}
              </>
            ) : (
              <p style={{ color: 'var(--text-muted)' }}>Click on a recommended path to see career details</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Careers;