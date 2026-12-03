function SchoolCard({ school, onViewDetails }) {
  return (
    <article className="school-card">
      <div className="school-card-top">
        <span className="school-initial">{school.name?.charAt(0) || "C"}</span>
        <span className={`type-pill ${school.type === "Public" ? "public" : "private"}`}>
          {school.type || "College"}
        </span>
      </div>
      <h3>{school.name}</h3>
      <p className="muted"><span aria-hidden="true">⌖</span> {school.location}, Aklan</p>
      <p className="card-description">{school.description || "College profile information will be added soon."}</p>
      <button className="button button-outline" onClick={() => onViewDetails?.(school)}>
        View college details <span aria-hidden="true">→</span>
      </button>
    </article>
  );
}

export default SchoolCard;
