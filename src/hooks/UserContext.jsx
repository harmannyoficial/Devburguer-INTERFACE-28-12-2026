import { createContext, useState, useContext } from 'react';

const UserContext = createContext({});

export const UserProvider = ({ children }) => {
  const [userInfo, setUserInfor] = useState(() => {
    const userInfoLocalStorage = localStorage.getItem('devburguer:userData');

    return userInfoLocalStorage ? JSON.parse(userInfoLocalStorage) : {};
  });

  const putUserData = (userInfo) => {
    setUserInfor(userInfo);

    localStorage.setItem('devburguer:userData', JSON.stringify(userInfo));
  };

  const logout = () => {
    setUserInfor({});
    localStorage.removeItem('devburguer:userData');
  };

  return (
    <UserContext.Provider value={{ userInfo, putUserData, logout }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => {
  const context = useContext(UserContext);

  if (!context) {
    throw new Error('useUser must be a valid context');
  }

  return context;
};
