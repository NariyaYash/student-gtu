import React from 'react';

const CertificateRequestPage = () => {
  return (
    <div style={{ backgroundColor: 'white', minHeight: '100%', padding: '20px' }}>
      <div style={{
        border: '1px solid #ddd',
        padding: '30px 20px',
        textAlign: 'center',
        margin: '20px 0'
      }}>
        <p style={{
          color: 'blue',
          fontSize: '16px',
          lineHeight: '1.5',
          marginBottom: '20px',
          fontWeight: '500'
        }}>
          " Refunds cannot be done for the below-requested documents"
        </p>
        
        <p style={{
          color: 'blue',
          fontSize: '16px',
          lineHeight: '1.5',
          marginBottom: '40px',
          fontWeight: '500'
        }}>
          " Errors in the certificate should be brought to the notice within the 7 days after receiving the requested documents by post and after that, no any query will be entertained"
        </p>

        <a href="#" style={{
          color: 'red',
          textDecoration: 'underline',
          fontSize: '18px',
          fontWeight: 'bold'
        }}>
          Click Here For New Certificate request
        </a>
      </div>
    </div>
  );
};

export default CertificateRequestPage;
