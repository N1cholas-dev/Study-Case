import { useState } from "react";
import { useNavigate } from "react-router-dom";

const fieldKeys = [
  "full_name",
  "photo_profile",
  "gender",
  "domicile",
  "email",
  "phone_number",
  "linkedin_link",
  "date_of_birth",
  "experiences",
  "skills",
  "resume"
];

export default function AdminCreateJobPage() {
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [department, setDepartment] = useState("");
  const [salary, setSalary] = useState("");
  const [location, setLocation] = useState("");

  const [fieldsConfig, setFieldsConfig] = useState<Record<string, string>>(
    () => Object.fromEntries(fieldKeys.map((k) => [k, "optional"]))
  );

  const handleFieldConfig = (key: string, value: string) => {
    setFieldsConfig((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = () => {
    if (!title.trim()) {
      alert("Job title is required");
      return;
    }

    const jobData = {
      id: Date.now(),
      title,
      department,
      salary,
      location,
      field_rules: fieldsConfig
    };

    const existing = JSON.parse(localStorage.getItem("adminJobs") || "[]");
    existing.push(jobData);
    localStorage.setItem("adminJobs", JSON.stringify(existing));

    alert("Job created successfully");

    navigate("/admin/jobs");
  };

  return (
    <div className="max-w-3xl mx-auto p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Create Job</h1>
        <button
          onClick={() => navigate("/admin/jobs")}
          className="px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-700"
        >
          ← Back to Job List
        </button>
      </div>

      {/* Metadata */}
      <div className="space-y-4 mb-6">
        <div>
          <label className="font-semibold block mb-1">Job Title</label>
          <input
            className="w-full p-2 border border-gray-600 rounded bg-gray-800 text-white"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>

        <div>
          <label className="font-semibold block mb-1">Department</label>
          <input
            className="w-full p-2 border border-gray-600 rounded bg-gray-800 text-white"
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
          />
        </div>

        <div>
          <label className="font-semibold block mb-1">Salary</label>
          <input
            className="w-full p-2 border border-gray-600 rounded bg-gray-800 text-white"
            value={salary}
            onChange={(e) => setSalary(e.target.value)}
          />
        </div>

        <div>
          <label className="font-semibold block mb-1">Location</label>
          <input
            className="w-full p-2 border border-gray-600 rounded bg-gray-800 text-white"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
          />
        </div>
      </div>

      {/* Field configuration */}
      <h2 className="text-xl font-semibold mb-3">Field Rules</h2>

      <div className="space-y-3">
        {fieldKeys.map((key) => (
          <div key={key} className="flex justify-between items-center">
            <span className="font-medium">{key}</span>

            <select
              value={fieldsConfig[key]}
              onChange={(e) => handleFieldConfig(key, e.target.value)}
              className="p-2 border rounded bg-gray-900 text-white"
            >
              <option value="required">Required</option>
              <option value="optional">Optional</option>
              <option value="off">Off</option>
            </select>
          </div>
        ))}
      </div>

      <button
        onClick={handleSubmit}
        className="mt-6 px-6 py-3 bg-blue-600 text-white rounded hover:bg-blue-700"
      >
        Save Job
      </button>
    </div>
  );
}
