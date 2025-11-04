// src/pages/Register.jsx
import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Register = () => {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    password2: '' // For confirmation check on the frontend
  });

  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const { username, email, password, password2 } = formData;

  const onChange = e =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const onSubmit = async e => {
    e.preventDefault();
    if (password !== password2) {
      setMessage('Passwords do not match');
      return;
    } else {
      const newUser = {
        username,
        email,
        password
      };

      try {
        // We defined our backend on port 5000
        const res = await axios.post('http://localhost:5000/api/auth/register', newUser);
        
        // If registration is successful, the backend returns a token
        console.log(res.data); 
        setMessage('Registration successful! Redirecting to login...');
        
        // Redirect to login page after a short delay
        setTimeout(() => navigate('/login'), 2000);

      } catch (err) {
        console.error(err.response.data);
        setMessage(err.response.data.msg || 'Server Error');
      }
    }
  };

  return (
    <div style={{ maxWidth: '500px', margin: 'auto', padding: '20px' }}>
      <h1>Register for StudySync</h1>
      {message && <p style={{ color: message.includes('successful') ? 'green' : 'red' }}>{message}</p>}
      <form onSubmit={e => onSubmit(e)}>
        <div className="form-group">
          <input
            type="text"
            placeholder="Username"
            name="username"
            value={username}
            onChange={e => onChange(e)}
            required
          />
        </div>
        <div className="form-group">
          <input
            type="email"
            placeholder="Email Address"
            name="email"
            value={email}
            onChange={e => onChange(e)}
            required
          />
        </div>
        <div className="form-group">
          <input
            type="password"
            placeholder="Password (min 6 chars)"
            name="password"
            value={password}
            onChange={e => onChange(e)}
            minLength="6"
            required
          />
        </div>
        <div className="form-group">
          <input
            type="password"
            placeholder="Confirm Password"
            name="password2"
            value={password2}
            onChange={e => onChange(e)}
            minLength="6"
            required
          />
        </div>
        <input type="submit" value="Register" />
      </form>
    </div>
  );
};

export default Register;
