import React from 'react';
import PublicTaskManager from '../components/PublicTaskManager';

const Home = () => {
  return (
    <div style={{ textAlign: 'center' }}>
      <h1>Welcome to StudySync</h1>
      <p>Your collaborative digital notebook. Login to access cloud features.</p>
      
      {/* Integrate the task manager here */}
      <PublicTaskManager />
    </div>
  );
};

export default Home;
