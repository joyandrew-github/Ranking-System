
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './SectionC.css';

const SectionC = () => {
  const [years, setYears] = useState({ p: '2025-2026', p1: '2024-2025', p2: '2023-2024' });
  const [admissions, setAdmissions] = useState([
    { departmentName: '', p: { intake: '', filled: '' }, p1: { intake: '', filled: '' }, p2: { intake: '', filled: '' } },
  ]);
  const [facultyDetails, setFacultyDetails] = useState([
    { departmentName: '', intakeDetails: '', p: { professors: '', associateProfessors: '', assistantProfessors: '' }, p1: { professors: '', associateProfessors: '', assistantProfessors: '' }, p2: { professors: '', associateProfessors: '', assistantProfessors: '' } },
  ]);
  const [phdInfos, setPhdInfos] = useState({
    p: { totalFaculties: '', phdHolders: '' },
    p1: { totalFaculties: '', phdHolders: '' },
    p2: { totalFaculties: '', phdHolders: '' },
  });
  const [academicDetails, setAcademicDetails] = useState({
    averageTeachingExperience: '',
    noOfCreditsEarned: '',
    noOfContactHours: '',
    noOfFacultyBelowThreshold: '',
    implementingNEP: false,
    implementingMEME: false,
    interCollegeCompetitions: '',
    intraCollegeCompetitions: '',
    noOfClubs: '',
    mentorMenteeSystem: '',
    studentCounsellor: false,
    noOfProgramsConducted: '',
    foreignLanguageTraining: false,
    foreignLanguageLink: '',
  });
  const [placements, setPlacements] = useState([
    { departmentName: '', p: { placements: '', higherEducation: '', entrepreneurship: '' }, p1: { placements: '', higherEducation: '', entrepreneurship: '' }, p2: { placements: '', higherEducation: '', entrepreneurship: '' } },
  ]);
  const [studentCounts, setStudentCounts] = useState([
    { departmentName: '', p: { totalStudents: '', x: '' }, p1: { totalStudents: '', x: '' }, p2: { totalStudents: '', x: '' } },
  ]);
  const [placementSalaries, setPlacementSalaries] = useState({
    p: { highest: '', lowest: '', median: '', mean: '' },
    p1: { highest: '', lowest: '', median: '', mean: '' },
    p2: { highest: '', lowest: '', median: '', mean: '' },
  });
  const [studentContacts, setStudentContacts] = useState([{ nameAndDept: '', email: '' }]);
  const [activeMoUs, setActiveMoUs] = useState({ p: '', p1: '', p2: '' });
  const [moUForeignUniversities, setMoUForeignUniversities] = useState([{ universityName: '', country: '', validUpto: '' }]);
  const [sectionCDriveLink, setSectionCDriveLink] = useState('');

  // Fetch years from backend
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      alert('Please log in to fetch academic years');
      return;
    }
    axios
      .get('http://localhost:3000/api/config/years', {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => {
        setYears({ p: res.data.p, p1: res.data.pMinus1, p2: res.data.pMinus2 });
      })
      .catch((err) => {
        console.error('Failed to fetch years:', err.response?.data || err.message);
        alert('Failed to fetch academic years. Using default years.');
      });
  }, []);

  // Format year (e.g., "25-26" to "2025-2026")
  const formatYear = (year) => {
    if (year.includes('-') && year.length === 5) {
      const [start, end] = year.split('-');
      return `20${start}-20${end}`;
    }
    return year;
  };

  // Calculate percentage for admissions
  const getAdmissionPercentage = (intake, filled) => {
    const intakeNum = Number(intake || 0);
    const filledNum = Number(filled || 0);
    return intakeNum ? ((filledNum / intakeNum) * 100).toFixed(2) : '0';
  };

  // Calculate total for faculty
  const getFacultyTotal = (yearKey, field) => {
    return facultyDetails.reduce((sum, f) => sum + Number(f[yearKey][field] || 0), 0);
  };

  // Calculate Ph.D. percentage
  const getPhdPercentage = (yearKey) => {
    const total = Number(phdInfos[yearKey].totalFaculties || 0);
    const holders = Number(phdInfos[yearKey].phdHolders || 0);
    return total ? ((holders / total) * 100).toFixed(2) : '0';
  };

  // Calculate placement total
  const getPlacementTotal = (row, yearKey) => {
    return (
      Number(row[yearKey].placements || 0) +
      Number(row[yearKey].higherEducation || 0) +
      Number(row[yearKey].entrepreneurship || 0)
    );
  };

  // Calculate student count percentage
  const getStudentCountPercentage = (row, yearKey) => {
    const total = Number(row[yearKey].totalStudents || 0);
    const x = Number(row[yearKey].x || 0);
    return total ? ((x / total) * 100).toFixed(2) : '0';
  };

  // Add rows for dynamic tables
  const addRow = (setter, defaultRow) => {
    setter((prev) => [...prev, defaultRow]);
  };

  // Remove rows for dynamic tables
  const removeRow = (setter, index, minRows = 1) => {
    setter((prev) => (prev.length > minRows ? prev.filter((_, i) => i !== index) : prev));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('token');
    console.log('Token:', token);
    if (!token) {
      alert('Please log in first');
      return;
    }

    // Validate sectionCDriveLink
    if (!sectionCDriveLink.trim()) {
      alert('Please provide a valid Section C Drive Link.');
      return;
    }

    // Prepare admissions
    const admissionData = admissions
      .filter((a) => a.departmentName.trim())
      .flatMap((a) =>
        ['p', 'p1', 'p2'].map((k) => {
          const year = formatYear(k === 'p' ? years.p : k === 'p1' ? years.p1 : years.p2);
          const intake = Number(a[k].intake || 0);
          const filled = Number(a[k].filled || 0);
          if (intake === 0 && filled === 0) return null;
          if (isNaN(intake) || isNaN(filled) || intake < 0 || filled < 0) {
            alert(`Invalid admission data for ${a.departmentName} in ${year}`);
            return null;
          }
          return { departmentName: a.departmentName.trim(), year, intake, filled };
        })
      )
      .filter(Boolean);

    // Prepare facultyDetails
    const facultyData = facultyDetails
      .filter((f) => f.departmentName.trim())
      .flatMap((f) =>
        ['p', 'p1', 'p2'].map((k) => {
          const year = formatYear(k === 'p' ? years.p : k === 'p1' ? years.p1 : years.p2);
          const professors = Number(f[k].professors || 0);
          const associateProfessors = Number(f[k].associateProfessors || 0);
          const assistantProfessors = Number(f[k].assistantProfessors || 0);
          if (professors === 0 && associateProfessors === 0 && assistantProfessors === 0) return null;
          if (isNaN(professors) || isNaN(associateProfessors) || isNaN(assistantProfessors) || professors < 0 || associateProfessors < 0 || assistantProfessors < 0) {
            alert(`Invalid faculty data for ${f.departmentName} in ${year}`);
            return null;
          }
          return {
            departmentName: f.departmentName.trim(),
            intakeDetails: f.intakeDetails.trim() || null,
            year,
            professors,
            associateProfessors,
            assistantProfessors,
          };
        })
      )
      .filter(Boolean);

    // Prepare phdInfos
    const phdData = ['p', 'p1', 'p2'].map((k) => {
      const year = formatYear(k === 'p' ? years.p : k === 'p1' ? years.p1 : years.p2);
      const totalFaculties = Number(phdInfos[k].totalFaculties || 0);
      const phdHolders = Number(phdInfos[k].phdHolders || 0);
      if (totalFaculties === 0 && phdHolders === 0) return null;
      if (isNaN(totalFaculties) || isNaN(phdHolders) || totalFaculties < 0 || phdHolders < 0) {
        alert(`Invalid Ph.D. data for ${year}`);
        return null;
      }
      return { year, totalFaculties, phdHolders };
    }).filter(Boolean);

    // Prepare academicDetails
    const academicData = {
      averageTeachingExperience: academicDetails.averageTeachingExperience ? parseFloat(academicDetails.averageTeachingExperience) : null,
      noOfCreditsEarned: academicDetails.noOfCreditsEarned ? parseInt(academicDetails.noOfCreditsEarned) : null,
      noOfContactHours: academicDetails.noOfContactHours ? parseInt(academicDetails.noOfContactHours) : null,
      noOfFacultyBelowThreshold: academicDetails.noOfFacultyBelowThreshold ? parseInt(academicDetails.noOfFacultyBelowThreshold) : null,
      implementingNEP: academicDetails.implementingNEP,
      implementingMEME: academicDetails.implementingMEME,
      interCollegeCompetitions: academicDetails.interCollegeCompetitions ? parseInt(academicDetails.interCollegeCompetitions) : null,
      intraCollegeCompetitions: academicDetails.intraCollegeCompetitions ? parseInt(academicDetails.intraCollegeCompetitions) : null,
      noOfClubs: academicDetails.noOfClubs ? parseInt(academicDetails.noOfClubs) : null,
      mentorMenteeSystem: academicDetails.mentorMenteeSystem || null,
      studentCounsellor: academicDetails.studentCounsellor,
      noOfProgramsConducted: academicDetails.noOfProgramsConducted ? parseInt(academicDetails.noOfProgramsConducted) : null,
      foreignLanguageTraining: academicDetails.foreignLanguageTraining,
      foreignLanguageLink: academicDetails.foreignLanguageLink || null,
    };

    // Prepare placements
    const placementData = placements
      .filter((p) => p.departmentName.trim())
      .flatMap((p) =>
        ['p', 'p1', 'p2'].map((k) => {
          const year = formatYear(k === 'p' ? years.p : k === 'p1' ? years.p1 : years.p2);
          const placements = Number(p[k].placements || 0);
          const higherEducation = Number(p[k].higherEducation || 0);
          const entrepreneurship = Number(p[k].entrepreneurship || 0);
          if (placements === 0 && higherEducation === 0 && entrepreneurship === 0) return null;
          if (isNaN(placements) || isNaN(higherEducation) || isNaN(entrepreneurship) || placements < 0 || higherEducation < 0 || entrepreneurship < 0) {
            alert(`Invalid placement data for ${p.departmentName} in ${year}`);
            return null;
          }
          return { departmentName: p.departmentName.trim(), year, placements, higherEducation, entrepreneurship };
        })
      )
      .filter(Boolean);

    // Prepare studentCounts
    const studentCountData = studentCounts
      .filter((s) => s.departmentName.trim())
      .flatMap((s) =>
        ['p', 'p1', 'p2'].map((k) => {
          const year = formatYear(k === 'p' ? years.p : k === 'p1' ? years.p1 : years.p2);
          const totalStudents = Number(s[k].totalStudents || 0);
          const x = Number(s[k].x || 0);
          if (totalStudents === 0 && x === 0) return null;
          if (isNaN(totalStudents) || isNaN(x) || totalStudents < 0 || x < 0) {
            alert(`Invalid student count data for ${s.departmentName} in ${year}`);
            return null;
          }
          return { departmentName: s.departmentName.trim(), year, totalStudents, x };
        })
      )
      .filter(Boolean);

    // Prepare placementSalaries
    const salaryData = ['p', 'p1', 'p2'].map((k) => {
      const year = formatYear(k === 'p' ? years.p : k === 'p1' ? years.p1 : years.p2);
      const highest = Number(placementSalaries[k].highest || 0);
      const lowest = Number(placementSalaries[k].lowest || 0);
      const median = Number(placementSalaries[k].median || 0);
      const mean = Number(placementSalaries[k].mean || 0);
      if (highest === 0 && lowest === 0 && median === 0 && mean === 0) return null;
      if (isNaN(highest) || isNaN(lowest) || isNaN(median) || isNaN(mean) || highest < 0 || lowest < 0 || median < 0 || mean < 0) {
        alert(`Invalid salary data for ${year}`);
        return null;
      }
      return { year, highest, lowest, median, mean };
    }).filter(Boolean);

    // Prepare studentContacts
    const contactData = studentContacts
      .filter((s) => s.nameAndDept.trim() && s.email.trim())
      .map((s) => {
        if (!s.email.includes('@') || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s.email)) {
          alert(`Invalid email for ${s.nameAndDept}`);
          return null;
        }
        return { nameAndDept: s.nameAndDept.trim(), email: s.email.trim() };
      })
      .filter(Boolean);

    // Prepare activeMoUs
    const moUData = ['p', 'p1', 'p2'].map((k) => {
      const year = formatYear(k === 'p' ? years.p : k === 'p1' ? years.p1 : years.p2);
      const count = Number(activeMoUs[k] || 0);
      if (count === 0) return null;
      if (isNaN(count) || count < 0) {
        alert(`Invalid MoU count for ${year}`);
        return null;
      }
      return { year, count };
    }).filter(Boolean);

    // Prepare moUForeignUniversities
    const foreignMoUData = moUForeignUniversities
      .filter((m) => m.universityName.trim() && m.country.trim())
      .map((m) => {
        const validUpto = m.validUpto ? new Date(m.validUpto) : null;
        if (m.validUpto && isNaN(validUpto)) {
          alert(`Invalid date for ${m.universityName}`);
          return null;
        }
        return {
          universityName: m.universityName.trim(),
          country: m.country.trim(),
          validUpto,
        };
      })
      .filter(Boolean);

    // Validate required data
    if (admissionData.length === 0) {
      alert('Please provide admission data for at least one department.');
      return;
    }
    if (facultyData.length === 0) {
      alert('Please provide faculty data for at least one department.');
      return;
    }
    if (phdData.length === 0) {
      alert('Please provide Ph.D. data for at least one year.');
      return;
    }
    if (placementData.length === 0) {
      alert('Please provide placement data for at least one department.');
      return;
    }
    if (studentCountData.length === 0) {
      alert('Please provide student count data for at least one department.');
      return;
    }

    // Prepare payload
    const payload = {
      admissions: admissionData,
      facultyDetails: facultyData,
      phdInfos: phdData,
      academicDetails: academicData,
      placements: placementData,
      studentCounts: studentCountData,
      placementSalaries: salaryData,
      studentContacts: contactData,
      activeMoUs: moUData,
      moUForeignUniversities: foreignMoUData,
      sectionCDriveLink,
    };
    console.log('Submitting payload:', JSON.stringify(payload, null, 2));

    try {
      const response = await axios.post(
        'http://localhost:3000/api/submit/section-c',
        payload,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      console.log('Submit response:', response.data);
      alert('Section C data submitted successfully');
    } catch (error) {
      console.error('Error submitting Section C:', error.response?.data || error.message);
      alert(`Failed to submit Section C: ${error.response?.data?.error || error.message || 'Unknown error'}`);
    }
  };

  return (
    <div className="page-container">
      <div className="content-wrapper">
        <div className="header-section">
          <h1 className="main-title">Section C: Academics</h1>
          <p className="main-description">
            Provide detailed academic information including specialization, faculty, placements, and institutional details for the specified academic years.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="form-container">
          {/* Specialization Detail Card */}
          <div className="card">
            <div className="card-header">
              <h2 className="card-title">Specialization Detail of Students Admitted</h2>
              <p className="card-description">Details for the latest three Academic Years (First year admitted students).</p>
            </div>
            <div className="card-content">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Sl.No</th>
                    <th>Name of the Department</th>
                    <th>{years.p} Intake</th>
                    <th>{years.p} Filled</th>
                    <th>{years.p} %</th>
                    <th>{years.p1} Intake</th>
                    <th>{years.p1} Filled</th>
                    <th>{years.p1} %</th>
                    <th>{years.p2} Intake</th>
                    <th>{years.p2} Filled</th>
                    <th>{years.p2} %</th>
                  </tr>
                </thead>
                <tbody>
                  {admissions.map((row, idx) => (
                    <tr key={idx}>
                      <td>{idx + 1}</td>
                      <td>
                        <input
                          type="text"
                          placeholder="Enter department"
                          value={row.departmentName}
                          onChange={(e) =>
                            setAdmissions((rs) =>
                              rs.map((r, i) => (i === idx ? { ...r, departmentName: e.target.value } : r))
                            )
                          }
                        />
                      </td>
                      <td>
                        <input
                          type="number"
                          min="0"
                          placeholder="Enter intake"
                          value={row.p.intake}
                          onChange={(e) =>
                            setAdmissions((rs) =>
                              rs.map((r, i) => (i === idx ? { ...r, p: { ...r.p, intake: e.target.value } } : r))
                            )
                          }
                        />
                      </td>
                      <td>
                        <input
                          type="number"
                          min="0"
                          placeholder="Enter filled"
                          value={row.p.filled}
                          onChange={(e) =>
                            setAdmissions((rs) =>
                              rs.map((r, i) => (i === idx ? { ...r, p: { ...r.p, filled: e.target.value } } : r))
                            )
                          }
                        />
                      </td>
                      <td>
                        <input type="number" value={getAdmissionPercentage(row.p.intake, row.p.filled)} disabled />
                      </td>
                      <td>
                        <input
                          type="number"
                          min="0"
                          placeholder="Enter intake"
                          value={row.p1.intake}
                          onChange={(e) =>
                            setAdmissions((rs) =>
                              rs.map((r, i) => (i === idx ? { ...r, p1: { ...r.p1, intake: e.target.value } } : r))
                            )
                          }
                        />
                      </td>
                      <td>
                        <input
                          type="number"
                          min="0"
                          placeholder="Enter filled"
                          value={row.p1.filled}
                          onChange={(e) =>
                            setAdmissions((rs) =>
                              rs.map((r, i) => (i === idx ? { ...r, p1: { ...r.p1, filled: e.target.value } } : r))
                            )
                          }
                        />
                      </td>
                      <td>
                        <input type="number" value={getAdmissionPercentage(row.p1.intake, row.p1.filled)} disabled />
                      </td>
                      <td>
                        <input
                          type="number"
                          min="0"
                          placeholder="Enter intake"
                          value={row.p2.intake}
                          onChange={(e) =>
                            setAdmissions((rs) =>
                              rs.map((r, i) => (i === idx ? { ...r, p2: { ...r.p2, intake: e.target.value } } : r))
                            )
                          }
                        />
                      </td>
                      <td>
                        <input
                          type="number"
                          min="0"
                          placeholder="Enter filled"
                          value={row.p2.filled}
                          onChange={(e) =>
                            setAdmissions((rs) =>
                              rs.map((r, i) => (i === idx ? { ...r, p2: { ...r.p2, filled: e.target.value } } : r))
                            )
                          }
                        />
                      </td>
                      <td>
                        <input type="number" value={getAdmissionPercentage(row.p2.intake, row.p2.filled)} disabled />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <button
                type="button"
                onClick={() =>
                  addRow(setAdmissions, {
                    departmentName: '',
                    p: { intake: '', filled: '' },
                    p1: { intake: '', filled: '' },
                    p2: { intake: '', filled: '' },
                  })
                }
              >
                Add Row
              </button>
              <button
                type="button"
                onClick={() => removeRow(setAdmissions, admissions.length - 1)}
                disabled={admissions.length <= 1}
              >
                Remove Row
              </button>
              <p className="card-description">
                <em>Note: Add more rows if required.</em>
              </p>
            </div>
          </div>

          {/* Faculty Details Card */}
          <div className="card">
            <div className="card-header">
              <h2 className="card-title">Faculty Details (Permanent Faculty Only)</h2>
              <p className="card-description">V = (3 * Prof + 2 * ASP + 1 * AP) / 2.5</p>
              <p className="card-description">
                <em>Note: Professors and Associate Professors should hold Ph.D. with required experience.</em>
              </p>
            </div>
            <div className="card-content">
              <table className="data-table">
                <thead>
                  <tr>
                    <th rowSpan="2">Sl.No</th>
                    <th rowSpan="2">Name of the Department</th>
                    <th rowSpan="2">Details of Intake</th>
                    <th colSpan="3">{years.p}</th>
                    <th colSpan="3">{years.p1}</th>
                    <th colSpan="3">{years.p2}</th>
                  </tr>
                  <tr>
                    <th>Prof</th>
                    <th>ASP</th>
                    <th>AP</th>
                    <th>Prof</th>
                    <th>ASP</th>
                    <th>AP</th>
                    <th>Prof</th>
                    <th>ASP</th>
                    <th>AP</th>
                  </tr>
                </thead>
                <tbody>
                  {facultyDetails.map((row, idx) => (
                    <tr key={idx}>
                      <td>{idx + 1}</td>
                      <td>
                        <input
                          type="text"
                          placeholder="Enter department"
                          value={row.departmentName}
                          onChange={(e) =>
                            setFacultyDetails((rs) =>
                              rs.map((r, i) => (i === idx ? { ...r, departmentName: e.target.value } : r))
                            )
                          }
                        />
                      </td>
                      <td>
                        <input
                          type="text"
                          placeholder="Enter intake details"
                          value={row.intakeDetails}
                          onChange={(e) =>
                            setFacultyDetails((rs) =>
                              rs.map((r, i) => (i === idx ? { ...r, intakeDetails: e.target.value } : r))
                            )
                          }
                        />
                      </td>
                      <td>
                        <input
                          type="number"
                          min="0"
                          placeholder="Enter count"
                          value={row.p.professors}
                          onChange={(e) =>
                            setFacultyDetails((rs) =>
                              rs.map((r, i) =>
                                i === idx ? { ...r, p: { ...r.p, professors: e.target.value } } : r
                              )
                            )
                          }
                        />
                      </td>
                      <td>
                        <input
                          type="number"
                          min="0"
                          placeholder="Enter count"
                          value={row.p.associateProfessors}
                          onChange={(e) =>
                            setFacultyDetails((rs) =>
                              rs.map((r, i) =>
                                i === idx ? { ...r, p: { ...r.p, associateProfessors: e.target.value } } : r
                              )
                            )
                          }
                        />
                      </td>
                      <td>
                        <input
                          type="number"
                          min="0"
                          placeholder="Enter count"
                          value={row.p.assistantProfessors}
                          onChange={(e) =>
                            setFacultyDetails((rs) =>
                              rs.map((r, i) =>
                                i === idx ? { ...r, p: { ...r.p, assistantProfessors: e.target.value } } : r
                              )
                            )
                          }
                        />
                      </td>
                      <td>
                        <input
                          type="number"
                          min="0"
                          placeholder="Enter count"
                          value={row.p1.professors}
                          onChange={(e) =>
                            setFacultyDetails((rs) =>
                              rs.map((r, i) =>
                                i === idx ? { ...r, p1: { ...r.p1, professors: e.target.value } } : r
                              )
                            )
                          }
                        />
                      </td>
                      <td>
                        <input
                          type="number"
                          min="0"
                          placeholder="Enter count"
                          value={row.p1.associateProfessors}
                          onChange={(e) =>
                            setFacultyDetails((rs) =>
                              rs.map((r, i) =>
                                i === idx ? { ...r, p1: { ...r.p1, associateProfessors: e.target.value } } : r
                              )
                            )
                          }
                        />
                      </td>
                      <td>
                        <input
                          type="number"
                          min="0"
                          placeholder="Enter count"
                          value={row.p1.assistantProfessors}
                          onChange={(e) =>
                            setFacultyDetails((rs) =>
                              rs.map((r, i) =>
                                i === idx ? { ...r, p1: { ...r.p1, assistantProfessors: e.target.value } } : r
                              )
                            )
                          }
                        />
                      </td>
                      <td>
                        <input
                          type="number"
                          min="0"
                          placeholder="Enter count"
                          value={row.p2.professors}
                          onChange={(e) =>
                            setFacultyDetails((rs) =>
                              rs.map((r, i) =>
                                i === idx ? { ...r, p2: { ...r.p2, professors: e.target.value } } : r
                              )
                            )
                          }
                        />
                      </td>
                      <td>
                        <input
                          type="number"
                          min="0"
                          placeholder="Enter count"
                          value={row.p2.associateProfessors}
                          onChange={(e) =>
                            setFacultyDetails((rs) =>
                              rs.map((r, i) =>
                                i === idx ? { ...r, p2: { ...r.p2, associateProfessors: e.target.value } } : r
                              )
                            )
                          }
                        />
                      </td>
                      <td>
                        <input
                          type="number"
                          min="0"
                          placeholder="Enter count"
                          value={row.p2.assistantProfessors}
                          onChange={(e) =>
                            setFacultyDetails((rs) =>
                              rs.map((r, i) =>
                                i === idx ? { ...r, p2: { ...r.p2, assistantProfessors: e.target.value } } : r
                              )
                            )
                          }
                        />
                      </td>
                    </tr>
                  ))}
                  <tr>
                    <td colSpan="2">
                      <strong>Total</strong>
                    </td>
                    <td></td>
                    <td>
                      <input type="number" value={getFacultyTotal('p', 'professors')} disabled />
                    </td>
                    <td>
                      <input type="number" value={getFacultyTotal('p', 'associateProfessors')} disabled />
                    </td>
                    <td>
                      <input type="number" value={getFacultyTotal('p', 'assistantProfessors')} disabled />
                    </td>
                    <td>
                      <input type="number" value={getFacultyTotal('p1', 'professors')} disabled />
                    </td>
                    <td>
                      <input type="number" value={getFacultyTotal('p1', 'associateProfessors')} disabled />
                    </td>
                    <td>
                      <input type="number" value={getFacultyTotal('p1', 'assistantProfessors')} disabled />
                    </td>
                    <td>
                      <input type="number" value={getFacultyTotal('p2', 'professors')} disabled />
                    </td>
                    <td>
                      <input type="number" value={getFacultyTotal('p2', 'associateProfessors')} disabled />
                    </td>
                    <td>
                      <input type="number" value={getFacultyTotal('p2', 'assistantProfessors')} disabled />
                    </td>
                  </tr>
                </tbody>
              </table>
              <button
                type="button"
                onClick={() =>
                  addRow(setFacultyDetails, {
                    departmentName: '',
                    intakeDetails: '',
                    p: { professors: '', associateProfessors: '', assistantProfessors: '' },
                    p1: { professors: '', associateProfessors: '', assistantProfessors: '' },
                    p2: { professors: '', associateProfessors: '', assistantProfessors: '' },
                  })
                }
              >
                Add Row
              </button>
              <button
                type="button"
                onClick={() => removeRow(setFacultyDetails, facultyDetails.length - 1)}
                disabled={facultyDetails.length <= 1}
              >
                Remove Row
              </button>
            </div>
          </div>

          {/* Ph.D. Holders Card */}
          <div className="card">
            <div className="card-header">
              <h2 className="card-title">Number of Ph.D. Holders in the Institute</h2>
              <p className="card-description">Permanent Faculty Only.</p>
            </div>
            <div className="card-content">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Year</th>
                    <th>Total No. of Faculties</th>
                    <th>No. of Ph.D. Holders</th>
                    <th>Percentage (%)</th>
                  </tr>
                </thead>
                <tbody>
                  {['p', 'p1', 'p2'].map((key) => (
                    <tr key={key}>
                      <td>{years[key]}</td>
                      <td>
                        <input
                          type="number"
                          min="0"
                          placeholder="Enter count"
                          value={phdInfos[key].totalFaculties}
                          onChange={(e) =>
                            setPhdInfos((s) => ({ ...s, [key]: { ...s[key], totalFaculties: e.target.value } }))
                          }
                        />
                      </td>
                      <td>
                        <input
                          type="number"
                          min="0"
                          placeholder="Enter count"
                          value={phdInfos[key].phdHolders}
                          onChange={(e) =>
                            setPhdInfos((s) => ({ ...s, [key]: { ...s[key], phdHolders: e.target.value } }))
                          }
                        />
                      </td>
                      <td>
                        <input type="number" value={getPhdPercentage(key)} disabled />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Additional Academic Details Card */}
          <div className="card">
            <div className="card-header">
              <h2 className="card-title">Additional Academic Details</h2>
              <p className="card-description">Provide additional academic metrics for the institute.</p>
            </div>
            <div className="card-content">
              <div className="form-group">
                <label>Average teaching experience of faculty (permanent faculty)</label>
                <input
                  type="number"
                  min="0"
                  placeholder="Enter years"
                  value={academicDetails.averageTeachingExperience}
                  onChange={(e) =>
                    setAcademicDetails((s) => ({ ...s, averageTeachingExperience: e.target.value }))
                  }
                />
              </div>
              <div className="form-group">
                <label>Number of credits earned by the students (after completion of the course)</label>
                <input
                  type="number"
                  min="0"
                  placeholder="Enter number"
                  value={academicDetails.noOfCreditsEarned}
                  onChange={(e) => setAcademicDetails((s) => ({ ...s, noOfCreditsEarned: e.target.value }))}
                />
              </div>
              <div className="form-group">
                <label>Number of contact hours given to the credits</label>
                <input
                  type="number"
                  min="0"
                  placeholder="Enter hours"
                  value={academicDetails.noOfContactHours}
                  onChange={(e) => setAcademicDetails((s) => ({ ...s, noOfContactHours: e.target.value }))}
                />
              </div>
              <div className="form-group">
                <label>Number of faculty members scored below threshold in student feedback (Last AY)</label>
                <input
                  type="number"
                  min="0"
                  placeholder="Enter number"
                  value={academicDetails.noOfFacultyBelowThreshold}
                  onChange={(e) =>
                    setAcademicDetails((s) => ({ ...s, noOfFacultyBelowThreshold: e.target.value }))
                  }
                />
              </div>
            </div>
          </div>

          {/* Placement, Higher Education, and Entrepreneurship Card */}
          <div className="card">
            <div className="card-header">
              <h2 className="card-title">Placement (A), Higher Education (B), and Entrepreneurship (C)</h2>
              <p className="card-description">Details for the latest three Academic Years.</p>
            </div>
            <div className="card-content">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Sl.No</th>
                    <th>Name of the Department</th>
                    <th>{years.p} A</th>
                    <th>{years.p} B</th>
                    <th>{years.p} C</th>
                    <th>{years.p} T</th>
                    <th>{years.p1} A</th>
                    <th>{years.p1} B</th>
                    <th>{years.p1} C</th>
                    <th>{years.p1} T</th>
                    <th>{years.p2} A</th>
                    <th>{years.p2} B</th>
                    <th>{years.p2} C</th>
                    <th>{years.p2} T</th>
                  </tr>
                </thead>
                <tbody>
                  {placements.map((row, idx) => (
                    <tr key={idx}>
                      <td>{idx + 1}</td>
                      <td>
                        <input
                          type="text"
                          placeholder="Enter department"
                          value={row.departmentName}
                          onChange={(e) =>
                            setPlacements((rs) =>
                              rs.map((r, i) => (i === idx ? { ...r, departmentName: e.target.value } : r))
                            )
                          }
                        />
                      </td>
                      <td>
                        <input
                          type="number"
                          min="0"
                          placeholder="Enter count"
                          value={row.p.placements}
                          onChange={(e) =>
                            setPlacements((rs) =>
                              rs.map((r, i) =>
                                i === idx ? { ...r, p: { ...r.p, placements: e.target.value } } : r
                              )
                            )
                          }
                        />
                      </td>
                      <td>
                        <input
                          type="number"
                          min="0"
                          placeholder="Enter count"
                          value={row.p.higherEducation}
                          onChange={(e) =>
                            setPlacements((rs) =>
                              rs.map((r, i) =>
                                i === idx ? { ...r, p: { ...r.p, higherEducation: e.target.value } } : r
                              )
                            )
                          }
                        />
                      </td>
                      <td>
                        <input
                          type="number"
                          min="0"
                          placeholder="Enter count"
                          value={row.p.entrepreneurship}
                          onChange={(e) =>
                            setPlacements((rs) =>
                              rs.map((r, i) =>
                                i === idx ? { ...r, p: { ...r.p, entrepreneurship: e.target.value } } : r
                              )
                            )
                          }
                        />
                      </td>
                      <td>
                        <input type="number" value={getPlacementTotal(row, 'p')} disabled />
                      </td>
                      <td>
                        <input
                          type="number"
                          min="0"
                          placeholder="Enter count"
                          value={row.p1.placements}
                          onChange={(e) =>
                            setPlacements((rs) =>
                              rs.map((r, i) =>
                                i === idx ? { ...r, p1: { ...r.p1, placements: e.target.value } } : r
                              )
                            )
                          }
                        />
                      </td>
                      <td>
                        <input
                          type="number"
                          min="0"
                          placeholder="Enter count"
                          value={row.p1.higherEducation}
                          onChange={(e) =>
                            setPlacements((rs) =>
                              rs.map((r, i) =>
                                i === idx ? { ...r, p1: { ...r.p1, higherEducation: e.target.value } } : r
                              )
                            )
                          }
                        />
                      </td>
                      <td>
                        <input
                          type="number"
                          min="0"
                          placeholder="Enter count"
                          value={row.p1.entrepreneurship}
                          onChange={(e) =>
                            setPlacements((rs) =>
                              rs.map((r, i) =>
                                i === idx ? { ...r, p1: { ...r.p1, entrepreneurship: e.target.value } } : r
                              )
                            )
                          }
                        />
                      </td>
                      <td>
                        <input type="number" value={getPlacementTotal(row, 'p1')} disabled />
                      </td>
                      <td>
                        <input
                          type="number"
                          min="0"
                          placeholder="Enter count"
                          value={row.p2.placements}
                          onChange={(e) =>
                            setPlacements((rs) =>
                              rs.map((r, i) =>
                                i === idx ? { ...r, p2: { ...r.p2, placements: e.target.value } } : r
                              )
                            )
                          }
                        />
                      </td>
                      <td>
                        <input
                          type="number"
                          min="0"
                          placeholder="Enter count"
                          value={row.p2.higherEducation}
                          onChange={(e) =>
                            setPlacements((rs) =>
                              rs.map((r, i) =>
                                i === idx ? { ...r, p2: { ...r.p2, higherEducation: e.target.value } } : r
                              )
                            )
                          }
                        />
                      </td>
                      <td>
                        <input
                          type="number"
                          min="0"
                          placeholder="Enter count"
                          value={row.p2.entrepreneurship}
                          onChange={(e) =>
                            setPlacements((rs) =>
                              rs.map((r, i) =>
                                i === idx ? { ...r, p2: { ...r.p2, entrepreneurship: e.target.value } } : r
                              )
                            )
                          }
                        />
                      </td>
                      <td>
                        <input type="number" value={getPlacementTotal(row, 'p2')} disabled />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <button
                type="button"
                onClick={() =>
                  addRow(setPlacements, {
                    departmentName: '',
                    p: { placements: '', higherEducation: '', entrepreneurship: '' },
                    p1: { placements: '', higherEducation: '', entrepreneurship: '' },
                    p2: { placements: '', higherEducation: '', entrepreneurship: '' },
                  })
                }
              >
                Add Row
              </button>
              <button
                type="button"
                onClick={() => removeRow(setPlacements, placements.length - 1)}
                disabled={placements.length <= 1}
              >
                Remove Row
              </button>
            </div>
          </div>

          {/* Placement Summary Card */}
          <div className="card">
            <div className="card-header">
              <h2 className="card-title">Placement, Higher Education, and Entrepreneurship Summary</h2>
              <p className="card-description">N = Total Students (intake + lateral entry), X = A + B + C, % of Y = X / N</p>
            </div>
            <div className="card-content">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Sl.No</th>
                    <th>Name of the Department</th>
                    <th>{years.p} N</th>
                    <th>{years.p} X</th>
                    <th>{years.p} % of Y</th>
                    <th>{years.p1} N</th>
                    <th>{years.p1} X</th>
                    <th>{years.p1} % of Y</th>
                    <th>{years.p2} N</th>
                    <th>{years.p2} X</th>
                    <th>{years.p2} % of Y</th>
                  </tr>
                </thead>
                <tbody>
                  {studentCounts.map((row, idx) => (
                    <tr key={idx}>
                      <td>{idx + 1}</td>
                      <td>
                        <input
                          type="text"
                          placeholder="Enter department"
                          value={row.departmentName}
                          onChange={(e) =>
                            setStudentCounts((rs) =>
                              rs.map((r, i) => (i === idx ? { ...r, departmentName: e.target.value } : r))
                            )
                          }
                        />
                      </td>
                      <td>
                        <input
                          type="number"
                          min="0"
                          placeholder="Enter count"
                          value={row.p.totalStudents}
                          onChange={(e) =>
                            setStudentCounts((rs) =>
                              rs.map((r, i) =>
                                i === idx ? { ...r, p: { ...r.p, totalStudents: e.target.value } } : r
                              )
                            )
                          }
                        />
                      </td>
                      <td>
                        <input
                          type="number"
                          min="0"
                          placeholder="Enter count"
                          value={row.p.x}
                          onChange={(e) =>
                            setStudentCounts((rs) =>
                              rs.map((r, i) => (i === idx ? { ...r, p: { ...r.p, x: e.target.value } } : r))
                            )
                          }
                        />
                      </td>
                      <td>
                        <input type="number" value={getStudentCountPercentage(row, 'p')} disabled />
                      </td>
                      <td>
                        <input
                          type="number"
                          min="0"
                          placeholder="Enter count"
                          value={row.p1.totalStudents}
                          onChange={(e) =>
                            setStudentCounts((rs) =>
                              rs.map((r, i) =>
                                i === idx ? { ...r, p1: { ...r.p1, totalStudents: e.target.value } } : r
                              )
                            )
                          }
                        />
                      </td>
                      <td>
                        <input
                          type="number"
                          min="0"
                          placeholder="Enter count"
                          value={row.p1.x}
                          onChange={(e) =>
                            setStudentCounts((rs) =>
                              rs.map((r, i) => (i === idx ? { ...r, p1: { ...r.p1, x: e.target.value } } : r))
                            )
                          }
                        />
                      </td>
                      <td>
                        <input type="number" value={getStudentCountPercentage(row, 'p1')} disabled />
                      </td>
                      <td>
                        <input
                          type="number"
                          min="0"
                          placeholder="Enter count"
                          value={row.p2.totalStudents}
                          onChange={(e) =>
                            setStudentCounts((rs) =>
                              rs.map((r, i) =>
                                i === idx ? { ...r, p2: { ...r.p2, totalStudents: e.target.value } } : r
                              )
                            )
                          }
                        />
                      </td>
                      <td>
                        <input
                          type="number"
                          min="0"
                          placeholder="Enter count"
                          value={row.p2.x}
                          onChange={(e) =>
                            setStudentCounts((rs) =>
                              rs.map((r, i) => (i === idx ? { ...r, p2: { ...r.p2, x: e.target.value } } : r))
                            )
                          }
                        />
                      </td>
                      <td>
                        <input type="number" value={getStudentCountPercentage(row, 'p2')} disabled />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <button
                type="button"
                onClick={() =>
                  addRow(setStudentCounts, {
                    departmentName: '',
                    p: { totalStudents: '', x: '' },
                    p1: { totalStudents: '', x: '' },
                    p2: { totalStudents: '', x: '' },
                  })
                }
              >
                Add Row
              </button>
              <button
                type="button"
                onClick={() => removeRow(setStudentCounts, studentCounts.length - 1)}
                disabled={studentCounts.length <= 1}
              >
                Remove Row
              </button>
            </div>
          </div>

          {/* Placement Salary Details Card */}
          <div className="card">
            <div className="card-header">
              <h2 className="card-title">Placement Salary Details</h2>
              <p className="card-description">Salary details for the last three Academic Years.</p>
            </div>
            <div className="card-content">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Sl.No</th>
                    <th>Particulars</th>
                    <th>{years.p}</th>
                    <th>{years.p1}</th>
                    <th>{years.p2}</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { id: 1, particular: 'Highest salary' },
                    { id: 2, particular: 'Lowest salary' },
                    { id: 3, particular: 'Median salary' },
                    { id: 4, particular: 'Mean salary' },
                  ].map((item) => (
                    <tr key={item.id}>
                      <td>{item.id}</td>
                      <td>{item.particular}</td>
                      <td>
                        <input
                          type="number"
                          min="0"
                          placeholder="Enter amount"
                          value={placementSalaries.p[item.particular.toLowerCase().replace(' ', '')]}
                          onChange={(e) =>
                            setPlacementSalaries((s) => ({
                              ...s,
                              p: { ...s.p, [item.particular.toLowerCase().replace(' ', '')]: e.target.value },
                            }))
                          }
                        />
                      </td>
                      <td>
                        <input
                          type="number"
                          min="0"
                          placeholder="Enter amount"
                          value={placementSalaries.p1[item.particular.toLowerCase().replace(' ', '')]}
                          onChange={(e) =>
                            setPlacementSalaries((s) => ({
                              ...s,
                              p1: { ...s.p1, [item.particular.toLowerCase().replace(' ', '')]: e.target.value },
                            }))
                          }
                        />
                      </td>
                      <td>
                        <input
                          type="number"
                          min="0"
                          placeholder="Enter amount"
                          value={placementSalaries.p2[item.particular.toLowerCase().replace(' ', '')]}
                          onChange={(e) =>
                            setPlacementSalaries((s) => ({
                              ...s,
                              p2: { ...s.p2, [item.particular.toLowerCase().replace(' ', '')]: e.target.value },
                            }))
                          }
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Student Contact Details Card */}
          <div className="card">
            <div className="card-header">
              <h2 className="card-title">Student Contact Details for Last Passed Out Batch</h2>
              <p className="card-description">Provide contact details for the last passed out batch.</p>
            </div>
            <div className="card-content">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Sl.No</th>
                    <th>Name and Department</th>
                    <th>E-Mail Id</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {studentContacts.map((row, idx) => (
                    <tr key={idx}>
                      <td>{idx + 1}</td>
                      <td>
                        <input
                          type="text"
                          placeholder="Enter name and department"
                          value={row.nameAndDept}
                          onChange={(e) =>
                            setStudentContacts((rs) =>
                              rs.map((r, i) => (i === idx ? { ...r, nameAndDept: e.target.value } : r))
                            )
                          }
                        />
                      </td>
                      <td>
                        <input
                          type="email"
                          placeholder="Enter email"
                          value={row.email}
                          onChange={(e) =>
                            setStudentContacts((rs) =>
                              rs.map((r, i) => (i === idx ? { ...r, email: e.target.value } : r))
                            )
                          }
                        />
                      </td>
                      <td>
                        <button
                          type="button"
                          onClick={() => removeRow(setStudentContacts, idx)}
                          disabled={studentContacts.length <= 1}
                        >
                          Remove
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <button
                type="button"
                onClick={() => addRow(setStudentContacts, { nameAndDept: '', email: '' })}
              >
                Add Row
              </button>
            </div>
          </div>

          {/* Number of Active MoUs Card */}
          <div className="card">
            <div className="card-header">
              <h2 className="card-title">Number of Active MoUs</h2>
              <p className="card-description">Provide the number of active Memorandums of Understanding.</p>
            </div>
            <div className="card-content">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Year</th>
                    <th>No. of Active MoUs</th>
                  </tr>
                </thead>
                <tbody>
                  {['p', 'p1', 'p2'].map((key) => (
                    <tr key={key}>
                      <td>{years[key]}</td>
                      <td>
                        <input
                          type="number"
                          min="0"
                          placeholder="Enter count"
                          value={activeMoUs[key]}
                          onChange={(e) => setActiveMoUs((s) => ({ ...s, [key]: e.target.value }))}
                        />
                      </td>
                    </tr>
                  ))}
                  <tr>
                    <td>
                      <strong>Total</strong>
                    </td>
                    <td>
                      <input
                        type="number"
                        value={Object.values(activeMoUs).reduce((sum, val) => sum + Number(val || 0), 0)}
                        disabled
                      />
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Other Institutional Information Card */}
          <div className="card">
            <div className="card-header">
              <h2 className="card-title">Other Institutional Information</h2>
              <p className="card-description">Provide additional institutional details.</p>
            </div>
            <div className="card-content">
              <div className="form-group">
                <label>Is your institute implementing NEP 2020?</label>
                <div className="radio-group">
                  <div className="radio-item">
                    <input
                      type="radio"
                      id="nep_yes"
                      name="nep"
                      checked={academicDetails.implementingNEP}
                      onChange={() => setAcademicDetails((s) => ({ ...s, implementingNEP: true }))}
                    />
                    <label htmlFor="nep_yes">Yes</label>
                  </div>
                  <div className="radio-item">
                    <input
                      type="radio"
                      id="nep_no"
                      name="nep"
                      checked={!academicDetails.implementingNEP}
                      onChange={() => setAcademicDetails((s) => ({ ...s, implementingNEP: false }))}
                    />
                    <label htmlFor="nep_no">No</label>
                  </div>
                </div>
              </div>
              <div className="form-group">
                <label>Is your institute implementing Multiple Entry & Multiple Exit Scheme?</label>
                <div className="radio-group">
                  <div className="radio-item">
                    <input
                      type="radio"
                      id="meme_yes"
                      name="meme"
                      checked={academicDetails.implementingMEME}
                      onChange={() => setAcademicDetails((s) => ({ ...s, implementingMEME: true }))}
                    />
                    <label htmlFor="meme_yes">Yes</label>
                  </div>
                  <div className="radio-item">
                    <input
                      type="radio"
                      id="meme_no"
                      name="meme"
                      checked={!academicDetails.implementingMEME}
                      onChange={() => setAcademicDetails((s) => ({ ...s, implementingMEME: false }))}
                    />
                    <label htmlFor="meme_no">No</label>
                  </div>
                </div>
              </div>
              <div className="form-group">
                <label>Number of Inter-college competitions organized in the last AY (Techno cultural)</label>
                <input
                  type="number"
                  min="0"
                  placeholder="Enter number"
                  value={academicDetails.interCollegeCompetitions}
                  onChange={(e) =>
                    setAcademicDetails((s) => ({ ...s, interCollegeCompetitions: e.target.value }))
                  }
                />
              </div>
              <div className="form-group">
                <label>Number of Intra-college competitions organized in the last AY (Techno cultural)</label>
                <input
                  type="number"
                  min="0"
                  placeholder="Enter number"
                  value={academicDetails.intraCollegeCompetitions}
                  onChange={(e) =>
                    setAcademicDetails((s) => ({ ...s, intraCollegeCompetitions: e.target.value }))
                  }
                />
              </div>
              <div className="form-group">
                <label>Number of clubs/Societies available</label>
                <input
                  type="number"
                  min="0"
                  placeholder="Enter number"
                  value={academicDetails.noOfClubs}
                  onChange={(e) => setAcademicDetails((s) => ({ ...s, noOfClubs: e.target.value }))}
                />
              </div>
              <div className="form-group">
                <label>Availability of Mentor-Mentee System (if yes, provide ratio)</label>
                <input
                  type="text"
                  placeholder="Enter ratio (e.g., 1:20)"
                  value={academicDetails.mentorMenteeSystem}
                  onChange={(e) => setAcademicDetails((s) => ({ ...s, mentorMenteeSystem: e.target.value }))}
                />
              </div>
              <div className="form-group">
                <label>Availability of Student Counsellor (Not in faculty roll)</label>
                <div className="radio-group">
                  <div className="radio-item">
                    <input
                      type="radio"
                      id="counsellor_yes"
                      name="counsellor"
                      checked={academicDetails.studentCounsellor}
                      onChange={() => setAcademicDetails((s) => ({ ...s, studentCounsellor: true }))}
                    />
                    <label htmlFor="counsellor_yes">Yes</label>
                  </div>
                  <div className="radio-item">
                    <input
                      type="radio"
                      id="counsellor_no"
                      name="counsellor"
                      checked={!academicDetails.studentCounsellor}
                      onChange={() => setAcademicDetails((s) => ({ ...s, studentCounsellor: false }))}
                    />
                    <label htmlFor="counsellor_no">No</label>
                  </div>
                </div>
              </div>
              <div className="form-group">
                <label>Number of programs conducted for students/faculty (Yoga, Emotional Intelligence, Stress Management, Ethics)</label>
                <input
                  type="number"
                  min="0"
                  placeholder="Enter number"
                  value={academicDetails.noOfProgramsConducted}
                  onChange={(e) =>
                    setAcademicDetails((s) => ({ ...s, noOfProgramsConducted: e.target.value }))
                  }
                />
              </div>
              <div className="form-group">
                <label>Does your institute have MoUs with Foreign Universities?</label>
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>Sl.No</th>
                      <th>Name of the University</th>
                      <th>Name of the Country</th>
                      <th>Valid Upto</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {moUForeignUniversities.map((row, idx) => (
                      <tr key={idx}>
                        <td>{idx + 1}</td>
                        <td>
                          <input
                            type="text"
                            placeholder="Enter university"
                            value={row.universityName}
                            onChange={(e) =>
                              setMoUForeignUniversities((rs) =>
                                rs.map((r, i) => (i === idx ? { ...r, universityName: e.target.value } : r))
                              )
                            }
                          />
                        </td>
                        <td>
                          <input
                            type="text"
                            placeholder="Enter country"
                            value={row.country}
                            onChange={(e) =>
                              setMoUForeignUniversities((rs) =>
                                rs.map((r, i) => (i === idx ? { ...r, country: e.target.value } : r))
                              )
                            }
                          />
                        </td>
                        <td>
                          <input
                            type="date"
                            placeholder="Enter date"
                            value={row.validUpto}
                            onChange={(e) =>
                              setMoUForeignUniversities((rs) =>
                                rs.map((r, i) => (i === idx ? { ...r, validUpto: e.target.value } : r))
                              )
                            }
                          />
                        </td>
                        <td>
                          <button
                            type="button"
                            onClick={() => removeRow(setMoUForeignUniversities, idx)}
                            disabled={moUForeignUniversities.length <= 1}
                          >
                            Remove
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <button
                  type="button"
                  onClick={() => addRow(setMoUForeignUniversities, { universityName: '', country: '', validUpto: '' })}
                >
                  Add Row
                </button>
              </div>
              <div className="form-group">
                <label>Availability of foreign language training to students</label>
                <div className="radio-group">
                  <div className="radio-item">
                    <input
                      type="radio"
                      id="language_yes"
                      name="language"
                      checked={academicDetails.foreignLanguageTraining}
                      onChange={() => setAcademicDetails((s) => ({ ...s, foreignLanguageTraining: true }))}
                    />
                    <label htmlFor="language_yes">Yes</label>
                  </div>
                  <div className="radio-item">
                    <input
                      type="radio"
                      id="language_no"
                      name="language"
                      checked={!academicDetails.foreignLanguageTraining}
                      onChange={() => setAcademicDetails((s) => ({ ...s, foreignLanguageTraining: false }))}
                    />
                    <label htmlFor="language_no">No</label>
                  </div>
                </div>
                <input
                  type="text"
                  placeholder="Enter link for certification details"
                  value={academicDetails.foreignLanguageLink}
                  onChange={(e) => setAcademicDetails((s) => ({ ...s, foreignLanguageLink: e.target.value }))}
                />
              </div>
            </div>
          </div>

          {/* Section C Drive Link */}
          <div className="card">
            <div className="card-header">
              <h2 className="card-title">Verification Drive Link</h2>
              <p className="card-description">Provide a Google Drive link for verification of all Section C data.</p>
            </div>
            <div className="card-content">
              <div className="form-group">
                <label>Section C Drive Link</label>
                <input
                  type="text"
                  placeholder="Enter Google Drive link"
                  value={sectionCDriveLink}
                  onChange={(e) => setSectionCDriveLink(e.target.value)}
                />
              </div>
            </div>
          </div>

          <div className="submit-section">
            <button type="submit" className="submit-button">
              Submit Section C
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SectionC;
