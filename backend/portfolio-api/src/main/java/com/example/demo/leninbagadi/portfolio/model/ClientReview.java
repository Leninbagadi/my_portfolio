// ClientReview.java
package com.example.demo.leninbagadi.portfolio.model;

import com.fasterxml.jackson.annotation.JsonBackReference;
import jakarta.persistence.*;

import java.time.LocalDateTime;

@Entity
@Table(name = "client_reviews")
public class ClientReview {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "project_id", nullable = false)
    @JsonBackReference
    private Project project;

    @Column(nullable = false)
    private String clientName;

    private String companyOrRole;

    @Column(nullable = false)
    private int rating;

    @Column(columnDefinition = "NVARCHAR(MAX)", nullable = false)
    private String comment;

    @Column(nullable = false)
    private boolean approved = false;

    private LocalDateTime createdAt = LocalDateTime.now();

    public ClientReview() {}

    @Transient
    public String getProjectTitle() {
        return project != null ? project.getTitle() : "";
    }

    @Transient
    public String getProjectSlug() {
        return project != null ? project.getSlug() : "";
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public Project getProject() { return project; }
    public void setProject(Project project) { this.project = project; }
    public String getClientName() { return clientName; }
    public void setClientName(String clientName) { this.clientName = clientName; }
    public String getCompanyOrRole() { return companyOrRole; }
    public void setCompanyOrRole(String companyOrRole) { this.companyOrRole = companyOrRole; }
    public int getRating() { return rating; }
    public void setRating(int rating) { this.rating = rating; }
    public String getComment() { return comment; }
    public void setComment(String comment) { this.comment = comment; }
    public boolean isApproved() { return approved; }
    public void setApproved(boolean approved) { this.approved = approved; }
    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
}