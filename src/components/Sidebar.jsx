import React from 'react';
import {
  Home,
  Award,
  Bookmark,
  FileText,
  Eye,
  GraduationCap,
  CheckSquare,
  Search,
  Truck,
  Trophy,
  Library,
  Star
} from 'lucide-react';

const Sidebar = ({ isOpen, toggleSidebar, activeMenu, setActiveMenu }) => {
  const menuItems = [
    { id: 'home', label: 'Home', icon: <Home size={18} /> },
    { id: 'cert_req', label: 'Certificate Request', icon: <Award size={18} /> },
    { id: 'syllabus', label: 'Syllabus Endorsement', icon: <Bookmark size={18} /> },
    { id: 'examform', label: 'Examform', icon: <FileText size={18} /> },
    { id: 'answer_sheet', label: 'Answer Sheet View', icon: <Eye size={18} /> },
    { id: 'convocation', label: 'Convocation', icon: <GraduationCap size={18} /> },
    { id: 'recheck', label: 'Recheck/Reassess History', icon: <CheckSquare size={18} /> },
    { id: 'degree', label: 'Degree Verification', icon: <Search size={18} /> },
    { id: 'marksheet', label: 'Marksheet Tracker', icon: <FileText size={18} /> },
    { id: 'cert_track', label: 'Certificate Tracking', icon: <Truck size={18} /> },
    { id: 'results', label: 'My Results', icon: <Star size={18} /> },
    { id: 'grade', label: 'Grade History', icon: <Trophy size={18} /> },
    { id: 'moocs', label: 'MOOCS Registration', icon: <Library size={18} /> }
  ];

  return (
    <>
      <div className={`sidebar-overlay ${isOpen ? 'open' : ''}`} onClick={toggleSidebar}></div>
      <div className={`sidebar ${isOpen ? 'open' : ''}`}>
        <div className="sidebar-header">
          <div className="header-brand">
            <img src="/assets/Gtu-logo.png" alt="GTU Logo" className="logo-img" />
            <div className="header-title">
              GUJARAT TECHNOLOGICA UNIVERSITY
            </div>
          </div>
        </div>
        <div className="sidebar-profile">
          <div className="profile-img-container">
            <img src="/assets/profile-image.jpeg" alt="Profile" className="profile-img" />
          </div>
          {/* <div className="edit-icon">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/></svg>
          </div> */}
          <div className="profile-name">NARIYA YASH MUKESHBHAI</div>
        </div>
        <ul className="nav-menu">
          {menuItems.map(item => (
            <li
              key={item.id}
              className={`nav-item ${activeMenu === item.id ? 'active' : ''}`}
              onClick={() => {
                setActiveMenu(item.id);
                toggleSidebar();
              }}
            >
              <div className="nav-icon">{item.icon}</div>
              {item.label}
            </li>
          ))}
        </ul>
      </div>
    </>
  );
};

export default Sidebar;
