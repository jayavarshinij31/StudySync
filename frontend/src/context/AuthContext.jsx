// src/context/AuthContext.jsx
// import React, { createContext, useState, useContext } = 'react';
import React, { createContext, useState, useContext } from 'react';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  // Check localStorage for an existing token on load
  const [token, setToken] = useState(localStorage.getItem('token') || null);
  const [user, setUser] = useState(null); // We'll add logic to fetch user details later

  const saveToken = (newToken) => {
    setToken(newToken);
    localStorage.setItem('token', newToken); // Persist the token in local storage
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem('token');
  };
  
  // Provide the token, login function (we'll define this in the component), and logout function globally
  const value = {
    token,
    user,
    saveToken,
    logout,
    isAuthenticated: !!token // Helper boolean to check if user is logged in
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    
    // Check if the context is null/undefined
    if (context === null || context === undefined) {
        // This usually means useAuth() was called outside of an AuthProvider
        throw new Error('useAuth must be used within an AuthProvider');
    }
    
    return context;
};
