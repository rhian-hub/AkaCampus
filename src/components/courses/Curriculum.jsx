import SemesterAccordion from "./SemesterAccordion";

function Curriculum({ year }) {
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
