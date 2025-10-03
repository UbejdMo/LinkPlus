import React from 'react';
import UserCard from './UserCard';
import AddUserCard from './AddUserCard';

function UserList({ users }) {
  return (
    <div>
      <div className="row">
        {users.map((user) => (
          <div className="col-md-4 mb-3" key={user.id}>
            <UserCard user={user} />
          </div>
        ))}
      </div>
      <AddUserCard />
    </div>
  );
}

export default UserList;