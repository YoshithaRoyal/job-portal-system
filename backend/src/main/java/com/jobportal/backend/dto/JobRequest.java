package com.jobportal.backend.dto;

import com.jobportal.backend.model.JobType;
import lombok.Data;

@Data
public class JobRequest {
    private String title;
    private String description;
    private String location;
    private String skillsRequired;
    private String experience;
    private String salaryRange;
    private JobType jobType;
}
