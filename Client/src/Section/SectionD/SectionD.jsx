import React, { useState } from 'react';
import axios from 'axios';
import './SectionD.css';

const SectionD = () => {
  // General Infrastructure States
  const [campusArea, setCampusArea] = useState('');
  const [totalBuiltUpArea, setTotalBuiltUpArea] = useState('');
  const [noClassrooms, setNoClassrooms] = useState('');
  const [noLaboratories, setNoLaboratories] = useState('');
  const [noFacultyCabins, setNoFacultyCabins] = useState('');
  const [noConferenceHalls, setNoConferenceHalls] = useState('');
  const [noAuditoriums, setNoAuditoriums] = useState('');
  const [studentComputerRatio, setStudentComputerRatio] = useState('');
  const [stpPlantAvailable, setStpPlantAvailable] = useState(false);
  const [stpPlantOutcome, setStpPlantOutcome] = useState('');
  const [moUWasteDisposal, setMoUWasteDisposal] = useState(false);
  const [hasNSS, setHasNSS] = useState(false);
  const [hasNCC, setHasNCC] = useState(false);
  const [cellsCommittees, setCellsCommittees] = useState('');
  const [hasATM, setHasATM] = useState(false);
  const [hasWifi, setHasWifi] = useState(false);
  const [wifiSpecs, setWifiSpecs] = useState('');
  const [hasIQAC, setHasIQAC] = useState(false);
  const [iqacEstablishmentDate, setIqacEstablishmentDate] = useState('');

  // Library Details States
  const [centralLibraryArea, setCentralLibraryArea] = useState('');
  const [noVolumes, setNoVolumes] = useState('');
  const [noBooksAddedLast3, setNoBooksAddedLast3] = useState('');
  const [noPrintedJournals, setNoPrintedJournals] = useState('');
  const [noOnlineJournals, setNoOnlineJournals] = useState('');
  const [avgFacultyVisitsPerMonth, setAvgFacultyVisitsPerMonth] = useState('');
  const [avgStudentVisitsPerMonth, setAvgStudentVisitsPerMonth] = useState('');
  const [digitalLibrary, setDigitalLibrary] = useState(false);
  const [departmentLibraryAvailable, setDepartmentLibraryAvailable] = useState(false);
  const [departmentLibraries, setDepartmentLibraries] = useState([
    { departmentName: '', noVolumes: '' },
  ]);

  // Hostel Details States
  const [hostels, setHostels] = useState([
    { type: 'Boys', noRooms: '', capacity: '', occupied: '' },
    { type: 'Girls', noRooms: '', capacity: '', occupied: '' },
  ]);

  // Faculty Quarters States
  const [facultyQuarters, setFacultyQuarters] = useState([{ details: '', noQuarters: '', occupied: '' }]);

  // Guest Rooms States
  const [guestRooms, setGuestRooms] = useState({ guestRooms: '', commonBoys: '', commonGirls: '' });

  // Medical Facilities States
  const [medicalFacilities, setMedicalFacilities] = useState({
    registeredPractitioner: false,
    nursingAssistant: false,
    emergencyMedicines: false,
  });

  // Sustainability Initiatives States
  const [solarPower, setSolarPower] = useState(false);
  const [solarPowerLink, setSolarPowerLink] = useState('');
  const [sustainableDevelopment, setSustainableDevelopment] = useState(false);
  const [sustainableDevelopmentLink, setSustainableDevelopmentLink] = useState('');

  // Sports Facilities States
  const [sportsFacilities, setSportsFacilities] = useState([
    { particular: 'Cricket Ground', area: '' },
    { particular: 'Volley Ball Court', area: '' },
    { particular: 'Basket Ball Court', area: '' },
  ]);

  const [sectionDDriveLink, setSectionDDriveLink] = useState('');

  // Add row for dynamic tables
  const addRow = (setter, defaultRow) => {
    setter((prev) => [...prev, defaultRow]);
  };

  // Remove row for dynamic tables
  const removeRow = (setter, index, minRows = 1) => {
    setter((prev) => (prev.length > minRows ? prev.filter((_, i) => i !== index) : prev));
  };

  // Calculate totals for hostels
  const calculateHostelTotals = () => {
    const totalRooms = hostels.reduce((sum, h) => sum + Number(h.noRooms || 0), 0);
    const totalCapacity = hostels.reduce((sum, h) => sum + Number(h.capacity || 0), 0);
    const totalOccupied = hostels.reduce((sum, h) => sum + Number(h.occupied || 0), 0);
    return { totalRooms, totalCapacity, totalOccupied };
  };

  const { totalRooms, totalCapacity, totalOccupied } = calculateHostelTotals();

  // Update hostel row
  const updateHostel = (index, field, value) => {
    setHostels((prev) => prev.map((h, i) => (i === index ? { ...h, [field]: value } : h)));
  };

  // Update department library row
  const updateDepartmentLibrary = (index, field, value) => {
    setDepartmentLibraries((prev) => prev.map((lib, i) => (i === index ? { ...lib, [field]: value } : lib)));
  };

  // Update faculty quarters row
  const updateFacultyQuarters = (index, field, value) => {
    setFacultyQuarters((prev) => prev.map((fq, i) => (i === index ? { ...fq, [field]: value } : fq)));
  };

  // Update sports facilities row
  const updateSportsFacility = (index, field, value) => {
    setSportsFacilities((prev) => prev.map((sf, i) => (i === index ? { ...sf, [field]: value } : sf)));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('token');
    if (!token) {
      alert('Please log in first');
      return;
    }

    if (!sectionDDriveLink.trim()) {
      alert('Please provide a valid Section D Drive Link.');
      return;
    }

    // Prepare payload
    const payload = {
      campusArea,
      totalBuiltUpArea,
      noClassrooms,
      noLaboratories,
      noFacultyCabins,
      noConferenceHalls,
      noAuditoriums,
      studentComputerRatio,
      stpPlant: stpPlantAvailable ? stpPlantOutcome : null,
      moUWasteDisposal,
      hasNSS,
      hasNCC,
      cellsCommittees,
      hasATM,
      hasWifi: hasWifi ? wifiSpecs : null,
      hasIQAC: hasIQAC ? iqacEstablishmentDate : null,
      centralLibraryArea,
      noVolumes,
      noBooksAddedLast3,
      noPrintedJournals,
      noOnlineJournals,
      avgFacultyVisitsPerMonth,
      avgStudentVisitsPerMonth,
      digitalLibrary,
      departmentLibraryAvailable,
      departmentLibraries: departmentLibraries.filter(lib => lib.departmentName.trim()),
      hostels,
      facultyQuarters: facultyQuarters.filter(fq => fq.details.trim()),
      guestRooms,
      medicalFacilities,
      solarPower: solarPower ? solarPowerLink : null,
      sustainableDevelopment: sustainableDevelopment ? sustainableDevelopmentLink : null,
      sportsFacilities: sportsFacilities.filter(sf => sf.area.trim()),
      sectionDDriveLink,
    };

    console.log('Submitting payload:', JSON.stringify(payload, null, 2));

    try {
      const response = await axios.post(
        'http://localhost:3000/api/submit/section-d',
        payload,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      console.log('Submit response:', response.data);
      alert('Section D data submitted successfully');
    } catch (error) {
      console.error('Error submitting Section D:', error.response?.data || error.message);
      alert(`Failed to submit Section D: ${error.response?.data?.error || error.message || 'Unknown error'}`);
    }
  };

  return (
    <div className="page-container">
      <div className="content-wrapper">
        <div className="header-section">
          <h1 className="main-title">Section D: Infrastructure</h1>
          <p className="main-description">
            Provide detailed information about the institute's infrastructure, including campus facilities, library, hostels, and more.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="form-container">
          {/* General Infrastructure Details Card */}
          <div className="card">
            <div className="card-header">
              <h2 className="card-title">General Infrastructure Details</h2>
              <p className="card-description">Provide details about campus area, facilities, and services.</p>
            </div>
            <div className="card-content">
              <div className="grid-2">
                <div className="form-group">
                  <label>Campus area (in sq. Feet)</label>
                  <input 
                    type="number" 
                    placeholder="Enter area" 
                    value={campusArea}
                    onChange={(e) => setCampusArea(e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label>Total built-up area (in sq. Feet)</label>
                  <input 
                    type="number" 
                    placeholder="Enter area" 
                    value={totalBuiltUpArea}
                    onChange={(e) => setTotalBuiltUpArea(e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label>No. of Classrooms</label>
                  <input 
                    type="number" 
                    placeholder="Enter number" 
                    value={noClassrooms}
                    onChange={(e) => setNoClassrooms(e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label>No. of Laboratories</label>
                  <input 
                    type="number" 
                    placeholder="Enter number" 
                    value={noLaboratories}
                    onChange={(e) => setNoLaboratories(e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label>No. of Faculty cabins</label>
                  <input 
                    type="number" 
                    placeholder="Enter number" 
                    value={noFacultyCabins}
                    onChange={(e) => setNoFacultyCabins(e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label>No. of Conference/Discussion halls</label>
                  <input 
                    type="number" 
                    placeholder="Enter number" 
                    value={noConferenceHalls}
                    onChange={(e) => setNoConferenceHalls(e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label>No. of Auditoriums</label>
                  <input 
                    type="number" 
                    placeholder="Enter number" 
                    value={noAuditoriums}
                    onChange={(e) => setNoAuditoriums(e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label>Student computer ratio</label>
                  <input 
                    type="text" 
                    placeholder="Enter ratio (e.g., 1:10)" 
                    value={studentComputerRatio}
                    onChange={(e) => setStudentComputerRatio(e.target.value)}
                  />
                </div>
              </div>
              <div className="form-group">
                <label>Availability of STP Plant</label>
                <div className="radio-group">
                  <div className="radio-item">
                    <input 
                      type="radio" 
                      id="stp_yes" 
                      name="stp" 
                      checked={stpPlantAvailable}
                      onChange={() => setStpPlantAvailable(true)}
                    />
                    <label htmlFor="stp_yes">Yes</label>
                  </div>
                  <div className="radio-item">
                    <input 
                      type="radio" 
                      id="stp_no" 
                      name="stp" 
                      checked={!stpPlantAvailable}
                      onChange={() => setStpPlantAvailable(false)}
                    />
                    <label htmlFor="stp_no">No</label>
                  </div>
                </div>
                <input 
                  type="text" 
                  className="inline-input" 
                  placeholder="Enter per day outcome" 
                  value={stpPlantOutcome}
                  onChange={(e) => setStpPlantOutcome(e.target.value)}
                />
              </div>
              <div className="form-group">
                <label>Does your institute have MoU for waste disposal?</label>
                <div className="radio-group">
                  <div className="radio-item">
                    <input 
                      type="radio" 
                      id="waste_yes" 
                      name="waste" 
                      checked={moUWasteDisposal}
                      onChange={() => setMoUWasteDisposal(true)}
                    />
                    <label htmlFor="waste_yes">Yes</label>
                  </div>
                  <div className="radio-item">
                    <input 
                      type="radio" 
                      id="waste_no" 
                      name="waste" 
                      checked={!moUWasteDisposal}
                      onChange={() => setMoUWasteDisposal(false)}
                    />
                    <label htmlFor="waste_no">No</label>
                  </div>
                </div>
              </div>
              <div className="form-group">
                <label>Does the institute have NSS?</label>
                <div className="radio-group">
                  <div className="radio-item">
                    <input 
                      type="radio" 
                      id="nss_yes" 
                      name="nss" 
                      checked={hasNSS}
                      onChange={() => setHasNSS(true)}
                    />
                    <label htmlFor="nss_yes">Yes</label>
                  </div>
                  <div className="radio-item">
                    <input 
                      type="radio" 
                      id="nss_no" 
                      name="nss" 
                      checked={!hasNSS}
                      onChange={() => setHasNSS(false)}
                    />
                    <label htmlFor="nss_no">No</label>
                  </div>
                </div>
              </div>
              <div className="form-group">
                <label>Does the institute have NCC?</label>
                <div className="radio-group">
                  <div className="radio-item">
                    <input 
                      type="radio" 
                      id="ncc_yes" 
                      name="ncc" 
                      checked={hasNCC}
                      onChange={() => setHasNCC(true)}
                    />
                    <label htmlFor="ncc_yes">Yes</label>
                  </div>
                  <div className="radio-item">
                    <input 
                      type="radio" 
                      id="ncc_no" 
                      name="ncc" 
                      checked={!hasNCC}
                      onChange={() => setHasNCC(false)}
                    />
                    <label htmlFor="ncc_no">No</label>
                  </div>
                </div>
              </div>
              <div className="form-group">
                <label>List the cells/committees available (Anti-Ragging, ICC, etc.)</label>
                <input 
                  type="text" 
                  placeholder="Enter list" 
                  value={cellsCommittees}
                  onChange={(e) => setCellsCommittees(e.target.value)}
                />
              </div>
              <div className="form-group">
                <label>Does the institute have ATM?</label>
                <div className="radio-group">
                  <div className="radio-item">
                    <input 
                      type="radio" 
                      id="atm_yes" 
                      name="atm" 
                      checked={hasATM}
                      onChange={() => setHasATM(true)}
                    />
                    <label htmlFor="atm_yes">Yes</label>
                  </div>
                  <div className="radio-item">
                    <input 
                      type="radio" 
                      id="atm_no" 
                      name="atm" 
                      checked={!hasATM}
                      onChange={() => setHasATM(false)}
                    />
                    <label htmlFor="atm_no">No</label>
                  </div>
                </div>
              </div>
              <div className="form-group">
                <label>Does the institute have Wi-Fi?</label>
                <div className="radio-group">
                  <div className="radio-item">
                    <input 
                      type="radio" 
                      id="wifi_yes" 
                      name="wifi" 
                      checked={hasWifi}
                      onChange={() => setHasWifi(true)}
                    />
                    <label htmlFor="wifi_yes">Yes</label>
                  </div>
                  <div className="radio-item">
                    <input 
                      type="radio" 
                      id="wifi_no" 
                      name="wifi" 
                      checked={!hasWifi}
                      onChange={() => setHasWifi(false)}
                    />
                    <label htmlFor="wifi_no">No</label>
                  </div>
                </div>
                <input 
                  type="text" 
                  className="inline-input" 
                  placeholder="Enter specifications" 
                  value={wifiSpecs}
                  onChange={(e) => setWifiSpecs(e.target.value)}
                />
              </div>
              <div className="form-group">
                <label>Is your institute having IQAC?</label>
                <div className="radio-group">
                  <div className="radio-item">
                    <input 
                      type="radio" 
                      id="iqac_yes" 
                      name="iqac" 
                      checked={hasIQAC}
                      onChange={() => setHasIQAC(true)}
                    />
                    <label htmlFor="iqac_yes">Yes</label>
                  </div>
                  <div className="radio-item">
                    <input 
                      type="radio" 
                      id="iqac_no" 
                      name="iqac" 
                      checked={!hasIQAC}
                      onChange={() => setHasIQAC(false)}
                    />
                    <label htmlFor="iqac_no">No</label>
                  </div>
                </div>
                <input 
                  type="date" 
                  className="inline-input" 
                  placeholder="Enter date of establishment" 
                  value={iqacEstablishmentDate}
                  onChange={(e) => setIqacEstablishmentDate(e.target.value)}
                />
              </div>
            </div>
          </div>

          {/* Library Details Card */}
          <div className="card">
            <div className="card-header">
              <h2 className="card-title">Library Details</h2>
              <p className="card-description">Provide details about the central and department libraries.</p>
            </div>
            <div className="card-content">
              <div className="grid-2">
                <div className="form-group">
                  <label>Central Library (in sq. Feet)</label>
                  <input 
                    type="number" 
                    placeholder="Enter area" 
                    value={centralLibraryArea}
                    onChange={(e) => setCentralLibraryArea(e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label>No. of Volumes (Books)</label>
                  <input 
                    type="number" 
                    placeholder="Enter number" 
                    value={noVolumes}
                    onChange={(e) => setNoVolumes(e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label>No. of books added in last three years</label>
                  <input 
                    type="number" 
                    placeholder="Enter number" 
                    value={noBooksAddedLast3}
                    onChange={(e) => setNoBooksAddedLast3(e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label>No. of national & international journals (Printed)</label>
                  <input 
                    type="number" 
                    placeholder="Enter number" 
                    value={noPrintedJournals}
                    onChange={(e) => setNoPrintedJournals(e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label>No. of national & international journals (Online)</label>
                  <input 
                    type="number" 
                    placeholder="Enter number" 
                    value={noOnlineJournals}
                    onChange={(e) => setNoOnlineJournals(e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label>Average number of Faculty visits per month</label>
                  <input 
                    type="number" 
                    placeholder="Enter number" 
                    value={avgFacultyVisitsPerMonth}
                    onChange={(e) => setAvgFacultyVisitsPerMonth(e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label>Average number of Students visits per month</label>
                  <input 
                    type="number" 
                    placeholder="Enter number" 
                    value={avgStudentVisitsPerMonth}
                    onChange={(e) => setAvgStudentVisitsPerMonth(e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label>Availability of Digital Library</label>
                  <div className="radio-group">
                    <div className="radio-item">
                      <input 
                        type="radio" 
                        id="digital_yes" 
                        name="digital_library" 
                        checked={digitalLibrary}
                        onChange={() => setDigitalLibrary(true)}
                      />
                      <label htmlFor="digital_yes">Yes</label>
                    </div>
                    <div className="radio-item">
                      <input 
                        type="radio" 
                        id="digital_no" 
                        name="digital_library" 
                        checked={!digitalLibrary}
                        onChange={() => setDigitalLibrary(false)}
                      />
                      <label htmlFor="digital_no">No</label>
                    </div>
                  </div>
                </div>
              </div>
              <div className="form-group">
                <label>Availability of Department Library</label>
                <div className="radio-group">
                  <div className="radio-item">
                    <input 
                      type="radio" 
                      id="dept_library_yes" 
                      name="dept_library" 
                      checked={departmentLibraryAvailable}
                      onChange={() => setDepartmentLibraryAvailable(true)}
                    />
                    <label htmlFor="dept_library_yes">Yes</label>
                  </div>
                  <div className="radio-item">
                    <input 
                      type="radio" 
                      id="dept_library_no" 
                      name="dept_library" 
                      checked={!departmentLibraryAvailable}
                      onChange={() => setDepartmentLibraryAvailable(false)}
                    />
                    <label htmlFor="dept_library_no">No</label>
                  </div>
                </div>
              </div>
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Sl.No</th>
                    <th>Name of the Department</th>
                    <th>No. of Volumes</th>
                  </tr>
                </thead>
                <tbody>
                  {departmentLibraries.map((row, idx) => (
                    <tr key={idx}>
                      <td>{idx + 1}</td>
                      <td>
                        <input
                          type="text"
                          placeholder="Enter department"
                          value={row.departmentName}
                          onChange={(e) => updateDepartmentLibrary(idx, 'departmentName', e.target.value)}
                        />
                      </td>
                      <td>
                        <input
                          type="number"
                          placeholder="Enter number"
                          value={row.noVolumes}
                          onChange={(e) => updateDepartmentLibrary(idx, 'noVolumes', e.target.value)}
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <button
                type="button"
                onClick={() => addRow(setDepartmentLibraries, { departmentName: '', noVolumes: '' })}
              >
                Add Row
              </button>
              <button
                type="button"
                onClick={() => removeRow(setDepartmentLibraries, departmentLibraries.length - 1)}
                disabled={departmentLibraries.length <= 1}
              >
                Remove Row
              </button>
              <p className="card-description"><em>Note: Add more rows if required.</em></p>
            </div>
          </div>

          {/* Hostel Details Card */}
          <div className="card">
            <div className="card-header">
              <h2 className="card-title">Availability of Hostel</h2>
              <p className="card-description">Provide details about hostel facilities.</p>
            </div>
            <div className="card-content">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Sl.No</th>
                    <th>Hostel Details</th>
                    <th>No. of Rooms</th>
                    <th>Capacity</th>
                    <th>Occupied</th>
                  </tr>
                </thead>
                <tbody>
                  {hostels.map((row, idx) => (
                    <tr key={idx}>
                      <td>{idx + 1}</td>
                      <td>{row.type}</td>
                      <td>
                        <input
                          type="number"
                          placeholder="Enter number"
                          value={row.noRooms}
                          onChange={(e) => updateHostel(idx, 'noRooms', e.target.value)}
                        />
                      </td>
                      <td>
                        <input
                          type="number"
                          placeholder="Enter number"
                          value={row.capacity}
                          onChange={(e) => updateHostel(idx, 'capacity', e.target.value)}
                        />
                      </td>
                      <td>
                        <input
                          type="number"
                          placeholder="Enter number"
                          value={row.occupied}
                          onChange={(e) => updateHostel(idx, 'occupied', e.target.value)}
                        />
                      </td>
                    </tr>
                  ))}
                  <tr>
                    <td colSpan="2"><strong>Total</strong></td>
                    <td><input type="number" value={totalRooms} disabled /></td>
                    <td><input type="number" value={totalCapacity} disabled /></td>
                    <td><input type="number" value={totalOccupied} disabled /></td>
                  </tr>
                </tbody>
              </table>
              <button
                type="button"
                onClick={() => addRow(setHostels, { type: '', noRooms: '', capacity: '', occupied: '' })}
              >
                Add Row
              </button>
              <button
                type="button"
                onClick={() => removeRow(setHostels, hostels.length - 1)}
                disabled={hostels.length <= 1}
              >
                Remove Row
              </button>
            </div>
          </div>

          {/* Faculty Quarters Card */}
          <div className="card">
            <div className="card-header">
              <h2 className="card-title">Availability of Faculty Quarters</h2>
              <p className="card-description">Provide details about faculty quarters (guest rooms not included).</p>
            </div>
            <div className="card-content">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Sl.No</th>
                    <th>Quarters Details</th>
                    <th>No. of Quarters</th>
                    <th>Occupied</th>
                  </tr>
                </thead>
                <tbody>
                  {facultyQuarters.map((row, idx) => (
                    <tr key={idx}>
                      <td>{idx + 1}</td>
                      <td>
                        <input
                          type="text"
                          placeholder="Enter details"
                          value={row.details}
                          onChange={(e) => updateFacultyQuarters(idx, 'details', e.target.value)}
                        />
                      </td>
                      <td>
                        <input
                          type="number"
                          placeholder="Enter number"
                          value={row.noQuarters}
                          onChange={(e) => updateFacultyQuarters(idx, 'noQuarters', e.target.value)}
                        />
                      </td>
                      <td>
                        <input
                          type="number"
                          placeholder="Enter number"
                          value={row.occupied}
                          onChange={(e) => updateFacultyQuarters(idx, 'occupied', e.target.value)}
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <button
                type="button"
                onClick={() => addRow(setFacultyQuarters, { details: '', noQuarters: '', occupied: '' })}
              >
                Add Row
              </button>
              <button
                type="button"
                onClick={() => removeRow(setFacultyQuarters, facultyQuarters.length - 1)}
                disabled={facultyQuarters.length <= 1}
              >
                Remove Row
              </button>
            </div>
          </div>

          {/* Guest Rooms / Common Rooms Card */}
          <div className="card">
            <div className="card-header">
              <h2 className="card-title">Availability of Guest Rooms / Common Rooms</h2>
              <p className="card-description">Provide details about guest and common rooms for boys and girls.</p>
            </div>
            <div className="card-content">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Sl.No</th>
                    <th>Particulars</th>
                    <th>No. of Rooms</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>1</td>
                    <td>Guest rooms</td>
                    <td>
                      <input 
                        type="number" 
                        placeholder="Enter number" 
                        value={guestRooms.guestRooms}
                        onChange={(e) => setGuestRooms({ ...guestRooms, guestRooms: e.target.value })}
                      />
                    </td>
                  </tr>
                  <tr>
                    <td>2</td>
                    <td>Common rooms for boys</td>
                    <td>
                      <input 
                        type="number" 
                        placeholder="Enter number" 
                        value={guestRooms.commonBoys}
                        onChange={(e) => setGuestRooms({ ...guestRooms, commonBoys: e.target.value })}
                      />
                    </td>
                  </tr>
                  <tr>
                    <td>3</td>
                    <td>Common rooms for girls</td>
                    <td>
                      <input 
                        type="number" 
                        placeholder="Enter number" 
                        value={guestRooms.commonGirls}
                        onChange={(e) => setGuestRooms({ ...guestRooms, commonGirls: e.target.value })}
                      />
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Medical Facilities Card */}
          <div className="card">
            <div className="card-header">
              <h2 className="card-title">Availability of Medical Facilities</h2>
              <p className="card-description">Provide details about medical facilities available.</p>
            </div>
            <div className="card-content">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Sl.No</th>
                    <th>Particulars</th>
                    <th>Yes / No</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>1</td>
                    <td>Registered Medical Practitioner</td>
                    <td>
                      <div className="radio-group">
                        <div className="radio-item">
                          <input 
                            type="radio" 
                            id="medical_1_yes" 
                            name="medical_1" 
                            checked={medicalFacilities.registeredPractitioner}
                            onChange={() => setMedicalFacilities({ ...medicalFacilities, registeredPractitioner: true })}
                          />
                          <label htmlFor="medical_1_yes">Yes</label>
                        </div>
                        <div className="radio-item">
                          <input 
                            type="radio" 
                            id="medical_1_no" 
                            name="medical_1" 
                            checked={!medicalFacilities.registeredPractitioner}
                            onChange={() => setMedicalFacilities({ ...medicalFacilities, registeredPractitioner: false })}
                          />
                          <label htmlFor="medical_1_no">No</label>
                        </div>
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td>2</td>
                    <td>Nursing Assistant</td>
                    <td>
                      <div className="radio-group">
                        <div className="radio-item">
                          <input 
                            type="radio" 
                            id="medical_2_yes" 
                            name="medical_2" 
                            checked={medicalFacilities.nursingAssistant}
                            onChange={() => setMedicalFacilities({ ...medicalFacilities, nursingAssistant: true })}
                          />
                          <label htmlFor="medical_2_yes">Yes</label>
                        </div>
                        <div className="radio-item">
                          <input 
                            type="radio" 
                            id="medical_2_no" 
                            name="medical_2" 
                            checked={!medicalFacilities.nursingAssistant}
                            onChange={() => setMedicalFacilities({ ...medicalFacilities, nursingAssistant: false })}
                          />
                          <label htmlFor="medical_2_no">No</label>
                        </div>
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td>3</td>
                    <td>Emergency Medicines</td>
                    <td>
                      <div className="radio-group">
                        <div className="radio-item">
                          <input 
                            type="radio" 
                            id="medical_3_yes" 
                            name="medical_3" 
                            checked={medicalFacilities.emergencyMedicines}
                            onChange={() => setMedicalFacilities({ ...medicalFacilities, emergencyMedicines: true })}
                          />
                          <label htmlFor="medical_3_yes">Yes</label>
                        </div>
                        <div className="radio-item">
                          <input 
                            type="radio" 
                            id="medical_3_no" 
                            name="medical_3" 
                            checked={!medicalFacilities.emergencyMedicines}
                            onChange={() => setMedicalFacilities({ ...medicalFacilities, emergencyMedicines: false })}
                          />
                          <label htmlFor="medical_3_no">No</label>
                        </div>
                      </div>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Sustainability Initiatives Card */}
          <div className="card">
            <div className="card-header">
              <h2 className="card-title">Sustainability Initiatives</h2>
              <p className="card-description">Provide details about solar power and sustainable development initiatives.</p>
            </div>
            <div className="card-content">
              <div className="form-group">
                <label>Initiatives taken for solar power</label>
                <div className="radio-group">
                  <div className="radio-item">
                    <input 
                      type="radio" 
                      id="solar_yes" 
                      name="solar" 
                      checked={solarPower}
                      onChange={() => setSolarPower(true)}
                    />
                    <label htmlFor="solar_yes">Yes</label>
                  </div>
                  <div className="radio-item">
                    <input 
                      type="radio" 
                      id="solar_no" 
                      name="solar" 
                      checked={!solarPower}
                      onChange={() => setSolarPower(false)}
                    />
                    <label htmlFor="solar_no">No</label>
                  </div>
                </div>
                <input 
                  type="text" 
                  className="inline-input" 
                  placeholder="Enter link" 
                  value={solarPowerLink}
                  onChange={(e) => setSolarPowerLink(e.target.value)}
                />
              </div>
              <div className="form-group">
                <label>Initiatives taken for Sustainable Development</label>
                <div className="radio-group">
                  <div className="radio-item">
                    <input 
                      type="radio" 
                      id="sustainability_yes" 
                      name="sustainability" 
                      checked={sustainableDevelopment}
                      onChange={() => setSustainableDevelopment(true)}
                    />
                    <label htmlFor="sustainability_yes">Yes</label>
                  </div>
                  <div className="radio-item">
                    <input 
                      type="radio" 
                      id="sustainability_no" 
                      name="sustainability" 
                      checked={!sustainableDevelopment}
                      onChange={() => setSustainableDevelopment(false)}
                    />
                    <label htmlFor="sustainability_no">No</label>
                  </div>
                </div>
                <input 
                  type="text" 
                  className="inline-input" 
                  placeholder="Enter link" 
                  value={sustainableDevelopmentLink}
                  onChange={(e) => setSustainableDevelopmentLink(e.target.value)}
                />
              </div>
            </div>
          </div>

          {/* Sports Facilities Card */}
          <div className="card">
            <div className="card-header">
              <h2 className="card-title">Availability of Sports Facilities</h2>
              <p className="card-description">Provide details about sports facilities available.</p>
            </div>
            <div className="card-content">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Sl.No</th>
                    <th>Particulars</th>
                    <th>Area (in sq. Feet)</th>
                  </tr>
                </thead>
                <tbody>
                  {sportsFacilities.map((row, idx) => (
                    <tr key={idx}>
                      <td>{idx + 1}</td>
                      <td>{row.particular}</td>
                      <td>
                        <input
                          type="number"
                          placeholder="Enter area"
                          value={row.area}
                          onChange={(e) => updateSportsFacility(idx, 'area', e.target.value)}
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <button
                type="button"
                onClick={() => addRow(setSportsFacilities, { particular: '', area: '' })}
              >
                Add Row
              </button>
              <button
                type="button"
                onClick={() => removeRow(setSportsFacilities, sportsFacilities.length - 1)}
                disabled={sportsFacilities.length <= 1}
              >
                Remove Row
              </button>
              <p className="card-description"><em>Note: Add more rows if required.</em></p>
            </div>
          </div>

          {/* Section D Drive Link */}
          <div className="card">
            <div className="card-header">
              <h2 className="card-title">Verification Drive Link</h2>
              <p className="card-description">Provide a Google Drive link for verification of all Section D data.</p>
            </div>
            <div className="card-content">
              <div className="form-group">
                <label>Section D Drive Link</label>
                <input
                  type="text"
                  placeholder="Enter Google Drive link"
                  value={sectionDDriveLink}
                  onChange={(e) => setSectionDDriveLink(e.target.value)}
                />
              </div>
            </div>
          </div>

          <div className="submit-section">
            <button type="submit" className="submit-button">
              Submit Section D
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SectionD;