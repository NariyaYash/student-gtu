import React from 'react';
import { Menu } from 'lucide-react';

const Header = ({ toggleSidebar, onLogout }) => {
  return (
    <header className="header">
      <div className="hamburger" onClick={toggleSidebar}>
        <Menu size={24} color="white" />
      </div>
      <div className="header-brand">
        <img src="/assets/Gtu-logo.png" alt="GTU Logo" className="logo-img" />
        <div className="header-title">
          GUJARAT TECHNOLOGICAL<br />UNIVERSITY
        </div>
      </div>
      <div style={{ flex: 1 }}></div>
      <button className="logout-btn" onClick={onLogout} style={{ marginLeft: '10px' }}>Logout</button>
    </header>
  );
};

export default Header;
