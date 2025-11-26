// src/services/jobs.ts
import { apiFetch } from "./api";

export function fetchJobs(params = {}) {
  // Public endpoint - no auth required
  const filteredParams = Object.entries(params)
    .filter(([_, v]) => v !== undefined && v !== null && v !== "")
    .reduce((acc, [k, v]) => ({ ...acc, [k]: v }), {});
  const queryString = new URLSearchParams(filteredParams).toString();
  return apiFetch(`/jobs${queryString ? `?${queryString}` : ""}`);
}

export function getJobById(id) {
  return apiFetch(`/jobs/${id}`);
}

export function createJob(data) {
  return apiFetch("/jobs", {
    method: "POST",
    body: JSON.stringify(data),
    headers: { "Content-Type": "application/json" },
  });
}

export function updateJob(id, data) {
  return apiFetch(`/jobs/${id}`, {
    method: "PUT",
    body: JSON.stringify(data),
    headers: { "Content-Type": "application/json" },
  });
}

export async function deleteJob(jobId) {
  const token = localStorage.getItem("jwt");
  if (!token) throw new Error("No auth token");
  const res = await fetch(`http://localhost:8080/api/jobs/${jobId}`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${token}` }
  });
  if (!res.ok) throw new Error("Failed to delete job");
}



export function fetchEmployerJobs() {
  return apiFetch("/jobs/employer");
}
