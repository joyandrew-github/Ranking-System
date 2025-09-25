import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './SectionE.css';

const SectionE = () => {
  // State management for all inputs
  const [journals, setJournals] = useState([
    { id: 1, journal: 'SCI Indexed', '24-25': '', '23-24': '', '22-23': '' },
    { id: 2, journal: 'SCIE / WoS Indexed', '24-25': '', '23-24': '', '22-23': '' },
    { id: 3, journal: 'Scopus Indexed', '24-25': '', '23-24': '', '22-23': '' },
  ]);
  const [conferences, setConferences] = useState([{ id: 1, '24-25': '', '23-24': '', '22-23': '' }]);
  const [patents, setPatents] = useState([
    { id: 1, particular: 'No. of patents published', '24-25': '', '23-24': '', '22-23': '' },
    { id: 2, particular: 'No. of patents granted', '24-25': '', '23-24': '', '22-23': '' },
    { id: 3, particular: 'Percentage', '24-25': '', '23-24': '', '22-23': '' },
    { id: 4, particular: 'No. of patents commercialized', '24-25': '', '23-24': '', '22-23': '' },
  ]);
  const [researchProjects, setResearchProjects] = useState([{ particular: '', '24-25': '', '23-24': '', '22-23': '' }]);
  const [researchGrants, setResearchGrants] = useState([{ particular: '', '24-25': '', '23-24': '', '22-23': '' }]);
  const [consultancies, setConsultancies] = useState([{ particular: '', '24-25': '', '23-24': '', '22-23': '' }]);
  const [seedMoneys, setSeedMoneys] = useState([{ particular: '', '24-25': '', '23-24': '', '22-23': '' }]);
  const [incubationCentres, setIncubationCentres] = useState([{ '24-25': '', '23-24': '', '22-23': '' }]);
  const [sectionEDriveLink, setSectionEDriveLink] = useState('');

  // State for totals
  const [researchProjectsTotals, setResearchProjectsTotals] = useState({ '24-25': 0, '23-24': 0, '22-23': 0 });
  const [researchGrantsTotals, setResearchGrantsTotals] = useState({ '24-25': 0, '23-24': 0, '22-23': 0 });
  const [consultanciesTotals, setConsultanciesTotals] = useState({ '24-25': 0, '23-24': 0, '22-23': 0 });
  const [seedMoneysTotals, setSeedMoneysTotals] = useState({ '24-25': 0, '23-24': 0, '22-23': 0 });
  const [incubationCentresTotals, setIncubationCentresTotals] = useState({ '24-25': 0, '23-24': 0, '22-23': 0 });

  // State for percentage
  const [patentPercentages, setPatentPercentages] = useState({ '24-25': '', '23-24': '', '22-23': '' });

  const handleInputChange = (setter, index, field, value) => {
    setter((prev) => prev.map((item, i) => (i === index ? { ...item, [field]: value } : item)));
  };

  // Calculate totals and percentage when input values change
  useEffect(() => {
    // Research Projects Total
    const projectsTotal = researchProjects.reduce(
      (acc, proj) => ({
        '24-25': acc['24-25'] + (parseFloat(proj['24-25']) || 0),
        '23-24': acc['23-24'] + (parseFloat(proj['23-24']) || 0),
        '22-23': acc['22-23'] + (parseFloat(proj['22-23']) || 0),
      }),
      { '24-25': 0, '23-24': 0, '22-23': 0 }
    );
    setResearchProjectsTotals(projectsTotal);

    // Research Grants Total
    const grantsTotal = researchGrants.reduce(
      (acc, grant) => ({
        '24-25': acc['24-25'] + (parseFloat(grant['24-25']) || 0),
        '23-24': acc['23-24'] + (parseFloat(grant['23-24']) || 0),
        '22-23': acc['22-23'] + (parseFloat(grant['22-23']) || 0),
      }),
      { '24-25': 0, '23-24': 0, '22-23': 0 }
    );
    setResearchGrantsTotals(grantsTotal);

    // Consultancies Total
    const consultanciesTotal = consultancies.reduce(
      (acc, cons) => ({
        '24-25': acc['24-25'] + (parseFloat(cons['24-25']) || 0),
        '23-24': acc['23-24'] + (parseFloat(cons['23-24']) || 0),
        '22-23': acc['22-23'] + (parseFloat(cons['22-23']) || 0),
      }),
      { '24-25': 0, '23-24': 0, '22-23': 0 }
    );
    setConsultanciesTotals(consultanciesTotal);

    // Seed Money Total
    const seedMoneyTotal = seedMoneys.reduce(
      (acc, seed) => ({
        '24-25': acc['24-25'] + (parseFloat(seed['24-25']) || 0),
        '23-24': acc['23-24'] + (parseFloat(seed['23-24']) || 0),
        '22-23': acc['22-23'] + (parseFloat(seed['22-23']) || 0),
      }),
      { '24-25': 0, '23-24': 0, '22-23': 0 }
    );
    setSeedMoneysTotals(seedMoneyTotal);

    // Incubation Centres Total
    const incubationTotal = incubationCentres.reduce(
      (acc, inc) => ({
        '24-25': acc['24-25'] + (parseInt(inc['24-25']) || 0),
        '23-24': acc['23-24'] + (parseInt(inc['23-24']) || 0),
        '22-23': acc['22-23'] + (parseInt(inc['22-23']) || 0),
      }),
      { '24-25': 0, '23-24': 0, '22-23': 0 }
    );
    setIncubationCentresTotals(incubationTotal);

    // Patent Percentage
    const published = parseInt(patents.find(p => p.particular === 'No. of patents published')?.['24-25'] || 0);
    const granted = parseInt(patents.find(p => p.particular === 'No. of patents granted')?.['24-25'] || 0);
    const published23_24 = parseInt(patents.find(p => p.particular === 'No. of patents published')?.['23-24'] || 0);
    const granted23_24 = parseInt(patents.find(p => p.particular === 'No. of patents granted')?.['23-24'] || 0);
    const published22_23 = parseInt(patents.find(p => p.particular === 'No. of patents published')?.['22-23'] || 0);
    const granted22_23 = parseInt(patents.find(p => p.particular === 'No. of patents granted')?.['22-23'] || 0);

    setPatentPercentages({
      '24-25': published > 0 ? ((granted / published) * 100).toFixed(2) : 0,
      '23-24': published23_24 > 0 ? ((granted23_24 / published23_24) * 100).toFixed(2) : 0,
      '22-23': published22_23 > 0 ? ((granted22_23 / published22_23) * 100).toFixed(2) : 0,
    });
  }, [
    researchProjects,
    researchGrants,
    consultancies,
    seedMoneys,
    incubationCentres,
    patents,
  ]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('token');
    if (!token) {
      alert('Please log in first');
      return;
    }

    if (!sectionEDriveLink.trim()) {
      alert('Please provide a valid Section E Drive Link.');
      return;
    }

    const payload = {
      journals: journals.map(({ id, journal, ...years }) => ({ sci: years['24-25'], scieWos: years['23-24'], scopus: years['22-23'], year: '24-25' })),
      conferences: conferences.map((conf) => ({ scopus: conf['24-25'], year: '24-25' })),
      patents: patents.map(({ id, particular, ...years }) => ({
        published: particular.includes('published') ? years['24-25'] : null,
        granted: particular.includes('granted') ? years['24-25'] : null,
        commercialized: particular.includes('commercialized') ? years['24-25'] : null,
        year: '24-25',
      })),
      researchProjects: researchProjects.map((proj) => ({ particular: proj.particular, amount: proj['24-25'], year: '24-25' })),
      researchGrants: researchGrants.map((grant) => ({ particular: grant.particular, amount: grant['24-25'], year: '24-25' })),
      consultancies: consultancies.map((cons) => ({ particular: cons.particular, amount: cons['24-25'], year: '24-25' })),
      seedMoneys: seedMoneys.map((seed) => ({ particular: seed.particular, amount: seed['24-25'], year: '24-25' })),
      incubationCentres: incubationCentres.map((inc) => ({ count: inc['24-25'], year: '24-25' })),
      sectionEDriveLink,
    };

    try {
      const response = await axios.post(
        'http://localhost:3000/api/submit/section-e',
        payload,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      alert('Section E data submitted successfully');
    } catch (error) {
      console.error('Error submitting Section E:', error.response?.data || error.message);
      alert(`Failed to submit Section E: ${error.response?.data?.error || error.message || 'Unknown error'}`);
    }
  };

  return (
    <div className="page-container">
      <div className="content-wrapper">
        <div className="header-section">
          <h1 className="main-title">Section E: Research</h1>
          <p className="main-description">
            Provide detailed information about research activities, including publications, patents, grants, consultancy, and incubation centers.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="form-container">
          {/* Publication of Journals Card */}
          <div className="card">
            <div className="card-header">
              <h2 className="card-title">Publication of Journals</h2>
              <p className="card-description">Details of journal publications for the last three academic years.</p>
            </div>
            <div className="card-content">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Sl.No</th>
                    <th>Journals</th>
                    <th>24-25</th>
                    <th>23-24</th>
                    <th>22-23</th>
                  </tr>
                </thead>
                <tbody>
                  {journals.map((item) => (
                    <tr key={item.id}>
                      <td>{item.id}</td>
                      <td>{item.journal}</td>
                      <td><input type="number" value={item['24-25']} onChange={(e) => handleInputChange(setJournals, item.id - 1, '24-25', e.target.value)} /></td>
                      <td><input type="number" value={item['23-24']} onChange={(e) => handleInputChange(setJournals, item.id - 1, '23-24', e.target.value)} /></td>
                      <td><input type="number" value={item['22-23']} onChange={(e) => handleInputChange(setJournals, item.id - 1, '22-23', e.target.value)} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Publication of Conference / Book Chapters Card */}
          <div className="card">
            <div className="card-header">
              <h2 className="card-title">Publication of Conference / Book Chapters</h2>
              <p className="card-description">Details of conference and book chapter publications for the last three academic years.</p>
            </div>
            <div className="card-content">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Sl.No</th>
                    <th>Conference / Book Chapters</th>
                    <th>24-25</th>
                    <th>23-24</th>
                    <th>22-23</th>
                  </tr>
                </thead>
                <tbody>
                  {conferences.map((conf, idx) => (
                    <tr key={idx}>
                      <td>{idx + 1}</td>
                      <td>Scopus Indexed</td>
                      <td><input type="number" value={conf['24-25']} onChange={(e) => handleInputChange(setConferences, idx, '24-25', e.target.value)} /></td>
                      <td><input type="number" value={conf['23-24']} onChange={(e) => handleInputChange(setConferences, idx, '23-24', e.target.value)} /></td>
                      <td><input type="number" value={conf['22-23']} onChange={(e) => handleInputChange(setConferences, idx, '22-23', e.target.value)} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Details of Patents Card */}
          <div className="card">
            <div className="card-header">
              <h2 className="card-title">Details of Patents and Its Grant</h2>
              <p className="card-description">Details of patents published, granted, and commercialized for the last three academic years.</p>
            </div>
            <div className="card-content">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Sl.No</th>
                    <th>Particulars</th>
                    <th>24-25</th>
                    <th>23-24</th>
                    <th>22-23</th>
                  </tr>
                </thead>
                <tbody>
                  {patents.map((item) => (
                    <tr key={item.id}>
                      <td>{item.id}</td>
                      <td>{item.particular}</td>
                      <td>
                        <input
                          type={item.particular === 'Percentage' ? 'number' : 'number'}
                          placeholder={item.particular === 'Percentage' ? 'Enter %' : 'Enter count'}
                          value={item.particular === 'Percentage' ? patentPercentages['24-25'] : item['24-25']}
                          onChange={(e) => handleInputChange(setPatents, item.id - 1, '24-25', e.target.value)}
                          disabled={item.particular === 'Percentage'}
                        />
                      </td>
                      <td>
                        <input
                          type={item.particular === 'Percentage' ? 'number' : 'number'}
                          placeholder={item.particular === 'Percentage' ? 'Enter %' : 'Enter count'}
                          value={item.particular === 'Percentage' ? patentPercentages['23-24'] : item['23-24']}
                          onChange={(e) => handleInputChange(setPatents, item.id - 1, '23-24', e.target.value)}
                          disabled={item.particular === 'Percentage'}
                        />
                      </td>
                      <td>
                        <input
                          type={item.particular === 'Percentage' ? 'number' : 'number'}
                          placeholder={item.particular === 'Percentage' ? 'Enter %' : 'Enter count'}
                          value={item.particular === 'Percentage' ? patentPercentages['22-23'] : item['22-23']}
                          onChange={(e) => handleInputChange(setPatents, item.id - 1, '22-23', e.target.value)}
                          disabled={item.particular === 'Percentage'}
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Research Projects Card */}
          <div className="card">
            <div className="card-header">
              <h2 className="card-title">Details of Research Projects (Government Only)</h2>
              <p className="card-description">Details of government-funded research projects. Private grants can be included in consultancy.</p>
            </div>
            <div className="card-content">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Sl.No</th>
                    <th>Particulars</th>
                    <th>24-25 (Rs.)</th>
                    <th>23-24 (Rs.)</th>
                    <th>22-23 (Rs.)</th>
                  </tr>
                </thead>
                <tbody>
                  {researchProjects.map((proj, idx) => (
                    <tr key={idx}>
                      <td>{idx + 1}</td>
                      <td><input type="text" value={proj.particular} onChange={(e) => handleInputChange(setResearchProjects, idx, 'particular', e.target.value)} /></td>
                      <td><input type="number" value={proj['24-25']} onChange={(e) => handleInputChange(setResearchProjects, idx, '24-25', e.target.value)} /></td>
                      <td><input type="number" value={proj['23-24']} onChange={(e) => handleInputChange(setResearchProjects, idx, '23-24', e.target.value)} /></td>
                      <td><input type="number" value={proj['22-23']} onChange={(e) => handleInputChange(setResearchProjects, idx, '22-23', e.target.value)} /></td>
                    </tr>
                  ))}
                  <tr>
                    <td colSpan="2"><strong>Total</strong></td>
                    <td><input type="number" value={researchProjectsTotals['24-25']} disabled /></td>
                    <td><input type="number" value={researchProjectsTotals['23-24']} disabled /></td>
                    <td><input type="number" value={researchProjectsTotals['22-23']} disabled /></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Research Grants Card */}
          <div className="card">
            <div className="card-header">
              <h2 className="card-title">Details of Research Grants (Government Only)</h2>
              <p className="card-description">Details of government-funded grants for FDP/STTP and others.</p>
            </div>
            <div className="card-content">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Sl.No</th>
                    <th>Particulars</th>
                    <th>24-25 (Rs.)</th>
                    <th>23-24 (Rs.)</th>
                    <th>22-23 (Rs.)</th>
                  </tr>
                </thead>
                <tbody>
                  {researchGrants.map((grant, idx) => (
                    <tr key={idx}>
                      <td>{idx + 1}</td>
                      <td><input type="text" value={grant.particular} onChange={(e) => handleInputChange(setResearchGrants, idx, 'particular', e.target.value)} /></td>
                      <td><input type="number" value={grant['24-25']} onChange={(e) => handleInputChange(setResearchGrants, idx, '24-25', e.target.value)} /></td>
                      <td><input type="number" value={grant['23-24']} onChange={(e) => handleInputChange(setResearchGrants, idx, '23-24', e.target.value)} /></td>
                      <td><input type="number" value={grant['22-23']} onChange={(e) => handleInputChange(setResearchGrants, idx, '22-23', e.target.value)} /></td>
                    </tr>
                  ))}
                  <tr>
                    <td colSpan="2"><strong>Total</strong></td>
                    <td><input type="number" value={researchGrantsTotals['24-25']} disabled /></td>
                    <td><input type="number" value={researchGrantsTotals['23-24']} disabled /></td>
                    <td><input type="number" value={researchGrantsTotals['22-23']} disabled /></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Consultancy Works Card */}
          <div className="card">
            <div className="card-header">
              <h2 className="card-title">Details of Consultancy Works by Faculty / Student</h2>
              <p className="card-description">Details of consultancy works undertaken by faculty and students.</p>
            </div>
            <div className="card-content">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Sl.No</th>
                    <th>Particulars</th>
                    <th>24-25 (Rs.)</th>
                    <th>23-24 (Rs.)</th>
                    <th>22-23 (Rs.)</th>
                  </tr>
                </thead>
                <tbody>
                  {consultancies.map((cons, idx) => (
                    <tr key={idx}>
                      <td>{idx + 1}</td>
                      <td><input type="text" value={cons.particular} onChange={(e) => handleInputChange(setConsultancies, idx, 'particular', e.target.value)} /></td>
                      <td><input type="number" value={cons['24-25']} onChange={(e) => handleInputChange(setConsultancies, idx, '24-25', e.target.value)} /></td>
                      <td><input type="number" value={cons['23-24']} onChange={(e) => handleInputChange(setConsultancies, idx, '23-24', e.target.value)} /></td>
                      <td><input type="number" value={cons['22-23']} onChange={(e) => handleInputChange(setConsultancies, idx, '22-23', e.target.value)} /></td>
                    </tr>
                  ))}
                  <tr>
                    <td colSpan="2"><strong>Total</strong></td>
                    <td><input type="number" value={consultanciesTotals['24-25']} disabled /></td>
                    <td><input type="number" value={consultanciesTotals['23-24']} disabled /></td>
                    <td><input type="number" value={consultanciesTotals['22-23']} disabled /></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Seed Money Card */}
          <div className="card">
            <div className="card-header">
              <h2 className="card-title">Details of Seed Money Received and Utilized by Faculty</h2>
              <p className="card-description">Details of seed money received and utilized by faculty.</p>
            </div>
            <div className="card-content">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Sl.No</th>
                    <th>Particulars</th>
                    <th>24-25 (Rs.)</th>
                    <th>23-24 (Rs.)</th>
                    <th>22-23 (Rs.)</th>
                  </tr>
                </thead>
                <tbody>
                  {seedMoneys.map((seed, idx) => (
                    <tr key={idx}>
                      <td>{idx + 1}</td>
                      <td><input type="text" value={seed.particular} onChange={(e) => handleInputChange(setSeedMoneys, idx, 'particular', e.target.value)} /></td>
                      <td><input type="number" value={seed['24-25']} onChange={(e) => handleInputChange(setSeedMoneys, idx, '24-25', e.target.value)} /></td>
                      <td><input type="number" value={seed['23-24']} onChange={(e) => handleInputChange(setSeedMoneys, idx, '23-24', e.target.value)} /></td>
                      <td><input type="number" value={seed['22-23']} onChange={(e) => handleInputChange(setSeedMoneys, idx, '22-23', e.target.value)} /></td>
                    </tr>
                  ))}
                  <tr>
                    <td colSpan="2"><strong>Total</strong></td>
                    <td><input type="number" value={seedMoneysTotals['24-25']} disabled /></td>
                    <td><input type="number" value={seedMoneysTotals['23-24']} disabled /></td>
                    <td><input type="number" value={seedMoneysTotals['22-23']} disabled /></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Incubation Centres Card */}
          <div className="card">
            <div className="card-header">
              <h2 className="card-title">Details of Incubation Centres</h2>
              <p className="card-description">Details of incubation centers registered with MSME/DPIIT.</p>
            </div>
            <div className="card-content">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Particulars</th>
                    <th>24-25</th>
                    <th>23-24</th>
                    <th>22-23</th>
                  </tr>
                </thead>
                <tbody>
                  {incubationCentres.map((inc, idx) => (
                    <tr key={idx}>
                      <td>No. of Centres</td>
                      <td><input type="number" value={inc['24-25']} onChange={(e) => handleInputChange(setIncubationCentres, idx, '24-25', e.target.value)} /></td>
                      <td><input type="number" value={inc['23-24']} onChange={(e) => handleInputChange(setIncubationCentres, idx, '23-24', e.target.value)} /></td>
                      <td><input type="number" value={inc['22-23']} onChange={(e) => handleInputChange(setIncubationCentres, idx, '22-23', e.target.value)} /></td>
                    </tr>
                  ))}
                  <tr>
                    <td><strong>Total</strong></td>
                    <td><input type="number" value={incubationCentresTotals['24-25']} disabled /></td>
                    <td><input type="number" value={incubationCentresTotals['23-24']} disabled /></td>
                    <td><input type="number" value={incubationCentresTotals['22-23']} disabled /></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Section E Drive Link */}
          <div className="card">
            <div className="card-header">
              <h2 className="card-title">Verification Drive Link</h2>
              <p className="card-description">Provide a Google Drive link for verification of all Section E data.</p>
            </div>
            <div className="card-content">
              <div className="form-group">
                <label>Section E Drive Link</label>
                <input
                  type="text"
                  placeholder="Enter Google Drive link"
                  value={sectionEDriveLink}
                  onChange={(e) => setSectionEDriveLink(e.target.value)}
                />
              </div>
            </div>
          </div>

          <div className="submit-section">
            <button type="submit" className="submit-button">Submit Section E</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SectionE;