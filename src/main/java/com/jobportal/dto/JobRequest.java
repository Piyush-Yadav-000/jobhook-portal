package com.jobportal.dto;

import lombok.Data;

@Data
public class JobRequest {
    private String title;
    private String description;
    private String location;
    private String company;
    private Double salary;
    private String employmentType;
    private String skills;
}
