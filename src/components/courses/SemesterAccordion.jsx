import { useState } from "react";
import SubjectList from "./SubjectList";

function SemesterAccordion({ semester }) {
  const [open, setOpen] = useState(true);

  return (
    <section className="semester-card">
      <button className="semester-toggle" onClick={() => setOpen(!open)} aria-expanded={open}>
        <strong>{semester.name}</strong>
        <span>{open ? "−" : "+"}</span>
      </button>
      {open && <SubjectList subjects={semester.subjects || []} />}
    </section>
  );
}

export default SemesterAccordion;
