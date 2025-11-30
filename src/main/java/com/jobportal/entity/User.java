package com.jobportal.entity;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;
import java.util.List;

@Entity
@Table(name = "users")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class User {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @Column(unique = true, nullable = false)
    private String email;
    private String password; // Null for OAuth users
    @Column(nullable = false)
    private String firstName;
    private String lastName;
    private String phone;
    @Enumerated(EnumType.STRING)
    private Role role; // JOBSEEKER, EMPLOYER, ADMIN
    @Enumerated(EnumType.STRING)
    private AuthProvider authProvider; // LOCAL, GOOGLE, GITHUB
    private String providerId; // OAuth provider user ID
    private String profilePictureUrl; // path or URL
    private String resumeUrl; // path or URL
    private boolean enabled = true;
    @Column(updatable = false)
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
        updatedAt = LocalDateTime.now();
    }
    @PreUpdate
    protected void onUpdate() {
        updatedAt = LocalDateTime.now();
    }
//    // Additional fields
//    private String aboutMe; // bio

    @OneToMany(cascade = CascadeType.ALL, orphanRemoval = true)
    private List<Education> education;

    @OneToMany(cascade = CascadeType.ALL, orphanRemoval = true)
    private List<Experience> experience;


    private String bio;

    @OneToMany(mappedBy = "user", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<Skill> skills;
}

