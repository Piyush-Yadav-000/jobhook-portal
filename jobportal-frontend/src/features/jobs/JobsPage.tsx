import { useEffect, useState } from "react";
import { fetchJobs } from "../../services/jobs";
import { Link } from "react-router-dom";

const SKELETON_COUNT = 6;

export default function JobsPage() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [searchTerm, setSearchTerm] = useState("");
  const [filters, setFilters] = useState({
    location: "",
    employmentType: "",
    minSalary: "",
    maxSalary: "",
  });

  useEffect(() => {
    setLoading(true);
    const params = {
      title: searchTerm.trim() || undefined,
      location: filters.location || undefined,
      employmentType: filters.employmentType || undefined,
      minSalary: filters.minSalary ? Number(filters.minSalary) : undefined,
      maxSalary: filters.maxSalary ? Number(filters.maxSalary) : undefined,
    };
    fetchJobs(params)
      .then(data => {
        setJobs(Array.isArray(data.content) ? data.content : []);
        setLoading(false);
      })
      .catch(() => {
        setError("Failed to load jobs.");
        setLoading(false);
      });
  }, [searchTerm, filters]);

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="max-w-7xl mx-auto p-4 pt-12 sm:p-10">
      {/* Portal Hero */}
      <div className="flex flex-col md:flex-row bg-gradient-to-br from-indigo-50 via-white to-yellow-50 rounded-3xl p-8 md:p-12 shadow-xl items-center mb-12 overflow-hidden relative">
        <div className="md:w-2/3 text-center md:text-left z-10">
          <h1 className="text-4xl md:text-5xl font-extrabold text-indigo-900 mb-4 tracking-tight">
            Find Your <span className="text-yellow-400">Dream Job</span>
          </h1>
          <p className="text-gray-600 text-lg max-w-xl mb-4">
            Search, filter, and apply in seconds. Explore top tech, product, design, remote, and hybrid roles. Take your career to new heights with Jobhook!
          </p>
        </div>
        <div className="hidden md:block md:w-1/3 text-center">
          <img
            src="https://png.pngtree.com/png-vector/20250726/ourmid/pngtree-3d-cartoon-businessman-searching-for-job-opportunities-png-image_16877535.webp"
            alt="Jobs illustration"
            className="w-60 h-60 object-contain mx-auto"
            loading="lazy"
          />
        </div>
        <svg viewBox="0 0 120 120" className="absolute bottom-0 right-0 w-28 h-28 opacity-30">
          ircle cx="60" cy="60" r="55" fill="#f6cd70" 
        </svg>
      </div>

      {/* Search and Filters */}
      <div className="bg-white md:sticky top-4 rounded-2xl shadow-lg mb-8 px-4 md:px-8 py-5 border border-gray-100 transition">
        <form
          onSubmit={e => { e.preventDefault(); }}
          className="flex flex-col md:flex-row items-stretch gap-4"
        >
          <input
            type="text"
            placeholder="Search jobs by title or skills..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            className="flex-1 min-w-[180px] px-4 py-3 border-2 border-gray-200 rounded-xl text-base shadow-sm focus:ring-2 focus:ring-yellow-200 transition"
          />
          <input
            type="text"
            name="location"
            placeholder="Location"
            value={filters.location}
            onChange={handleFilterChange}
            className="min-w-[140px] px-4 py-3 border-2 border-gray-200 rounded-xl text-base shadow-sm focus:ring-yellow-200 transition"
          />
          <select
            name="employmentType"
            value={filters.employmentType}
            onChange={handleFilterChange}
            className="min-w-[150px] px-4 py-3 border-2 border-gray-200 rounded-xl text-base shadow-sm focus:ring-yellow-200 transition"
          >
            <option value="">Employment Type</option>
            <option value="FULL_TIME">Full Time</option>
            <option value="PART_TIME">Part Time</option>
            <option value="CONTRACT">Contract</option>
          </select>
          <input
            type="number"
            name="minSalary"
            placeholder="Min Salary (₹)"
            value={filters.minSalary}
            onChange={handleFilterChange}
            min={0}
            className="min-w-[100px] px-4 py-3 border-2 border-gray-200 rounded-xl text-base shadow-sm focus:ring-yellow-200 transition"
          />
          <input
            type="number"
            name="maxSalary"
            placeholder="Max Salary (₹)"
            value={filters.maxSalary}
            onChange={handleFilterChange}
            min={0}
            className="min-w-[100px] px-4 py-3 border-2 border-gray-200 rounded-xl text-base shadow-sm focus:ring-yellow-200 transition"
          />
        </form>
      </div>

      {/* Job List with beautiful transition, no flickering */}
      <section className="min-h-[340px] transition-all duration-300">
        {loading ? (
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 animate-pulse">
            {Array.from({ length: SKELETON_COUNT }).map((_, idx) => (
              <li key={idx} className="rounded-2xl border border-yellow-100 bg-gray-50 shadow-lg p-6">
                <div className="h-7 w-3/4 bg-gray-200 rounded mb-3"></div>
                <div className="h-4 w-1/2 bg-gray-200 rounded mb-2"></div>
                <div className="flex gap-2 mb-2">
                  <div className="h-4 w-16 bg-gray-200 rounded"></div>
                  <div className="h-4 w-10 bg-gray-100 rounded"></div>
                </div>
                <div className="flex justify-between mt-5">
                  <div className="h-7 w-20 bg-gray-200 rounded"></div>
                  <div className="h-7 w-24 bg-gray-100 rounded"></div>
                </div>
              </li>
            ))}
          </ul>
        ) : error ? (
          <div className="text-center text-red-600 font-bold mt-10">{error}</div>
        ) : jobs.length === 0 ? (
          <div className="text-center text-gray-400 text-lg mt-12">No jobs found for your criteria.</div>
        ) : (
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 transition-all duration-300">
            {jobs.map(job => (
              <li key={job.id} className="group relative overflow-hidden rounded-2xl border border-yellow-100 bg-white shadow-xl hover:shadow-2xl transition-all duration-200">
                <div className="p-6">
                  <Link
                    to={`/jobs/${job.id}`}
                    className="block text-2xl font-bold text-indigo-900 tracking-tight hover:text-yellow-500 transition"
                  >
                    {job.title}
                  </Link>
                  <div className="mt-2 text-base text-gray-700 font-medium">
                    {job.company}
                    <span className="ml-2 text-gray-400 font-normal">| {job.location}</span>
                  </div>
                  <div className="mt-1 flex flex-wrap gap-2">
                    <span className="bg-indigo-50 text-indigo-800 text-xs font-semibold px-3 py-1 rounded-lg">
                      {job.employmentType.replace("_", " ")}
                    </span>
                    {job.skills && job.skills.split(",").slice(0, 3).map(skill => (
                      <span
                        key={skill}
                        className="bg-yellow-100 text-yellow-800 text-xs font-semibold px-2 py-0.5 rounded-full"
                      >{skill.trim()}</span>
                    ))}
                  </div>
                  <div className="mt-4 flex items-end justify-between">
                    <div>
                      <span className="text-lg font-semibold text-gray-900">₹{job.salary.toLocaleString()}</span>
                      <span className="text-xs text-gray-400 ml-1">/ year</span>
                    </div>
                    <Link
                      to={`/jobs/${job.id}`}
                      className="ml-2 px-4 py-2 bg-indigo-600 text-white rounded-xl text-sm font-bold shadow-md hover:bg-yellow-400 hover:text-indigo-900 transition-all"
                    >
                      View & Apply
                    </Link>
                  </div>
                </div>
                <div className="absolute top-5 right-0 bg-yellow-400 text-xs text-gray-900 px-4 py-1 font-semibold rounded-l-full opacity-90 group-hover:scale-105 transition-all">
                  Open
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
