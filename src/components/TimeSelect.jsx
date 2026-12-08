export default function TimeSelect({ label, value, onChange }) {
  const hours = Array.from(
    { length: 24 },
    (_, i) => String(i).padStart(2, '0') + ':00',
  );

  return (
    <select
      aria-label={label}
      value={value}
      onChange={(event) => onChange(event.target.value)}
      className="dashboard-select schedule-select"
    >
      {hours.map((hour) => (
        <option key={hour} value={hour}>
          {hour}
        </option>
      ))}
    </select>
  );
}
