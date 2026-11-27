package com.example.demo.leninbagadi.portfolio.config;

import com.example.demo.leninbagadi.portfolio.model.Project;
import com.example.demo.leninbagadi.portfolio.repository.ProjectRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.util.List;

@Component
public class DataSeeder implements CommandLineRunner {

    private final ProjectRepository projectRepository;

    public DataSeeder(ProjectRepository projectRepository) {
        this.projectRepository = projectRepository;
    }

    @Override
    public void run(String... args) {
        if (projectRepository.count() > 0) {
            return;
        }

        Project p1 = new Project();
        p1.setSlug("attendance-management-system");
        p1.setTitle("Attendance & Shift Management System");
        p1.setCategory("Enterprise Software");
        p1.setSummary("Built an internal attendance and shift-tracking platform with role-based access control, automated shift rules, and daily reporting dashboards for HR and operations teams.");
        p1.setMetrics("Replaced manual attendance spreadsheets with automated shift logs");
        p1.setTags("React.js,Java,Spring Boot,MS SQL Server,RBAC");
        p1.setDisplayOrder(1);

        Project p2 = new Project();
        p2.setSlug("task-management-system");
        p2.setTitle("Department Task Management System");
        p2.setCategory("Internal Operations");
        p2.setSummary("Developed a department-level task assignment and status tracking tool allowing team leads to assign work, monitor deadlines, and generate progress reports.");
        p2.setMetrics("Centralized task tracking across departments with role-based permissions");
        p2.setTags("React.js,Java,Spring Boot,MS SQL Server");
        p2.setDisplayOrder(2);

        Project p3 = new Project();
        p3.setSlug("cinematography-booking-portal");
        p3.setTitle("Cinematography Portfolio & Event Booking Site");
        p3.setCategory("Client Web App");
        p3.setSummary("Created a photography and videography showcase with an online event slot booking flow and a private admin dashboard for uploading and organizing media.");
        p3.setMetrics("Direct online slot inquiries with self-managed gallery uploads");
        p3.setTags("React (Vite),Spring Boot,SQL Server,Admin Panel");
        p3.setDisplayOrder(3);

        Project p4 = new Project();
        p4.setSlug("file-transfer-dashboard");
        p4.setTitle("Cross-Device File Transfer Dashboard");
        p4.setCategory("Cloud Web App");
        p4.setSummary("Built a browser-based file transfer tool that lets users upload files quickly from any device while restricting file retrieval to an authenticated admin view.");
        p4.setMetrics("Fast browser uploads backed by cloud storage buckets");
        p4.setTags("React (Vite),Supabase,Netlify");
        p4.setDisplayOrder(4);

        projectRepository.saveAll(List.of(p1, p2, p3, p4));
    }
}