export default function StudentList({ students, attendance, onMark }) {
  if (students.length === 0) {
    return (
      <div className="empty-state">
        No students match your filter.
      </div>
    )
  }

  return (
    <div className="student-list">
      <table className="student-table">
        <thead>
          <tr>
            <th>#</th>
            <th>Student Name</th>
            <th>Section</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student, index) => {
            const status = attendance[student.id] || "unmarked"
            return (
              <tr key={student.id} className={`student-row ${status}`}>
                <td className="student-num">{index + 1}</td>
                <td className="student-name">{student.name}</td>
                <td className="student-section">{student.section}</td>
                <td>
                  <span className={`status-badge ${status}`}>
                    {status === "present"
                      ? "✅ Present"
                      : status === "absent"
                      ? "❌ Absent"
                      : "— Unmarked"}
                  </span>
                </td>
                <td className="action-buttons">
                  <button
                    className="btn-present"
                    onClick={() => onMark(student.id, "present")}
                    disabled={status === "present"}
                  >
                    Present
                  </button>
                  <button
                    className="btn-absent"
                    onClick={() => onMark(student.id, "absent")}
                    disabled={status === "absent"}
                  >
                    Absent
                  </button>
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}