package com.jobportal.controller;

import com.jobportal.dto.ApplicationRequest;
import com.jobportal.entity.Application;
import com.jobportal.entity.ApplicationStatus;
import com.jobportal.entity.User;
import com.jobportal.repository.ApplicationRepository;
import com.jobportal.repository.UserRepository;
import com.jobportal.service.ApplicationService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.security.Principal;
import java.util.List;

@RestController
@RequestMapping("/api/applications")
@RequiredArgsConstructor
public class ApplicationController {
    private final ApplicationService applicationService;
    private final UserRepository userRepository;
    private final ApplicationRepository applicationRepository;

    @PostMapping
    @PreAuthorize("hasRole('JOBSEEKER')")
    public ResponseEntity<Application> apply(@RequestBody ApplicationRequest request, Principal principal) {
        User candidate = userRepository.findByEmail(principal.getName()).orElseThrow(()->new RuntimeException("User not exist"));
        Application application = applicationService.applyToJob(
                request.getJobId(), candidate, request.getResumeUrl(), request.getCoverLetter());
        return ResponseEntity.ok(application);
    }

    @GetMapping("/candidate")
    @PreAuthorize("hasRole('JOBSEEKER')")
    public List<Application> myApplications(Principal principal) {
        User candidate = userRepository.findByEmail(principal.getName()).orElseThrow(()->new RuntimeException("User not exist"));
        return applicationService.findByCandidateId(candidate.getId());
    }

    @GetMapping("/job/{jobId}")
    @PreAuthorize("hasRole('EMPLOYER')")
    public List<Application> allApplicationsToJob(@PathVariable Long jobId) {
        return applicationService.findByJobId(jobId);
    }

    @PutMapping("/{applicationId}/status")
    @PreAuthorize("hasRole('EMPLOYER')")
    public ResponseEntity<Application> updateStatus(
            @PathVariable Long applicationId,
            @RequestParam String newStatus,
            Principal principal) {
        User employer = userRepository.findByEmail(principal.getName())
                .orElseThrow(() -> new RuntimeException("User not exist"));
        Application updated = applicationService.updateStatus(applicationId, newStatus, employer);
        return ResponseEntity.ok(updated);
    }


    @GetMapping("/{applicationId}/status")
    @PreAuthorize("hasRole('JOBSEEKER')")
    public ResponseEntity<ApplicationStatus> getStatus(
            @PathVariable Long applicationId,
            Principal principal) {
        User candidate = userRepository.findByEmail(principal.getName())
                .orElseThrow(() -> new RuntimeException("User not exist"));
        Application app = applicationRepository.findById(applicationId)
                .orElseThrow(() -> new RuntimeException("Application not found"));
        if (!app.getCandidate().getId().equals(candidate.getId())) {
            throw new RuntimeException("Unauthorized");
        }
        return ResponseEntity.ok(app.getStatus());
    }
}
