/*
CREATE TABLE T_LOAN (
    F_CPERSNO                CHAR(6)        NOT NULL,
    F_VC2LOANNAME           VARCHAR2(50),
    F_DTSTART_DATE          DATE,
    F_NLOAN_TYPE            CHAR(1),
    F_NTOT_LOAN_AMT         NUMBER,
    F_NCURR_PRI_INST_AMT    NUMBER,
    F_TOT_PRI_INST          NUMBER,
    F_NCURR_PRI_INST_NO     NUMBER,
    F_NBALANCE              NUMBER,
    F_VC2BRANCHNAME         VARCHAR2(50),
    F_CIDNO                 CHAR(6),
    TOTAL_INT_INST          NUMBER,
    INT_AMOUNT              NUMBER,
    INT_CURRENT_INST_AMOUNT NUMBER,
    INT_CURRENT_INST_NO     NUMBER,
    INT_BALANCE             NUMBER,
    F_CURRENTMNYR           DATE,
    F_CLOANSTATUS           CHAR(1),
    LOAN_INSTALLMENT_DETAILS VARCHAR2(50),

    CONSTRAINT PK_T_LOAN PRIMARY KEY (F_CPERSNO)
);
*************************************************************************************
I wCREATE TABLE T_LOAN_ARCHIVE
(
    ARCHIVE_ID NUMBER NOT NULL,

    F_CPERSNO VARCHAR2(6),
    F_VC2LOANNAME VARCHAR2(50),
    F_DTSTART_DATE DATE,
    F_NLOAN_TYPE CHAR(1),
    F_NTOT_LOAN_AMT NUMBER,
    F_NCURR_PRI_INST_AMT NUMBER,
    F_TOT_PRI_INST NUMBER,
    F_NCURR_PRI_INST_NO NUMBER,
    F_NBALANCE NUMBER,
    F_VC2BRANCHNAME VARCHAR2(50),
    F_CIDNO VARCHAR2(6),
    TOTAL_INT_INST NUMBER,
    INT_AMOUNT NUMBER,
    INT_CURRENT_INST_AMOUNT NUMBER,
    INT_CURRENT_INST_NO NUMBER,
    INT_BALANCE NUMBER,
    F_CURRENTMNYR DATE,
    F_CLOANSTATUS CHAR(1),
    LOAN_INSTALLMENT_DETAILS VARCHAR2(50),

    CONSTRAINT PK_T_LOAN_ARCHIVE
    PRIMARY KEY (ARCHIVE_ID)

);*/
package com.example.demo.service;

import com.example.demo.entity.Loan;
import com.example.demo.entity.LoanArchive;
import com.example.demo.repository.LoanArchiveRepository;
import com.example.demo.repository.LoanRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.Date;

@Service
public class LoanService {

    @Autowired
    private LoanRepository loanRepository;

    @Autowired
    private LoanArchiveRepository loanArchiveRepository;

    public Loan saveLoan(Loan loan) {

        // Mandatory Fields
        if (loan.getPersNo() == null || loan.getPersNo().trim().isEmpty()) {
            throw new RuntimeException("Pers No is mandatory");
        }

        // CIDNO = PERSNO
        loan.setIdNo(loan.getPersNo());

        // Default Branch
        loan.setBranchName("CHANDRAYANGUTTA");

        // Current System Date
        loan.setCurrentMonYear(new Date());

        // Save into T_LOAN
        Loan savedLoan = loanRepository.save(loan);

        // Save into T_LOAN_ARCHIVE
        LoanArchive archive = new LoanArchive();

        archive.setPersNo(savedLoan.getPersNo());
        archive.setLoanName(savedLoan.getLoanName());
        archive.setStartDate(savedLoan.getStartDate());
        archive.setLoanType(savedLoan.getLoanType());
        archive.setTotLoanAmt(savedLoan.getTotLoanAmt());
        archive.setCurrentInstAmt(savedLoan.getCurrentInstAmt());
        archive.setTotNoOfInstallments(savedLoan.getTotNoOfInstallments());
        archive.setCurInstallNo(savedLoan.getCurInstallNo());
        archive.setBalanceAmt(savedLoan.getBalanceAmt());
        archive.setBranchName(savedLoan.getBranchName());
        archive.setIdNo(savedLoan.getIdNo());
        archive.setTotIntInstallments(savedLoan.getTotIntInstallments());
        archive.setTotInterestAmt(savedLoan.getTotInterestAmt());
        archive.setIntCurrentInstAmt(savedLoan.getIntCurrentInstAmt());
        archive.setIntCurrentInstNo(savedLoan.getIntCurrentInstNo());
        archive.setIntBalance(savedLoan.getIntBalance());
        archive.setCurrentMonYear(savedLoan.getCurrentMonYear());
        archive.setStatus(savedLoan.getStatus());
        archive.setLoanInstallmentDetails(savedLoan.getLoanInstallmentDetails());

        loanArchiveRepository.save(archive);

        return savedLoan;
    }

    public Loan getLoanByPersNo(String persNo) {
        return loanRepository.findById(persNo)
                .orElse(null);
    }
}