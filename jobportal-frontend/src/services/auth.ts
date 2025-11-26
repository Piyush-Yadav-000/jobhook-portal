import { apiFetch } from "./api";

export async function loginUser(credentials) {
  const response = await fetch("http://localhost:8080/api/auth/login", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",  // <-- Important header!
    },
    body: JSON.stringify(credentials),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(errorText || "Login failed");
  }

  return response.json();
}



export async function registerUser(data) {
  const response = await fetch("http://localhost:8080/api/auth/register", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
      const errorText = await response.text();
      throw new Error(errorText || "Registration failed");
  }

  // If response is plain text, don't parse as JSON
  return await response.text();
}


export function getCurrentUser() {
  return apiFetch("/auth/me");
}
