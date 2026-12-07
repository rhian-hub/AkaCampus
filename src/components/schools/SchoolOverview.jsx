function SchoolOverview({ school }) {
  return (
    <section className="content-card">
      <h2>School Overview</h2>
      <p>{school?.description || "No official description has been added yet."}</p>
      <p>{school?.about || "The college background, mission, and vision can be added here after verification."}</p>
    </section>
  );
}

export default SchoolOverview;
