// src/pages/Login.jsx
import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [message, setMessage] = useState('');
  const navigate = useNavigate();
  const { saveToken } = useAuth(); // Get the function to save the token globally

  const { email, password } = formData;

  const onChange = e =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const onSubmit = async e => {
    e.preventDefault();
    const userCredentials = { email, password };

    try {
      const res = await axios.post('http://localhost:5000/api/auth/login', userCredentials);
      
      // Backend should return a 'token' field
      const token = res.data.token;
      saveToken(token); // Save token to context and localStorage

      setMessage('Login successful! Redirecting to notes...');
      
      // Redirect to the Home page (or eventually a dedicated Notes Dashboard)
      setTimeout(() => navigate('/'), 1500); 

    } catch (err) {
      console.error(err.response.data);
      setMessage(err.response.data.msg || 'Server Error');
    }
  };

  return (
    <div style={{ maxWidth: '500px', margin: 'auto', padding: '20px' }}>
      <h1>Sign In to StudySync</h1>
      {message && <p style={{ color: message.includes('successful') ? 'green' : 'red' }}>{message}</p>}
      <form onSubmit={e => onSubmit(e)}>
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
            placeholder="Password"
            name="password"
            value={password}
            onChange={e => onChange(e)}
            minLength="6"
            required
          />
        </div>
        <input type="submit" value="Login" />
      </form>
    </div>
  );
};

export default Login;
