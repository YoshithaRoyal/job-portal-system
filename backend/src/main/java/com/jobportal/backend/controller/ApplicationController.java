package com.jobportal.backend.controller;

import com.jobportal.backend.dto.MessageResponse;
import com.jobportal.backend.model.Application;
import com.jobportal.backend.model.ApplicationStatus;
import com.jobportal.backend.model.Job;
import com.jobportal.backend.model.Notification;
import com.jobportal.backend.model.User;
import com.jobportal.backend.repository.ApplicationRepository;
import com.jobportal.backend.repository.JobRepository;
import com.jobportal.backend.repository.NotificationRepository;
import com.jobportal.backend.repository.UserRepository;
import com.jobportal.backend.security.CustomUserDetails;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/applications")
@RequiredArgsConstructor
public class ApplicationController {

    private final ApplicationRepository applicationRepository;
    private final JobRepository jobRepository;
    private final UserRepository userRepository;
    private final NotificationRepository notificationRepository;
    private final com.jobportal.backend.repository.SeekerProfileRepository seekerProfileRepository;

    @PreAuthorize("hasRole('SEEKER')")
    @PostMapping("/job/{jobId}")
    public ResponseEntity<?> applyForJob(@PathVariable Long jobId, 
                                         @AuthenticationPrincipal CustomUserDetails userDetails) {
        if (applicationRepository.existsBySeekerIdAndJobId(userDetails.getId(), jobId)) {
            return ResponseEntity.badRequest().body(new MessageResponse("Already applied to this job."));
        }

        Job job = jobRepository.findById(jobId).orElseThrow();
        User seeker = userRepository.findById(userDetails.getId()).orElseThrow();

        Application application = new Application();
        application.setJob(job);
        application.setSeeker(seeker);
        
        seekerProfileRepository.findByUserId(seeker.getId()).ifPresent(profile -> {
            application.setResumeUrl(profile.getResumeUrl());
        });
        
        applicationRepository.save(application);

        // Notify employer
        Notification notification = new Notification();
        notification.setUser(job.getEmployer());
        notification.setMessage("New application received for job: " + job.getTitle());
        notificationRepository.save(notification);

        return ResponseEntity.ok(new MessageResponse("Applied successfully!"));
    }

    @PreAuthorize("hasRole('SEEKER')")
    @GetMapping("/seeker")
    public ResponseEntity<List<Application>> getSeekerApplications(@AuthenticationPrincipal CustomUserDetails userDetails) {
        return ResponseEntity.ok(applicationRepository.findBySeekerIdOrderByAppliedAtDesc(userDetails.getId()));
    }

    @PreAuthorize("hasRole('EMPLOYER')")
    @GetMapping("/job/{jobId}")
    public ResponseEntity<List<Application>> getJobApplications(@PathVariable Long jobId) {
        return ResponseEntity.ok(applicationRepository.findByJobIdOrderByAppliedAtDesc(jobId));
    }

    @PreAuthorize("hasRole('EMPLOYER')")
    @PutMapping("/{id}/status")
    public ResponseEntity<?> updateApplicationStatus(@PathVariable Long id, 
                                                     @RequestParam ApplicationStatus status) {
        Application application = applicationRepository.findById(id).orElseThrow();
        application.setStatus(status);
        applicationRepository.save(application);

        // Notify seeker
        Notification notification = new Notification();
        notification.setUser(application.getSeeker());
        notification.setMessage("Your application status for " + application.getJob().getTitle() + " has been updated to: " + status);
        notificationRepository.save(notification);

        return ResponseEntity.ok(new MessageResponse("Application status updated to " + status));
    }

    @PreAuthorize("hasRole('SEEKER')")
    @DeleteMapping("/{id}")
    public ResponseEntity<?> withdrawApplication(@PathVariable Long id, @AuthenticationPrincipal CustomUserDetails userDetails) {
        Application application = applicationRepository.findById(id).orElseThrow();
        
        if (!application.getSeeker().getId().equals(userDetails.getId())) {
            return ResponseEntity.status(403).body(new MessageResponse("Unauthorized"));
        }
        
        applicationRepository.delete(application);
        return ResponseEntity.ok(new MessageResponse("Application withdrawn successfully!"));
    }

    @PreAuthorize("hasRole('EMPLOYER')")
    @GetMapping("/employer/stats")
    public ResponseEntity<?> getEmployerStats(@AuthenticationPrincipal CustomUserDetails userDetails) {
        java.util.List<Job> jobs = jobRepository.findByEmployerIdOrderByCreatedAtDesc(userDetails.getId());
        long totalCandidates = 0;
        for (Job j : jobs) {
            totalCandidates += applicationRepository.findByJobIdOrderByAppliedAtDesc(j.getId()).size();
        }
        return ResponseEntity.ok(java.util.Map.of("jobs", jobs.size(), "candidates", totalCandidates));
    }

    @PreAuthorize("hasRole('SEEKER')")
    @GetMapping("/seeker/stats")
    public ResponseEntity<?> getSeekerStats(@AuthenticationPrincipal CustomUserDetails userDetails) {
        long totalApps = applicationRepository.findBySeekerIdOrderByAppliedAtDesc(userDetails.getId()).size();
        return ResponseEntity.ok(java.util.Map.of("applications", totalApps));
    }
}
