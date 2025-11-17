import React from "react";
import { Link } from "react-router-dom";

const UserDashboardPage: React.FC = () => {
  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">User Dashboard</h1>

      <p className="mb-4">
        Selamat datang! Ini adalah halaman dashboard untuk applicant / job seeker.
      </p>

      <div className="space-y-3">
        {/* Link ke daftar pekerjaan */}
        <Link
          to="/jobs"
          className="block px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          Lihat Daftar Pekerjaan
        </Link>

        {/* Link ke halaman review aplikasi (jika sudah submit) */}
        <Link
  to="/user/review"
  className="block px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
>
  Review Aplikasi Saya
</Link>

      </div>
    </div>
  );
};

export default UserDashboardPage;
