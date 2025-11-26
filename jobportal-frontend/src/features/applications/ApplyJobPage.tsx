import { useEffect, useState } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import { getJobById } from "../../services/jobs";
import { applyToJob, uploadResumeFile } from "../../services/applications";
import { useAuth } from "../../context/AuthContext";

export default function ApplyJobPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { user, loading } = useAuth();

  const [job, setJob] = useState(null);
  const [loadingJob, setLoadingJob] = useState(true);
  const [resumeUrl, setResumeUrl] = useState("");
  const [coverLetter, setCoverLetter] = useState("");
  const [uploadingResume, setUploadingResume] = useState(false);
  const [error, setError] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!loading && !user) {
      navigate("/auth/login", { state: { from: `/jobs/${id}/apply` } });
      return;
    }
    if (!id || id === "undefined") {
      setError("Invalid Job ID");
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
  }, [id, loading, user, navigate]);

  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setUploadingResume(true);
    setError(null);
    try {
      const data = await uploadResumeFile(file);
      setResumeUrl(data.url);
    } catch (err) {
      setError(err.message || "Failed to upload resume");
    }
    setUploadingResume(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!resumeUrl) {
      setError("Please upload your resume first.");
      return;
    }
    setError(null);
    setSubmitting(true);
    try {
      await applyToJob({ jobId: id, resumeUrl, coverLetter });
      navigate("/applications/mine");
    } catch (err) {
      setError(err.message || "Failed to apply");
      setSubmitting(false);
    }
  };

  if (loadingJob)
    return (
      <div className="flex justify-center items-center h-64">
        <svg className="animate-spin h-7 w-7 text-yellow-400 mr-2" viewBox="0 0 24 24">
          ircle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" 
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
        </svg>
        <span className="text-yellow-600 font-bold text-lg">Loading job...</span>
      </div>
    );
  if (error)
    return <p className="text-center py-10 text-red-600 font-semibold text-lg">{error}</p>;
  if (!job)
    return <p className="text-center py-10 text-red-600 font-semibold text-lg">Job not found.</p>;

  return (
    <div className="max-w-3xl mx-auto mt-12 bg-white rounded-3xl shadow-lg border border-yellow-200 p-10 relative overflow-hidden">
      {/* Decorative SVG circle */}
      <svg viewBox="0 0 100 100" className="absolute top-4 left-4 w-20 h-20 opacity-15 pointer-events-none">
        ircle cx="50" cy="50" r="48" fill="#fde68a" 
      </svg>

      <h2 className="text-3xl font-extrabold text-yellow-700 mb-8">Apply for {job.title}</h2>

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Resume Upload Section */}
        <div>
          <label htmlFor="resume" className="block mb-2 text-yellow-800 font-semibold text-lg cursor-pointer">
            Resume Upload <span className="text-sm text-gray-500">(PDF, DOC, DOCX)</span>
          </label>
          <label
            htmlFor="resume"
            className={`block border-2 border-dashed rounded-lg p-8 cursor-pointer text-center transition
              ${uploadingResume ? "border-yellow-300 bg-yellow-50" : "border-yellow-400 hover:border-yellow-600 hover:bg-yellow-100"}
            `}
          >
            <input
              id="resume"
              type="file"
              accept=".pdf,.doc,.docx"
              onChange={handleFileChange}
              disabled={uploadingResume}
              className="hidden"
            />
            {/* SVG Upload Icon */}
            <svg className="mx-auto mb-3 h-12 w-12 text-yellow-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M8 12l4-4m0 0l4 4m-4-4v12" />
            </svg>
            <p className="text-yellow-600 font-semibold text-lg">
              {uploadingResume ? "Uploading resume..." : resumeUrl ? "Upload another file or click to change" : "Click or drag your file here"}
            </p>
          </label>
          {resumeUrl && (
            <p className="mt-3 text-green-600 font-semibold">
              Resume uploaded successfully.{" "}
              <a
                href={resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="underline hover:text-yellow-700"
              >
                View Resume
              </a>
            </p>
          )}
        </div>

        {/* Cover Letter Section */}
        <div>
          <label htmlFor="coverLetter" className="block mb-2 text-yellow-800 font-semibold text-lg">Cover Letter</label>
          <textarea
            id="coverLetter"
            rows={6}
            value={coverLetter}
            onChange={(e) => setCoverLetter(e.target.value)}
            className="w-full px-4 py-3 border border-yellow-300 rounded-lg shadow-sm focus:ring-2 focus:ring-yellow-400 focus:outline-none transition"
            placeholder="Write your cover letter"
            required
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={submitting || uploadingResume}
          className="w-full py-3 bg-yellow-400 text-yellow-900 rounded-lg font-extrabold hover:bg-yellow-500 hover:text-white transition shadow-lg disabled:opacity-70 disabled:cursor-not-allowed"
        >
          {submitting ? "Submitting..." : "Submit Application"}
        </button>
      </form>
    </div>
  );
}
