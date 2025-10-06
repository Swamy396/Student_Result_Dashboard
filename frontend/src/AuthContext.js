import React, { createContext, useState, useContext } from 'react';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState(null);
  const [accessToken, setAccessToken] = useState(null);
  const [refreshToken, setRefreshToken] = useState(null);

  const login = (name, access, refresh) => {
    setIsLoggedIn(true);
    setUsername(name);
    setAccessToken(access);
    setRefreshToken(refresh);
  };

  const logout = () => {
    setIsLoggedIn(false);
    setUsername(null);
    setAccessToken(null);
    setRefreshToken(null);
  };

  const getAccessToken = () => accessToken;

  return (
    <AuthContext.Provider value={{ isLoggedIn, username, login, logout, getAccessToken }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);


