function SubjectList({ subjects }) {
  if (!subjects.length) {
    return <p className="muted semester-empty">No subjects have been encoded for this semester.</p>;
  }

  return (
    <ul className="subject-list">
      {subjects.map((subject, index) => {
        const label = typeof subject === "string"
          ? subject
          : `${subject.code ? `${subject.code} · ` : ""}${subject.name}`;
        return <li key={`${label}-${index}`}>{label}</li>;
      })}
    </ul>
  );
}

export default SubjectList;
