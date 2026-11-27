package com.example.demo.leninbagadi.portfolio.repository;

import com.example.demo.leninbagadi.portfolio.model.Inquiry;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface InquiryRepository extends JpaRepository<Inquiry, Long> {
    List<Inquiry> findAllByOrderBySubmittedAtDesc();
}