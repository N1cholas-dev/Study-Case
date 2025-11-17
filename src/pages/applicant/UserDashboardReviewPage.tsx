// src/pages/applicant/UserDashboardReviewPage.tsx
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getApplicationsByJobId } from "../../services/application.service";

export default function UserDashboardReviewPage() {
  const navigate = useNavigate();
  const [applications, setApplications] = useState<any[]>([]);

  useEffect(() => {
    // Ambil semua aplikasi dari localStorage
    const allApps = JSON.parse(localStorage.getItem("applications") || "[]");
    setApplications(allApps);
  }, []);

  if (applications.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-lg font-semibold">Belum ada aplikasi yang disubmit.</p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Aplikasi Saya</h1>

      <div className="space-y-4">
        {applications.map((app) => (
          <div
            key={app.id} // key unik untuk warning React
            className="p-4 border rounded-lg flex justify-between items-center bg-gray-900"
          >
            <div>
              <p className="font-medium">Job ID: {app.jobId}</p>
              <p className="text-gray-400 text-sm">
                Submitted at: {new Date(app.submittedAt).toLocaleString()}
              </p>
            </div>

            <button
              className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
              onClick={() =>
                navigate("/review-detail", { state: { appId: app.id } })
              }
            >
              Lihat Detail
            </button>
          </div>
        ))}
      </div>

      {/* Tombol Back ke home */}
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
