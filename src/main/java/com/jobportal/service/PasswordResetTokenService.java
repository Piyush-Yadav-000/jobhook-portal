package com.jobportal.service;

import com.jobportal.entity.PasswordResetToken;
import com.jobportal.entity.User;
import com.jobportal.repository.PasswordResetTokenRepository;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.Optional;
import java.util.UUID;

@Service
@RequiredArgsConstructor
@Transactional
public class PasswordResetTokenService {

    private static final int EXPIRATION_HOURS = 24;

    private final PasswordResetTokenRepository tokenRepository;

    public PasswordResetToken createOrUpdateToken(User user) {
        Optional<PasswordResetToken> tokenOpt = tokenRepository.findByUserId(user.getId());
        PasswordResetToken token = tokenOpt.orElseGet(() -> {
            PasswordResetToken newToken = new PasswordResetToken();
            newToken.setUser(user);
            return newToken;
        });
        token.setToken(UUID.randomUUID().toString());
        token.setExpiryDate(LocalDateTime.now().plusHours(EXPIRATION_HOURS));
        return tokenRepository.save(token);
    }

    public User validateToken(String token) {
        PasswordResetToken resetToken = tokenRepository.findByToken(token)
                .orElseThrow(() -> new RuntimeException("Invalid token"));

        if (resetToken.getExpiryDate().isBefore(LocalDateTime.now())) {
            throw new RuntimeException("Token expired");
        }

        return resetToken.getUser();
    }

    public void deleteToken(Long userId) {
        tokenRepository.deleteByUserId(userId);
    }
}
