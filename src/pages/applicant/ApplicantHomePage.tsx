import React from "react";
import { Link } from "react-router-dom";

const ApplicantHomePage: React.FC = () => {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Beranda Applicant</h1>
      <Link
        to="/applicant/apply"
        className="text-blue-500 underline"
      >
        Apply Job
      </Link>
    </div>
  );
};

export default ApplicantHomePage;
