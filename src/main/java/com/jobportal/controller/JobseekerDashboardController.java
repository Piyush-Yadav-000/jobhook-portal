package com.jobportal.controller;

import com.jobportal.entity.Application;
import com.jobportal.entity.User;
import com.jobportal.repository.ApplicationRepository;
import com.jobportal.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.security.Principal;
import java.util.List;

@RestController
@RequestMapping("/api/jobseeker/dashboard")
@RequiredArgsConstructor
public class JobseekerDashboardController {
    private final UserRepository userRepository;
    private final ApplicationRepository applicationRepository;

    // List all applications made by this jobseeker
    @GetMapping("/applications")
    @PreAuthorize("hasRole('JOBSEEKER')")
    public ResponseEntity<List<Application>> myApplications(Principal principal) {
        User seeker = userRepository.findByEmail(principal.getName())
                .orElseThrow(() -> new RuntimeException("User not found"));
        return ResponseEntity.ok(applicationRepository.findByCandidateId(seeker.getId()));
    }
}
