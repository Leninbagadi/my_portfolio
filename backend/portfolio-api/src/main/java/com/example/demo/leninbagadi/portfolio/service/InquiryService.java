// InquiryService.java
package com.example.demo.leninbagadi.portfolio.service;

import com.example.demo.leninbagadi.portfolio.dto.InquiryRequest;
import com.example.demo.leninbagadi.portfolio.model.Inquiry;
import com.example.demo.leninbagadi.portfolio.repository.InquiryRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class InquiryService {

    private final InquiryRepository inquiryRepository;

    public InquiryService(InquiryRepository inquiryRepository) {
        this.inquiryRepository = inquiryRepository;
    }

    @Transactional
    public Inquiry saveInquiry(InquiryRequest request) {
        Inquiry inquiry = new Inquiry();
        inquiry.setSenderName(request.getName().trim());
        inquiry.setSenderEmail(request.getEmail().trim());
        inquiry.setEngagementType(request.getProjectType());
        inquiry.setBudgetTier(request.getBudget());
        inquiry.setMessage(request.getMessage().trim());
        inquiry.setStatus("NEW");
        return inquiryRepository.save(inquiry);
    }

    public List<Inquiry> getAllInquiries() {
        return inquiryRepository.findAllByOrderBySubmittedAtDesc();
    }

    @Transactional
    public Inquiry updateStatus(Long id, String status) {
        Inquiry inquiry = inquiryRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Inquiry not found"));
        inquiry.setStatus(status);
        return inquiryRepository.save(inquiry);
    }

    @Transactional
    public void deleteInquiry(Long id) {
        inquiryRepository.deleteById(id);
    }
}