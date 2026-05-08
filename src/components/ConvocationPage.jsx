import React from 'react';

const ConvocationPage = () => {
  return (
    <div style={{ backgroundColor: 'white', minHeight: '100%' }}>
      <div style={{
        color: 'red',
        textAlign: 'center',
        fontSize: '18px',
        fontWeight: 'bold',
        padding: '15px',
        marginTop: '10px'
      }}>
        You are not eligible for Convocation Now
      </div>

      <div style={{ padding: '0 20px' }}>
        <div style={{
          border: '1px solid #ddd',
          padding: '40px 20px',
          textAlign: 'center',
          marginTop: '10px'
        }}>
          <p style={{
            color: '#333',
            fontSize: '16px',
            lineHeight: '1.5',
          }}>
            For More Information and verification of your fail transaction please click <a href="#" style={{ color: '#3498db', textDecoration: 'none' }}>HERE.</a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default ConvocationPage;
