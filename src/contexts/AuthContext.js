import { createContext, useState } from 'react';
import { getUsers } from '../utils/storage';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);

  const login = (username, password) => {
    const users = getUsers();
    const user = users.find(
      u => u.username === username && u.password === password
    );
    if (user) setCurrentUser(user);
    else alert('Invalid credentials');
  };

  const logout = () => setCurrentUser(null);

  return (
    <AuthContext.Provider value={{ currentUser, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
