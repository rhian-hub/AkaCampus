function SchoolCard({ school, onViewDetails }) {
  const blurb = school.description
    ? `${school.description.slice(0, 140)}${school.description.length > 140 ? "…" : ""}`
    : "";

  return (
    <article className="content-card school-card">
      <span className="eyebrow">{school.type} · {school.location}</span>
      <h3>{school.name}</h3>
      {blurb && <p className="muted">{blurb}</p>}
      <button className="button button-primary" onClick={() => onViewDetails(school)}>
        View details
      </button>
    </article>
  );
}

export default SchoolCard;
