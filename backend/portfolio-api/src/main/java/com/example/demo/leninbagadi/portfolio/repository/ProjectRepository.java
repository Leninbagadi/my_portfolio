package com.example.demo.leninbagadi.portfolio.repository;

import com.example.demo.leninbagadi.portfolio.model.Project;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface ProjectRepository extends JpaRepository<Project, Long> {
    List<Project> findAllByOrderByDisplayOrderAsc();
    Optional<Project> findBySlug(String slug);
}