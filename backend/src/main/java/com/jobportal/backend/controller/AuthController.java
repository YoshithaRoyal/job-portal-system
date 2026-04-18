package com.jobportal.backend.controller;

import com.jobportal.backend.dto.JwtResponse;
import com.jobportal.backend.dto.LoginRequest;
import com.jobportal.backend.dto.MessageResponse;
import com.jobportal.backend.dto.SignupRequest;
import com.jobportal.backend.model.CompanyProfile;
import com.jobportal.backend.model.Role;
import com.jobportal.backend.model.SeekerProfile;
import com.jobportal.backend.model.User;
import com.jobportal.backend.repository.CompanyProfileRepository;
import com.jobportal.backend.repository.SeekerProfileRepository;
import com.jobportal.backend.repository.UserRepository;
import com.jobportal.backend.security.CustomUserDetails;
import com.jobportal.backend.security.JwtUtil;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {

    private final AuthenticationManager authenticationManager;
    private final UserRepository userRepository;
    private final SeekerProfileRepository seekerProfileRepository;
    private final CompanyProfileRepository companyProfileRepository;
    private final PasswordEncoder encoder;
    private final JwtUtil jwtUtil;

    @PostMapping("/login")
    public ResponseEntity<?> authenticateUser(@Valid @RequestBody LoginRequest loginRequest) {

        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(loginRequest.getEmail(), loginRequest.getPassword()));

        SecurityContextHolder.getContext().setAuthentication(authentication);
        String jwt = jwtUtil.generateToken(authentication);

        CustomUserDetails userDetails = (CustomUserDetails) authentication.getPrincipal();     
        String role = userDetails.getAuthorities().iterator().next().getAuthority();

        return ResponseEntity.ok(new JwtResponse(jwt, 
                                                 userDetails.getId(), 
                                                 userDetails.getUsername(), 
                                                 role));
    }

    @PostMapping("/register")
    public ResponseEntity<?> registerUser(@Valid @RequestBody SignupRequest signUpRequest) {
        if (userRepository.existsByEmail(signUpRequest.getEmail())) {
            return ResponseEntity
                    .badRequest()
                    .body(new MessageResponse("Error: Email is already in use!"));
        }

        // Create new user's account
        User user = new User();
        user.setEmail(signUpRequest.getEmail());
        user.setPassword(encoder.encode(signUpRequest.getPassword()));
        user.setFirstName(signUpRequest.getFirstName());
        user.setLastName(signUpRequest.getLastName());
        
        Role role = signUpRequest.getRole() != null ? signUpRequest.getRole() : Role.SEEKER;
        user.setRole(role);

        User savedUser = userRepository.save(user);

        // Create associated profile depending on role
        if (role == Role.SEEKER) {
            SeekerProfile profile = new SeekerProfile();
            profile.setUser(savedUser);
            seekerProfileRepository.save(profile);
        } else if (role == Role.EMPLOYER) {
            CompanyProfile profile = new CompanyProfile();
            profile.setUser(savedUser);
            profile.setCompanyName(signUpRequest.getFirstName() + " Company"); // default name
            companyProfileRepository.save(profile);
        }

        return ResponseEntity.ok(new MessageResponse("User registered successfully!"));
    }
}
