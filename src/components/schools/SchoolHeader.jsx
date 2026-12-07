function SchoolHeader({ school }) {
  return (
    <section className="page-intro compact">
      <span className="eyebrow">{school.type} · {school.location}, {school.province || "Aklan"}</span>
      <h1>{school.name}</h1>
    </section>
  );
}

export default SchoolHeader;
