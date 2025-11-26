import { BrowserRouter, Routes, Route } from "react-router-dom";
import MainLayout from "./layout/MainLayout";
import Home from "./pages/Home";
import Login from "./features/auth/Login";
import Register from "./features/auth/Register";
import JobsPage from "./features/jobs/JobsPage";
import JobDetailsPage from "./features/jobs/JobDetailsPage";
import ApplyJobPage from "./features/applications/ApplyJobPage";
import MyApplicationsPage from "./features/applications/MyApplicationsPage";
import EmployerDashboard from "./features/dashboard/employer/EmployerDashboard";
import JobseekerDashboard from "./features/dashboard/jobseeker/JobseekerDashboard";
import ProfilePage from "./features/profile/ProfilePage";
import ProfileCompleteWizard from "./features/profile/ProfileCompleteWizard";
import NotFound from "./pages/NotFound";
import JobForm from "./features/jobs/JobForm";

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/auth/login" element={<Login />} />
        <Route path="/auth/register" element={<Register />} />
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/profile/complete" element={<ProfileCompleteWizard />} />
          <Route path="/jobs" element={<JobsPage />} />
          <Route path="/jobs/new" element={<JobForm />} />
          <Route path="/jobs/:id" element={<JobDetailsPage />} />
          <Route path="/jobs/:id/apply" element={<ApplyJobPage />} />
          <Route path="/applications/mine" element={<MyApplicationsPage />} />
          <Route path="/dashboard/employer" element={<EmployerDashboard />} />
          <Route path="/dashboard/jobseeker" element={<JobseekerDashboard />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
