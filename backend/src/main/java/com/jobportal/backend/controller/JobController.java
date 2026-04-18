package com.jobportal.backend.controller;

import com.jobportal.backend.dto.JobRequest;
import com.jobportal.backend.dto.MessageResponse;
import com.jobportal.backend.model.Job;
import com.jobportal.backend.model.User;
import com.jobportal.backend.repository.JobRepository;
import com.jobportal.backend.repository.UserRepository;
import com.jobportal.backend.security.CustomUserDetails;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/jobs")
@RequiredArgsConstructor
public class JobController {

    private final JobRepository jobRepository;
    private final UserRepository userRepository;

    @GetMapping
    public ResponseEntity<List<Job>> getAllActiveJobs(@RequestParam(required = false) String search) {
        if (search != null && !search.isEmpty()) {
            return ResponseEntity.ok(jobRepository.findByTitleContainingIgnoreCaseAndIsActiveTrue(search));
        }
        return ResponseEntity.ok(jobRepository.findByIsActiveTrueOrderByCreatedAtDesc());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Job> getJobById(@PathVariable Long id) {
        return jobRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PreAuthorize("hasRole('EMPLOYER')")
    @PostMapping
    public ResponseEntity<?> createJob(@RequestBody JobRequest jobRequest, 
                                       @AuthenticationPrincipal CustomUserDetails userDetails) {
        User employer = userRepository.findById(userDetails.getId()).orElseThrow();
        
        Job job = new Job();
        job.setEmployer(employer);
        job.setTitle(jobRequest.getTitle());
        job.setDescription(jobRequest.getDescription());
        job.setLocation(jobRequest.getLocation());
        job.setSkillsRequired(jobRequest.getSkillsRequired());
        job.setExperience(jobRequest.getExperience());
        job.setSalaryRange(jobRequest.getSalaryRange());
        job.setJobType(jobRequest.getJobType());
        
        jobRepository.save(job);
        
        return ResponseEntity.ok(new MessageResponse("Job posted successfully!"));
    }

    @PreAuthorize("hasRole('EMPLOYER')")
    @PutMapping("/{id}")
    public ResponseEntity<?> updateJob(@PathVariable Long id, @RequestBody JobRequest jobRequest, @AuthenticationPrincipal CustomUserDetails userDetails) {
        Job job = jobRepository.findById(id).orElseThrow();
        // ideally add check: if (!job.getEmployer().getId().equals(userDetails.getId())) return unauthorized
        
        job.setTitle(jobRequest.getTitle());
        job.setDescription(jobRequest.getDescription());
        job.setLocation(jobRequest.getLocation());
        job.setSkillsRequired(jobRequest.getSkillsRequired());
        job.setExperience(jobRequest.getExperience());
        job.setSalaryRange(jobRequest.getSalaryRange());
        job.setJobType(jobRequest.getJobType());
        
        jobRepository.save(job);
        return ResponseEntity.ok(new MessageResponse("Job updated successfully!"));
    }

    @PreAuthorize("hasRole('EMPLOYER')")
    @GetMapping("/employer")
    public ResponseEntity<List<Job>> getEmployerJobs(@AuthenticationPrincipal CustomUserDetails userDetails) {
        return ResponseEntity.ok(jobRepository.findByEmployerIdOrderByCreatedAtDesc(userDetails.getId()));
    }
    
    @PreAuthorize("hasRole('EMPLOYER') or hasRole('ADMIN')")
    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteJob(@PathVariable Long id, @AuthenticationPrincipal CustomUserDetails userDetails) {
        // ideally check if employer owns this job or is admin
        jobRepository.deleteById(id);
        return ResponseEntity.ok(new MessageResponse("Job deleted successfully"));
    }
}
