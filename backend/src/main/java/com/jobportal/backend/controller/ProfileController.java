package com.jobportal.backend.controller;

import com.jobportal.backend.dto.MessageResponse;
import com.jobportal.backend.model.CompanyProfile;
import com.jobportal.backend.model.SeekerProfile;
import com.jobportal.backend.repository.CompanyProfileRepository;
import com.jobportal.backend.repository.SeekerProfileRepository;
import com.jobportal.backend.security.CustomUserDetails;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/profiles")
@RequiredArgsConstructor
public class ProfileController {

    private final SeekerProfileRepository seekerProfileRepository;
    private final CompanyProfileRepository companyProfileRepository;

    @PreAuthorize("hasRole('SEEKER')")
    @GetMapping("/seeker")
    public ResponseEntity<SeekerProfile> getSeekerProfile(@AuthenticationPrincipal CustomUserDetails userDetails) {
        return seekerProfileRepository.findByUserId(userDetails.getId())
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PreAuthorize("hasRole('EMPLOYER')")
    @GetMapping("/employer")
    public ResponseEntity<CompanyProfile> getEmployerProfile(@AuthenticationPrincipal CustomUserDetails userDetails) {
        return companyProfileRepository.findByUserId(userDetails.getId())
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PreAuthorize("hasRole('SEEKER')")
    @PutMapping("/seeker")
    public ResponseEntity<?> updateSeekerProfile(@RequestBody SeekerProfile updateDetails, 
                                                 @AuthenticationPrincipal CustomUserDetails userDetails) {
        SeekerProfile profile = seekerProfileRepository.findByUserId(userDetails.getId()).orElseThrow();
        profile.setBio(updateDetails.getBio());
        profile.setSkills(updateDetails.getSkills());
        profile.setContactNumber(updateDetails.getContactNumber());
        seekerProfileRepository.save(profile);
        return ResponseEntity.ok(new MessageResponse("Profile updated successfully"));
    }

    @PreAuthorize("hasRole('EMPLOYER')")
    @PutMapping("/employer")
    public ResponseEntity<?> updateCompanyProfile(@RequestBody CompanyProfile updateDetails, 
                                                  @AuthenticationPrincipal CustomUserDetails userDetails) {
        CompanyProfile profile = companyProfileRepository.findByUserId(userDetails.getId()).orElseThrow();
        profile.setCompanyName(updateDetails.getCompanyName());
        profile.setCompanyDescription(updateDetails.getCompanyDescription());
        profile.setWebsite(updateDetails.getWebsite());
        companyProfileRepository.save(profile);
        return ResponseEntity.ok(new MessageResponse("Company profile updated"));
    }
}
