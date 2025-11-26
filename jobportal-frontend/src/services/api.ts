const BASE_URL = "http://localhost:8080/api";

export async function apiFetch(endpoint, options = {}) {
  const token = localStorage.getItem("jwt");
  const headers = options.headers ? { ...options.headers } : {};

  // Endpoints not requiring authentication
  const publicEndpoints = [
    "/api/jobs",
    "/api/jobs/",
    "/api/jobs/all",
    "/api/auth/register",
    "/api/auth/login",
  ];

  // Check if endpoint is public
  const isPublic = publicEndpoints.some((path) => endpoint.startsWith(path));

  if (!isPublic && token) {
    headers["Authorization"] = `Bearer ${token}`;
  } else if (!isPublic && !token) {
    console.warn("Missing JWT token for protected endpoint:", endpoint);
  }

  const response = await fetch(`${BASE_URL}${endpoint}`, {
    ...options,
    headers,
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(errorText || "API request failed");
  }

  const contentType = response.headers.get("content-type");
  if (contentType && contentType.includes("application/json")) {
    return response.json();
  }
  return response.text();
}
