import React, { useEffect, useState } from 'react';
import { AuthService, User } from 'shared-lib';
import Dashboard from './components/Dashboard';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const currentUser = AuthService.getCurrentUser();
    if (currentUser) {
      setUser(currentUser);
    } else {
      // Redirect to login if not authenticated
      window.location.href = 'http://localhost:4200';
    }
    setLoading(false);
  }, []);

  const handleLogout = () => {
    AuthService.logout();
    window.location.href = 'http://localhost:4200';
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading">Cargando...</div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="error-container">
        <div className="error">No autorizado. Redirigiendo...</div>
      </div>
    );
  }

  return (
    <div className="app">
      <Dashboard user={user} onLogout={handleLogout} />
    </div>
  );
};

export default App;