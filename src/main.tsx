import React, { useState, useEffect } from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route, Navigate, useNavigate } from "react-router-dom";

// Pages
import JobsListPage from "./pages/JobsListPage";
import JobDetailPage from "./pages/JobDetailPage";
import ApplyJobPage from "./pages/ApplyJobPage";
import ReviewSummaryPage from "./pages/ReviewSummaryPage";
import AdminJobListPage from "./pages/admin/AdminJobListPage";
import AdminCreateJobPage from "./pages/admin/AdminCreateJobPage";
import AdminApplicantsListPage from "./pages/admin/AdminApplicantsListPage";
import AdminApplicantDetailPage from "./pages/admin/AdminApplicantDetailPage";
import AdminDashboardPage from "./pages/admin/AdminDashboardPage";
import UserDashboardPage from "./pages/applicant/UserDashboardPage";
import UserDashboardReviewPage from "./pages/applicant/UserDashboardReviewPage";
import ReviewDetailPage from "./pages/applicant/ReviewDetailPage";

import './index.css';

// LoginPage component
const LoginPage: React.FC<{ onLogin: (role: string) => void }> = ({ onLogin }) => {
  const [role, setRole] = useState("user");

  const handleLogin = () => {
    localStorage.setItem("role", role);
    onLogin(role);
  };

  return (
    <div className="p-6 max-w-md mx-auto mt-20 border rounded shadow">
      <h1 className="text-2xl font-bold mb-4">Login</h1>
      <div className="space-y-4">
        <label className="block">
          Pilih Role:
          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="ml-2 border rounded p-1"
          >
            <option value="user">User / Applicant</option>
            <option value="admin">Admin</option>
          </select>
        </label>
        <button
          onClick={handleLogin}
          className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
        >
          Login
        </button>
      </div>
    </div>
  );
};

// Wrapper untuk handle logout + reset URL
const AppWrapper: React.FC = () => {
  const navigate = useNavigate();
  const [role, setRole] = useState<string | null>(null);

  useEffect(() => {
    const savedRole = localStorage.getItem("role");
    if (savedRole) setRole(savedRole);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("role");
    setRole(null);
    navigate("/", { replace: true }); // reset URL ke login
  };

  if (!role) {
    return <LoginPage onLogin={setRole} />;
  }

  return (
    <div>
      {/* Logout bar */}
      <div className="p-4 bg-gray-800 text-white flex justify-between items-center">
        <span>Logged in as: {role.toUpperCase()}</span>
        <button
          onClick={handleLogout}
          className="px-3 py-1 bg-red-600 rounded hover:bg-red-700"
        >
          Logout
        </button>
      </div>

      <Routes>
        {/* Admin Routes */}
        {role === "admin" && (
          <>
            <Route path="/admin/dashboard" element={<AdminDashboardPage />} />
            <Route path="/admin/jobs" element={<AdminJobListPage />} />
            <Route path="/admin/jobs/create" element={<AdminCreateJobPage />} />
            <Route path="/admin/jobs/:jobId/applicants" element={<AdminApplicantsListPage />} />
            <Route path="/admin/jobs/:jobId/applicants/:appId" element={<AdminApplicantDetailPage />} />
            <Route path="/admin/jobs/:id" element={<JobDetailPage />} />
            <Route path="*" element={<Navigate to="/admin/dashboard" replace />} />
          </>
        )}

        {/* User / Applicant Routes */}
        {role === "user" && (
          <>
            <Route path="/applicant/dashboard" element={<UserDashboardPage />} />
            <Route path="/user/review" element={<UserDashboardReviewPage />} />
            <Route path="/review-detail" element={<ReviewDetailPage />} />

            <Route path="/applicant/home" element={<UserDashboardPage />} />
            <Route path="/jobs" element={<JobsListPage />} />
            <Route path="/jobs/:id" element={<JobDetailPage />} />
            <Route path="/apply" element={<ApplyJobPage />} />
            <Route path="/apply/:jobId" element={<ApplyJobPage />} />
            <Route path="/review" element={<ReviewSummaryPage />} />
            <Route path="*" element={<Navigate to="/applicant/home" replace />} />
          </>
        )}
      </Routes>
    </div>
  );
};

// Render App
ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <BrowserRouter>
      <AppWrapper />
    </BrowserRouter>
  </React.StrictMode>
);
