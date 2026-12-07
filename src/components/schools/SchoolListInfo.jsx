import SchoolCard from "./SchoolCard";

export function SchoolInformation({ school }) {
  const contactRows = [
    ["Campus address", school?.address],
    ["Municipality", school?.location ? `${school.location}, Aklan` : ""],
    ["Email address", school?.email],
    ["Contact number", school?.phone],
    ["Website", school?.website],
    ...(school?.additionalAddressReference ? [["Additional address reference", school.additionalAddressReference]] : []),
    ["Additional campus", school?.additionalCampus],
    ...(school?.parentInstitution ? [
      ["Parent institution", school.parentInstitution],
      ["Parent college main campus", school.parentMainCampusAddress],
      ["Main campus telephone", school.parentMainCampusPhone]
    ] : []),
    ["College Registrar Email", school?.registrarEmail],
    ["College Registrar Telephone", school?.registrarPhone],
    ["Guidance Phone", school?.guidancePhone],
    ["Library Email", school?.libraryEmail]
  ];

  return (
    <>
      <section className="content-card">
        <h2>School Overview</h2>
        <p>{school?.description || "No official description has been added yet."}</p>
        <p>{school?.about || "The college background, mission, and vision can be added here after verification."}</p>
      </section>
      <section className="content-card">
        <h2>Contact and Location</h2>
        <div className="info-list">
          {contactRows.map(([label, value]) => (
            <div className="info-row" key={label}>
              <span>{label}</span>
              {label === "Website" && value ? (
                <strong>
                  <a href={value} target="_blank" rel="noreferrer">{value}</a>
                </strong>
              ) : (
                <strong>{value || "Not provided"}</strong>
              )}
            </div>
          ))}
        </div>
      </section>
      {school?.institutionKind && (
        <section className="content-card">
          <h2>{school.institutionKind} information</h2>
          <h3>Related parent-college degree programs</h3>
          <ul className="subject-list">
            {school.relatedDegreePrograms.map((program) => <li key={program}>{program}</li>)}
          </ul>
          <h3>Related maritime training areas</h3>
          <ul className="subject-list">
            {school.relatedTrainingAreas.map((area) => <li key={area}>{area}</li>)}
          </ul>
          <p className="data-note">{school.programNote}</p>
        </section>
      )}
    </>
  );
}

function SchoolList({ schools, onViewDetails }) {
  if (!schools.length) {
    return (
      <div className="empty-state">
        <h3>No colleges found</h3>
        <p>Try another search or change your filters.</p>
      </div>
    );
  }

  return (
    <div className="school-grid">
      {schools.map((school) => (
        <SchoolCard key={school.id} school={school} onViewDetails={onViewDetails} />
      ))}
    </div>
  );
}

export default SchoolList;
