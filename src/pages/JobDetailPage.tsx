import { useParams, Link, useNavigate } from "react-router-dom";
import { getJobById } from "../services/jobData.service";

export default function JobDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  // === FIX: gabungkan jobs.json + localStorage ===
  const storedJobs = JSON.parse(localStorage.getItem("adminJobs") || "[]");
  const baseJob = getJobById(Number(id));

  // jika tidak ada di JSON → cek di localStorage
  const job = baseJob || storedJobs.find((j: any) => Number(j.id) === Number(id));

  if (!job) {
    return (
      <div className="p-6 text-center">
        <p className="text-lg mb-3">Job not found.</p>
        <button
          onClick={() => navigate("/jobs")}
          className="px-4 py-2 bg-blue-600 text-white rounded"
        >
          Back to Jobs
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-4">{job.title}</h1>

      <p className="text-gray-300">Department: {job.department}</p>
      <p className="text-gray-300">Salary: {job.salary}</p>
      <p className="text-gray-300">Location: {job.location}</p>

      <p className="mt-4 text-gray-400">{job.description}</p>

      <Link
        to={`/apply/${job.id}`}
        className="inline-block mt-6 px-5 py-3 bg-green-600 text-white rounded hover:bg-green-700"
      >
        Apply Now
      </Link>

    </div>
  );
}
