package com.jobportal.backend.repository;

import com.jobportal.backend.model.Job;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface JobRepository extends JpaRepository<Job, Long> {
    List<Job> findByIsActiveTrueOrderByCreatedAtDesc();
    List<Job> findByEmployerIdOrderByCreatedAtDesc(Long employerId);
    List<Job> findByTitleContainingIgnoreCaseAndIsActiveTrue(String title);
}
