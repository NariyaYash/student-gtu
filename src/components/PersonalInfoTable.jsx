import React from 'react';

const PersonalInfoTable = () => {
  const EditIcon = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z" /></svg>
  );

  return (
    <div>
      <div className="section-header">Personal Info</div>
      <div className="info-table-container">
        <table className="info-table">
          <tbody>
            <tr>
              <td className="label">Name :</td>
              <td className="value" colSpan="2">NARIYA YASH MUKESHBHAI</td>
            </tr>
            <tr>
              <td className="label">ABC ID :</td>
              <td className="value" colSpan="2">250629060428</td>
            </tr>
            <tr>
              <td className="label">Aadhaar No.:</td>
              <td className="value" colSpan="2">610496759320</td>
            </tr>
            <tr>
              <td className="label">Date of Birth:</td>
              <td className="value">2005-01-07</td>
              {/* <td className="action"><EditIcon /></td> */}
            </tr>
            <tr>
              <td className="label">Gender:</td>
              <td className="value" colSpan="2">M</td>
            </tr>
            <tr>
              <td className="label">Mobile No.:</td>
              <td className="value">8780374134</td>
              {/* <td className="action"><EditIcon /></td> */}
            </tr>
            <tr>
              <td className="label">Email:</td>
              <td className="value">yash.nariya.work@gmail.com</td>
              {/* <td className="action"><EditIcon /></td> */}
            </tr>
            <tr>
              <td className="label">Parent's Mobile No.:</td>
              <td className="value"></td>
              {/* <td className="action"><EditIcon /></td> */}
            </tr>
            <tr>
              <td className="label">Parent's Email:</td>
              <td className="value"></td>
              {/* <td className="action"><EditIcon /></td> */}
            </tr>
            <tr>
              <td className="label">Account Detail.</td>
              <td className="value">245712010001216 , IFSC : UBIN0824577</td>
              {/* <td className="action"><EditIcon /></td> */}
            </tr>
            <tr>
              <td className="label">Password :</td>
              <td className="value">**********</td>
              {/* <td className="action"><EditIcon /></td> */}
            </tr>
            <tr>
              <td className="label">Address :</td>
              <td className="value">62,KARTIK NAGAR,CHHAPRABHTHA ROAD,AMROLI,SURAT</td>
              {/* <td className="action"><EditIcon /></td> */}
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default PersonalInfoTable;
