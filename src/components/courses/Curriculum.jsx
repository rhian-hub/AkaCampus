import { useState } from "react";

function SemesterAccordion({ semester }) {
  const [open, setOpen] = useState(true);

  return (
    <section className="semester-card">
      <button className="semester-toggle" onClick={() => setOpen(!open)} aria-expanded={open}>
        <strong>{semester.name}</strong>
        <span>{open ? "−" : "+"}</span>
      </button>
      {open && (
        (semester.subjects || []).length ? (
          <ul className="subject-list">
            {semester.subjects.map((subject, index) => {
              const label = typeof subject === "string"
                ? subject
                : `${subject.code ? `${subject.code} · ` : ""}${subject.name}`;
              return <li key={`${label}-${index}`}>{label}</li>;
            })}
          </ul>
        ) : (
          <p className="muted semester-empty">No subjects have been encoded for this semester.</p>
        )
      )}
    </section>
  );
}

function Curriculum({ course, selectedYear, onChange }) {
  const yearCount = course?.curriculum?.length || 4;
  const year = course?.curriculum?.find((item) => Number(item.yearLevel) === selectedYear);

  return (
    <>
      <div className="year-tabs" role="tablist" aria-label="Curriculum year level">
        {Array.from({ length: yearCount }, (_, index) => index + 1).map((yearLevel) => (
          <button
            key={yearLevel}
            role="tab"
            aria-selected={selectedYear === yearLevel}
            className={selectedYear === yearLevel ? "active" : ""}
            onClick={() => onChange(yearLevel)}
          >
            {["1st", "2nd", "3rd", "4th"][yearLevel - 1]} Year
          </button>
        ))}
      </div>
      <CurriculumYear year={year} />
    </>
  );
}

function CurriculumYear({ year }) {
  if (!year) {
    return <div className="empty-state"><p>Curriculum information for this year has not been added.</p></div>;
  }

  return (
    <div className="curriculum-list">
      {(year.semesters || []).map((semester, index) => (
        <SemesterAccordion key={`${semester.name}-${index}`} semester={semester} />
      ))}
    </div>
  );
}

export default Curriculum;
