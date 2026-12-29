export default function StudentCard({ student, onView }) {
  const { name, regNo, department, cgpa, status } = student

  return (
    <article className="card">
      <h2>{name}</h2>
      <p>{regNo} · {department}</p>
      <p>CGPA: <strong>{cgpa.toFixed(1)}</strong></p>
      <span className={`badge ${status.toLowerCase()}`}>{status}</span>
      <button
        onClick={() => onView(student)}
        aria-haspopup="dialog"
        aria-label={`View details of ${name}`}
      >
        View Details
      </button>
    </article>
  )
}
