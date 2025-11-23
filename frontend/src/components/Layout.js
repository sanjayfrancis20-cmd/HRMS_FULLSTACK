import React from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import NavBar from './NavBar';

const Layout = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('hrms_token');
    localStorage.removeItem('hrms_user');
    navigate('/login');
  };

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="sidebar-logo">
          HRMS <span style={{ color: '#22c55e' }}>Pro</span>
        </div>
        <nav className="sidebar-nav">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `sidebar-link ${isActive ? 'sidebar-link-active' : ''}`
            }
          >
            Dashboard
          </NavLink>
          <NavLink
            to="/employees"
            className={({ isActive }) =>
              `sidebar-link ${isActive ? 'sidebar-link-active' : ''}`
            }
          >
            Employees
          </NavLink>
          <NavLink
            to="/teams"
            className={({ isActive }) =>
              `sidebar-link ${isActive ? 'sidebar-link-active' : ''}`
            }
          >
            Teams
          </NavLink>
          <NavLink
            to="/assignments"
            className={({ isActive }) =>
              `sidebar-link ${isActive ? 'sidebar-link-active' : ''}`
            }
          >
            Team Assignment
          </NavLink>
          <NavLink
            to="/logs"
            className={({ isActive }) =>
              `sidebar-link ${isActive ? 'sidebar-link-active' : ''}`
            }
          >
            Logs
          </NavLink>
        </nav>
        <button className="btn btn-secondary" onClick={handleLogout}>
          Logout
        </button>
      </aside>

      <main className="main-content">
        <NavBar />
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;
