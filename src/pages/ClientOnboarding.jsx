import React, { useState } from "react";
import "./ClientOnboarding.css";
import { useNavigate } from "react-router-dom";
import { FaBell, FaUserCircle } from "react-icons/fa";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";

export default function ClientOnboarding() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    clientName: "",
    clientType: "",
    accountManager: "",
    phone: "",
    address: "",
    geoLocation: "",
    state: "",
    city: "",
    billingTerms: "",
    contractStart: "",
    contractEnd: "",
    invoiceProcessing: "",
    sla: "",
  });
  const [clientLogo, setClientLogo] = useState(null);
  const [contractFile, setContractFile] = useState(null);
  const [startFocus, setStartFocus] = useState(false);
  const [endFocus, setEndFocus] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleFileChange = (e, type) => {
    const file = e.target.files[0];
    if (type === "logo") setClientLogo(file);
    else setContractFile(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData, clientLogo, contractFile);
  };

  return (
    <>
      <div className="onboard-header">
        <h2>Client Onboarding</h2>
        <div className="actions">
          <FaBell />
          <FaUserCircle />
        </div>
      </div>

      <div className="client-onboarding">
        <form onSubmit={handleSubmit}>
          <div className="form-row">
            <input
              type="text"
              name="clientName"
              placeholder="Client Name"
              value={formData.clientName}
              onChange={handleChange}
            />
            <input
              type="text"
              name="clientType"
              placeholder="Client Type"
              value={formData.clientType}
              onChange={handleChange}
            />
          </div>

          <div className="form-row">
            <input
              type="text"
              name="accountManager"
              placeholder="Account Manager"
              value={formData.accountManager}
              onChange={handleChange}
            />

            <div style={{ flex: 1.1 }}>
              <PhoneInput
                country={"in"}
                placeholder="Phone Number"
                value={formData.phone}
                onChange={(phone) => setFormData({ ...formData, phone })}
                inputClass="phone-field"
              />
            </div>

            <input
              type="text"
              name="address"
              placeholder="Address"
              value={formData.address}
              onChange={handleChange}
            />
            <input
              type="text"
              name="geoLocation"
              placeholder="Geo Location"
              value={formData.geoLocation}
              onChange={handleChange}
            />
          </div>

          <div className="form-row">
            <input
              type="text"
              name="state"
              placeholder="State"
              value={formData.state}
              onChange={handleChange}
            />
            <input
              type="text"
              name="city"
              placeholder="City"
              value={formData.city}
              onChange={handleChange}
            />
          </div>

          <div className="form-row">
            <input
              type="text"
              name="billingTerms"
              placeholder="Billing Terms"
              value={formData.billingTerms}
              onChange={handleChange}
            />
            <div className="upload-input-wrapper">
              <input
                type="text"
                placeholder="Upload Client Logo"
                readOnly
                value={clientLogo ? clientLogo.name : ""}
                onClick={() => document.getElementById("logoFile").click()}
              />
              <input
                type="file"
                id="logoFile"
                style={{ display: "none" }}
                onChange={(e) => handleFileChange(e, "logo")}
              />
              <button
                type="button"
                onClick={() => document.getElementById("logoFile").click()}
              >
                Upload
              </button>
            </div>
          </div>

          <div className="form-row">
            <input
  type={!startFocus ? "text" : "date"}          // ✅ yaha contractStartFocus mat likho
  placeholder="Contract Start Date"
  name="contractStart"
  value={formData.contractStart}
  onChange={handleChange}
  onFocus={() => setStartFocus(true)}
  onBlur={() => setStartFocus(false)}
/>
            <input
              type={!endFocus ? "text" : "date"}
              placeholder="Contract End Date"
              name="contractEnd"
              value={formData.contractEnd}
              onChange={handleChange}
              onFocus={() => setEndFocus(true)}
              onBlur={() => setEndFocus(false)}
            />
          </div>

          <div className="form-row">
            <input
              type="text"
              name="invoiceProcessing"
              placeholder="Invoice Processing"
              value={formData.invoiceProcessing}
              onChange={handleChange}
            />
            <div className="upload-input-wrapper">
              <input
                type="text"
                placeholder="Contract Upload (PDF)"
                readOnly
                value={contractFile ? contractFile.name : ""}
                onClick={() => document.getElementById("contractFile").click()}
              />
              <input
                type="file"
                id="contractFile"
                style={{ display: "none" }}
                onChange={(e) => handleFileChange(e, "contract")}
              />
              <button
                type="button"
                onClick={() => document.getElementById("contractFile").click()}
              >
                Upload
              </button>
            </div>
          </div>

          <div className="branch-buttons">
            <button type="button">View Branches</button>
            <button type="button" onClick={() => navigate("/Branch-form")}>
              Add Branch +
            </button>
          </div>

          <div className="sla-section">
            <label>
              <b>SLA</b>
            </label>
            <textarea
              name="sla"
              value={formData.sla}
              onChange={handleChange}
            ></textarea>
          </div>

          <div className="submit-btn">
            <button type="submit">Submit</button>
          </div>
        </form>
      </div>
    </>
  );
}
