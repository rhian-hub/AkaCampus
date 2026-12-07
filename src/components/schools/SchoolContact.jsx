function SchoolContact({ school }) {
  const rows = [
    ["Campus address", school?.address],
    ["Municipality", school?.location ? `${school.location}, Aklan` : ""],
    ["Email address", school?.email],
    ["Contact number", school?.phone],
    ["Website", school?.website],
    ["Additional campus", school?.additionalCampus],
    ["College Registrar Email", school?.registrarEmail],
    ["College Registrar Telephone", school?.registrarPhone],
    ["Guidance Phone", school?.guidancePhone],
    ["Library Email", school?.libraryEmail],
  ];

  return (
    <section className="content-card">
      <h2>Contact and Location</h2>
      <div className="info-list">
        {rows.map(([label, value]) => (
          <div className="info-row" key={label}>
            <span>{label}</span>
            {label === "Website" && value ? (
              <strong><a href={value} target="_blank" rel="noreferrer">{value}</a></strong>
            ) : (
              <strong>{value || "Not provided"}</strong>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

export default SchoolContact;
