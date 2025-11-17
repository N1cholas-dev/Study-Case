import { getJobs } from "../services/jobData.service";
import { Link, useNavigate } from "react-router-dom";

export default function JobsListPage() {
  const navigate = useNavigate();

  const baseJobs = getJobs();
  const storedJobs = JSON.parse(localStorage.getItem("adminJobs") || "[]");
  const jobs = [...baseJobs, ...storedJobs];

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Available Jobs</h1>

      <div className="space-y-4">
        {jobs.map((job) => (
          <div
            key={job.id}
            className="p-4 border rounded-lg bg-gray-900 hover:bg-gray-800"
          >
            <h2 className="text-xl font-semibold">{job.title}</h2>
            <p className="text-gray-400">{job.department}</p>
            <p className="text-gray-300">Salary: {job.salary}</p>

            <Link
              to={`/jobs/${job.id}`}
              className="inline-block mt-3 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
            >
              View Details
            </Link>
          </div>
        ))}
      </div>

      {/* Tombol Back ke Home */}
      <div className="mt-6">
        <button
          className="px-4 py-2 bg-gray-700 text-white rounded hover:bg-gray-600"
          onClick={() => navigate("/applicant/home")}
        >
          Back to Home
        </button>
      </div>
    </div>
  );
}
