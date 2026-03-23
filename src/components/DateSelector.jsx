export default function DateSelector({ selectedDate, onDateChange }) {
  return (
    <div className="date-selector">
      <label htmlFor="date-input" className="date-label">
        📅 Select Date
      </label>
      <input
        id="date-input"
        type="date"
        value={selectedDate}
        onChange={(e) => onDateChange(e.target.value)}
        className="date-input"
      />
    </div>
  )
}