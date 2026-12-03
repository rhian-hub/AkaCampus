function YearLevelTabs({ selectedYear, onChange }) {
  return (
    <div className="year-tabs" role="tablist" aria-label="Curriculum year level">
      {[1, 2, 3, 4].map((year) => (
        <button
          key={year}
          role="tab"
          aria-selected={selectedYear === year}
          className={selectedYear === year ? "active" : ""}
          onClick={() => onChange(year)}
        >
          {["1st", "2nd", "3rd", "4th"][year - 1]} Year
        </button>
      ))}
    </div>
  );
}

export default YearLevelTabs;
