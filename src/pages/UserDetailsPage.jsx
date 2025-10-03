import React from 'react';
import { useParams } from 'react-router-dom';
import { useUsers } from '../App';

function UserDetailsPage() {
  const { users } = useUsers();
  const { id } = useParams();
  const user = users.find((u) => u.id === parseInt(id));

  if (!user) return <div>User not found</div>;

  return (
    <div>
      <h2>{user.name}</h2>
      <p>Address: {user.address.street}, {user.address.suite}, {user.address.city} {user.address.zipcode}</p>
      <p>Phone: {user.phone}</p>
      <p>Website: {user.website}</p>
    </div>
  );
}

export default UserDetailsPage;