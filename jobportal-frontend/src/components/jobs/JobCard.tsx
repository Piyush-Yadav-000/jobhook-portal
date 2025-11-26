import React from "react";

type Job = {
  id: number,
  title: string,
  company: string,
  location: string,
  salary: number,
  description?: string,
};

export default function JobCard({ job, onDetailsClick }: { job: Job, onDetailsClick?: (id: number) => void }) {
  return (
    <div className="p-4 bg-white rounded shadow mb-4">
      <div className="flex justify-between items-center">
        <div>
          <div className="text-lg font-semibold text-indigo-700">{job.title}</div>
          <div className="text-slate-700">{job.company} - {job.location}</div>
        </div>
        {onDetailsClick && (
          <button
            className="bg-blue-500 text-white px-3 py-1 rounded"
            onClick={() => onDetailsClick(job.id)}
          >
            Details
          </button>
        )}
      </div>
      <div className="mt-1 text-indigo-500">Salary: ₹{job.salary}</div>
      {job.description && <div className="mt-1 text-slate-500">{job.description}</div>}
    </div>
  );
}
