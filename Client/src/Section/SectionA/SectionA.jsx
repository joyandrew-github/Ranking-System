"use client";

import { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import "./SectionA.css";

const SectionA = () => {
  const [formData, setFormData] = useState({
    institutionName: "",
    yearEstablished: "",
    address: "",
    pinCode: "",
    state: "",
    website: "",
    headName: "",
    instituteType: [],
    instituteCategory: [],
    affiliatedUniversity: "",
    aicteApproval: "",
    nbaAccredited: "",
    nbaValidityDate: "",
    naacAccredited: "",
    naacScore: "",
    naacValidityDate: "",
    otherAccreditation: "",
    applicantName: "",
    applicantDesignation: "",
    applicantContact: "",
    applicantEmail: "",
    driveLink: "",
  });
  const [loading, setLoading] = useState(false);
  const [submissionId, setSubmissionId] = useState(null);
  const [isEditing, setIsEditing] = useState(false);

  // Fetch existing Section A data on component mount
  useEffect(() => {
    const fetchSectionA = async () => {
      const token = localStorage.getItem("token");
      if (!token) {
        toast.error("Please log in to access this form");
        return;
      }

      try {
        setLoading(true);
        // Fetch current user's institute if it exists
        const response = await axios.get(
          `http://localhost:3000/api/institution/institutes`,
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );
        if (response.data) {
          setIsEditing(true);
          const inst = response.data;
          setFormData({
            institutionName: inst.name || "",
            yearEstablished: inst.yearEstablished ? String(inst.yearEstablished) : "",
            address: inst.address || "",
            pinCode: inst.pinCode || "",
            state: inst.state || "",
            website: inst.website || "",
            headName: inst.headName || "",
            instituteType: inst.ownership ? [
              inst.ownership === 'GOVERNMENT' ? 'Government' :
              inst.ownership === 'PRIVATE_AIDED' ? 'Private aided' :
              inst.ownership === 'PRIVATE_UNAIDED' ? 'Private un-aided' :
              'Others'
            ] : [],
            instituteCategory: inst.category ? [
              inst.category === 'CENTRAL_UNIVERSITY' ? 'Central University' :
              inst.category === 'STATE_UNIVERSITY' ? 'State University' :
              'Deemed to be University'
            ] : [],
            affiliatedUniversity: inst.affiliatedUniversity || "",
            aicteApproval: inst.aicteApproval || "",
            nbaAccredited: inst.nbaAccredited ? 'yes' : 'no',
            nbaValidityDate: inst.nbaAccredited ? inst.nbaAccredited.slice(0,10) : "",
            naacAccredited: inst.naacScore ? 'yes' : 'no',
            naacScore: inst.naacScore ? String(inst.naacScore) : "",
            naacValidityDate: inst.naacValidity ? inst.naacValidity.slice(0,10) : "",
            otherAccreditation: inst.otherAccreditations || "",
            applicantName: inst.applicantName || "",
            applicantDesignation: inst.applicantDesignation || "",
            applicantContact: inst.applicantContact || "",
            applicantEmail: inst.applicantEmail || "",
            driveLink: "",
          });
          toast.info("Loaded existing institute details");
        }
      } catch (error) {
        if (error.response?.status !== 404) {
          toast.error(error.response?.data?.error || "Failed to fetch Section A data");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchSectionA();
  }, []);

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleCheckboxChange = (field, value, checked) => {
    setFormData((prev) => ({
      ...prev,
      [field]: checked
        ? [...prev[field], value]
        : prev[field].filter((item) => item !== value),
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");
    if (!token) {
      toast.error("Please log in to submit the form");
      return;
    }

    // Map frontend formData to backend field names and enums
    const mapOwnership = (arr) => {
      if (arr.includes('Government')) return 'GOVERNMENT';
      if (arr.includes('Private aided')) return 'PRIVATE_AIDED';
      if (arr.includes('Private un-aided')) return 'PRIVATE_UNAIDED';
      if (arr.includes('Others')) return 'OTHERS';
      return undefined;
    };
    const mapCategory = (arr) => {
      if (arr.includes('Central University')) return 'CENTRAL_UNIVERSITY';
      if (arr.includes('State University')) return 'STATE_UNIVERSITY';
      if (arr.includes('Deemed to be University')) return 'DEEMED_TO_BE_UNIVERSITY';
      return undefined;
    };

    const payload = {
      name: formData.institutionName,
      yearEstablished: parseInt(formData.yearEstablished || '0', 10),
      address: formData.address,
      pinCode: formData.pinCode,
      state: formData.state,
      website: formData.website,
      headName: formData.headName,
      ownership: mapOwnership(formData.instituteType),
      category: mapCategory(formData.instituteCategory),
      affiliatedUniversity: formData.affiliatedUniversity || null,
      aicteApproval: formData.aicteApproval || null,
      nbaAccredited: formData.nbaAccredited === 'yes' ? formData.nbaValidityDate || null : null,
      naacScore: formData.naacAccredited === 'yes' && formData.naacScore ? parseFloat(formData.naacScore) : null,
      naacValidity: formData.naacAccredited === 'yes' ? formData.naacValidityDate || null : null,
      otherAccreditations: formData.otherAccreditation || null,
      applicantName: formData.applicantName,
      applicantDesignation: formData.applicantDesignation,
      applicantContact: formData.applicantContact,
      applicantEmail: formData.applicantEmail,
    };

    try {
      setLoading(true);
      const url = `http://localhost:3000/api/institution/institutes`;
      const method = isEditing ? "put" : "post";

      await axios[method](url, payload, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!isEditing) setIsEditing(true);
      toast.success(isEditing ? "Institute details updated successfully" : "Institute details submitted successfully");
    } catch (error) {
      toast.error(error.response?.data?.error || "Failed to submit Section A");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    const token = localStorage.getItem("token");
    if (!token || !submissionId) {
      toast.error("No submission to delete or not logged in");
      return;
    }

    try {
      setLoading(true);
      await axios.delete(`${process.env.NEXT_PUBLIC_API_URL}/api/section-a/${submissionId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setFormData({
        institutionName: "",
        yearEstablished: "",
        address: "",
        pinCode: "",
        state: "",
        website: "",
        headName: "",
        instituteType: [],
        instituteCategory: [],
        affiliatedUniversity: "",
        aicteApproval: "",
        nbaAccredited: "",
        nbaValidityDate: "",
        naacAccredited: "",
        naacScore: "",
        naacValidityDate: "",
        otherAccreditation: "",
        applicantName: "",
        applicantDesignation: "",
        applicantContact: "",
        applicantEmail: "",
        driveLink: "",
      });
      setSubmissionId(null);
      setIsEditing(false);
      toast.success("Section A deleted successfully");
    } catch (error) {
      toast.error(error.response?.data?.error || "Failed to delete Section A");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-container">
      <div className="content-wrapper">
        <div className="header-section">
          <h1 className="main-title">Section A: Institution Details Form</h1>
          <p className="main-description">
            Please provide accurate information about your educational institution. All fields marked with an asterisk
            (*) are required for processing your application.
          </p>
        </div>

        {loading && <p>Loading...</p>}

        <form onSubmit={handleSubmit} className="form-container">
          {/* Basic Institution Details */}
          <div className="card">
            <div className="card-header">
              <h2 className="card-title">Basic Institution Details</h2>
              <p className="card-description">Provide fundamental information about your institution</p>
            </div>
            <div className="card-content">
              <div className="grid-2">
                <div className="form-group">
                  <label htmlFor="institutionName">Name of the Institution *</label>
                  <input
                    id="institutionName"
                    type="text"
                    value={formData.institutionName}
                    onChange={(e) => handleInputChange("institutionName", e.target.value)}
                    placeholder="Enter institution name"
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="yearEstablished">Year of Establishment *</label>
                  <input
                    id="yearEstablished"
                    type="number"
                    value={formData.yearEstablished}
                    onChange={(e) => handleInputChange("yearEstablished", e.target.value)}
                    placeholder="e.g., 1995"
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="address">Address of the Institution *</label>
                <textarea
                  id="address"
                  value={formData.address}
                  onChange={(e) => handleInputChange("address", e.target.value)}
                  placeholder="Enter complete address"
                  rows={3}
                  required
                />
              </div>

              <div className="grid-3">
                <div className="form-group">
                  <label htmlFor="pinCode">Pin Code *</label>
                  <input
                    id="pinCode"
                    type="number"
                    value={formData.pinCode}
                    onChange={(e) => handleInputChange("pinCode", e.target.value)}
                    placeholder="000000"
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="state">State</label>
                  <select
                    id="state"
                    onChange={(e) => handleInputChange("state", e.target.value)}
                    value={formData.state}
                  >
                    <option value="">Select state</option>
                    <option value="andhra-pradesh">Andhra Pradesh</option>
                    <option value="karnataka">Karnataka</option>
                    <option value="tamil-nadu">Tamil Nadu</option>
                    <option value="telangana">Telangana</option>
                    <option value="maharashtra">Maharashtra</option>
                    <option value="gujarat">Gujarat</option>
                    <option value="rajasthan">Rajasthan</option>
                    <option value="uttar-pradesh">Uttar Pradesh</option>
                    <option value="west-bengal">West Bengal</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div className="form-group">
                  <label htmlFor="website">Institute Website</label>
                  <input
                    id="website"
                    type="url"
                    value={formData.website}
                    onChange={(e) => handleInputChange("website", e.target.value)}
                    placeholder="https://www.example.com"
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="headName">Name of Head of the Institution</label>
                <input
                  id="headName"
                  type="text"
                  value={formData.headName}
                  onChange={(e) => handleInputChange("headName", e.target.value)}
                  placeholder="Enter head's name"
                />
              </div>
            </div>
          </div>

          {/* Institute Classification */}
          <div className="card">
            <div className="card-header">
              <h2 className="card-title">Institute Classification</h2>
              <p className="card-description">Select the appropriate type and category for your institution</p>
            </div>
            <div className="card-content">
              <div className="form-group">
                <label className="section-label">Institute Type</label>
                <div className="checkbox-grid">
                  {["Government", "Private aided", "Private un-aided"].map((type) => (
                    <div key={type} className="checkbox-item">
                      <input
                        type="checkbox"
                        id={`type-${type}`}
                        checked={formData.instituteType.includes(type)}
                        onChange={(e) => handleCheckboxChange("instituteType", type, e.target.checked)}
                      />
                      <label htmlFor={`type-${type}`}>{type}</label>
                    </div>
                  ))}
                  <div className="checkbox-item">
                    <input
                      type="checkbox"
                      id="type-others"
                      checked={formData.instituteType.includes("Others")}
                      onChange={(e) => handleCheckboxChange("instituteType", "Others", e.target.checked)}
                    />
                    <label htmlFor="type-others">Others (please specify):</label>
                    <input
                      type="text"
                      placeholder="Specify other type"
                      className="inline-input"
                      onChange={(e) =>
                        handleInputChange("instituteType", [
                          ...formData.instituteType.filter((t) => t !== "Others"),
                          e.target.value || "Others",
                        ])
                      }
                      disabled={!formData.instituteType.includes("Others")}
                    />
                  </div>
                </div>
              </div>

              <div className="separator"></div>

              <div className="form-group">
                <label className="section-label">Institute Category</label>
                <div className="checkbox-grid">
                  {["Central University", "State University", "Deemed to be University"].map((category) => (
                    <div key={category} className="checkbox-item">
                      <input
                        type="checkbox"
                        id={`category-${category}`}
                        checked={formData.instituteCategory.includes(category)}
                        onChange={(e) => handleCheckboxChange("instituteCategory", category, e.target.checked)}
                      />
                      <label htmlFor={`category-${category}`}>{category}</label>
                    </div>
                  ))}
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="affiliatedUniversity">Name of the Affiliated University</label>
                <input
                  id="affiliatedUniversity"
                  type="text"
                  value={formData.affiliatedUniversity}
                  onChange={(e) => handleInputChange("affiliatedUniversity", e.target.value)}
                  placeholder="Enter affiliated university name"
                />
              </div>

              <div className="form-group">
                <label htmlFor="aicteApproval">AICTE Approval No and Date</label>
                <input
                  id="aicteApproval"
                  type="text"
                  value={formData.aicteApproval}
                  onChange={(e) => handleInputChange("aicteApproval", e.target.value)}
                  placeholder="Enter approval number and date"
                />
              </div>
            </div>
          </div>

          {/* Accreditation Information */}
          <div className="card">
            <div className="card-header">
              <h2 className="card-title">Accreditation Information</h2>
              <p className="card-description">Provide details about your institution's accreditation status</p>
            </div>
            <div className="card-content">
              <div className="form-group">
                <label className="section-label">Is institute accredited by NBA?</label>
                <div className="radio-group">
                  <div className="radio-item">
                    <input
                      type="radio"
                      id="nba-yes"
                      name="nbaAccredited"
                      checked={formData.nbaAccredited === "yes"}
                      onChange={() => handleInputChange("nbaAccredited", "yes")}
                    />
                    <label htmlFor="nba-yes">Yes</label>
                  </div>
                  <div className="radio-item">
                    <input
                      type="radio"
                      id="nba-no"
                      name="nbaAccredited"
                      checked={formData.nbaAccredited === "no"}
                      onChange={() => handleInputChange("nbaAccredited", "no")}
                    />
                    <label htmlFor="nba-no">No</label>
                  </div>
                </div>
                {formData.nbaAccredited === "yes" && (
                  <div className="form-group">
                    <label htmlFor="nbaValidityDate">Latest date of validity</label>
                    <input
                      id="nbaValidityDate"
                      type="date"
                      value={formData.nbaValidityDate}
                      onChange={(e) => handleInputChange("nbaValidityDate", e.target.value)}
                    />
                  </div>
                )}
              </div>

              <div className="separator"></div>

              <div className="form-group">
                <label className="section-label">Is institute accredited by NAAC?</label>
                <div className="radio-group">
                  <div className="radio-item">
                    <input
                      type="radio"
                      id="naac-yes"
                      name="naacAccredited"
                      checked={formData.naacAccredited === "yes"}
                      onChange={() => handleInputChange("naacAccredited", "yes")}
                    />
                    <label htmlFor="naac-yes">Yes</label>
                  </div>
                  <div className="radio-item">
                    <input
                      type="radio"
                      id="naac-no"
                      name="naacAccredited"
                      checked={formData.naacAccredited === "no"}
                      onChange={() => handleInputChange("naacAccredited", "no")}
                    />
                    <label htmlFor="naac-no">No</label>
                  </div>
                </div>
                {formData.naacAccredited === "yes" && (
                  <div className="grid-2">
                    <div className="form-group">
                      <label htmlFor="naacScore">NAAC Score</label>
                      <input
                        id="naacScore"
                        type="text"
                        value={formData.naacScore}
                        onChange={(e) => handleInputChange("naacScore", e.target.value)}
                        placeholder="e.g., 3.25"
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="naacValidityDate">Latest validity date</label>
                      <input
                        id="naacValidityDate"
                        type="date"
                        value={formData.naacValidityDate}
                        onChange={(e) => handleInputChange("naacValidityDate", e.target.value)}
                      />
                    </div>
                  </div>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="otherAccreditation">Details of Other Accreditation (e.g., ABET, etc.)</label>
                <textarea
                  id="otherAccreditation"
                  value={formData.otherAccreditation}
                  onChange={(e) => handleInputChange("otherAccreditation", e.target.value)}
                  placeholder="Enter details of other accreditations"
                  rows={3}
                />
              </div>
            </div>
          </div>

          {/* Applicant Details */}
          <div className="card">
            <div className="card-header">
              <h2 className="card-title">Applicant Details</h2>
              <p className="card-description">Information about the person submitting this application</p>
            </div>
            <div className="card-content">
              <div className="grid-2">
                <div className="form-group">
                  <label htmlFor="applicantName">Name of the Applicant *</label>
                  <input
                    id="applicantName"
                    type="text"
                    value={formData.applicantName}
                    onChange={(e) => handleInputChange("applicantName", e.target.value)}
                    placeholder="Enter applicant's full name"
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="applicantDesignation">Designation of the Applicant *</label>
                  <input
                    id="applicantDesignation"
                    type="text"
                    value={formData.applicantDesignation}
                    onChange={(e) => handleInputChange("applicantDesignation", e.target.value)}
                    placeholder="e.g., Principal, Director"
                    required
                  />
                </div>
              </div>

              <div className="grid-2">
                <div className="form-group">
                  <label htmlFor="applicantContact">Applicant Contact Number *</label>
                  <input
                    id="applicantContact"
                    type="tel"
                    value={formData.applicantContact}
                    onChange={(e) => handleInputChange("applicantContact", e.target.value)}
                    placeholder="+91 9876543210"
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="applicantEmail">Email of the Applicant *</label>
                  <input
                    id="applicantEmail"
                    type="email"
                    value={formData.applicantEmail}
                    onChange={(e) => handleInputChange("applicantEmail", e.target.value)}
                    placeholder="applicant@institution.edu"
                    required
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="submit-section">
            <button type="submit" className="submit-button" disabled={loading}>
              {isEditing ? "Update Application" : "Submit Application"}
            </button>
            {isEditing && (
              <button
                type="button"
                className="delete-button"
                onClick={handleDelete}
                disabled={loading}
              >
                Delete Application
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
};

export default SectionA;