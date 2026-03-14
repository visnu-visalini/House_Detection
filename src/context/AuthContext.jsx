import React, { createContext, useContext, useState } from 'react';

const AuthContext = createContext(null);

const MOCK_USERS = {
  user:  { email: 'user@propvision.ai',  password: 'user123',  name: 'Alex Johnson',  avatar: 'AJ', role: 'user' },
  agent: { email: 'agent@propvision.ai', password: 'agent123', name: 'Sarah Mitchell', avatar: 'SM', role: 'agent' },
};

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [authError, setAuthError]     = useState('');
  const [showModal, setShowModal]     = useState(false);
  const [modalRole, setModalRole]     = useState('user'); // 'user' | 'agent'

  const login = (email, password, role) => {
    const mock = MOCK_USERS[role];
    if (email === mock.email && password === mock.password) {
      setCurrentUser(mock);
      setAuthError('');
      setShowModal(false);
      return true;
    }
    setAuthError('Invalid email or password.');
    return false;
  };

  const logout = () => setCurrentUser(null);

  const openModal = (role = 'user') => { setModalRole(role); setAuthError(''); setShowModal(true); };
  const closeModal = () => { setShowModal(false); setAuthError(''); };

  return (
    <AuthContext.Provider value={{ currentUser, authError, showModal, modalRole, setModalRole, login, logout, openModal, closeModal }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
