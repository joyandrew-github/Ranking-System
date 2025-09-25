
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './SectionB.css';

const SectionB = () => {
  const [years, setYears] = useState({ p: '2025-2026', p1: '2024-2025', p2: '2023-2024' });
  const [gender, setGender] = useState({ male: { p: '', p1: '', p2: '' }, female: { p: '', p1: '', p2: '' }, transgender: { p: '', p1: '', p2: '' } });
  const [diversity, setDiversity] = useState({ interstate: { p: '', p1: '', p2: '' }, intrastate: { p: '', p1: '', p2: '' }, overseas: { p: '', p1: '', p2: '' } });
  const [examRows, setExamRows] = useState([{ departmentName: '', examName: '', highestRank: '', lowestRank: '' }]);
  const [finance, setFinance] = useState({ avgTuitionFees: '', otherFees: '', hostelFees: '', totalExpensesSalary: '', totalExpensesLabs: '', perStudentExpenditure: '' });
  const [sectionBDriveLink, setSectionBDriveLink] = useState('');

  // Fetch years from backend
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) return;
    axios.get('http://localhost:3000/api/config/years', { headers: { Authorization: `Bearer ${token}` } })
      .then(res => {
        setYears({ p: res.data.p, p1: res.data.pMinus1, p2: res.data.pMinus2 });
      })
      .catch(err => {
        console.error('Failed to fetch years:', err.response?.data || err.message);
        alert('Failed to fetch academic years. Using default years.');
      });
  }, []);

  // Helper to calculate totals for gender
  const getGenderTotal = (yearKey) => {
    return Number(gender.male[yearKey] || 0) + Number(gender.female[yearKey] || 0) + Number(gender.transgender[yearKey] || 0);
  };

  // Helper to calculate totals for diversity
  const getDiversityTotal = (yearKey) => {
    return Number(diversity.interstate[yearKey] || 0) + Number(diversity.intrastate[yearKey] || 0) + Number(diversity.overseas[yearKey] || 0);
  };

  // Add row for exam
  const addExamRow = () => {
    setExamRows([...examRows, { departmentName: '', examName: '', highestRank: '', lowestRank: '' }]);
  };

  // Remove row for exam
  const removeExamRow = (index) => {
    if (examRows.length > 1) {
      setExamRows(examRows.filter((_, i) => i !== index));
    }
  };

  // Convert year format (e.g., "25-26" to "2025-2026")
  const formatYear = (year) => {
    if (year.includes('-') && year.length === 5) {
      const [start, end] = year.split('-');
      return `20${start}-20${end}`;
    }
    return year;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('token');
    console.log('Token:', token);
    if (!token) {
      alert('Please log in first');
      return;
    }

    // Validate sectionBDriveLink
    if (!sectionBDriveLink.trim()) {
      alert('Please provide a valid Section B Drive Link.');
      return;
    }

    // Prepare and validate genderInfos
    const genderInfos = ['p', 'p1', 'p2'].map((k) => {
      const year = formatYear(k === 'p' ? years.p : k === 'p1' ? years.p1 : years.p2);
      const male = Number(gender.male[k] || 0);
      const female = Number(gender.female[k] || 0);
      const transgender = gender.transgender[k] ? Number(gender.transgender[k]) : null;
      if (isNaN(male) || isNaN(female) || (transgender !== null && isNaN(transgender))) {
        alert(`Invalid gender data for year ${year}`);
        return null;
      }
      if (male === 0 && female === 0 && (!transgender || transgender === 0)) {
        return null; // Skip empty years
      }
      return { year, male, female, transgender };
    }).filter(Boolean);

    // Prepare and validate diversityInfos
    const diversityInfos = ['p', 'p1', 'p2'].map((k) => {
      const year = formatYear(k === 'p' ? years.p : k === 'p1' ? years.p1 : years.p2);
      const interstate = Number(diversity.interstate[k] || 0);
      const intrastate = Number(diversity.intrastate[k] || 0);
      const overseas = Number(diversity.overseas[k] || 0);
      if (isNaN(interstate) || isNaN(intrastate) || isNaN(overseas)) {
        alert(`Invalid diversity data for year ${year}`);
        return null;
      }
      if (interstate === 0 && intrastate === 0 && overseas === 0) {
        return null; // Skip empty years
      }
      return { year, interstate, intrastate, overseas };
    }).filter(Boolean);

    // Prepare and validate examScores
    const examScores = examRows
      .filter(r => r.departmentName.trim() && r.examName.trim())
      .map(r => {
        const highestRank = Number(r.highestRank || 0);
        const lowestRank = Number(r.lowestRank || 0);
        if (isNaN(highestRank) || isNaN(lowestRank)) {
          alert(`Invalid rank data for exam ${r.examName}`);
          return null;
        }
        if (highestRank === 0 && lowestRank === 0) {
          alert(`Ranks cannot both be zero for exam ${r.examName}`);
          return null;
        }
        return {
          departmentName: r.departmentName.trim(),
          examName: r.examName.trim(),
          highestRank,
          lowestRank,
          year: formatYear(years.p), // Include year for latest AY
        };
      }).filter(Boolean);

    // Prepare and validate financeInfos
    const avgTuitionFees = Number(finance.avgTuitionFees || 0);
    const otherFees = Number(finance.otherFees || 0);
    const hostelFees = Number(finance.hostelFees || 0);
    const totalExpensesSalary = Number(finance.totalExpensesSalary || 0);
    const totalExpensesLabs = Number(finance.totalExpensesLabs || 0);
    const perStudentExpenditure = Number(finance.perStudentExpenditure || 0);

    if (isNaN(avgTuitionFees) || isNaN(otherFees) || isNaN(hostelFees) ||
        isNaN(totalExpensesSalary) || isNaN(totalExpensesLabs) || isNaN(perStudentExpenditure)) {
      alert('Invalid financial data');
      return;
    }

    if (avgTuitionFees === 0 && otherFees === 0 && hostelFees === 0 &&
        totalExpensesSalary === 0 && totalExpensesLabs === 0 && perStudentExpenditure === 0) {
      alert('At least one financial field must be provided.');
      return;
    }

    const financeInfos = [{
      year: formatYear(years.p),
      avgTuitionFees,
      otherFees,
      hostelFees,
      totalExpensesSalary,
      totalExpensesLabs,
      perStudentExpenditure,
    }];

    // Validate required data
    if (genderInfos.length === 0) {
      alert('Please provide gender data for at least one year.');
      return;
    }
    if (diversityInfos.length === 0) {
      alert('Please provide diversity data for at least one year.');
      return;
    }
    if (examScores.length === 0) {
      alert('Please provide at least one valid exam row.');
      return;
    }

    // Prepare payload
    const payload = { genderInfos, diversityInfos, examScores, financeInfos, sectionBDriveLink };
    console.log('Submitting payload:', JSON.stringify(payload, null, 2));

    try {
      const response = await axios.post(
        'http://localhost:3000/api/submit/section-b',
        payload,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      console.log('Submit response:', response.data);
      alert('Section B data submitted successfully');
    } catch (error) {
      console.error('Error submitting Section B:', error.response?.data || error.message);
      alert(`Failed to submit Section B: ${error.response?.data?.message || error.message || 'Unknown error'}`);
    }
  };

  return (
    <div className="page-container">
      <div className="content-wrapper">
        <div className="header-section">
          <h1 className="main-title">Section B: Gender Information, Diversity, and Finance</h1>
          <p className="main-description">
            Provide details on student admissions, diversity, exam scores, and financial information for the specified academic years.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="form-container">
          {/* Gender Information Card */}
          <div className="card">
            <div className="card-header">
              <h2 className="card-title">Gender Information</h2>
              <p className="card-description">Number of students admitted (includes government, management, and others).</p>
            </div>
            <div className="card-content">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Gender</th>
                    <th>{years.p}</th>
                    <th>{years.p1}</th>
                    <th>{years.p2}</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Male</td>
                    <td><input type="number" min="0" placeholder="Enter count" value={gender.male.p} onChange={e => setGender(s => ({ ...s, male: { ...s.male, p: e.target.value } }))} /></td>
                    <td><input type="number" min="0" placeholder="Enter count" value={gender.male.p1} onChange={e => setGender(s => ({ ...s, male: { ...s.male, p1: e.target.value } }))} /></td>
                    <td><input type="number" min="0" placeholder="Enter count" value={gender.male.p2} onChange={e => setGender(s => ({ ...s, male: { ...s.male, p2: e.target.value } }))} /></td>
                  </tr>
                  <tr>
                    <td>Female</td>
                    <td><input type="number" min="0" placeholder="Enter count" value={gender.female.p} onChange={e => setGender(s => ({ ...s, female: { ...s.female, p: e.target.value } }))} /></td>
                    <td><input type="number" min="0" placeholder="Enter count" value={gender.female.p1} onChange={e => setGender(s => ({ ...s, female: { ...s.female, p1: e.target.value } }))} /></td>
                    <td><input type="number" min="0" placeholder="Enter count" value={gender.female.p2} onChange={e => setGender(s => ({ ...s, female: { ...s.female, p2: e.target.value } }))} /></td>
                  </tr>
                  <tr>
                    <td>Transgender</td>
                    <td><input type="number" min="0" placeholder="Enter count" value={gender.transgender.p} onChange={e => setGender(s => ({ ...s, transgender: { ...s.transgender, p: e.target.value } }))} /></td>
                    <td><input type="number" min="0" placeholder="Enter count" value={gender.transgender.p1} onChange={e => setGender(s => ({ ...s, transgender: { ...s.transgender, p1: e.target.value } }))} /></td>
                    <td><input type="number" min="0" placeholder="Enter count" value={gender.transgender.p2} onChange={e => setGender(s => ({ ...s, transgender: { ...s.transgender, p2: e.target.value } }))} /></td>
                  </tr>
                  <tr>
                    <td><strong>Total</strong></td>
                    <td><input type="number" value={getGenderTotal('p')} disabled /></td>
                    <td><input type="number" value={getGenderTotal('p1')} disabled /></td>
                    <td><input type="number" value={getGenderTotal('p2')} disabled /></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Diversity Information Card */}
          <div className="card">
            <div className="card-header">
              <h2 className="card-title">Diversity Information</h2>
              <p className="card-description">Number of students admitted from the above table, categorized by location.</p>
              <p className="card-description"><em>Note: The student count is only admitted count in the Academic Year (AY); not enrolled in the AY.</em></p>
            </div>
            <div className="card-content">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Category</th>
                    <th>{years.p}</th>
                    <th>{years.p1}</th>
                    <th>{years.p2}</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Inter state</td>
                    <td><input type="number" min="0" placeholder="Enter count" value={diversity.interstate.p} onChange={e => setDiversity(s => ({ ...s, interstate: { ...s.interstate, p: e.target.value } }))} /></td>
                    <td><input type="number" min="0" placeholder="Enter count" value={diversity.interstate.p1} onChange={e => setDiversity(s => ({ ...s, interstate: { ...s.interstate, p1: e.target.value } }))} /></td>
                    <td><input type="number" min="0" placeholder="Enter count" value={diversity.interstate.p2} onChange={e => setDiversity(s => ({ ...s, interstate: { ...s.interstate, p2: e.target.value } }))} /></td>
                  </tr>
                  <tr>
                    <td>Intra-state</td>
                    <td><input type="number" min="0" placeholder="Enter count" value={diversity.intrastate.p} onChange={e => setDiversity(s => ({ ...s, intrastate: { ...s.intrastate, p: e.target.value } }))} /></td>
                    <td><input type="number" min="0" placeholder="Enter count" value={diversity.intrastate.p1} onChange={e => setDiversity(s => ({ ...s, intrastate: { ...s.intrastate, p1: e.target.value } }))} /></td>
                    <td><input type="number" min="0" placeholder="Enter count" value={diversity.intrastate.p2} onChange={e => setDiversity(s => ({ ...s, intrastate: { ...s.intrastate, p2: e.target.value } }))} /></td>
                  </tr>
                  <tr>
                    <td>Overseas</td>
                    <td><input type="number" min="0" placeholder="Enter count" value={diversity.overseas.p} onChange={e => setDiversity(s => ({ ...s, overseas: { ...s.overseas, p: e.target.value } }))} /></td>
                    <td><input type="number" min="0" placeholder="Enter count" value={diversity.overseas.p1} onChange={e => setDiversity(s => ({ ...s, overseas: { ...s.overseas, p1: e.target.value } }))} /></td>
                    <td><input type="number" min="0" placeholder="Enter count" value={diversity.overseas.p2} onChange={e => setDiversity(s => ({ ...s, overseas: { ...s.overseas, p2: e.target.value } }))} /></td>
                  </tr>
                  <tr>
                    <td><strong>Total</strong></td>
                    <td><input type="number" value={getDiversityTotal('p')} disabled /></td>
                    <td><input type="number" value={getDiversityTotal('p1')} disabled /></td>
                    <td><input type="number" value={getDiversityTotal('p2')} disabled /></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Exam Scores and Rank Details Card */}
          <div className="card">
            <div className="card-header">
              <h2 className="card-title">Exam Scores and Rank Details</h2>
              <p className="card-description">Details for the latest admitted Academic Year ({years.p}).</p>
            </div>
            <div className="card-content">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Sl.No</th>
                    <th>Name of the Department</th>
                    <th>Name of the Exam (JEE/State level)</th>
                    <th>Highest Rank</th>
                    <th>Lowest Rank</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {examRows.map((row, idx) => (
                    <tr key={idx}>
                      <td>{idx + 1}</td>
                      <td><input type="text" placeholder="Enter department" value={row.departmentName} onChange={e => setExamRows(rs => rs.map((r,i) => i===idx?{...r, departmentName: e.target.value}:r))} /></td>
                      <td><input type="text" placeholder="Enter exam name" value={row.examName} onChange={e => setExamRows(rs => rs.map((r,i) => i===idx?{...r, examName: e.target.value}:r))} /></td>
                      <td><input type="number" min="0" placeholder="Enter rank" value={row.highestRank} onChange={e => setExamRows(rs => rs.map((r,i) => i===idx?{...r, highestRank: e.target.value}:r))} /></td>
                      <td><input type="number" min="0" placeholder="Enter rank" value={row.lowestRank} onChange={e => setExamRows(rs => rs.map((r,i) => i===idx?{...r, lowestRank: e.target.value}:r))} /></td>
                      <td><button type="button" onClick={() => removeExamRow(idx)} disabled={examRows.length === 1}>Remove</button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <button type="button" onClick={addExamRow}>Add Row</button>
              <p className="card-description"><em>Note: Add more rows if required. Only filled rows will be submitted.</em></p>
            </div>
          </div>

          {/* Financial Details Card */}
          <div className="card">
            <div className="card-header">
              <h2 className="card-title">Financial Details for {years.p}</h2>
              <p className="card-description">Provide financial details for the latest academic year.</p>
            </div>
            <div className="card-content">
              <div className="form-group">
                <label>Average tuition fees collected from the student per year</label>
                <input type="number" min="0" placeholder="Enter amount" value={finance.avgTuitionFees} onChange={e => setFinance(s => ({ ...s, avgTuitionFees: e.target.value }))} />
              </div>
              <div className="form-group">
                <label>Other fees collected per year</label>
                <input type="number" min="0" placeholder="Enter amount" value={finance.otherFees} onChange={e => setFinance(s => ({ ...s, otherFees: e.target.value }))} />
              </div>
              <div className="form-group">
                <label>Hostel fees per year</label>
                <input type="number" min="0" placeholder="Enter amount" value={finance.hostelFees} onChange={e => setFinance(s => ({ ...s, hostelFees: e.target.value }))} />
              </div>
              <div className="form-group">
                <label>Total expenses (salary/remuneration) for teaching, non-teaching, staff salary</label>
                <input type="number" min="0" placeholder="Enter amount" value={finance.totalExpensesSalary} onChange={e => setFinance(s => ({ ...s, totalExpensesSalary: e.target.value }))} />
              </div>
              <div className="form-group">
                <label>Total expenses on labs (all laboratories)</label>
                <input type="number" min="0" placeholder="Enter amount" value={finance.totalExpensesLabs} onChange={e => setFinance(s => ({ ...s, totalExpensesLabs: e.target.value }))} />
              </div>
              <div className="form-group">
                <label>Per student expenditure</label>
                <input type="number" min="0" placeholder="Enter amount" value={finance.perStudentExpenditure} onChange={e => setFinance(s => ({ ...s, perStudentExpenditure: e.target.value }))} />
              </div>
            </div>
          </div>

          {/* Section B Drive Link */}
          <div className="card">
            <div className="card-header">
              <h2 className="card-title">Verification Drive Link</h2>
              <p className="card-description">Provide a Google Drive link for verification of all Section B data.</p>
            </div>
            <div className="card-content">
              <div className="form-group">
                <label>Section B Drive Link</label>
                <input
                  type="text"
                  placeholder="Enter Google Drive link"
                  value={sectionBDriveLink}
                  onChange={e => setSectionBDriveLink(e.target.value)}
                />
              </div>
            </div>
          </div>

          <div className="submit-section">
            <button className="submit-button" type="submit">Submit Section B</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SectionB;
