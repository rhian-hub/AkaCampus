function SchoolContact({ school }) {
  const rows = [
    ["Campus address", school?.address],
    ["Municipality", school?.location ? `${school.location}, Aklan` : ""],
    ["Email address", school?.email],
    ["Contact number", school?.phone]
  ];

  return (
    <section className="content-card">
      <h2>Contact and Location</h2>
      <div className="info-list">
        {rows.map(([label, value]) => (
          <div className="info-row" key={label}>
            <span>{label}</span>
            <strong>{value || "Not provided"}</strong>
          </div>
        ))}
      </div>
      {school?.website && (
        <a className="button button-outline website-link" href={school.website} target="_blank" rel="noreferrer">
          Visit official website ↗
        </a>
      )}
    </section>
  );
}

export default SchoolContact;
