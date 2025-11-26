import { api } from "./api";
export function completeProfile(payload: any) {
  return api.post("/profile/complete", payload);
}
export function updateProfile(payload: any) {
  return api.put("/profile", payload);
}
export function uploadProfilePicture(file: File) {
  const formData = new FormData();
  formData.append("file", file);
  return api.post("/profile/upload-picture", formData);
}
export function uploadResume(file: File) {
  const formData = new FormData();
  formData.append("file", file);
  return api.post("/profile/upload-resume", formData);
}
