import React, { useState, useRef } from 'react';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

const ResultPage = () => {
  const printRef = useRef(null);
  const [hasSearched, setHasSearched] = useState(false);
  const [showSubjectName, setShowSubjectName] = useState(false);
  const [session, setSession] = useState('Archive');

  const handleSearch = () => {
    setHasSearched(true);
  };

  const handlePrint = async () => {
    if (!hasSearched) return;
    if (!printRef.current) return;
    
    // Temporarily show the element to capture it
    printRef.current.style.display = 'block';
    
    try {
      const canvas = await html2canvas(printRef.current, { scale: 2, useCORS: true });
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');
      
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
      
      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
      pdf.save('Result.pdf');
    } catch (error) {
      console.error('Error generating PDF:', error);
    } finally {
      // Hide the element again
      printRef.current.style.display = 'none';
    }
  };

  return (
    <div style={{ backgroundColor: 'white', minHeight: '100%', paddingBottom: '30px' }}>
      <div className="result-card-header">
        <div className="result-university-header">
          <img src="/assets/Gtu-logo.png" alt="GTU Logo" className="result-logo" />
          <div className="result-university-title">
            <span style={{ color: '#777' }}>GUJARAT</span><br />
            <span style={{ color: '#777' }}>TECHNOLOGICAL</span><br />
            <span style={{ color: '#777' }}>UNIVERSITY</span>
          </div>
        </div>
        <div className="result-header">
          Student Result
        </div>
        <div className="result-divider-line"></div>
      </div>
      
      <div className="search-criteria-section">
        <div className="criteria-row">
          <div className="criteria-label">Select<br/>Session</div>
          <div className="criteria-inputs">
            <label className="radio-label">
              <input 
                type="radio" 
                name="session" 
                value="Current" 
                checked={session === 'Current'}
                onChange={() => setSession('Current')}
              /> 
              <span className="radio-text">Current<br/>(S2025)</span>
            </label>
            <label className="radio-label">
              <input 
                type="radio" 
                name="session" 
                value="Archive"
                checked={session === 'Archive'}
                onChange={() => setSession('Archive')}
              /> 
              <span className="radio-text">Archive</span>
            </label>
          </div>
        </div>

        <div className="criteria-row exam-row">
          <div className="criteria-label">Exam</div>
          <div className="exam-input-group">
            <select className="exam-select">
              <option>MCA SEM 1 - Regular (DEC 2025)</option>
            </select>
            <button className="search-btn" onClick={handleSearch}>Search</button>
          </div>
        </div>
      </div>

      <div className="enrollment-info">
        <div className="enrollment-row">
          <div className="label">Name</div>
          <div className="value">{hasSearched ? 'NARIYA YASH MUKESHBHAI' : '----------'}</div>
        </div>
        <div className="enrollment-row">
          <div className="label">Enrollment<br/>No.</div>
          <div className="value" style={{ display: 'flex', alignItems: 'center' }}>{hasSearched ? '255480694012' : '----------'}</div>
        </div>
        <div className="enrollment-row">
          <div className="label">Declared<br/>On</div>
          <div className="value" style={{ display: 'flex', alignItems: 'center' }}>{hasSearched ? '09 Mar 2026' : '----------'}</div>
        </div>
        <div className="enrollment-row">
          <div className="label">Exam</div>
          <div className="value">{hasSearched ? 'MCA SEM 1 - Regular (DEC 2025)' : '----------'}</div>
        </div>
        <div className="enrollment-row">
          <div className="label">Branch</div>
          <div className="value">{hasSearched ? 'MCA' : '----------'}</div>
        </div>
      </div>

      {!hasSearched && (
        <div className="search-instruction-container">
          <div className="search-instruction">
            Enter search criteria and hit "Search" button.
          </div>
        </div>
      )}

      {hasSearched && (
        <>
          <div className="checkbox-container">
            <label style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <input 
                type="checkbox" 
                checked={showSubjectName} 
                onChange={(e) => setShowSubjectName(e.target.checked)} 
              />
              <span style={{ textAlign: 'left', marginLeft: '10px' }}>Show Subject<br/>Name</span>
            </label>
          </div>

          <div className="result-table-container">
            <table className="result-table">
              <thead>
                <tr>
                  <th>SUBJECT<br/>CODE</th>
                  {showSubjectName && <th>SUBJECT<br/>NAME</th>}
                  <th>GRADE</th>
                  <th>INT.<br/>GRADE</th>
                  <th>ABSENT</th>
                  <th>BACKLOG<br/>E - M - I - V</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>MC01094011</td>
                  {showSubjectName && <td>Object Oriented Programming</td>}
                  <td>BC</td>
                  <td>-</td>
                  <td>-</td>
                  <td>N-N-N-N</td>
                </tr>
                <tr>
                  <td>MC01094021</td>
                  {showSubjectName && <td>Database Management Systems</td>}
                  <td>BC</td>
                  <td>-</td>
                  <td>-</td>
                  <td>N-N-N-N</td>
                </tr>
                <tr>
                  <td>MC01094031</td>
                  {showSubjectName && <td>Web Technologies</td>}
                  <td>BB</td>
                  <td>-</td>
                  <td>-</td>
                  <td>N-N-N-N</td>
                </tr>
                <tr>
                  <td>MC01094041</td>
                  {showSubjectName && <td>Software Engineering</td>}
                  <td>BB</td>
                  <td>-</td>
                  <td>-</td>
                  <td>N-N-N-N</td>
                </tr>
                <tr>
                  <td>MC01094051</td>
                  {showSubjectName && <td>Mathematics for Computer Applications</td>}
                  <td>BC</td>
                  <td>-</td>
                  <td>-</td>
                  <td>N-N-N-N</td>
                </tr>
              </tbody>
            </table>
            
            <div className="result-summary">
              <div className="result-summary-box">
                Current Sem.<br/>Backlog: 0
              </div>
              <div className="result-summary-box">
                Total<br/>Backlog: 0
              </div>
              <div className="result-summary-box" style={{ flex: 0.5 }}>
                SPI:<br/>6.75
              </div>
              <div className="result-summary-box" style={{ flex: 0.5 }}>
                CPI:<br/>6.75
              </div>
            </div>
          </div>

          <div className="success-banner">
            You have cleared this exam successfully!
          </div>
        </>
      )}

      <div className="print-btn-container">
        <button 
          className="print-btn" 
          onClick={handlePrint}
          disabled={!hasSearched}
          style={!hasSearched ? { color: '#777', borderColor: '#ccc', cursor: 'not-allowed' } : {}}
        >
          Print
        </button>
      </div>

      {/* Hidden PDF Template */}
      <div 
        ref={printRef} 
        style={{ 
          display: 'none', 
          width: '800px', 
          backgroundColor: 'white', 
          padding: '40px',
          fontFamily: 'Arial, sans-serif',
          color: 'black'
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '10px', marginBottom: '40px' }}>
          <span>09/03/2026, 16:54</span>
          <span>Student Profile @ GTU</span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '20px' }}>
          <img src="/assets/Gtu-logo.png" alt="logo" style={{ width: '40px', height: '40px', marginRight: '10px' }} />
          <h1 style={{ fontSize: '20px', margin: 0, fontWeight: 'normal' }}>GUJARAT TECHNOLOGICAL UNIVERSITY</h1>
        </div>

        <h2 style={{ textAlign: 'center', fontSize: '16px', fontWeight: 'bold', marginBottom: '20px' }}>Student Result</h2>
        <hr style={{ border: 'none', borderTop: '1px solid #eee', marginBottom: '20px' }} />

        <div style={{ display: 'flex', alignItems: 'center', marginBottom: '10px', fontSize: '12px' }}>
          <strong style={{ width: '120px' }}>Select Session</strong>
          <input type="radio" checked readOnly style={{ margin: '0 5px' }} /> Current (S2025)
          <input type="radio" disabled style={{ margin: '0 5px 0 20px' }} /> Archive
        </div>

        <div style={{ display: 'flex', alignItems: 'center', marginBottom: '20px', fontSize: '12px' }}>
          <strong style={{ width: '120px' }}>Exam</strong>
          <div style={{ border: '1px solid #ccc', padding: '3px 5px', width: '300px' }}>MCA SEM 1 - Regular (DEC 2025) ▾</div>
        </div>

        <table style={{ width: '100%', fontSize: '12px', borderCollapse: 'collapse', marginBottom: '30px' }}>
          <tbody>
            <tr><td style={{ width: '120px', fontWeight: 'bold', padding: '3px 0' }}>Name</td><td>NARIYA YASH MUKESHBHAI</td></tr>
            <tr><td style={{ fontWeight: 'bold', padding: '3px 0' }}>Enrollment No.</td><td>255480694012</td></tr>
            <tr><td style={{ fontWeight: 'bold', padding: '3px 0' }}>Declared On</td><td>09 Mar 2026</td></tr>
            <tr><td style={{ fontWeight: 'bold', padding: '3px 0' }}>Exam</td><td>MCA SEM 1 - Regular (DEC 2025)</td></tr>
            <tr><td style={{ fontWeight: 'bold', padding: '3px 0' }}>Branch</td><td>MCA</td></tr>
          </tbody>
        </table>

        <div style={{ textAlign: 'center', marginBottom: '10px', fontSize: '12px' }}>
          <input type="checkbox" style={{ marginRight: '5px' }} /> Show Subject Name
        </div>

        <table style={{ width: '100%', borderCollapse: 'collapse', border: '1px solid #999', fontSize: '11px', textAlign: 'center', marginBottom: '0' }}>
          <thead>
            <tr>
              <th style={{ border: '1px solid #999', padding: '5px' }}>SUBJECT CODE</th>
              <th style={{ border: '1px solid #999', padding: '5px' }}>GRADE</th>
              <th style={{ border: '1px solid #999', padding: '5px' }}>INT. GRADE</th>
              <th style={{ border: '1px solid #999', padding: '5px' }}>ABSENT</th>
              <th style={{ border: '1px solid #999', padding: '5px' }}>BACKLOG<br/>E - M - I - V</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={{ border: '1px solid #999', padding: '3px' }}>MC01094011</td>
              <td style={{ border: '1px solid #999', padding: '3px' }}>BC</td>
              <td style={{ border: '1px solid #999', padding: '3px' }}>-</td>
              <td style={{ border: '1px solid #999', padding: '3px' }}>-</td>
              <td style={{ border: '1px solid #999', padding: '3px' }}>N - N - N - N</td>
            </tr>
            <tr>
              <td style={{ border: '1px solid #999', padding: '3px' }}>MC01094021</td>
              <td style={{ border: '1px solid #999', padding: '3px' }}>BC</td>
              <td style={{ border: '1px solid #999', padding: '3px' }}>-</td>
              <td style={{ border: '1px solid #999', padding: '3px' }}>-</td>
              <td style={{ border: '1px solid #999', padding: '3px' }}>N - N - N - N</td>
            </tr>
            <tr>
              <td style={{ border: '1px solid #999', padding: '3px' }}>MC01094031</td>
              <td style={{ border: '1px solid #999', padding: '3px' }}>BB</td>
              <td style={{ border: '1px solid #999', padding: '3px' }}>-</td>
              <td style={{ border: '1px solid #999', padding: '3px' }}>-</td>
              <td style={{ border: '1px solid #999', padding: '3px' }}>N - N - N - N</td>
            </tr>
            <tr>
              <td style={{ border: '1px solid #999', padding: '3px' }}>MC01094041</td>
              <td style={{ border: '1px solid #999', padding: '3px' }}>BB</td>
              <td style={{ border: '1px solid #999', padding: '3px' }}>-</td>
              <td style={{ border: '1px solid #999', padding: '3px' }}>-</td>
              <td style={{ border: '1px solid #999', padding: '3px' }}>N - N - N - N</td>
            </tr>
            <tr>
              <td style={{ border: '1px solid #999', padding: '3px' }}>MC01094051</td>
              <td style={{ border: '1px solid #999', padding: '3px' }}>BC</td>
              <td style={{ border: '1px solid #999', padding: '3px' }}>-</td>
              <td style={{ border: '1px solid #999', padding: '3px' }}>-</td>
              <td style={{ border: '1px solid #999', padding: '3px' }}>N - N - N - N</td>
            </tr>
          </tbody>
        </table>

        <div style={{ display: 'flex', border: '1px solid #999', borderTop: 'none', fontSize: '11px', textAlign: 'center', marginBottom: '10px' }}>
          <div style={{ flex: 1, borderRight: '1px solid #999', padding: '3px' }}>Current Sem. Backlog: <strong>0</strong></div>
          <div style={{ flex: 1, borderRight: '1px solid #999', padding: '3px' }}>Total Backlog: <strong>0</strong></div>
          <div style={{ flex: 0.5, borderRight: '1px solid #999', padding: '3px' }}>SPI: <strong>6.75</strong></div>
          <div style={{ flex: 0.5, padding: '3px' }}>CPI: <strong>6.75</strong></div>
        </div>

        <div style={{ border: '1px solid #999', padding: '10px', textAlign: 'center', fontSize: '10px', marginBottom: '20px', lineHeight: '1.4' }}>
          Online Re-Check/Re-Assessment: from <strong>09-03-2026</strong> to <strong>12-03-2026</strong> Students Guid<br/>
          (http://gtu.ac.in/circulars/12feb/inst_student.pdf)<br/>
          <span style={{ fontSize: '8px' }}>please send recheck query to respected department [BE,BPharm,PDDC,HM - be@gtu.edu.in] [Diploma, DiplPharm - diploma@gtu.edu.in] [ME,MPH,MBA,MCA - pg@gtu.edu.in]. Rules of Reassessment (http://gtu.ac.in/ImpCircular/Rules_of_Reassesment.pdf)</span><br/><br/>
          <strong>Please visit 'Archive' and then choose session-&gt;winter-21 and then select Exam-&gt; MBA sem1</strong><br/>
          <strong>CLICK HERE (https://www.gturesults.in/Default.aspx?ext=archive).</strong><br/><br/>
          <strong>To fill recheck/reassessment/Answer sheet View application, Please visit HERE<br/>
          (https://www.gturesults.in/).</strong>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', marginBottom: '15px' }}>
          <span>Note : This is a computer generated mark-sheet.</span>
          <strong>Printed On : Monday, March 9, 2026 - 4:53:20 PM</strong>
        </div>

        <div style={{ border: '1px solid #e6b800', padding: '5px', textAlign: 'center', fontSize: '12px', marginBottom: '30px' }}>
          Congratulation!! You have <strong>passed</strong> this exam.
        </div>

        <div style={{ fontSize: '9px', marginBottom: '40px' }}>
          https://student.gtu.ac.in/StudentResultDisplay.aspx
        </div>
        
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '9px', borderTop: '1px solid #000', paddingTop: '10px' }}>
          <span>09/03/2026, 16:54</span>
          <span>Student Profile @ GTU</span>
        </div>
      </div>
    </div>
  );
};

export default ResultPage;
