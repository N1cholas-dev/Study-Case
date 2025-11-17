import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const [role, setRole] = useState("user"); // default user

  const handleLogin = () => {
    // Simpan status login di localStorage
    const userData = { role }; 
    localStorage.setItem("loggedInUser", JSON.stringify(userData));

    // Redirect sesuai role
    if (role === "admin") navigate("/admin/dashboard");
    else navigate("/applicant/home");
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Login</h1>
      <div className="space-y-2">
        <label>
          Pilih Role:
          <select value={role} onChange={(e) => setRole(e.target.value)}>
            <option value="user">User / Applicant</option>
            <option value="admin">Admin</option>
          </select>
        </label>
        <button
          className="px-4 py-2 bg-blue-500 text-white rounded"
          onClick={handleLogin}
        >
          Login
        </button>
      </div>
    </div>
  );
};

export default LoginPage;
