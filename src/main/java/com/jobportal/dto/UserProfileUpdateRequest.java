package com.jobportal.dto;

import lombok.Data;

@Data
public class UserProfileUpdateRequest {
    private String name;
    private String lastName;
    private String phone;
    // Add any other updatable fields.
}
