import React from 'react';
import { Construction } from 'lucide-react';

const PlaceholderPage = ({ title }) => {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '60vh',
      padding: '20px',
      textAlign: 'center',
      color: '#555'
    }}>
      <Construction size={64} color="#ff7043" style={{ marginBottom: '20px' }} />
      <h2 style={{ marginBottom: '10px', fontSize: '22px', color: '#333' }}>{title}</h2>
      <p style={{ maxWidth: '400px', lineHeight: '1.5', color: '#666' }}>
        This section is currently under development. Please check back later for updates.
      </p>
    </div>
  );
};

export default PlaceholderPage;
