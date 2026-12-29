export default function Header({ title, count }) {
  return (
    <header>
      <h1>{title}</h1>
      <p>Faculty portal · {count} students</p>
    </header>
  )
}
