package com.jobportal.backend.repository;

import com.jobportal.backend.model.Application;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ApplicationRepository extends JpaRepository<Application, Long> {
    List<Application> findBySeekerIdOrderByAppliedAtDesc(Long seekerId);
    List<Application> findByJobIdOrderByAppliedAtDesc(Long jobId);
    boolean existsBySeekerIdAndJobId(Long seekerId, Long jobId);
}
