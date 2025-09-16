import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userRole, setUserRole] = useState(null); // 'user' or 'admin'
  const [user, setUser] = useState(null);

  // Check for existing authentication on app load
  useEffect(() => {
    const savedAuth = localStorage.getItem('auth');
    const savedUser = localStorage.getItem('user');
    const savedRole = localStorage.getItem('userRole');
    
    if (savedAuth === 'true' && savedUser && savedRole) {
      setIsAuthenticated(true);
      setUser(JSON.parse(savedUser));
      setUserRole(savedRole);
    }
  }, []);

  const login = (email, password, role) => {
    // Simulate authentication logic
    const userData = {
      email,
      role,
      loginTime: new Date().toISOString()
    };

    setIsAuthenticated(true);
    setUser(userData);
    setUserRole(role);

    // Persist authentication state
    localStorage.setItem('auth', 'true');
    localStorage.setItem('user', JSON.stringify(userData));
    localStorage.setItem('userRole', role);

    return true;
  };

  const logout = () => {
    setIsAuthenticated(false);
    setUser(null);
    setUserRole(null);

    // Clear authentication state
    localStorage.removeItem('auth');
    localStorage.removeItem('user');
    localStorage.removeItem('userRole');
  };

  const value = {
    isAuthenticated,
    user,
    userRole,
    login,
    logout
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
