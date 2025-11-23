import React from 'react';

const NavBar = () => {
  const user = JSON.parse(localStorage.getItem('hrms_user') || '{}');

  return (
    <header className="page-header">
      <div>
        <h2 style={{ margin: 0, fontSize: '1.1rem' }}>Human Resource Management</h2>
        <p style={{ margin: 0, fontSize: '0.8rem', color: '#9ca3af' }}>
          Manage employees, teams & assignments in one place.
        </p>
      </div>
      <div className="chip">
        <span
          style={{
            width: '6px',
            height: '6px',
            borderRadius: '999px',
            background: '#22c55e'
          }}
        />
        <span>{user.email || 'Admin'}</span>
      </div>
    </header>
  );
};

export default NavBar;
