import React from "react";
import { useNavigate } from "react-router-dom";

const AdminDashboardPage: React.FC = () => {
  const navigate = useNavigate();

  const goToJobList = () => {
    navigate("/admin/jobs"); // klik tombol → redirect ke job list
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Admin Dashboard</h1>

      <p className="mb-4">
        Selamat datang, Admin! Ini adalah halaman dashboard utama.
      </p>

      <button
        onClick={goToJobList}
        className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
      >
        Lihat Daftar Job
      </button>
    </div>
  );
};

export default AdminDashboardPage;
