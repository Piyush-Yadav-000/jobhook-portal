package com.jobportal.controller;

import com.jobportal.dto.UserProfileCompleteRequest;
import com.jobportal.dto.UserProfileUpdateRequest;
import com.jobportal.entity.Education;
import com.jobportal.entity.Experience;
import com.jobportal.entity.Skill;
import com.jobportal.entity.User;
import com.jobportal.repository.UserRepository;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.util.StringUtils;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.File;
import java.io.IOException;
import java.security.Principal;
import java.util.UUID;

@RestController
@RequestMapping("/api/profile")
@RequiredArgsConstructor
public class UserProfileController {

    private final UserRepository userRepository;
    private static final String UPLOAD_DIR = System.getProperty("user.dir") + File.separator + "uploads";

    @PostMapping("/upload-picture")
    @Transactional
    public ResponseEntity<?> uploadProfilePicture(@RequestParam("file") MultipartFile file, Principal principal) throws IOException {
        User user = userRepository.findByEmail(principal.getName()).orElseThrow(() -> new RuntimeException("User not exist"));
        String extension = StringUtils.getFilenameExtension(file.getOriginalFilename());
        String filename = UUID.randomUUID().toString() + (extension != null ? ("." + extension) : "");
        File uploadDirFile = new File(UPLOAD_DIR);
        if (!uploadDirFile.exists()) uploadDirFile.mkdirs();
        File dest = new File(uploadDirFile, filename);
        file.transferTo(dest);
        user.setProfilePictureUrl("/uploads/" + filename);
        userRepository.save(user);
        return ResponseEntity.ok("Profile picture uploaded at /uploads/" + filename);
    }

    @PostMapping("/upload-resume")
    @Transactional
    public ResponseEntity<?> uploadResume(@RequestParam("file") MultipartFile file, Principal principal) throws IOException {
        User user = userRepository.findByEmail(principal.getName()).orElseThrow(() -> new RuntimeException("User not exist"));
        String extension = StringUtils.getFilenameExtension(file.getOriginalFilename());
        String filename = UUID.randomUUID().toString() + (extension != null ? ("." + extension) : "");
        File uploadDirFile = new File(UPLOAD_DIR);
        if (!uploadDirFile.exists()) uploadDirFile.mkdirs();
        File dest = new File(uploadDirFile, filename);
        file.transferTo(dest);
        user.setResumeUrl("/uploads/" + filename);
        userRepository.save(user);
        return ResponseEntity.ok("Resume uploaded at /uploads/" + filename);
    }

    @PutMapping
    @PreAuthorize("hasAnyRole('JOBSEEKER','EMPLOYER')")
    public ResponseEntity<?> updateProfile(@RequestBody UserProfileUpdateRequest req, Principal principal) {
        User user = userRepository.findByEmail(principal.getName())
                .orElseThrow(() -> new RuntimeException("User not exist"));
        if (req.getName() != null) user.setFirstName(req.getName());
        if (req.getPhone() != null) user.setPhone(req.getPhone());
        if (req.getLastName() != null) user.setLastName(req.getLastName());
        // Add any other fields to be updated here
        userRepository.save(user);
        return ResponseEntity.ok("Profile updated");
    }


    @PostMapping("/complete")
    @PreAuthorize("hasRole('JOBSEEKER')")
    @Transactional
    public ResponseEntity<?> completeProfile(@RequestBody UserProfileCompleteRequest req, Principal principal) {
        User user = userRepository.findByEmail(principal.getName())
                .orElseThrow(() -> new RuntimeException("User not found"));

        user.setFirstName(req.getFirstName());
        user.setLastName(req.getLastName());
        user.setPhone(req.getPhone());
        user.setBio(req.getBio());
        user.setProfilePictureUrl(req.getProfilePictureUrl());
        user.setResumeUrl(req.getResumeUrl());

        user.getSkills().clear();
        if (req.getSkills() != null) req.getSkills().forEach(s -> user.getSkills().add(
                Skill.builder().name(s.getName()).user(user).build()
        ));

        user.getEducation().clear();
        if (req.getEducation() != null) req.getEducation().forEach(e -> user.getEducation().add(
                Education.builder()
                        .school(e.getSchool()).degree(e.getDegree()).fieldOfStudy(e.getFieldOfStudy())
                        .startYear(e.getStartYear()).endYear(e.getEndYear()).grade(e.getGrade())
                        .user(user).build()
        ));

        user.getExperience().clear();
        if (req.getExperience() != null) req.getExperience().forEach(exp -> user.getExperience().add(
                Experience.builder()
                        .company(exp.getCompany()).title(exp.getTitle())
                        .startDate(exp.getStartDate()).endDate(exp.getEndDate()).description(exp.getDescription())
                        .user(user).build()
        ));

        userRepository.save(user);
        return ResponseEntity.ok("Profile Completed");
    }

}
