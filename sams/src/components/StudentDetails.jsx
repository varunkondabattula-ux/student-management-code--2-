export default function StudentDetails({ student }) {
  const rows = [
    ['Name', student.name],
    ['Register Number', student.regNo],
    ['Department', student.department],
    ['CGPA', student.cgpa.toFixed(1)],
    ['Academic Status', student.status],
  ]

  return (
    <dl className="details">
      {rows.map(([label, value]) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  )
}
