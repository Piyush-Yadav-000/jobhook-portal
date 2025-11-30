package com.jobportal.dto;

import lombok.Data;
import java.util.List;

@Data
public class UserProfileCompleteRequest {
    private String firstName;
    private String lastName;
    private String phone;
    private String bio;
    private String profilePictureUrl;
    private String resumeUrl;
    private List<SkillDTO> skills;
    private List<EducationDTO> education;
    private List<ExperienceDTO> experience;
}
