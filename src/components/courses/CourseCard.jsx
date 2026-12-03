function CourseCard({ course, selected, onSelect }) {
  return (
    <button className={`course-card ${selected ? "selected" : ""}`} onClick={() => onSelect(course.id)}>
      <span className="course-abbreviation">{course.abbreviation || "PROGRAM"}</span>
      <strong>{course.name}</strong>
      <small>{course.degree || "Degree program"}</small>
      <span className="course-card-action">{selected ? "Selected ✓" : "View curriculum →"}</span>
    </button>
  );
}

export default CourseCard;
