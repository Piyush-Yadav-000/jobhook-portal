package com.jobportal.controller;

import com.jobportal.dto.PasswordResetRequest;
import com.jobportal.dto.PasswordResetTokenRequest;
import com.jobportal.entity.User;
import com.jobportal.repository.UserRepository;
import com.jobportal.service.EmailService;
import com.jobportal.service.PasswordResetTokenService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class PasswordResetController {

    private final UserRepository userRepository;
    private final PasswordResetTokenService tokenService;
    private final PasswordEncoder passwordEncoder;
    private final EmailService emailService;

    @PostMapping("/forgot-password")
    public ResponseEntity<?> forgotPassword(@Valid @RequestBody PasswordResetRequest request) {
        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new RuntimeException("User with email not found"));

        var resetToken = tokenService.createOrUpdateToken(user);

        String resetUrl = "http://localhost:5173/reset-password?token=" + resetToken.getToken();
        String subject = "Password Reset Request";
        String message = "To reset your password, click the link below:\n" + resetUrl;

        try {
            emailService.sendEmail(user.getEmail(), subject, message);
        } catch (Exception ex) {
            // Log and ignore mail issues for now
            System.out.println("Mail sending failed: " + ex.getMessage());
        }

        // RETURN TOKEN for test purposes
        return ResponseEntity.ok(Map.of(
                "token", resetToken.getToken(),
                "resetUrl", resetUrl
        ));
    }

    @PostMapping("/reset-password")
    public ResponseEntity<?> resetPassword(@Valid @RequestBody PasswordResetTokenRequest request) {
        User user = tokenService.validateToken(request.getToken());

        user.setPassword(passwordEncoder.encode(request.getNewPassword()));
        userRepository.save(user);

        tokenService.deleteToken(user.getId());

        return ResponseEntity.ok("Password reset successful");
    }
}
