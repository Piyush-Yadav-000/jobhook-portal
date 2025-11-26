import { apiFetch } from "./api";

export function getMyApplications() {
  return apiFetch("/applications/candidate");
}

export function applyToJob(applicationData) {
  return apiFetch("/applications", {
    method: "POST",
    body: JSON.stringify(applicationData),
    headers: { "Content-Type": "application/json" },
  });
}

export function getApplicationsForJob(jobId) {
  return apiFetch(`/applications/job/${jobId}`);
}

export function updateApplicationStatus(applicationId, newStatus) {
  return apiFetch(`/applications/${applicationId}/status?newStatus=${newStatus}`, {
    method: "PUT",
  });
}

const BASE_URL = "http://localhost:8080/api";

export async function uploadResumeFile(file) {
  const token = localStorage.getItem("jwt");
  if (!token) throw new Error("User is not authenticated");

  const formData = new FormData();
  formData.append("file", file);

  const response = await fetch(`${BASE_URL}/profile/upload-resume`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      // Don't set Content-Type header here
    },
    body: formData,
  });

  if (!response.ok) {
    const errText = await response.text();
    throw new Error(errText || "Resume upload failed");
  }

  const text = await response.text();
  // Extract URL from response text, assuming format: "Resume uploaded at /uploads/filename"
  const match = text.match(/\/uploads\/.+$/);
  if (!match) throw new Error("Could not parse upload response");
  return { url: match[0] };
}

