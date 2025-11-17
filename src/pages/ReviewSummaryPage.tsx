import { useLocation, useNavigate } from "react-router-dom";
import { getJobById } from "../services/jobData.service";
import { saveApplication, getApplicationsByJobId } from "../services/application.service";

export default function ReviewSummaryPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const jobId = location.state?.jobId;
  const formFromState = location.state?.formData;

  // Jika ada formData lewat state → pakai itu
  // Jika tidak ada (user reload / akses langsung) → ambil dari aplikasi terakhir di localStorage
  let form;
  if (formFromState) {
    form = formFromState;
  } else if (jobId) {
    const apps = getApplicationsByJobId(Number(jobId));
    form = apps.length > 0 ? apps[apps.length - 1].data : null;
  }

  // Load job rules
  const baseJob = getJobById(Number(jobId));
  const localJobs = JSON.parse(localStorage.getItem("adminJobs") || "[]");
  const localJob = localJobs.find((j: any) => Number(j.id) === Number(jobId));
  const jobData = baseJob || localJob;
  const fieldRules = jobData?.field_rules || {};

  if (!form) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-lg font-semibold mb-4">No data found.</p>
          <button
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
            onClick={() => navigate("/jobs")}
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Review Your Application</h1>

      {/* Personal Data */}
      <section className="mb-8">
        <h2 className="text-xl font-semibold mb-2">Personal Information</h2>
        <div className="p-4 border rounded-lg bg-gray-900">
          {Object.keys(form).map((key) => {
            if (fieldRules[key] === "off") return null;
            if (["experiences", "skills", "photo_profile", "resume"].includes(key)) return null;

            return (
              <div key={key} className="flex justify-between py-1 border-b border-gray-700">
                <p className="font-medium">{key}</p>
                <p className="text-right break-all">{form[key]}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Photo */}
      {fieldRules["photo_profile"] !== "off" && form.photo_profile && (
        <section className="mb-8">
          <h2 className="text-xl font-semibold mb-2">Photo Profile</h2>
          <img
            src={
              typeof form.photo_profile === "string"
                ? form.photo_profile
                : URL.createObjectURL(form.photo_profile)
            }
            alt="Profile"
            className="w-48 rounded-lg shadow border"
          />
        </section>
      )}

      {/* Experiences */}
      {fieldRules["experiences"] !== "off" && (
        <section className="mb-8">
          <h2 className="text-xl font-semibold mb-2">Experiences</h2>
          {form.experiences?.length > 0 ? (
            form.experiences.map((exp: any, idx: number) => (
              <div key={idx} className="p-4 border rounded-lg bg-gray-900 mb-3">
                <p><span className="font-medium">Job Title:</span> {exp.job_title}</p>
                <p><span className="font-medium">Company:</span> {exp.company}</p>
                <p><span className="font-medium">Years:</span> {exp.years}</p>
              </div>
            ))
          ) : (
            <p className="text-gray-400">No experiences added.</p>
          )}
        </section>
      )}

      {/* Skills */}
      {fieldRules["skills"] !== "off" && (
        <section className="mb-8">
          <h2 className="text-xl font-semibold mb-2">Skills</h2>
          {form.skills?.length > 0 ? (
            <ul className="list-disc ml-6">
              {form.skills.map((skill: string, i: number) => (
                <li key={i} className="mb-1">{skill}</li>
              ))}
            </ul>
          ) : (
            <p className="text-gray-400">No skills added.</p>
          )}
        </section>
      )}

      {/* Resume */}
      {fieldRules["resume"] !== "off" && (
        <section className="mb-8">
          <h2 className="text-xl font-semibold mb-2">Resume (PDF)</h2>
          {form.resume ? (
            <div className="p-3 border rounded bg-gray-900">
              <p className="font-medium">{form.resume.name}</p>
            </div>
          ) : (
            <p className="text-gray-400">No resume uploaded.</p>
          )}
        </section>
      )}

      {/* Buttons */}
      <div className="flex gap-4">
        <button
          onClick={() => {
            const newApp = {
              id: Date.now(),
              jobId: form.jobId,
              submittedAt: new Date().toISOString(),
              data: form
            };

            saveApplication(newApp);
            alert("Application submitted successfully!");
            navigate("/user/review");
          }}
          className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          Submit Final
        </button>

        <button
          onClick={() => navigate(-1)}
          className="px-6 py-3 bg-gray-700 text-white rounded-lg hover:bg-gray-600"
        >
          Back
        </button>
      </div>
    </div>
  );
}
