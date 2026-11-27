// ProjectService.java
package com.example.demo.leninbagadi.portfolio.service;

import com.example.demo.leninbagadi.portfolio.dto.ReviewRequest;
import com.example.demo.leninbagadi.portfolio.model.ClientReview;
import com.example.demo.leninbagadi.portfolio.model.Project;
import com.example.demo.leninbagadi.portfolio.repository.ClientReviewRepository;
import com.example.demo.leninbagadi.portfolio.repository.ProjectRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class ProjectService {

    private final ProjectRepository projectRepository;
    private final ClientReviewRepository reviewRepository;

    public ProjectService(ProjectRepository projectRepository, ClientReviewRepository reviewRepository) {
        this.projectRepository = projectRepository;
        this.reviewRepository = reviewRepository;
    }

    @Transactional(readOnly = true)
    public List<Project> getPublicProjects() {
        List<Project> projects = projectRepository.findAllByOrderByDisplayOrderAsc();
        for (Project project : projects) {
            List<ClientReview> approvedOnly = project.getReviews().stream()
                    .filter(ClientReview::isApproved)
                    .collect(Collectors.toList());
            project.setReviews(approvedOnly);
        }
        return projects;
    }

    @Transactional
    public ClientReview submitReview(ReviewRequest request) {
        Project project = projectRepository.findBySlug(request.getProjectSlug())
                .orElseThrow(() -> new IllegalArgumentException("Project not found: " + request.getProjectSlug()));

        ClientReview review = new ClientReview();
        review.setProject(project);
        review.setClientName(request.getName().trim());
        review.setCompanyOrRole(request.getRole() != null ? request.getRole().trim() : "");
        review.setRating(request.getRating());
        review.setComment(request.getComment().trim());
        review.setApproved(false);

        return reviewRepository.save(review);
    }

    public List<ClientReview> getAllReviewsForAdmin() {
        return reviewRepository.findAllByOrderByCreatedAtDesc();
    }

    @Transactional
    public ClientReview toggleReviewApproval(Long reviewId) {
        ClientReview review = reviewRepository.findById(reviewId)
                .orElseThrow(() -> new IllegalArgumentException("Review not found"));
        review.setApproved(!review.isApproved());
        return reviewRepository.save(review);
    }

    @Transactional
    public void deleteReview(Long reviewId) {
        reviewRepository.deleteById(reviewId);
    }

    @Transactional
    public Project saveProject(Project project) {
        return projectRepository.save(project);
    }

    @Transactional
    public void deleteProject(Long projectId) {
        projectRepository.deleteById(projectId);
    }
}