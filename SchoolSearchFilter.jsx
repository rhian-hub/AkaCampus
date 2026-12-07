function SchoolSearchFilter({
  search,
  onSearchChange,
  locations,
  location,
  onLocationChange,
  type,
  onTypeChange
}) {
  return (
    <>
      <label className="search-box">
        <span aria-hidden="true">⌕</span>
        <input
          type="search"
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Search by college name or municipality..."
          aria-label="Search colleges"
        />
      </label>
      <div className="filter-row">
        <label>
          <span>Municipality</span>
          <select value={location} onChange={(event) => onLocationChange(event.target.value)}>
            <option value="All">All municipalities</option>
            {locations.filter(Boolean).map((place) => (
              <option key={place} value={place}>{place}</option>
            ))}
          </select>
        </label>
        <label>
          <span>Ownership</span>
          <select value={type} onChange={(event) => onTypeChange(event.target.value)}>
            <option value="All">All types</option>
            <option value="Public">Public</option>
            <option value="Private">Private</option>
          </select>
        </label>
      </div>
    </>
  );
}

export default SchoolSearchFilter;
