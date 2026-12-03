function SchoolSearch({ value, onChange }) {
  return (
    <label className="search-box">
      <span aria-hidden="true">⌕</span>
      <input
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Search by college name or municipality..."
        aria-label="Search colleges"
      />
    </label>
  );
}

export default SchoolSearch;
