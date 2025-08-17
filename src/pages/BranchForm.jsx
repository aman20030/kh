import React, { useState } from "react";
import "./BranchForm.css";

export default function BranchForm() {
  const [apiFields, setApiFields] = useState([
    { apiName: "", apiUrl: "" }
  ]);

  const addApiField = () => {
    setApiFields([...apiFields, { apiName: "", apiUrl: "" }]);
  };

  const handleApiChange = (index, field, value) => {
    const updatedFields = [...apiFields];
    updatedFields[index][field] = value;
    setApiFields(updatedFields);
  };

  return (
    <div className="form-container">
      <div className="form-row">
        <input type="text" placeholder="Branch Name" />
        <input type="text" placeholder="Branch POC" />
        <div className="phone-group">
          <select>
            <option>+91</option>
            <option>+1</option>
            <option>+44</option>
          </select>
          <input type="text" placeholder="Phone Number" />
        </div>
      </div>

      <div className="form-row">
        <input type="text" placeholder="Address" />
        <input type="text" placeholder="Geo Location" />
      </div>

      <div className="form-row">
        <input type="text" placeholder="Address" />
        <div className="phone-group">
          <select>
            <option>+91</option>
            <option>+1</option>
            <option>+44</option>
          </select>
          <input type="text" placeholder="Store Phone Number" />
        </div>
      </div>

      {apiFields.map((field, index) => (
        <div key={index}>
          <div className="form-row">
            <input
              type="text"
              placeholder="API Name"
              value={field.apiName}
              onChange={(e) => handleApiChange(index, "apiName", e.target.value)}
            />
            <input
              type="text"
              placeholder="Add API URL"
              value={field.apiUrl}
              onChange={(e) => handleApiChange(index, "apiUrl", e.target.value)}
            />
          </div>
          {index === apiFields.length - 1 && (
            <button
              type="button"
              className="add-btn"
              onClick={addApiField}
            >
              + Add New API
            </button>
          )}
        </div>
      ))}

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          marginTop: "20px",
        }}
      >
        <button
          style={{
            backgroundColor: "#2962ff",
            color: "white",
            width: "100px",
            height: "36px",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
          }}
        >
          Submit
        </button>
      </div>
    </div>
  );
}
