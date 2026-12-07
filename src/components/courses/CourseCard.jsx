function CourseCard({ course, selected, onSelect }) {
  return (
    <button
      type="button"
      className={`content-card course-card ${selected ? "selected" : ""}`}
      onClick={() => onSelect(course.id)}
      aria-pressed={selected}
    >
      <span className="eyebrow">{course.abbreviation}</span>
      <h3>{course.name}</h3>
      <p className="muted">{course.degree}</p>
    </button>
  );
}

export default CourseCard;
