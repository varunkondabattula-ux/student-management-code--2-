import StudentCard from './StudentCard.jsx'

export default function StudentList({ students, onView }) {
  return (
    <ul className="grid" aria-label="Student records">
      {students.map((student) => (
        <li key={student.regNo}>
          <StudentCard student={student} onView={onView} />
        </li>
      ))}
    </ul>
  )
}
