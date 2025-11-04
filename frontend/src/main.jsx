import { StrictMode } from 'react'; // Import StrictMode
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';
import { AuthProvider } from './context/AuthContext'; 

createRoot(document.getElementById('root')).render(
  <StrictMode> {/* Re-enable Strict Mode */}
    <AuthProvider> 
      <App />
    </AuthProvider>
  </StrictMode>,
);
