import { useEffect, useState } from "react";
import { getMyApplications } from "../../../services/applications";
import { useNavigate } from "react-router-dom";
import { parseISO, format } from "date-fns";

export default function JobseekerDashboard() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    getMyApplications()
      .then((data) => {
        setApplications(Array.isArray(data) ? data : []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const normalizeDateString = (s) => {
    if (!s || typeof s !== "string") return s;
    const replaced = s.replace(" ", "T");
    return replaced.replace(/(\.\d{3})\d+/, "$1");
  };

  const toIsoString = (dateValue) => {
    try {
      if (!dateValue) return "";
      if (typeof dateValue === "string") {
        const normalized = normalizeDateString(dateValue);
        const parsed = parseISO(normalized);
        if (!isNaN(parsed.getTime())) return parsed.toISOString();
        const fallback = Date.parse(normalized);
        if (!isNaN(fallback)) return new Date(fallback).toISOString();
      } else if (dateValue instanceof Date && !isNaN(dateValue.getTime())) {
        return dateValue.toISOString();
      } else if (typeof dateValue === "number") {
        const n = new Date(dateValue);
        if (!isNaN(n.getTime())) return n.toISOString();
      }
    } catch (e) {
      console.error("Error parsing date:", dateValue, e);
    }
    return "";
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return "Unknown date";
    try {
      const isoStr = toIsoString(dateStr);
      if (!isoStr) return "Invalid date";
      const parsed = parseISO(isoStr);
      if (isNaN(parsed.getTime())) return "Invalid date";
      return format(parsed, "MMM d, yyyy, hh:mm a");
    } catch (e) {
      console.error("Error formatting date:", dateStr, e);
      return "Invalid date";
    }
  };

  const handleViewJob = (jobId) => {
    navigate(`/jobs/${jobId}`);
  };

  if (loading)
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-4">
        <svg
          className="animate-spin h-12 w-12 text-yellow-400"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth={4}
          />
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
          />
        </svg>
        <p className="text-yellow-700 text-xl font-semibold">
          Loading your applications...
        </p>
      </div>
    );

  return (
    <div className="max-w-5xl mx-auto p-10 bg-yellow-50 rounded-3xl shadow-xl border border-yellow-300">
      <h1 className="text-4xl font-extrabold mb-12 text-yellow-900 border-b border-yellow-400 pb-4 select-none">
        My Applications
      </h1>

      {applications.length === 0 ? (
        <div className="flex flex-col items-center text-yellow-700 font-semibold text-xl select-text py-20">
          <img
            src="https://undraw.co/api/illustrations/undraw_empty_xct9.svg"
            alt="No Applications"
            className="w-48 h-48 mb-6 opacity-70"
            loading="lazy"
          />
          No applications found.
        </div>
      ) : (
        <div className="space-y-8">
          {applications.map((app) => (
            <div
              key={app.id}
              className="p-8 bg-white rounded-2xl shadow hover:shadow-lg transition flex flex-col md:flex-row md:items-center md:justify-between gap-6"
            >
              <div className="flex flex-col md:flex-row md:items-center gap-6 flex-1 min-w-0">
                <h2 className="text-yellow-900 font-bold text-2xl truncate">
                  {app.job.title}
                </h2>
                <p className="text-yellow-700 font-semibold truncate">
                  {app.job.company} | {app.job.location}
                </p>
              </div>

              <div className="flex flex-col md:items-end gap-3 min-w-[180px]">
                <span
                  className={`inline-block px-5 py-2 rounded-full text-sm font-semibold select-none ${
                    app.status === "ACCEPTED"
                      ? "bg-green-100 text-green-900"
                      : app.status === "REJECTED"
                      ? "bg-red-100 text-red-900"
                      : "bg-yellow-200 text-yellow-900"
                  } transition group-hover:scale-110`}
                  title={`Status: ${app.status}`}
                >
                  {app.status}
                </span>
                <time
                  dateTime={app.appliedAt}
                  className="text-yellow-900 text-sm font-semibold select-text"
                  title={formatDate(app.appliedAt)}
                >
                  Applied on: {formatDate(app.appliedAt)}
                </time>
                <button
                  onClick={() => handleViewJob(app.job.id)}
                  className="mt-2 py-2 px-4 bg-yellow-400 text-yellow-900 rounded-lg font-extrabold hover:bg-yellow-500 hover:text-white transition shadow-lg"
                  aria-label={`View details for ${app.job.title}`}
                >
                  View Job Details
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
