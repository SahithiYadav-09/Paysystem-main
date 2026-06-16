import React, { useState } from "react";
import axios from "axios";
import { useParams, Link,useNavigate } from "react-router-dom";

export default function PayUpdationDetail() {
  const { type } = useParams();

const navigate = useNavigate();
const [selectedLoan, setSelectedLoan] = useState("");


  const [persNo, setPersNo] = useState("");
const [loanName, setLoanName] = useState("");








  const navLinks = [
    "credits",
    "debits",
    "recoveries",
    "core",
    "loans",
    "exceptions",
    "temp-update",
     "closed-loan",
    "eol-hpl-ccl",
    "lf-recovery",
  ];
const handleFetch = () => {
  if (!selectedLoan) {
    alert("Please select a loan");
    return;
  }

  navigate("/loan-details", {
    state: {
      selectedLoan: selectedLoan,   // 🔥 FIXED
      persNo: persNo
    }
  });
};
  return (
    <div className="page-container pay-updation">
      <h1 className="page-title">{type.toUpperCase()} REPORT</h1>

      {/* 🔹 Personnel Input */}
      <div className="report-box">
        <div style={{ display: "flex", gap: "20px", alignItems: "center" }}>
          <label>Enter Personnel ID No</label>
        <input
  className="text-box"
  value={persNo}
  onChange={(e) => setPersNo(e.target.value)}
/>
          <span style={{ fontSize: "13px", color: "#7d746a" }}>
            Press Tab
          </span>
        </div>
      </div>

      {/* 🔹 Navigation Links */}
      <div className="report-box">
        <div className="report-links">
          {navLinks.map((item, idx) => (
            <Link
              key={idx}
              to={`/updations/pay/${item}`}
              className="report-link"
            >
              {item.toUpperCase()}
            </Link>
          ))}
        </div>
      </div>

      {/* 🔹 Details Table */}
      <div className="report-box">
        <table className="custom-table">
          <thead>
            <tr>
              <th>PERSON NO</th>
              <th>ID NO</th>
              <th>NAME</th>
              <th>DESIGNATION</th>
              <th>GENDER</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td colSpan="5">Values (per each column)</td>
            </tr>
          </tbody>
        </table>

        
      </div>

      {/* 🔹 Credits Form (ONLY show when credits) */}
      {type === "credits" && (
        
        <div className="report-box">
          <div className="form-grid">
            <div>
               <table className="custom-table">
          <thead>
            <tr>
              <th>DOB</th>
              <th>Date of Ret</th>
              <th>DOJ-GOVT</th>
              <th>DOJ-GRDO</th>
              <th>DOJ</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td colSpan="5">Values (per each column)</td>
            </tr>
          </tbody>
        </table>

        <table className="custom-table">
          <thead>
            <tr>
              <th>BANK A/C</th>
              <th>GPF A/C</th>
              <th>PAN NO</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td colSpan="3">Values (per each column)</td>
            </tr>
          </tbody>
        </table>
              <label>Credit 1</label>
              <input className="text-box" />

              <label>Credit 2</label>
              <input className="text-box" />

              <label>Credit 3</label>
              <input className="text-box" />

              <label>Others (Non-taxable)</label>
              <input className="text-box" />

              <label>Individual Remarks</label>
              <input className="text-box" />
            </div>

            <div>
              <label>Credit Remark 1</label>
              <input className="text-box" />

              <label>Credit Remark 2</label>
              <input className="text-box" />

              <label>Credit Remark 3</label>
              <input className="text-box" />
            </div>
          </div>

          <button className="submit-btn">SUBMIT</button>
        </div>
 
 
     

      )}
      {/* 🔹 Core Form (ONLY show when core) */}
{type === "core" && (
  <div className="report-box">
    <div className="form-grid">
      <div>
        <label>CCS MemNo</label>
        <input className="text-box" />

        <label>CCS Subscription</label>
        <input className="text-box" />

        <label>GPF Subscription</label>
        <input className="text-box" />

        <label>Income Tax</label>
        <input className="text-box" />

        
      </div>

      
    </div>

    <button className="submit-btn">Save</button>
  </div>
)}

{/* 🔹 Loans Table */}
{type === "loans" && (
  <div className="report-box">
    <h2 className="report-heading"></h2>

    <table className="custom-table">
      <thead>
        <tr>
          <th>DTE</th>
          <th>DIVISION</th>
          <th>BASIC</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Value 1</td>
          <td>Value 2</td>
          <td>Value 3</td>
        </tr>
      </tbody>
    </table>
  </div>
)}

      {/* 🔹 Bottom Table (ONLY for Credits) */}
{type === "credits" && (
  <div className="report-box">
    <h2 className="report-heading">Total Earnings</h2>
    <table className="custom-table">
      <tbody>
        <tr>
          <td>Column 1</td>
          <td>Column 2</td>
          <td>Column 3</td>
          <td>Column 4</td>
          <td>Column 5</td>
        </tr>
        <tr>
          <td colSpan="5">Values here</td>
        </tr>
      </tbody>
    </table>
  </div>
)}
{/* 🔹 Loans Form (ONLY show when loans) */}
{type === "loans" && (
  <div className="report-box">
    <div className="form-grid">
      <div>
        <label>Select Loan</label>
      <select
  className="text-box"
  value={selectedLoan}
  onChange={(e) => setSelectedLoan(e.target.value)}
>
          <option value="">Select Loan </option>
          <option>GPF</option>
          <option>HBA</option>
          <option>PC</option>
          <option>SCOOTER</option>
          <option>CAR</option>
          <option>DASSERA</option>
          <option>DEEPAWALI</option>
          <option>SANKRANTHI</option>
          <option>RAMZAN</option>
          <option>CHRISTMAS</option>
          <option>WELFARE</option>
          <option>C_ATTACH</option>
        </select>
      </div>
    </div>

   <button
  className="submit-btn"
  onClick={handleFetch}
>
  FETCH
</button>
  </div>
)}

{type === "exceptions" && (
  <div className="report-box">
     <table className="custom-table">
      <thead>
        <tr>
          <th>DIRECTORATE</th>
          <th>DIVISION</th>
          <th>LEVEL/BASIC</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Value 1</td>
          <td>Value 2</td>
          <td>Value 3</td>
        </tr>
      </tbody>
    </table>
    <br></br>
    <h2 className="report-heading">Exceptions</h2>

    <table className="custom-table">
      <thead>
        <tr>
          <th>Exception</th>
          <th>Amount</th>
          <th>From Date</th>
          <th>To Date</th>
          <th>More Informatio</th>
          <th>Remarks</th>
        </tr>
      </thead>
     
       <tbody>
        <tr>
          <td>Column 1</td>
          <td>Column 2</td>
          <td>Column 3</td>
          <td>Column 4</td>
          <td>Column 5</td>
           <td>Column 6</td>
        </tr>
        <tr>
         
        </tr>
      </tbody>
    </table>

    <button className="submit-btn"  style={{ marginTop: "10px" }}>
      Add 
    </button><br></br>
     <button className="submit-btn"  style={{ marginTop: "10px" }}>
      Delete
    </button>
  </div>
)}

 {type === "temp-update" && (
        <div className="report-box">
          <h2 className="report-heading"></h2>
           <table className="custom-table">
      <thead>
        <tr>
          <th>DIRECTORATE</th>
          <th>DIVISION</th>
          <th>BASIC</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Value 1</td>
          <td>Value 2</td>
          <td>Value 3</td>
        </tr>
      </tbody>
    </table>
    <br></br>
    
    <table className="custom-table">
      <thead>
        <tr>
          <th>Type</th>
          <th>Name</th>
          <th>Amount</th>
          <th>From Date</th>
          <th>To Date</th>
          <th>Purpose</th>
        </tr>
      </thead>
     
       <tbody>
        <tr>
          <td>Column 1</td>
          <td>Column 2</td>
          <td>Column 3</td>
          <td>Column 4</td>
          <td>Column 5</td>
           <td>Column 6</td>
        </tr>
        <tr>
         
        </tr>
      </tbody>
    </table>

    <button className="submit-btn"  style={{ marginTop: "10px" }}>
      Add 
    </button><br></br>
     <button className="submit-btn"  style={{ marginTop: "10px" }}>
      Delete
    </button>
  </div>
)}

 {type === "closed-loan" && (
        <div className="report-box">
          <h2 className="report-heading">Closed Loans</h2>


<table className="custom-table">
      <thead>
        <tr>
          <th>SNo</th>
          <th>Check</th>
          <th>PersNo</th>
          <th>IDNO</th>
          <th>Loan Name</th>
          <th>int balance</th>
          <th>Dt of LastInst</th>
        </tr>
      </thead>
     
       <tbody>
        <tr>
          <td>Column 1</td>
          <td>Column 2</td>
          <td>Column 3</td>
          <td>Column 4</td>
          <td>Column 5</td>
           <td>Column 6</td>
           <td>Column 7</td>
        </tr>
        <tr>
         
        </tr>
      </tbody>
    </table>
 <button className="submit-btn"  style={{ marginTop: "10px" }}>
      Continue Recovery
    </button><br></br>
    </div>
 )}

{/* 🔹 Allowances / Recoveries Row-wise Form */}


    </div>
  );
}