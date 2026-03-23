export default function AttendanceSummary({
  attendance,
  totalStudents,
  selectedDate,
}) {
  const presentCount = Object.values(attendance).filter(
    (v) => v === "present"
  ).length
  const absentCount = Object.values(attendance).filter(
    (v) => v === "absent"
  ).length
  const unmarkedCount = totalStudents - presentCount - absentCount
  const presentPct =
    totalStudents > 0
      ? Math.round((presentCount / totalStudents) * 100)
      : 0

  return (
    <div className="summary-card">
      <h2 className="summary-title">📊 Attendance Summary</h2>
      <p className="summary-date">
        Date: <strong>{selectedDate || "No date selected"}</strong>
      </p>
      <div className="summary-stats">
        <div className="stat-box total">
          <span className="stat-number">{totalStudents}</span>
          <span className="stat-label">Total</span>
        </div>
        <div className="stat-box present">
          <span className="stat-number">{presentCount}</span>
          <span className="stat-label">Present</span>
        </div>
        <div className="stat-box absent">
          <span className="stat-number">{absentCount}</span>
          <span className="stat-label">Absent</span>
        </div>
        <div className="stat-box unmarked">
          <span className="stat-number">{unmarkedCount}</span>
          <span className="stat-label">Unmarked</span>
        </div>
      </div>
      <div className="progress-bar-wrapper">
        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: `${presentPct}%` }}
          />
        </div>
        <span className="progress-label">{presentPct}% Present Rate</span>
      </div>
    </div>
  )
}