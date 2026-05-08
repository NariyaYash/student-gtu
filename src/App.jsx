import React, { useState } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import PersonalInfoTable from './components/PersonalInfoTable';
import AcademicInfoTable from './components/AcademicInfoTable';
import ResultPage from './components/ResultPage';
import LoginPage from './components/LoginPage';
import Footer from './components/Footer';
import PlaceholderPage from './components/PlaceholderPage';
import CertificateRequestPage from './components/CertificateRequestPage';
import ConvocationPage from './components/ConvocationPage';
import DegreeVerificationPage from './components/DegreeVerificationPage';
import AnswerSheetPage from './components/AnswerSheetPage';

function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState('home');
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleLogin = () => {
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setIsSidebarOpen(false);
  };

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  if (!isLoggedIn) {
    return <LoginPage onLogin={handleLogin} />;
  }

  return (
    <div className="app-container">
      <Header toggleSidebar={toggleSidebar} onLogout={handleLogout} />
      <Sidebar 
        isOpen={isSidebarOpen} 
        toggleSidebar={toggleSidebar} 
        activeMenu={activeMenu}
        setActiveMenu={setActiveMenu}
      />
      
      <main className="main-content">
        {activeMenu === 'home' && (
          <>
            <PersonalInfoTable />
            <AcademicInfoTable />
          </>
        )}
        
        {activeMenu === 'results' && <ResultPage />}
        {activeMenu === 'cert_req' && <CertificateRequestPage />}
        {activeMenu === 'convocation' && <ConvocationPage />}
        {activeMenu === 'degree' && <DegreeVerificationPage />}
        {activeMenu === 'answer_sheet' && <AnswerSheetPage />}

        {/* Fallback for other menu items */}
        {!['home', 'results', 'cert_req', 'convocation', 'degree', 'answer_sheet'].includes(activeMenu) && (
          <PlaceholderPage title={activeMenu.replace(/_/g, ' ').toUpperCase()} />
        )}
      </main>
      <Footer />
    </div>
  );
}

export default App;
