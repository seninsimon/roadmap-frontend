import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams, Link } from 'react-router-dom';

const API_BASE = 'http://localhost:5000/api';

const RoadmapDetail = () => {
  const { id } = useParams();
  const [roadmap, setRoadmap] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetchRoadmap();
  }, [id]);

  const fetchRoadmap = async () => {
    try {
      const response = await axios.get(`${API_BASE}/roadmaps/${id}`);
      setRoadmap(response.data);
    } catch (err) {
      setError('Failed to load roadmap');
    } finally {
      setLoading(false);
    }
  };

  const toggleTask = async (taskIndex) => {
    if (!roadmap || saving) return;

    setSaving(true);
    const newCompleted = !roadmap.tasks[taskIndex].completed;

    try {
      const response = await axios.put(`${API_BASE}/roadmaps/${id}/task`, {
        taskIndex,
        completed: newCompleted
      });
      setRoadmap(response.data);
    } catch (err) {
      setError('Failed to update task');
    } finally {
      setSaving(false);
    }
  };

  const calculateStats = () => {
    if (!roadmap) return { completed: 0, total: 0, percentage: 0 };
    
    const completed = roadmap.tasks.filter(task => task.completed).length;
    const total = roadmap.tasks.length;
    const percentage = Math.round((completed / total) * 100);
    
    return { completed, total, percentage };
  };

  if (loading) return <div className="loading">Loading roadmap...</div>;
  if (error) return <div className="error">{error}</div>;
  if (!roadmap) return <div className="error">Roadmap not found</div>;

  const stats = calculateStats();

  return (
    <div>
      <div style={{ marginBottom: '1rem' }}>
        <Link to="/roadmaps" className="btn btn-secondary">
          ← Back to Roadmaps
        </Link>
      </div>

      <div className="roadmap-detail">
        <div className="roadmap-header">
          <h1>{roadmap.title}</h1>
          <p className="description">{roadmap.description}</p>
          <div className="stats">
            <div className="stat">
              <div className="stat-number">{stats.percentage}%</div>
              <div className="stat-label">Completed</div>
            </div>
            <div className="stat">
              <div className="stat-number">{stats.completed}/{stats.total}</div>
              <div className="stat-label">Tasks Done</div>
            </div>
            <div className="stat">
              <div className="stat-number">{roadmap.domain}</div>
              <div className="stat-label">Domain</div>
            </div>
          </div>
        </div>

        <div className="progress-bar">
          <div 
            className="progress-fill" 
            style={{ width: `${stats.percentage}%` }}
          ></div>
        </div>

        <ul className="tasks-list">
          {roadmap.tasks.map((task, index) => (
            <li key={index} className="task-item">
              <input
                type="checkbox"
                className="task-checkbox"
                checked={task.completed}
                onChange={() => toggleTask(index)}
                disabled={saving}
              />
              <span 
                className="task-title"
                style={{
                  textDecoration: task.completed ? 'line-through' : 'none',
                  color: task.completed ? '#666' : '#333'
                }}
              >
                {task.order}. {task.title}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default RoadmapDetail;