// src/App.jsx
import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import NotesDashboard from './pages/NotesDashboard';
import Navbar from './components/Navbar';
import PrivateRoute from './components/PrivateRoute';

function App() {
  return (
    <Router>
      <Navbar />
      <div className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Protected Routes Wrapper */}
          <Route element={<PrivateRoute />}>
            {/* The NotesDashboard is only accessible if logged in */}
            <Route path="/notes-dashboard" element={<NotesDashboard />} />
          </Route>
        </Routes>
      </div>
    </Router>
  );
}

export default App;
