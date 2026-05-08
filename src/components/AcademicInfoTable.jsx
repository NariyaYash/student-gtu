import React from 'react';

const AcademicInfoTable = () => {
  return (
    <div>
      <div className="section-header">Academic Info</div>
      <div className="info-table-container">
        <table className="info-table">
          <tbody>
            <tr>
              <td className="label">Course:</td>
              <td className="value">MC</td>
            </tr>
            <tr>
              <td className="label">Branch:</td>
              <td className="value">94 - MCA</td>
            </tr>
            <tr>
              <td className="label">College:</td>
              <td className="value">548 - Patel Group Of Institutions</td>
            </tr>
            <tr>
              <td className="label">Academic Status:</td>
              <td className="value"><span className="badge-green">Studying</span></td>
            </tr>
            <tr>
              <td className="label">Last Appeard Exam:</td>
              <td className="value">-</td>
            </tr>
            <tr>
              <td className="label">CPI</td>
              <td className="value">6.35</td>
            </tr>
            <tr>
              <td className="label">CGPA</td>
              <td className="value">0.00</td>
            </tr>
            <tr>
              <td className="label">Final Sem:</td>
              <td className="value"><span className="badge-teal-circle">4</span></td>
            </tr>
            <tr>
              <td className="label">Term End:</td>
              <td className="value">S2030</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AcademicInfoTable;
