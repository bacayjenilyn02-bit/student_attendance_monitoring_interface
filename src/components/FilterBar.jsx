export default function FilterBar({
  filter,
  onFilterChange,
  searchQuery,
  onSearchChange,
}) {
  return (
    <div className="filter-bar">
      <div className="search-wrapper">
        <span className="search-icon">🔍</span>
        <input
          type="text"
          placeholder="Search student name..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          className="search-input"
        />
      </div>
      <div className="filter-buttons">
        <button
          className={`filter-btn ${filter === "all" ? "active" : ""}`}
          onClick={() => onFilterChange("all")}
        >
          All
        </button>
        <button
          className={`filter-btn present ${filter === "present" ? "active" : ""}`}
          onClick={() => onFilterChange("present")}
        >
          ✅ Present
        </button>
        <button
          className={`filter-btn absent ${filter === "absent" ? "active" : ""}`}
          onClick={() => onFilterChange("absent")}
        >
          ❌ Absent
        </button>
      </div>
    </div>
  )
}