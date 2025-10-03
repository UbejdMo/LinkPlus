import React, { useState } from 'react';
import UserForm from './UserForm';
import { useUsers } from '../App';

function AddUserCard() {
  const { addUser } = useUsers();
  const [showModal, setShowModal] = useState(false);

  const handleSubmit = (data) => {
    addUser({ id: Date.now(), ...data });
    setShowModal(false);
  };

  const handleModalClick = (e) => {
    if (e.target === e.currentTarget) {
      setShowModal(false);
    }
  };

  return (
    <>
      <button
        className="btn btn-primary rounded-circle position-fixed bottom-0 end-0 m-4 shadow"
        style={{ width: '60px', height: '60px', fontSize: '24px', zIndex: 1050 }}
        onClick={() => setShowModal(true)}
        title="Add User"
      >
        +
      </button>

      {showModal && (
        <div 
          className="modal fade show d-block" 
          tabIndex="-1" 
          style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}
          onClick={handleModalClick}
        >
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Add New User</h5>
                <button type="button" className="btn-close" onClick={() => setShowModal(false)}></button>
              </div>
              <div className="modal-body">
                <UserForm 
                  key="add-form"
                  initialData={{}} 
                  onSubmit={handleSubmit} 
                  onCancel={() => setShowModal(false)} 
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default AddUserCard;