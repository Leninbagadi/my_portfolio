package com.example.demo.leninbagadi.portfolio.model;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "site_settings")
public class SiteSettings {

    @Id
    private Long id = 1L;

    private boolean showWhiteLabel = false;

    public SiteSettings() {}

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public boolean isShowWhiteLabel() { return showWhiteLabel; }
    public void setShowWhiteLabel(boolean showWhiteLabel) { this.showWhiteLabel = showWhiteLabel; }
}