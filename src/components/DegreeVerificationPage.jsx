import React from 'react';

const DegreeVerificationPage = () => {
  return (
    <div style={{ backgroundColor: 'white', minHeight: '100%', padding: '20px' }}>
      <div style={{
        display: 'flex',
        alignItems: 'center',
        marginBottom: '20px'
      }}>
        <img src="/assets/Gtu-logo.png" alt="GTU Logo" style={{ width: '40px', height: '40px', marginRight: '15px' }} />
        <div style={{ color: '#777', fontSize: '18px', lineHeight: '1.2' }}>
          GUJARAT<br/>TECHNOLOGICAL<br/>UNIVERSITY
        </div>
      </div>

      <h2 style={{
        textAlign: 'center',
        fontSize: '20px',
        fontWeight: 'bold',
        color: '#000',
        marginBottom: '15px',
        borderBottom: '1px solid #eee',
        paddingBottom: '10px'
      }}>
        Degree Verification
      </h2>

      <div style={{
        border: '1px solid #c0392b',
        padding: '10px',
        textAlign: 'center',
        color: '#c0392b',
        fontSize: '16px',
        fontWeight: '500'
      }}>
        Oppssss! Data not available.
      </div>
    </div>
  );
};

export default DegreeVerificationPage;
