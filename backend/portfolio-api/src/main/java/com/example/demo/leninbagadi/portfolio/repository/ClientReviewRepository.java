package com.example.demo.leninbagadi.portfolio.repository;

import com.example.demo.leninbagadi.portfolio.model.ClientReview;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ClientReviewRepository extends JpaRepository<ClientReview, Long> {
    List<ClientReview> findAllByOrderByCreatedAtDesc();
    List<ClientReview> findByProjectSlugAndApprovedTrueOrderByCreatedAtDesc(String slug);
}