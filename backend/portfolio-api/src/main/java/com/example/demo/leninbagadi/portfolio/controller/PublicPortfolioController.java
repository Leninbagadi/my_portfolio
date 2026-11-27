package com.example.demo.leninbagadi.portfolio.controller;

import com.example.demo.leninbagadi.portfolio.dto.InquiryRequest;
import com.example.demo.leninbagadi.portfolio.dto.ReviewRequest;
import com.example.demo.leninbagadi.portfolio.model.Project;
import com.example.demo.leninbagadi.portfolio.model.SiteSettings;
import com.example.demo.leninbagadi.portfolio.repository.SiteSettingsRepository;
import com.example.demo.leninbagadi.portfolio.service.InquiryService;
import com.example.demo.leninbagadi.portfolio.service.ProjectService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/public")
public class PublicPortfolioController {

    private final ProjectService projectService;
    private final InquiryService inquiryService;
    private final SiteSettingsRepository settingsRepository;

    public PublicPortfolioController(ProjectService projectService,
                                     InquiryService inquiryService,
                                     SiteSettingsRepository settingsRepository) {
        this.projectService = projectService;
        this.inquiryService = inquiryService;
        this.settingsRepository = settingsRepository;
    }

    @GetMapping("/settings")
    public SiteSettings getSettings() {
        return settingsRepository.findById(1L).orElseGet(() -> settingsRepository.save(new SiteSettings()));
    }

    @GetMapping("/projects")
    public List<Project> getProjects() {
        return projectService.getPublicProjects();
    }

    @PostMapping("/reviews")
    public Map<String, String> submitReview(@Valid @RequestBody ReviewRequest request) {
        projectService.submitReview(request);
        return Map.of("message", "Review submitted for approval");
    }

    @PostMapping("/inquiries")
    public Map<String, String> submitInquiry(@Valid @RequestBody InquiryRequest request) {
        inquiryService.saveInquiry(request);
        return Map.of("message", "Inquiry logged successfully");
    }
}