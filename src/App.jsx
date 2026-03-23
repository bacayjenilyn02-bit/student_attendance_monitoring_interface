import { useState } from "react"
import { students } from "./data/mockData"
import Navbar from "./components/Navbar"
import DateSelector from "./components/DateSelector"
import FilterBar from "./components/FilterBar"
import StudentList from "./components/StudentList"
import AttendanceSummary from "./components/AttendanceSummary"

export default function App() {
  const today = new Date().toISOString().split("T")[0]
  const [selectedDate, setSelectedDate] = useState(today)
  const [attendance, setAttendance] = useState({})
  const [filter, setFilter] = useState("all")
  const [searchQuery, setSearchQuery] = useState("")

  const handleMark = (studentId, status) => {
    setAttendance((prev) => ({ ...prev, [studentId]: status }))
  }

  const handleReset = () => {
    setAttendance({})
  }

  const filteredStudents = students.filter((student) => {
    const matchesSearch = student.name
      .toLowerCase()
      .includes(searchQuery.toLowerCase())
    const status = attendance[student.id] || "unmarked"
    const matchesFilter =
      filter === "all" ||
      (filter === "present" && status === "present") ||
      (filter === "absent" && status === "absent")
    return matchesSearch && matchesFilter
  })

  return (
    <div className="app">
      <Navbar />
      <main className="main-content">
        <div className="top-row">
          <DateSelector
            selectedDate={selectedDate}
            onDateChange={setSelectedDate}
          />
          <button className="reset-btn" onClick={handleReset}>
            🔄 Reset Attendance
          </button>
        </div>
        <AttendanceSummary
          attendance={attendance}
          totalStudents={students.length}
          selectedDate={selectedDate}
        />
        <FilterBar
          filter={filter}
          onFilterChange={setFilter}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
        />
        <StudentList
          students={filteredStudents}
          attendance={attendance}
          onMark={handleMark}
        />
      </main>
    </div>
  )
}