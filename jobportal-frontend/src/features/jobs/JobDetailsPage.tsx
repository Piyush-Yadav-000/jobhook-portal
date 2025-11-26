import { useEffect, useState } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import { getJobById } from "../../services/jobs";
import { useAuth } from "../../context/AuthContext";

export default function JobDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { user, loading } = useAuth();

  const [job, setJob] = useState(null);
  const [loadingJob, setLoadingJob] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!id || id === "undefined") {
      setError("Invalid job ID");
      setLoadingJob(false);
      return;
    }
    getJobById(id)
      .then((data) => {
        setJob(data);
        setLoadingJob(false);
      })
      .catch(() => {
        setError("Could not fetch job details");
        setLoadingJob(false);
      });
  }, [id]);

  const handleApplyClick = () => {
    if (!user) {
      navigate("/auth/login", { state: { from: location } });
    } else {
      navigate(`/jobs/${id}/apply`);
    }
  };

  if (loadingJob)
    return (
      <div className="flex justify-center items-center h-64">
        <svg className="animate-spin h-7 w-7 text-indigo-600 mr-2" viewBox="0 0 24 24">
          <rcle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"/>
          <path className="opacity-85" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
        </svg>
        <span className="text-indigo-700 font-bold text-lg">Loading job details...</span>
      </div>
    );
  if (error) return <p className="text-center py-10 text-red-600">{error}</p>;
  if (!job) return <p className="text-center py-10 text-red-600">Job not found.</p>;

  return (
    <div className="max-w-4xl mx-auto mt-12 bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100 relative">
      {/* Decorative SVG */}
      <svg viewBox="0 0 120 120" className="absolute top-0 right-0 w-36 h-36 z-0 opacity-20">
        ircle cx="75" cy="75" r="44" fill="#fde68a" 
      </svg>
      <div className="flex flex-col md:flex-row items-start gap-10 p-8 md:p-14 relative z-10">
        {/* Icon/Company logo */}
        <div className="hidden md:flex flex-col items-center gap-3 w-40 shrink-0">
          <img
            src={`https://api.dicebear.com/6.x/icons/svg?backgroundColor=f6cd70,818cf8&seed=${job.company.replace(/\s/g, '')}`}
            alt="Company Logo"
            className="rounded-xl shadow w-28 h-28 bg-white object-cover mb-4"
          />
          <span className="font-extrabold text-xl text-indigo-600">{job.company}</span>
          <span className="text-gray-400 text-sm">{job.location}</span>
        </div>
        {/* Info section */}
        <div className="flex-1 min-w-0">
          <h1 className="text-3xl md:text-4xl font-extrabold text-indigo-900 mb-2">{job.title}</h1>
          <div className="flex gap-3 mb-4 flex-wrap">
            <span className="bg-yellow-50 text-yellow-700 font-bold text-xs px-3 py-1 rounded-full border border-yellow-100 shadow">
              {job.employmentType.replace("_", " ")}
            </span>
            {job.skills && job.skills.split(",").map(skill => (
              <span key={skill.trim()} className="bg-indigo-50 text-indigo-700 font-bold text-xs px-2 py-0.5 rounded-full border">
                {skill.trim()}
              </span>
            ))}
          </div>
          <div className="flex items-center gap-3 mb-6">
            <span className="inline-flex items-center gap-1 bg-indigo-100 border border-indigo-200 px-3 py-1 rounded-full font-semibold text-indigo-800 text-lg">
              <svg className="w-6 h-6 text-yellow-400" fill="currentColor" viewBox="0 0 24 24">
                <path d="M19 19V5H5v14h14zm2-16a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h18z"></path>
              </svg>
              ₹{job.salary.toLocaleString()} <span className="text-xs text-gray-400">/year</span>
            </span>
          </div>
          <div className="prose prose-indigo prose-a:text-indigo-600 max-w-none mb-8 whitespace-pre-wrap text-lg leading-relaxed text-gray-800">
            {job.description}
          </div>
          <button
            onClick={handleApplyClick}
            className="px-7 py-3 bg-yellow-400 text-indigo-900 font-extrabold rounded-xl hover:bg-indigo-500 hover:text-white transition shadow-lg text-lg"
          >
            {user ? "Apply for this job" : "Login to Apply"}
          </button>
        </div>
      </div>
    </div>
  );
}
