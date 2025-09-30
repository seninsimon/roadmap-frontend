import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

const API_BASE = 'http://localhost:5000/api';

const RoadmapList = () => {
  const [roadmaps, setRoadmaps] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchRoadmaps();
  }, []);

  const fetchRoadmaps = async () => {
    try {
      const response = await axios.get(`${API_BASE}/roadmaps`);
      setRoadmaps(response.data);
    } catch (err) {
      setError('Failed to load roadmaps');
    } finally {
      setLoading(false);
    }
  };

  const deleteRoadmap = async (id) => {
    if (window.confirm('Are you sure you want to delete this roadmap?')) {
      try {
        await axios.delete(`${API_BASE}/roadmaps/${id}`);
        setRoadmaps(roadmaps.filter(roadmap => roadmap._id !== id));
      } catch (err) {
        setError('Failed to delete roadmap');
      }
    }
  };

  const calculateProgress = (tasks) => {
    const completed = tasks.filter(task => task.completed).length;
    return Math.round((completed / tasks.length) * 100);
  };

  if (loading) return <div className="loading">Loading roadmaps...</div>;
  if (error) return <div className="error">{error}</div>;

  return (
    <div>
      <h1>My Learning Roadmaps</h1>
      {roadmaps.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '3rem' }}>
          <p>No roadmaps yet. Create your first roadmap!</p>
          <Link to="/" className="btn btn-primary" style={{ marginTop: '1rem' }}>
            Create Roadmap
          </Link>
        </div>
      ) : (
        <div className="roadmap-list">
          {roadmaps.map(roadmap => {
            const progress = calculateProgress(roadmap.tasks);
            return (
              <div key={roadmap._id} className="roadmap-card">
                <h3>{roadmap.title}</h3>
                <div className="roadmap-meta">
                  Domain: {roadmap.domain} • 
                  Created: {new Date(roadmap.createdAt).toLocaleDateString()} • 
                  Tasks: {roadmap.tasks.filter(t => t.completed).length}/{roadmap.tasks.length}
                </div>
                
                <div className="progress-bar">
                  <div 
                    className="progress-fill" 
                    style={{ width: `${progress}%` }}
                  ></div>
                </div>
                
                <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                  <Link 
                    to={`/roadmap/${roadmap._id}`} 
                    className="btn btn-primary"
                  >
                    View Details
                  </Link>
                  <button 
                    onClick={() => deleteRoadmap(roadmap._id)}
                    className="btn btn-danger"
                  >
                    Delete
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default RoadmapList;