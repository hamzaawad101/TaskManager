import React, { useEffect, useState } from 'react';

import { Navigate, Outlet, useNavigate } from 'react-router-dom';
import { Routes, Route } from 'react-router-dom';
import SignUp from './components/SignUp';
import Login from './components/login';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';

const App = () => {
  const navigate = useNavigate();
  const [currentUser, setCurrentUser] = useState(() => {
    const stored = localStorage.getItem('currentUser');
    return stored ? JSON.parse(stored) : null;
  });
  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('currentUser', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('currentUser');
    }
  }, [currentUser]);
  const handleAuthSubmit = (data) => {
    const user = {
      email: data.email,
      name: data.name || 'User',
      avatar: '',
    };

    setCurrentUser(user);
    navigate('/', { replace: true });
  };
  const handleLogout = () => {
    localStorage.removeItem('token');
    setCurrentUser(null);
    navigate('/', { replace: true });
  };
  const ProtectedLayout = () => (
    <Layout user={currentUser} onLogout={handleLogout}>
      <Outlet />
    </Layout>
  );

  return (
    <Routes>
      <Route
        path="/login"
        element={
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center">
            <Login
              onSubmit={handleAuthSubmit}
              onSwitchMode={() => navigate('/signup')}
            ></Login>
          </div>
        }
      />
      <Route
        path="/signup"
        element={
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center">
            <SignUp
              onSubmit={handleAuthSubmit}
              onSwitchMode={() => navigate('/login')}
            ></SignUp>
          </div>
        }
      />
      <Route
        element={
          currentUser ? <ProtectedLayout /> : <Navigate to="/login" replace />
        }
      >
        <Route path="/" element={<Dashboard />} />
      </Route>
      <Route
        path="*"
        element={<Navigate to={currentUser ? '/' : 'login'} replace />}
      />
    </Routes>
  );
};

export default App;
