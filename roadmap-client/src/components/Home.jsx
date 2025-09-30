import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const API_BASE = 'http://localhost:5000/api';

const Home = () => {
  const [domain, setDomain] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [roadmap, setRoadmap] = useState(null);
  const navigate = useNavigate();

  const generateRoadmap = async (e) => {
    e.preventDefault();
    if (!domain.trim()) {
      setError('Please enter a domain');
      return;
    }

    setLoading(true);
    setError('');
    setRoadmap(null);

    try {
      const response = await axios.post(`${API_BASE}/roadmaps/generate`, {
        domain: domain.trim()
      });
      setRoadmap(response.data);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to generate roadmap');
    } finally {
      setLoading(false);
    }
  };

  const saveRoadmap = async () => {
    if (!roadmap) return;

    try {
      const response = await axios.post(`${API_BASE}/roadmaps/save`, roadmap);
      navigate('/roadmaps');
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to save roadmap');
    }
  };

  return (
    <div className="home-container">
      <div className="hero">
        <h1>AI Learning Roadmap Generator</h1>
        <p>Enter any domain or technology, and get a personalized learning path with actionable steps.</p>
        
        <form onSubmit={generateRoadmap} className="domain-input-form">
          <input
            type="text"
            className="domain-input"
            placeholder="Enter a domain (e.g., Golang, Machine Learning, Web Development)"
            value={domain}
            onChange={(e) => setDomain(e.target.value)}
            disabled={loading}
          />
          <button 
            type="submit" 
            className="btn btn-primary"
            disabled={loading}
          >
            {loading ? 'Generating...' : 'Create Roadmap'}
          </button>
        </form>

        {error && <div className="error">{error}</div>}

        {roadmap && (
          <div className="roadmap-preview">
            <h2>{roadmap.title}</h2>
            <p className="roadmap-description">{roadmap.description}</p>
            
            <ul className="tasks-list">
              {roadmap.tasks.map((task, index) => (
                <li key={index} className="task-item">
                  <span className="task-title">
                    {task.order}. {task.title}
                  </span>
                </li>
              ))}
            </ul>

            <div style={{ marginTop: '2rem', textAlign: 'center' }}>
              <button onClick={saveRoadmap} className="btn btn-success">
                Save Roadmap
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;