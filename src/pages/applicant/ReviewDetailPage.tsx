import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { getApplicationDetail } from "../../services/application.service";

export default function ReviewDetailPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const appId = location.state?.appId;

  if (!appId) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-lg font-semibold">No application selected.</p>
        <button
          className="ml-4 px-4 py-2 bg-gray-700 text-white rounded hover:bg-gray-600"
          onClick={() => navigate(-1)}
        >
          Go Back
        </button>
      </div>
    );
  }

  const application = getApplicationDetail(Number(appId));

  if (!application) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-lg font-semibold">Application not found.</p>
        <button
          className="ml-4 px-4 py-2 bg-gray-700 text-white rounded hover:bg-gray-600"
          onClick={() => navigate(-1)}
        >
          Go Back
        </button>
      </div>
    );
  }

  const data = application.data;

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Application Detail</h1>

      <section className="mb-6">
        <h2 className="text-xl font-semibold mb-2">Personal Information</h2>
        <div className="p-4 border rounded-lg bg-gray-900">
          {Object.keys(data).map((key) => {
            if (["skills", "experiences", "resume", "photo_profile"].includes(key))
              return null;

            return (
              <div key={key} className="flex justify-between py-1 border-b border-gray-700">
                <p className="font-medium">{key}</p>
                <p className="text-right break-all">{data[key]}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Photo */}
      {data.photo_profile && (
        <section className="mb-6">
          <h2 className="text-xl font-semibold mb-2">Profile Photo</h2>
          <img
            src={
              typeof data.photo_profile === "string"
                ? data.photo_profile
                : URL.createObjectURL(data.photo_profile)
            }
            alt="Profile"
            className="w-48 rounded-lg shadow border"
          />
        </section>
      )}

      {/* Skills */}
      {data.skills && data.skills.length > 0 && (
        <section className="mb-6">
          <h2 className="text-xl font-semibold mb-2">Skills</h2>
          <ul className="list-disc ml-6">
            {data.skills.map((skill: string, i: number) => (
              <li key={i}>{skill}</li>
            ))}
          </ul>
        </section>
      )}

      {/* Experiences */}
      {data.experiences && data.experiences.length > 0 && (
        <section className="mb-6">
          <h2 className="text-xl font-semibold mb-2">Experiences</h2>
          {data.experiences.map((exp: any, idx: number) => (
            <div key={idx} className="p-4 border rounded-lg bg-gray-900 mb-3">
              <p>
                <span className="font-medium">Job Title:</span> {exp.job_title}
              </p>
              <p>
                <span className="font-medium">Company:</span> {exp.company}
              </p>
              <p>
                <span className="font-medium">Years:</span> {exp.years}
              </p>
            </div>
          ))}
        </section>
      )}

      {/* Resume */}
      {data.resume && (
        <section className="mb-6">
          <h2 className="text-xl font-semibold mb-2">Resume</h2>
          <div className="p-3 border rounded bg-gray-900">
            <p className="font-medium">{data.resume.name}</p>
          </div>
        </section>
      )}

      <button
        onClick={() => navigate(-1)}
        className="px-6 py-3 bg-gray-700 text-white rounded hover:bg-gray-600"
      >
        Back
      </button>
    </div>
  );
}
