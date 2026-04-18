package com.jobportal.backend.model;

import jakarta.persistence.*;
import lombok.Data;

@Data
@Entity
@Table(name = "seeker_profiles")
public class SeekerProfile {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @OneToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    private String resumeUrl;
    
    @Column(columnDefinition = "TEXT")
    private String skills; // Stored as comma-separated or JSON
    
    @Column(columnDefinition = "TEXT")
    private String bio;
    
    private String contactNumber;
}
