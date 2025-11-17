// src/services/application.service.ts

export interface Application {
  id: number;
  jobId: number;
  submittedAt: string;
  data: Record<string, any>;
}

// Simpan aplikasi baru ke localStorage
export function saveApplication(application: Application) {
  const apps: Application[] = JSON.parse(localStorage.getItem("applications") || "[]");
  apps.push(application);
  localStorage.setItem("applications", JSON.stringify(apps));
}

// Ambil semua aplikasi
export function getAllApplications(): Application[] {
  return JSON.parse(localStorage.getItem("applications") || "[]");
}

// Ambil aplikasi berdasarkan jobId
export function getApplicationsByJobId(jobId: number): Application[] {
  const apps = getAllApplications();
  return apps.filter(app => Number(app.jobId) === Number(jobId));
}

// Ambil detail satu aplikasi berdasarkan appId
export function getApplicationDetail(appId: number): Application | undefined {
  const apps = getAllApplications();
  return apps.find(app => Number(app.id) === Number(appId));
}
