import React, { useState } from "react";
import axios from "axios";

import { useLocation } from "react-router-dom";
const handleNumber = (setter) => (e) => {
  const value = e.target.value.replace(/[^0-9.]/g, "");
  setter(value);
};


export default function LoanDetails() {

 // const [persNo, setPersNo] = useState("");
const [loanName, setLoanName] = useState("");
  
  const location = useLocation();
  const persNoFromPrev = location.state?.persNo || "";
const selectedLoan = location.state?.selectedLoan || "";
  const [startDate, setStartDate] = useState("");
const [status, setStatus] = useState("");

const [totLoanAmt, setTotLoanAmt] = useState("");
const [totNoOfInstallments, setTotNoOfInstallments] = useState("");
const [curInstallNo, setCurInstallNo] = useState("");
const [currentInstAmt, setCurrentInstAmt] = useState("");
const [balanceAmt, setBalanceAmt] = useState("");

const [totInterestAmt, setTotInterestAmt] = useState("");
const [totIntInstallments, setTotIntInstallments] = useState("");
const [intCurrentInstNo, setIntCurrentInstNo] = useState("");
const [intCurrentInstAmt, setIntCurrentInstAmt] = useState("");
const [intBalance, setIntBalance] = useState("");

const [loanInstallmentDetails, setLoanInstallmentDetails] = useState("");


const saveLoan = async () => {
  const payload = {
    //persNo: "123456",
    persNo: persNoFromPrev,
    loanName: selectedLoan,
    startDate,
    totLoanAmt,
    currentInstAmt,
    totNoOfInstallments,
    curInstallNo,
    balanceAmt,
    totIntInstallments,
    totInterestAmt,
    intCurrentInstAmt,
    intCurrentInstNo,
    intBalance,
    status,
    loanInstallmentDetails
  };

  try {
    const response = await axios.post(
      "http://localhost:8080/api/loans/save",
      payload
    );

    console.log(response.data);
    alert("Loan Saved Successfully");
  } catch (error) {
    console.error(error);
    alert("Error Saving Loan");
  }
};
  return (
 
    <div className="page-container">
      <h1>Updations-Pay Data-Loans</h1><br></br>


      <h4 style={{ textAlign: "center"}}>
        Selected Loan: {selectedLoan}
      </h4>
<br></br>
<div><table style={{ margin: "0 auto" }}><tbody>
      <tr>
        <td style={{ paddingRight: "5px" }}>
          <label for="loanStartDate">Loan Start Date:</label>
   <input
  type="date"
  id="loanStartDate"
  value={startDate}
  onChange={(e) => setStartDate(e.target.value)}
/>
        </td>
        <td style={{ paddingLeft: "10px" }}>
          <label>Loan Status</label>
        </td>
        <td style={{ paddingRight: "5px" }}>
         <input
  className="text-box"
  value={status}
  onChange={(e) => setStatus(e.target.value)}
/>
        </td>
        <td style={{ paddingRight: "40px" }}><button className="submit-btn">CHANGE</button></td>    
<td>P-Principle /I-Interest / C-Close</td>
<td>M-Continue Principle Installment</td>
<td>N-Continue Interest Installment</td>
</tr></tbody></table>

  
</div><br></br>

<h2>Principle details</h2>
  <div className="report-box">
  <table style={{ margin: "0 auto" }}><tbody>
      <tr>
        <td style={{ paddingRight: "5px" }}>
          <label>Total Amount</label>
        </td>
        <td style={{ paddingRight: "20px" }}>
         <input type="number" min="0"
  className="text-box"
  value={totLoanAmt}
  onChange={(e) => setTotLoanAmt(e.target.value)}
/>
        </td>

        <td style={{ paddingRight: "5px" }}>
          <label>Total number of Installments</label>
        </td>
        <td>
          <input
  className="text-box" type="number" min="0"
  value={totNoOfInstallments}
  onChange={(e) => setTotNoOfInstallments(e.target.value)}
/>
        </td>
      </tr>

      <tr>
        <td style={{ paddingRight: "5px" }}>
          <label>Current Installment Number</label>
        </td>
        <td style={{ paddingRight: "20px" }}>
         <input type="number" min="0"
  className="text-box"
  value={curInstallNo}
  onChange={(e) => setCurInstallNo(e.target.value)}
/>
        </td>

        <td style={{ paddingRight: "5px" }}>
          <label>Current Installment Amount</label>
        </td>
        <td>
        <input type="number" min="0"
  className="text-box"
  value={currentInstAmt}
  onChange={(e) => setCurrentInstAmt(e.target.value)}
/>
        </td>
          <td style={{ paddingRight: "5px" }}>
          <label>Balance Amount</label>
        </td>
        <td>
          <input type="number" min="0"
  className="text-box"
  value={balanceAmt}
  onChange={(e) => setBalanceAmt(e.target.value)}
/>
        </td>
         <td style={{ paddingRight: "40px" }}><button className="submit-btn">GO</button></td>
      </tr>
      <tr>
        <td    colSpan="2" style={{ textAlign: "center" }}>
          <label>Details of Installment</label>
        </td>
       <td colSpan="2" style={{ textAlign: "center" }}>
          <input
  className="text-box"
  value={loanInstallmentDetails}
  onChange={(e) => setLoanInstallmentDetails(e.target.value)}
/>
        </td>

        
      </tr>

    </tbody>
  </table>
</div><br></br>

            <h2>Interest details</h2>
      <div className="report-box">
          <table style={{ margin: "0 auto" }}><tbody>
      <tr>
        <td style={{ paddingRight: "5px" }}>
          <label>Total Interest</label>
        </td>
        <td style={{ paddingRight: "20px" }}>
         <input
  type="number" min="0"
  className="text-box"
  value={totInterestAmt}
  onChange={(e) => setTotInterestAmt(e.target.value)}
/>
        </td>

        <td style={{ paddingRight: "5px" }}>
          <label>Total number of Installments</label>
        </td>
        <td>
         <input
  type="number" min="0"
  className="text-box"
  value={totIntInstallments}
  onChange={(e) => setTotIntInstallments(e.target.value)}
/>
        </td>
      </tr>

      <tr>
        <td style={{ paddingRight: "5px" }}>
          <label>Current Installment Number</label>
        </td>
        <td style={{ paddingRight: "20px" }}>
         <input
  type="number" min="0"
  className="text-box"
  value={intCurrentInstNo}
  onChange={(e) => setIntCurrentInstNo(e.target.value)}
/>
        </td>

        <td style={{ paddingRight: "5px" }}>
          <label>Current Installment Amount</label>
        </td>
        <td>
         <input
  type="number" min="0"
  className="text-box"
  value={intCurrentInstAmt}
  onChange={(e) => setIntCurrentInstAmt(e.target.value)}
/>
        </td>
          <td style={{ paddingRight: "5px" }}>
          <label>Balance Interest</label>
        </td>
        <td>
<input
  type="number" min="0"
  className="text-box"
  value={intBalance}
  onChange={(e) => setIntBalance(e.target.value)}
/>
        </td>
         <td style={{ paddingRight: "40px" }}><button className="submit-btn">GO</button></td>
      </tr>
      

    </tbody>
  </table>
  

            </div>
<button
  className="submit-btn"
  onClick={saveLoan}
>
  INSERT / UPDATE
</button>
            
    </div>
  );
}