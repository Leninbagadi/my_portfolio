package com.example.demo.leninbagadi.portfolio.controller;

import com.example.demo.leninbagadi.portfolio.model.ClientReview;
import com.example.demo.leninbagadi.portfolio.model.Inquiry;
import com.example.demo.leninbagadi.portfolio.model.Project;
import com.example.demo.leninbagadi.portfolio.model.SiteSettings;
import com.example.demo.leninbagadi.portfolio.repository.SiteSettingsRepository;
import com.example.demo.leninbagadi.portfolio.service.InquiryService;
import com.example.demo.leninbagadi.portfolio.service.ProjectService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/admin")
public class AdminController {

    private final ProjectService projectService;
    private final InquiryService inquiryService;
    private final SiteSettingsRepository settingsRepository;

    public AdminController(ProjectService projectService,
                           InquiryService inquiryService,
                           SiteSettingsRepository settingsRepository) {
        this.projectService = projectService;
        this.inquiryService = inquiryService;
        this.settingsRepository = settingsRepository;
    }

    @PatchMapping("/settings/white-label")
    public ResponseEntity<SiteSettings> toggleWhiteLabel() {
        SiteSettings settings = settingsRepository.findById(1L).orElse(new SiteSettings());
        settings.setShowWhiteLabel(!settings.isShowWhiteLabel());
        return ResponseEntity.ok(settingsRepository.save(settings));
    }

    @GetMapping("/reviews")
    public ResponseEntity<List<ClientReview>> getAllReviews() {
        return ResponseEntity.ok(projectService.getAllReviewsForAdmin());
    }

    @PatchMapping("/reviews/{id}/toggle")
    public ResponseEntity<ClientReview> toggleReview(@PathVariable Long id) {
        return ResponseEntity.ok(projectService.toggleReviewApproval(id));
    }

    @DeleteMapping("/reviews/{id}")
    public ResponseEntity<Void> deleteReview(@PathVariable Long id) {
        projectService.deleteReview(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/inquiries")
    public ResponseEntity<List<Inquiry>> getAllInquiries() {
        return ResponseEntity.ok(inquiryService.getAllInquiries());
    }

    @PatchMapping("/inquiries/{id}/status")
    public ResponseEntity<Inquiry> updateInquiryStatus(@PathVariable Long id, @RequestBody Map<String, String> body) {
        return ResponseEntity.ok(inquiryService.updateStatus(id, body.getOrDefault("status", "REPLIED")));
    }

    @DeleteMapping("/inquiries/{id}")
    public ResponseEntity<Void> deleteInquiry(@PathVariable Long id) {
        inquiryService.deleteInquiry(id);
        return ResponseEntity.noContent().build();
    }

    @PostMapping("/projects")
    public ResponseEntity<Project> createOrUpdateProject(@RequestBody Project project) {
        return ResponseEntity.ok(projectService.saveProject(project));
    }

    @DeleteMapping("/projects/{id}")
    public ResponseEntity<Void> deleteProject(@PathVariable Long id) {
        projectService.deleteProject(id);
        return ResponseEntity.noContent().build();
    }
}