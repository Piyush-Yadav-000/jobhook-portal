import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { createJob, getJobById, updateJob } from "../../services/jobs";
import { useAuth } from "../../context/AuthContext";

export default function JobForm() {
  const { user, loading } = useAuth();
  const navigate = useNavigate();
  const { id } = useParams();

  const [jobData, setJobData] = useState({
    title: "",
    description: "",
    location: "",
    company: "",
    salary: "",
    employmentType: "FULL_TIME",
    skills: "",
  });
  const [loadingJob, setLoadingJob] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!loading) {
      if (!user || user.role !== "EMPLOYER") {
        navigate("/auth/login");
        return;
      }
      if (id) {
        setLoadingJob(true);
        getJobById(id)
          .then((data) => {
            setJobData({
              title: data.title,
              description: data.description,
              location: data.location,
              company: data.company,
              salary: data.salary,
              employmentType: data.employmentType,
              skills: data.skills,
            });
          })
          .finally(() => setLoadingJob(false));
      }
    }
  }, [user, loading, navigate, id]);

  const handleChange = (e) => {
    setJobData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    try {
      if (id) {
        await updateJob(id, jobData);
      } else {
        await createJob(jobData);
      }
      navigate("/dashboard/employer");
    } catch (err) {
      setError(err.message || "Failed to save job");
    }
  };

  if (loading || loadingJob) {
    return (
      <div className="flex justify-center items-center h-64 text-indigo-600 font-semibold">
        Loading...
      </div>
    );
  }

  if (!user || user.role !== "EMPLOYER") {
    return null;
  }

  return (
    <div className="min-h-[80vh] flex flex-col md:flex-row items-stretch max-w-5xl mx-auto mt-10 bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100">
      {/* Graphic/Info Section */}
      <div className="hidden md:flex w-1/3 bg-gradient-to-br from-indigo-50 via-yellow-50 to-purple-50 items-center p-8 justify-center relative">
        <div>
          <img
            src="https://img.freepik.com/free-vector/job-offer-concept-illustration_114360-2176.jpg"
            alt="Job Form Graphic"
            className="mb-8 rounded-lg w-44 h-44 object-contain mx-auto"
            loading="lazy"
          />
          <div className="font-extrabold text-indigo-600 text-xl mb-2 text-center">{id ? "Edit Job" : "Post New Job"}</div>
          <p className="text-gray-500 font-medium text-center leading-relaxed mb-2">
            Fill out the details below to {id ? "update" : "create"} your job opening and connect with thousands of qualified candidates.
          </p>
        </div>
        {/* Decorative SVG */}
        <svg viewBox="0 0 100 100" className="absolute bottom-2 right-2 w-16 h-16 opacity-20 z-0">
          ircle cx="50" cy="50" r="40" fill="#818cf8" 
        </svg>
      </div>
      {/* Form Section */}
      <div className="flex-1 p-7 sm:p-12 relative z-10">
        <h2 className="text-2xl font-extrabold text-indigo-800 mb-7 text-center md:text-left">
          {id ? "Edit Job Posting" : "Create a New Job"}
        </h2>
        {error && <p className="text-red-600 bg-red-50 border border-red-100 py-2 px-3 mb-4 rounded">{error}</p>}
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block mb-1 font-semibold text-gray-700" htmlFor="title">Job Title</label>
            <input
              id="title"
              name="title"
              value={jobData.title}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-indigo-200 transition"
              placeholder="Software Engineer"
            />
          </div>
          <div>
            <label className="block mb-1 font-semibold text-gray-700" htmlFor="description">Description</label>
            <textarea
              id="description"
              name="description"
              value={jobData.description}
              onChange={handleChange}
              required
              rows={5}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-indigo-200 transition"
              placeholder="Describe the role and responsibilities"
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block mb-1 font-semibold text-gray-700" htmlFor="location">Location</label>
              <input
                id="location"
                name="location"
                value={jobData.location}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-yellow-200 transition"
                placeholder="Bangalore"
              />
            </div>
            <div>
              <label className="block mb-1 font-semibold text-gray-700" htmlFor="company">Company</label>
              <input
                id="company"
                name="company"
                value={jobData.company}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-yellow-200 transition"
                placeholder="TechCo"
              />
            </div>
            <div>
              <label className="block mb-1 font-semibold text-gray-700" htmlFor="salary">Salary (₹)</label>
              <input
                id="salary"
                name="salary"
                type="number"
                min="0"
                value={jobData.salary}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-indigo-200 transition"
                placeholder="1200000"
              />
            </div>
            <div>
              <label className="block mb-1 font-semibold text-gray-700" htmlFor="employmentType">Employment Type</label>
              <select
                id="employmentType"
                name="employmentType"
                value={jobData.employmentType}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-indigo-200 transition"
                required
              >
                <option value="FULL_TIME">Full Time</option>
                <option value="PART_TIME">Part Time</option>
                <option value="CONTRACT">Contract</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block mb-1 font-semibold text-gray-700" htmlFor="skills">Skills</label>
            <input
              id="skills"
              name="skills"
              value={jobData.skills}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-yellow-200 transition"
              placeholder="Java, Spring Boot, React"
            />
          </div>
          <button
            type="submit"
            className="w-full py-3 bg-indigo-600 text-white rounded-lg font-bold text-lg hover:bg-indigo-800 transition shadow-lg"
          >
            {id ? "Update Job" : "Post Job"}
          </button>
        </form>
      </div>
    </div>
  );
}
