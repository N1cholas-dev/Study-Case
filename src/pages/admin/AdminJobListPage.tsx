import { Link } from "react-router-dom";
import { getJobs } from "../../services/jobData.service";

export default function AdminJobListPage() {
  const baseJobs = getJobs();
  const storedJobs = JSON.parse(localStorage.getItem("adminJobs") || "[]");
  const jobs = [...baseJobs, ...storedJobs];

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Admin – Job Management</h1>

      <div className="flex justify-between mb-4">
        <Link
          to="/admin/dashboard"
          className="px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-700"
        >
          ← Back to Dashboard
        </Link>

        <Link
          to="/admin/jobs/create"
          className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
        >
          + Create Job
        </Link>
      </div>

      <div className="border rounded-lg divide-y divide-gray-700 bg-gray-900">
        {jobs.map((job) => (
          <div
            key={job.id}
            className="p-4 flex justify-between items-center hover:bg-gray-800"
          >
            <div>
              <p className="font-semibold text-lg">{job.title}</p>
              <p className="text-gray-400">{job.department}</p>
            </div>

            <Link
              to={`/admin/jobs/${job.id}/applicants`}
              className="px-4 py-2 bg-purple-600 text-white rounded hover:bg-purple-700"
            >
              View Applicants
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
