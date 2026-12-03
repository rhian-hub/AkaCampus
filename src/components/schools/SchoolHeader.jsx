function SchoolHeader({ school }) {
  return (
    <section className="school-profile-hero">
      <div className="school-profile-icon">{school?.name?.charAt(0) || "C"}</div>
      <div>
        <span className="eyebrow">COLLEGE PROFILE · AKLAN</span>
        <h1>{school?.name || "College details"}</h1>
        <p>{school?.location || "Aklan"}, Aklan · {school?.type || "College"}</p>
      </div>
    </section>
  );
}

export default SchoolHeader;
