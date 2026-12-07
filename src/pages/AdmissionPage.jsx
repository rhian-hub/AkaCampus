import AdmissionContent from "../components/admission/AdmissionContent";

function AdmissionPage({ school, requirements = [], steps = [] }) {
  if (!school) {
    return <div className="page"><div className="empty-state"><h2>Select a college first</h2></div></div>;
  }

  return (
    <div className="page">
      <section className="page-intro compact">
        <span className="eyebrow">{school.name}</span>
        <h1>Admission information</h1>
        <p>Review the available applicant requirements and application process.</p>
      </section>

      <AdmissionContent requirements={requirements} steps={steps} />

      <div className="notice">
        <strong>Important:</strong> Admission requirements, deadlines, fees, and procedures may change. Confirm the latest details directly with {school.name}'s official admission office.
      </div>
    </div>
  );
}

export default AdmissionPage;
