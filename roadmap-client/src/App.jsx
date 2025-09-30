import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import Home from './components/Home';
import RoadmapList from './components/RoadmapList';
import RoadmapDetail from './components/RoadmapDetail';
import Navigation from './components/Navigations';

function App() {
  return (
    <Router>
      <div className="App">
        <Navigation />
        <div className="container">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/roadmaps" element={<RoadmapList />} />
            <Route path="/roadmap/:id" element={<RoadmapDetail />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;