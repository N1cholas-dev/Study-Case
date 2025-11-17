import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";

export default function AdminApplicantsListPage() {
  const { jobId } = useParams<{ jobId: string }>();
  const navigate = useNavigate();
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!jobId) return;
    const countKey = `job_${jobId}_count`;
    const storedCount = Number(localStorage.getItem(countKey) || 0);
    setCount(storedCount); // ✅ Aman, karena di useEffect
  }, [jobId]);

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Applicants</h1>

      <p className="mb-4 text-lg">
        Total applicants for job <strong>{jobId}</strong>: <strong>{count}</strong>
      </p>

      {count === 0 && <p>No applicants yet.</p>}

      {/* Tombol Back ke Admin Jobs */}
      <div className="mt-6">
        <button
          className="px-4 py-2 bg-gray-700 text-white rounded hover:bg-gray-600"
          onClick={() => navigate("/admin/jobs")}
        >
          Back to Jobs
        </button>
      </div>
    </div>
  );
}
