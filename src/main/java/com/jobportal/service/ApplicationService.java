package com.jobportal.service;

import com.jobportal.entity.Application;
import com.jobportal.entity.ApplicationStatus;
import com.jobportal.entity.Job;
import com.jobportal.entity.User;
import com.jobportal.repository.ApplicationRepository;
import com.jobportal.repository.JobRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class ApplicationService {

    private final ApplicationRepository applicationRepository;
    private final JobRepository jobRepository;
    private final JavaMailSender mailSender;

    public Application applyToJob(Long jobId, User candidate, String resumeUrl, String coverLetter) {
        Job job = jobRepository.findById(jobId).orElseThrow(() -> new RuntimeException("Job not found"));
        Application application = Application.builder()
                .job(job)
                .candidate(candidate)
                .resumeUrl(resumeUrl)
                .coverLetter(coverLetter)
                .status(ApplicationStatus.valueOf("APPLIED"))
                .appliedAt(LocalDateTime.now())
                .build();
        return applicationRepository.save(application);
    }

    public List<Application> findByCandidateId(Long candidateId) {
        return applicationRepository.findByCandidateId(candidateId);
    }

    public List<Application> findByJobId(Long jobId) {
        return applicationRepository.findByJobId(jobId);
    }

    public Application updateStatus(Long applicationId, String newStatus, User actingEmployer) {
        Application application = applicationRepository.findById(applicationId)
                .orElseThrow(() -> new RuntimeException("Application not found"));

        // Check employer owns the job!
        if (!application.getJob().getEmployer().getId().equals(actingEmployer.getId())) {
            throw new RuntimeException("Unauthorized: Only the job owner can change status!");
        }

        ApplicationStatus statusEnum = ApplicationStatus.valueOf(newStatus.toUpperCase());
        application.setStatus(statusEnum);
        Application updatedApplication = applicationRepository.save(application);

        sendStatusChangeEmailAsync(updatedApplication);

        return updatedApplication;
    }

    @Async
    public void sendStatusChangeEmailAsync(Application application) {
        try {
            User candidate = application.getCandidate();
            Job job = application.getJob();

            SimpleMailMessage message = new SimpleMailMessage();
            message.setTo(candidate.getEmail());
            message.setSubject("Update on Your Application for \"" + job.getTitle() + "\"");

            String status = application.getStatus().name().replace("_", " ").toLowerCase();

            String text = String.format(
                    "Dear %s,\n\n"
                            + "We wanted to inform you that the status of your application for the position \"%s\" at %s has been updated to: %s.\n\n"
                            + "Thank you for your interest in joining our team. If you have any questions or would like more information, please don't hesitate to reach out.\n\n"
                            + "Best wishes for your career journey!\n\n"
                            + "Warm regards,\n"
                            + "The %s Recruitment Team",
                    candidate.getFirstName(),
                    job.getTitle(),
                    job.getCompany(),
                    status.substring(0,1).toUpperCase() + status.substring(1), // Capitalize first letter
                    job.getCompany()
            );

            message.setText(text);
            mailSender.send(message);
        } catch (Exception e) {
            // Log exception but do not interrupt flow
            System.err.println("Failed to send application status email: " + e.getMessage());
        }
    }

}
