export async function loadJobConfig() {
  const res = await fetch("/src/mocks/jobConfig.json");
  const data = await res.json();

  // dummy: set job type
  data.job_type = "fulltime"; // opsi: "intern", "contract", dll
  return data;
}
