/*package com.example.demo.repository;

import com.example.demo.entity.LoanArchive;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface LoanArchiveRepository extends JpaRepository<LoanArchive, String> {
}*/
package com.example.demo.repository;

import com.example.demo.entity.LoanArchive;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface LoanArchiveRepository extends JpaRepository<LoanArchive, Long> {

}