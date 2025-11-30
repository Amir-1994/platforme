import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from './Login';
import Dashboard from './Dashboard';
import PatientHome from './PatientHome';
import Registration from './Registration';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<PatientHome />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Registration />} />
          <Route path="/dashboard/admin" element={<Dashboard />} />
          <Route path="/dashboard/infirmary" element={<Dashboard />} />
          <Route path="/dashboard/nurse" element={<Dashboard />} />
          <Route path="/patient" element={<PatientHome />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
