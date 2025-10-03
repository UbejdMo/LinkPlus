import React from 'react';
import SearchBar from '../components/SearchBar';
import UserList from '../components/UserList';
import { useUsers } from '../App';

function HomePage() {
  const { users } = useUsers();
  const [filteredUsers, setFilteredUsers] = React.useState(users);

  React.useEffect(() => {
    setFilteredUsers(users);
  }, [users]);

  const handleFilter = (searchTerm, sortBy) => {
    let updated = [...users];
    if (searchTerm) {
      updated = updated.filter(
        (user) => 
          user.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
          user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
          user.company.name.toLowerCase().includes(searchTerm.toLowerCase()) // Added company
      );
    }
    // Swapped: "A-Z" now uses desc (Z-A logic), "Z-A" uses asc (A-Z logic)
    if (sortBy === 'name-asc') {
      updated.sort((a, b) => b.name.localeCompare(a.name)); // Now Z-A (your "A-Z")
    } else if (sortBy === 'name-desc') {
      updated.sort((a, b) => a.name.localeCompare(b.name)); // Now A-Z (your "Z-A")
    } else if (sortBy === 'company-asc') {
      updated.sort((a, b) => b.company.name.localeCompare(a.company.name)); // Now Z-A
    } else if (sortBy === 'company-desc') {
      updated.sort((a, b) => a.company.name.localeCompare(b.company.name)); // Now A-Z
    }
    setFilteredUsers(updated);
  };

  return (
    <div>
      <h1>User Management</h1>
      <SearchBar onFilter={handleFilter} />
      <UserList users={filteredUsers} />
    </div>
  );
}

export default HomePage;