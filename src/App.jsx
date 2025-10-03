import React, { useState, useEffect, createContext, useContext } from 'react';
import { Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import UserDetailsPage from './pages/UserDetailsPage';

const UserContext = createContext();

function App() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then((res) => res.json())
      .then((data) => setUsers(data));
  }, []);

  const addUser = (newUser) => setUsers([newUser, ...users]);
  const updateUser = (updatedUser) => setUsers(users.map((u) => (u.id === updatedUser.id ? updatedUser : u)));
  const deleteUser = (id) => setUsers(users.filter((u) => u.id !== id));

  return (
    <UserContext.Provider value={{ users, addUser, updateUser, deleteUser }}>
      <div className="container mt-4">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/users/:id" element={<UserDetailsPage />} />
        </Routes>
      </div>
    </UserContext.Provider>
  );
}

export const useUsers = () => useContext(UserContext);

export default App;