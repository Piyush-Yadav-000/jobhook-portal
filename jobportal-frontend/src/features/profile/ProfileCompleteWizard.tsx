import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { getCurrentUser } from "../../services/auth";

export default function ProfileCompleteWizard() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    bio: "",
    resumeUrl: "",
    profilePictureUrl: "",
    // Add fields for education, experience, skills if needed
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Ideally, fetch existing data and populate form fields on mount

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleNext = () => setStep((prev) => Math.min(prev + 1, 3));
  const handleBack = () => setStep((prev) => Math.max(prev - 1, 1));

  const handleSubmit = async () => {
    setLoading(true);
    setError(null);
    try {
      // call backend API to update profile (not shown here)
      // on success:
      navigate("/profile");
    } catch (err) {
      setError(err.message || "Failed to update profile");
    }
    setLoading(false);
  };

  return (
    <div className="max-w-3xl mx-auto p-8 bg-indigo-50 rounded shadow-lg">
      <h1 className="text-3xl font-bold mb-8 text-indigo-900">Complete Your Profile</h1>

      {step === 1 && (
        <div>
          <label className="block mb-2 font-semibold">First Name</label>
          <input
            name="firstName"
            value={formData.firstName}
            onChange={handleChange}
            className="w-full p-2 border rounded mb-4"
          />
          <label className="block mb-2 font-semibold">Last Name</label>
          <input
            name="lastName"
            value={formData.lastName}
            onChange={handleChange}
            className="w-full p-2 border rounded mb-4"
          />
          <label className="block mb-2 font-semibold">Phone</label>
          <input
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            className="w-full p-2 border rounded mb-4"
            type="tel"
          />
        </div>
      )}

      {step === 2 && (
        <div>
          <label className="block mb-2 font-semibold">Bio</label>
          <textarea
            name="bio"
            value={formData.bio}
            onChange={handleChange}
            className="w-full p-2 border rounded mb-4"
            rows={5}
          />
          <label className="block mb-2 font-semibold">Resume URL</label>
          <input
            name="resumeUrl"
            value={formData.resumeUrl}
            onChange={handleChange}
            type="url"
            className="w-full p-2 border rounded mb-4"
          />
        </div>
      )}

      {step === 3 && (
        <div>
          <label className="block mb-2 font-semibold">Profile Picture URL</label>
          <input
            name="profilePictureUrl"
            value={formData.profilePictureUrl}
            onChange={handleChange}
            type="url"
            className="w-full p-2 border rounded mb-4"
          />
          {formData.profilePictureUrl && (
            <img src={formData.profilePictureUrl} alt="Profile Preview" className="w-32 h-32 rounded-full mb-4" />
          )}
        </div>
      )}

      {error && <p className="text-red-600 mb-4">{error}</p>}

      <div className="flex justify-between">
        <button
          onClick={handleBack}
          disabled={step === 1 || loading}
          className="px-4 py-2 rounded border border-indigo-600 text-indigo-600 hover:bg-indigo-100 disabled:opacity-50"
        >
          Back
        </button>
        {step < 3 ? (
          <button
            onClick={handleNext}
            disabled={loading}
            className="px-6 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700 disabled:opacity-50"
          >
            Next
          </button>
        ) : (
          <button
            onClick={handleSubmit}
            disabled={loading}
            className="px-6 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700 disabled:opacity-50"
          >
            {loading ? "Saving..." : "Complete Profile"}
          </button>
        )}
      </div>
    </div>
  );
}
