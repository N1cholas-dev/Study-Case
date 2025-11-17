import jobsData from "../data/jobs.json";

export interface Job {
  id: number;
  title: string;
  department: string;
  salary: string;
  location: string;
  description: string;
}

const jobs: Job[] = jobsData as Job[];

export function getJobs(): Job[] {
  return jobs;
}

export function getJobById(id: number): Job | undefined {
  return jobs.find((job) => job.id === id);
}
