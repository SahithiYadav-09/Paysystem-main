
package com.example.demo.entity;

import jakarta.persistence.*;
import java.util.Date;

@Entity
@Table(name = "T_LOAN_ARCHIVE")
public class LoanArchive {

  
    @Id
@GeneratedValue(
    strategy = GenerationType.SEQUENCE,
    generator = "archive_seq"
)
@SequenceGenerator(
    name = "archive_seq",
    sequenceName = "SEQE_T_LOAN_ARCHIVE",
    allocationSize = 1
)
@Column(name = "ARCHIVE_ID")
private Long archiveId;
    @Column(name = "F_CPERSNO")
    private String persNo;

    @Column(name = "F_VC2LOANNAME")
    private String loanName;

    @Temporal(TemporalType.DATE)
    @Column(name = "F_DTSTART_DATE")
    private Date startDate;

    @Column(name = "F_NLOAN_TYPE")
    private String loanType;

    @Column(name = "F_NTOT_LOAN_AMT")
    private Double totLoanAmt;

    @Column(name = "F_NCURR_PRI_INST_AMT")
    private Double currentInstAmt;

    @Column(name = "F_TOT_PRI_INST")
    private Integer totNoOfInstallments;

    @Column(name = "F_NCURR_PRI_INST_NO")
    private Integer curInstallNo;

    @Column(name = "F_NBALANCE")
    private Double balanceAmt;

    @Column(name = "F_VC2BRANCHNAME")
    private String branchName;

    @Column(name = "F_CIDNO")
    private String idNo;

    @Column(name = "TOTAL_INT_INST")
    private Integer totIntInstallments;

    @Column(name = "INT_AMOUNT")
    private Double totInterestAmt;

    @Column(name = "INT_CURRENT_INST_AMOUNT")
    private Double intCurrentInstAmt;

    @Column(name = "INT_CURRENT_INST_NO")
    private Integer intCurrentInstNo;

    @Column(name = "INT_BALANCE")
    private Double intBalance;

    @Temporal(TemporalType.DATE)
    @Column(name = "F_CURRENTMNYR")
    private Date currentMonYear;

    @Column(name = "F_CLOANSTATUS")
    private String status;

    @Column(name = "LOAN_INSTALLMENT_DETAILS")
    private String loanInstallmentDetails;

    public LoanArchive() {
    }

    public String getPersNo() {
        return persNo;
    }

    public void setPersNo(String persNo) {
        this.persNo = persNo;
    }

    public String getLoanName() {
        return loanName;
    }

    public void setLoanName(String loanName) {
        this.loanName = loanName;
    }

    public Date getStartDate() {
        return startDate;
    }

    public void setStartDate(Date startDate) {
        this.startDate = startDate;
    }

    public String getLoanType() {
        return loanType;
    }

    public void setLoanType(String loanType) {
        this.loanType = loanType;
    }

    public Double getTotLoanAmt() {
        return totLoanAmt;
    }

    public void setTotLoanAmt(Double totLoanAmt) {
        this.totLoanAmt = totLoanAmt;
    }

    public Double getCurrentInstAmt() {
        return currentInstAmt;
    }

    public void setCurrentInstAmt(Double currentInstAmt) {
        this.currentInstAmt = currentInstAmt;
    }

    public Integer getTotNoOfInstallments() {
        return totNoOfInstallments;
    }

    public void setTotNoOfInstallments(Integer totNoOfInstallments) {
        this.totNoOfInstallments = totNoOfInstallments;
    }

    public Integer getCurInstallNo() {
        return curInstallNo;
    }

    public void setCurInstallNo(Integer curInstallNo) {
        this.curInstallNo = curInstallNo;
    }

    public Double getBalanceAmt() {
        return balanceAmt;
    }

    public void setBalanceAmt(Double balanceAmt) {
        this.balanceAmt = balanceAmt;
    }

    public String getBranchName() {
        return branchName;
    }

    public void setBranchName(String branchName) {
        this.branchName = branchName;
    }

    public String getIdNo() {
        return idNo;
    }

    public void setIdNo(String idNo) {
        this.idNo = idNo;
    }

    public Integer getTotIntInstallments() {
        return totIntInstallments;
    }

    public void setTotIntInstallments(Integer totIntInstallments) {
        this.totIntInstallments = totIntInstallments;
    }

    public Double getTotInterestAmt() {
        return totInterestAmt;
    }

    public void setTotInterestAmt(Double totInterestAmt) {
        this.totInterestAmt = totInterestAmt;
    }

    public Double getIntCurrentInstAmt() {
        return intCurrentInstAmt;
    }

    public void setIntCurrentInstAmt(Double intCurrentInstAmt) {
        this.intCurrentInstAmt = intCurrentInstAmt;
    }

    public Integer getIntCurrentInstNo() {
        return intCurrentInstNo;
    }

    public void setIntCurrentInstNo(Integer intCurrentInstNo) {
        this.intCurrentInstNo = intCurrentInstNo;
    }

    public Double getIntBalance() {
        return intBalance;
    }

    public void setIntBalance(Double intBalance) {
        this.intBalance = intBalance;
    }

    public Date getCurrentMonYear() {
        return currentMonYear;
    }

    public void setCurrentMonYear(Date currentMonYear) {
        this.currentMonYear = currentMonYear;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public String getLoanInstallmentDetails() {
        return loanInstallmentDetails;
    }

    public void setLoanInstallmentDetails(String loanInstallmentDetails) {
        this.loanInstallmentDetails = loanInstallmentDetails;
    }
}