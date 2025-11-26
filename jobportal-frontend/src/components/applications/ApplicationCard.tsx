type Application = {
  id: number,
  status: string,
  job: { title: string, company: string, location: string },
  coverLetter?: string,
  appliedAt?: string
};

export default function ApplicationCard({ application }: { application: Application }) {
  // Normalize the date string by removing extra fractional seconds
  const formatDate = (dateStr?: string) => {
    if (!dateStr) return "Invalid Date";
    const normalized = dateStr.split(".")[0]; // e.g. truncate after seconds
    const d = new Date(normalized);
    return isNaN(d.getTime()) ? "Invalid Date" : d.toLocaleDateString();
  };

  return (
    <div className="p-4 bg-white rounded shadow mb-4">
      <div className="text-indigo-700 font-bold text-lg">{application.job.title}</div>
      <div>{application.job.company} — {application.job.location}</div>
      <div className="text-slate-600">Status: <span className="font-semibold">{application.status}</span></div>
      {application.coverLetter && (
        <div className="mt-2 text-slate-500">Cover: {application.coverLetter}</div>
      )}
      {application.appliedAt && (
        <div className="mt-1 text-xs text-slate-400">
          Applied: {formatDate(application.appliedAt)}
        </div>
      )}
    </div>
  );
}
