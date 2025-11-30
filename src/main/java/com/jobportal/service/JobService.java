package com.jobportal.service;

import com.jobportal.entity.Job;
import com.jobportal.entity.User;
import com.jobportal.repository.JobRepository;
import com.jobportal.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class JobService {
    private final JobRepository jobRepository;

    private final UserRepository userRepository;
    public Job createJob(Job job, User employer) {
        job.setEmployer(employer);
        job.setCreatedAt(LocalDateTime.now());
        job.setUpdatedAt(LocalDateTime.now());
        return jobRepository.save(job);
    }

    public Job updateJob(Long jobId, Job updatedJob, User employer) {
        Job job = jobRepository.findById(jobId).orElseThrow(() -> new RuntimeException("Job not found"));
        if (!job.getEmployer().getId().equals(employer.getId())) {
            throw new RuntimeException("Unauthorized");
        }
        job.setTitle(updatedJob.getTitle());
        job.setDescription(updatedJob.getDescription());
        job.setLocation(updatedJob.getLocation());
        job.setCompany(updatedJob.getCompany());
        job.setSalary(updatedJob.getSalary());
        job.setEmploymentType(updatedJob.getEmploymentType());
        job.setSkills(updatedJob.getSkills());
        job.setUpdatedAt(LocalDateTime.now());
        return jobRepository.save(job);
    }

    public void deleteJob(Long jobId, User employer) {
        Job job = jobRepository.findById(jobId).orElseThrow(() -> new RuntimeException("Job not found"));
        if (!job.getEmployer().getId().equals(employer.getId())) {
            throw new RuntimeException("Unauthorized");
        }
        jobRepository.delete(job);
    }

    public List<Job> listJobs() {
        return jobRepository.findAll();
    }

    public Page<Job> searchJobsFlexible(String title, String location, String employmentType,
                                        Double minSalary, Double maxSalary, Pageable pageable) {
        return jobRepository.searchJobsFlexible(title, location, employmentType, minSalary, maxSalary, pageable);
    }

    public Job getJobById(Long id) {
        return jobRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Job not found"));
    }

    // JobService.java
    public List<Job> getJobsByEmployer(String employerEmail) {
        User employer = userRepository.findByEmail(employerEmail)
                .orElseThrow(() -> new RuntimeException("Employer not found"));
        return jobRepository.findByEmployerId(employer.getId());
    }

}
