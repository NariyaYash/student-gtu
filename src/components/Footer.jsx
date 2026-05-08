import React from 'react';

const Footer = () => {
  return (
    <footer className="footer">
      2018 - gtu.ac.in
      <div className="scroll-top" onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="white" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 4l-8 8h6v8h4v-8h6l-8-8z"/>
        </svg>
      </div>
    </footer>
  );
};

export default Footer;
