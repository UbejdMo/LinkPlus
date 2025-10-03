import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import UserForm from './UserForm';
import { useUsers } from '../App';

function UserCard({ user }) {
  const { updateUser, deleteUser } = useUsers();
  const [showEdit, setShowEdit] = useState(false);

  if (showEdit) {
    return (
      <div className="card">
        <UserForm 
          key={`edit-${user.id}`}
          initialData={user} 
          onSubmit={updateUser} 
          onCancel={() => setShowEdit(false)} 
        />
      </div>
    );
  }

  return (
    <div className="card">
      <div className="card-body">
        <h5>{user.name}</h5>
        <p>{user.email}</p>
        <small>{user.company.name}</small>
      </div>
      <div className="card-footer">
        <Link to={`/users/${user.id}`} className="btn btn-primary me-2">Details</Link>
        <button className="btn btn-warning me-2" onClick={() => setShowEdit(true)}>Update</button>
        <button className="btn btn-danger" onClick={() => deleteUser(user.id)}>Delete</button>
      </div>
    </div>
  );
}

export default UserCard;