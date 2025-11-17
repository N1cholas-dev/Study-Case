import { useEffect, useState } from "react";
import { loadJobConfig } from "../services/job.service";
import { inferInputType } from "../utils/fieldTypeMapper";
import WebcamCapture from "../components/WebcamCapture";
import { useNavigate } from "react-router-dom";
import { formatLabel } from "../utils/labelFormatter";
import { getJobById } from "../services/jobData.service";
import { useParams } from "react-router-dom";

export default function ApplyJobPage() {
  const [config, setConfig] = useState<any>(null);
  const [resume, setResume] = useState<File | null>(null);
  const [form, setForm] = useState<Record<string, any>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const { jobId } = useParams();

  const baseJob = getJobById(Number(jobId));
  const localJobs = JSON.parse(localStorage.getItem("adminJobs") || "[]");
  const localJob = localJobs.find((j: any) => Number(j.id) === Number(jobId));

  const jobData = baseJob || localJob;
  if (!jobData) return <div className="p-6">Job not found.</div>;

  const fieldRules = jobData.field_rules || {};

  // Experience State
  const [experiences, setExperiences] = useState<any[]>([]);

  // Skills State
  const [skills, setSkills] = useState<string[]>([""]);

  const navigate = useNavigate();

  useEffect(() => {
    loadJobConfig().then((data) => {
      setConfig(data);

      const fields = data.application_form.sections.flatMap(
        (sec: any) => sec.fields
      );

      const initial: any = {};
      fields.forEach((f: any) => {
        initial[f.key] = "";
      });

      // cek localStorage dulu
      const savedForm = localStorage.getItem("applyJobForm");
      if (savedForm) {
        const parsed = JSON.parse(savedForm);
        // gabungkan saved data dengan initial
        fields.forEach((f: any) => {
          if (parsed[f.key] !== undefined) {
            initial[f.key] = parsed[f.key];
          }
        });
      }

      setForm(initial);
    });
  }, []);

  if (!config || !config.application_form) {
    return <div className="text-center p-6">Loading...</div>;
  }

  const fields = config.application_form.sections
    .flatMap((sec: any) => sec.fields);

  const handleChange = (key: string, val: any) => {
    setForm((prev) => ({ ...prev, [key]: val }));
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};

    fields.forEach((f: any) => {
      const required = fieldRules[f.key] === "required";
      const val = form[f.key];

      if (required && (!val || val === "")) {
        newErrors[f.key] = "Wajib diisi";
      }
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) {
      console.log("Validation failed");
      return;
    }

    // update form dengan state saat ini
    form.experiences = experiences;
    form.skills = skills;
    form.resume = resume;
    if (jobId) {
    const countKey = `job_${jobId}_count`;
    let count = Number(localStorage.getItem(countKey) || 0);
    count += 1;
    localStorage.setItem(countKey, String(count));
  }
    // simpan ke localStorage
    localStorage.setItem(
      "applyJobForm",
      JSON.stringify({
        ...form,
        experiences,
        skills,
        resume: resume ? { name: resume.name } : null
      })
    );

    // lanjut ke halaman review
    navigate("/review", {
      state: { formData: form, jobId }
    });

  };

  return (
    <div className="max-w-2xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Apply Job Form</h1>

      <form onSubmit={handleSubmit} className="space-y-6">

        {fields.map((f: any) => {
          // Rule OFF → hide field
          if (fieldRules[f.key] === "off") return null;

          const type = inferInputType(f.key);

          // New required flag based on job's field rules
          const isRequired = fieldRules[f.key] === "required";

          const requiredColors: Record<string, string> = {
            full_name: "text-red-500",
            photo_profile: "text-purple-500",
            gender: "text-yellow-500",
            email: "text-blue-500",
            phone_number: "text-green-500",
            linkedin_link: "text-pink-500",
          };

          return (
            <div key={f.key}>
              <label className="block font-semibold mb-1">
                {formatLabel(f.key)}
                {isRequired && (
                  <span className={`${requiredColors[f.key] || "text-red-500"} ml-1`}>
                    *
                  </span>
                )}
              </label>

              {type === "file" ? (
                <>
                  <input
                    type="file"
                    onChange={(e) =>
                      handleChange(f.key, e.target.files?.[0] || null)
                    }
                    className="w-full p-2 border rounded"
                  />

                  {f.key.includes("photo") && (
                    <div className="mt-3">
                      <WebcamCapture
                        onCapture={(img) => handleChange(f.key, img)}
                      />
                    </div>
                  )}
                </>
              ) : type === "textarea" ? (
                <textarea
                  value={form[f.key]}
                  onChange={(e) => handleChange(f.key, e.target.value)}
                  className="w-full p-2 border rounded"
                  rows={3}
                />
              ) : (
                <input
                  type={type}
                  value={form[f.key]}
                  onChange={(e) => handleChange(f.key, e.target.value)}
                  className="w-full p-2 border rounded"
                />
              )}

              {errors[f.key] && (
                <p className="text-red-500 text-sm">{errors[f.key]}</p>
              )}
            </div>
          );
        })}

        <div className="pt-4">
          <h2 className="text-xl font-semibold mb-2">Experiences</h2>

          {experiences.map((exp, idx) => (
            <div
              key={idx}
              className="p-4 border border-gray-600 rounded-lg bg-gray-900 mb-3"
            >
              <input
                placeholder="Job Title"
                className="w-full p-2 border rounded mb-2"
                value={exp.job_title}
                onChange={(e) => {
                  const updated = [...experiences];
                  updated[idx].job_title = e.target.value;
                  setExperiences(updated);
                }}
              />

              <input
                placeholder="Company"
                className="w-full p-2 border rounded mb-2"
                value={exp.company}
                onChange={(e) => {
                  const updated = [...experiences];
                  updated[idx].company = e.target.value;
                  setExperiences(updated);
                }}
              />

              <input
                placeholder="Years"
                className="w-full p-2 border rounded mb-2"
                value={exp.years}
                onChange={(e) => {
                  const updated = [...experiences];
                  updated[idx].years = e.target.value;
                  setExperiences(updated);
                }}
              />

              <button
                type="button"
                className="px-3 py-1 bg-red-600 text-white rounded"
                onClick={() => {
                  const updated = experiences.filter((_, i) => i !== idx);
                  setExperiences(updated);
                }}
              >
                Remove
              </button>
            </div>
          ))}

          <button
            type="button"
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
            onClick={() =>
              setExperiences([
                ...experiences,
                { job_title: "", company: "", years: "" },
              ])
            }
          >
            + Add Experience
          </button>
        </div>

        <div className="pt-4">
          <h2 className="text-xl font-semibold mb-2">Skills</h2>

          {skills.map((skill, i) => (
            <div key={i} className="flex items-center gap-2 mb-2">
              <input
                className="p-2 border rounded w-64"
                value={skill}
                onChange={(e) => {
                  const updated = [...skills];
                  updated[i] = e.target.value;
                  setSkills(updated);
                }}
              />
              <button
                type="button"
                className="px-3 py-1 bg-red-500 text-white rounded"
                onClick={() =>
                  setSkills(skills.filter((_, index) => index !== i))
                }
              >
                X
              </button>
            </div>
          ))}

          <button
            type="button"
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
            onClick={() => setSkills([...skills, ""])}
          >
            + Add Skill
          </button>
        </div>
        {/* Resume */}
        <div className="pt-4">
          <h2 className="text-xl font-semibold mb-2">Resume (PDF)</h2>

          {resume ? (
            <div className="p-3 border rounded bg-gray-900 mb-2">
              <p className="font-medium text-white">{resume.name}</p>
              <button
                type="button"
                className="px-3 py-1 bg-red-600 text-white rounded mt-1"
                onClick={() => setResume(null)}
              >
                Remove
              </button>
            </div>
          ) : (
            <p className="text-gray-400 mb-2">No resume uploaded.</p>
          )}

          <input
            type="file"
            accept="application/pdf"
            onChange={(e) => {
              if (e.target.files && e.target.files[0]) setResume(e.target.files[0]);
            }}
            className="border p-2 rounded w-full"
          />
        </div>

        <button
          type="submit"
          className="mt-6 px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700"
        >
          Submit
        </button>
      </form>
    </div>
  );
}
