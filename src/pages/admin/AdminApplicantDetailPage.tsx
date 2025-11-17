import React from "react";

// Interface untuk tipe data applicant (bisa kamu sesuaikan)
interface Applicant {
  id: string;
  fullName: string;
  email: string;
  gender: string;
  domicile: string;
  // tambah field lain sesuai kebutuhan
}

// Props untuk page, bisa nanti dari API atau state management
interface AdminApplicantDetailPageProps {
  applicant?: Applicant;
}

const AdminApplicantDetailPage: React.FC<AdminApplicantDetailPageProps> = ({ applicant }) => {
  if (!applicant) {
    return <div>Loading applicant data...</div>;
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Applicant Detail</h1>
      <div className="space-y-2">
        <p><strong>ID:</strong> {applicant.id}</p>
        <p><strong>Name:</strong> {applicant.fullName}</p>
        <p><strong>Email:</strong> {applicant.email}</p>
        <p><strong>Gender:</strong> {applicant.gender}</p>
        <p><strong>Domicile:</strong> {applicant.domicile}</p>
      </div>
    </div>
  );
};

export default AdminApplicantDetailPage;
