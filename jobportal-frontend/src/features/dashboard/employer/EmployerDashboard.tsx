import { useEffect, useState } from "react";
import { fetchEmployerJobs, deleteJob } from "../../../services/jobs";
import { getApplicationsForJob, updateApplicationStatus } from "../../../services/applications";
import { useAuth } from "../../../context/AuthContext";
import { Link } from "react-router-dom";

export default function EmployerDashboard() {
  const { user } = useAuth();
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [applicationsMap, setApplicationsMap] = useState({});
  const [deletingId, setDeletingId] = useState<number | null>(null);

  useEffect(() => {
    if (user?.role !== "EMPLOYER") {
      setLoading(false);
      return;
    }
    fetchJobs();
    // eslint-disable-next-line
  }, [user]);

  const fetchJobs = async () => {
    setLoading(true);
    const data = await fetchEmployerJobs();
    setJobs(Array.isArray(data) ? data : []);
    setLoading(false);
  };

  useEffect(() => {
    jobs.forEach((job) => {
      getApplicationsForJob(job.id).then((apps) => {
        setApplicationsMap((prev) => ({ ...prev, [job.id]: apps }));
      });
    });
  }, [jobs]);

  const handleUpdateStatus = (applicationId, newStatus, jobId) => {
    updateApplicationStatus(applicationId, newStatus)
      .then((updated) => {
        setApplicationsMap((prev) => {
          const updatedApps = prev[jobId].map((app) =>
            app.id === applicationId ? updated : app
          );
          return { ...prev, [jobId]: updatedApps };
        });
      })
      .catch((err) => alert("Failed to update status: " + err.message));
  };

  const handleDeleteJob = async (jobId) => {
    if (!window.confirm("Are you sure you want to permanently delete this job posting?")) return;
    setDeletingId(jobId);
    try {
      await deleteJob(jobId);
      setJobs((prev) => prev.filter((j) => j.id !== jobId));
    } catch {
      alert("Delete failed - please try again.");
    }
    setDeletingId(null);
  };

  if (loading) return <p className="text-center py-10">Loading your jobs...</p>;

  if (user?.role !== "EMPLOYER") {
    return <p className="text-center py-10 text-red-600">Access denied.</p>;
  }

  return (
    <div className="max-w-7xl mx-auto p-4 sm:p-10 bg-gradient-to-br from-yellow-50 via-white to-indigo-50 rounded-3xl shadow relative min-h-[600px] mt-12">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-10 gap-2">
        <h1 className="text-4xl font-extrabold text-indigo-950 mb-4">Employer Dashboard</h1>
        <Link
          to="/jobs/new"
          className="inline-block px-6 py-3 bg-yellow-400 text-neutral-800 rounded-full font-bold hover:bg-yellow-500 transition shadow"
        >
          + Post New Job
        </Link>
      </div>
      {jobs.length === 0 ? (
        <div className="rounded-xl border border-yellow-100 bg-white text-gray-700 text-lg font-medium text-center p-12 shadow-lg">
          You have no jobs posted yet.
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
          {jobs.map((job) => (
            <div key={job.id} className="bg-white rounded-2xl shadow-md border border-gray-100 p-6 relative group flex flex-col">
              <div className="flex gap-3 items-center justify-between mb-3">
                <h2 className="text-2xl font-semibold text-indigo-900">{job.title}</h2>
                <div className="flex gap-2">
                  {/* Edit job button */}
                  <Link
                    to={`/jobs/${job.id}`}
                    title="Edit this job"
                    className="p-2 bg-indigo-50 rounded-full border border-indigo-100 text-indigo-600 hover:bg-indigo-100 hover:text-indigo-900 transition shadow"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M12 20h9" />
                      <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M16.5 3.5a2.121 2.121 0 013 3L7 19l-4 1 1-4 12.5-12.5z" />
                    </svg>
                  </Link>
                  {/* Delete job button */}
                  <button
                    title="Delete this job"
                    onClick={() => handleDeleteJob(job.id)}
                    disabled={deletingId === job.id}
                    className="p-2 bg-red-50 rounded-full border border-red-100 text-red-600 hover:bg-red-100 hover:text-red-800 transition shadow disabled:opacity-70 disabled:cursor-progress"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M6 19a2 2 0 002 2h8a2 2 0 002-2V7H6v12zm0-12V5a2 2 0 012-2h8a2 2 0 012 2v2M10 11v6m4-6v6" /></svg>
                  </button>
                </div>
              </div>
              <p className="mb-1 text-gray-700 font-semibold">{job.company}</p>
              <p className="mb-1 text-sm text-gray-500">{job.location}</p>
              <p className="mb-3 text-xs text-gray-400">Employment Type: {job.employmentType.replace("_", " ")}</p>
              <h3 className="font-bold mt-2 mb-1 text-indigo-900">Applications:</h3>
              <div>
                {!applicationsMap[job.id] || applicationsMap[job.id].length === 0 ? (
                  <div className="text-sm text-gray-400">No applications yet.</div>
                ) : (
                  <ul className="space-y-3">
                    {applicationsMap[job.id].map((app) => (
                      <li key={app.id} className="p-3 rounded bg-indigo-50 border border-indigo-100">
                        <div className="flex flex-wrap gap-4 items-center justify-between">
                          <span className="text-sm font-medium text-indigo-900">
                            <span className="font-bold">Candidate:</span> {app.candidate?.email}
                          </span>
                          <span className="text-xs px-3 py-1 rounded bg-yellow-100 text-yellow-800 font-semibold">{app.status}</span>
                        </div>
                        <div className="mt-1">
                          <span className="font-semibold text-gray-700">Cover:</span> <span className="text-gray-600">{app.coverLetter}</span>
                        </div>
                        {app.resumeUrl && (
                          <a
                            href={`http://localhost:8080${app.resumeUrl}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-block mt-2 text-indigo-700 underline hover:text-indigo-900 text-xs font-bold"
                          >
                            Download Resume
                          </a>
                        )}
                        <div className="mt-2 flex gap-2">
                          {app.status !== "SHORTLISTED" && (
                            <button
                              onClick={() => handleUpdateStatus(app.id, "SHORTLISTED", job.id)}
                              className="px-3 py-1 bg-green-600 text-white rounded hover:bg-green-700 text-xs font-bold"
                            >
                              Accept
                            </button>
                          )}
                          {app.status !== "REJECTED" && (
                            <button
                              onClick={() => handleUpdateStatus(app.id, "REJECTED", job.id)}
                              className="px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700 text-xs font-bold"
                            >
                              Reject
                            </button>
                          )}
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
