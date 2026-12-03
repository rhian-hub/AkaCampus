import SchoolCard from "./SchoolCard";

function SchoolList({ schools, onViewDetails }) {
  if (!schools.length) {
    return (
      <div className="empty-state">
        <h3>No colleges found</h3>
        <p>Try another search or change your filters.</p>
      </div>
    );
  }

  return (
    <div className="school-grid">
      {schools.map((school) => (
        <SchoolCard key={school.id} school={school} onViewDetails={onViewDetails} />
      ))}
    </div>
  );
}

export default SchoolList;
