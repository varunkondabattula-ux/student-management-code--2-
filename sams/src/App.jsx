import { useState } from 'react'
import Header from './components/Header.jsx'
import StudentList from './components/StudentList.jsx'
import StudentDetails from './components/StudentDetails.jsx'
import Modal from './components/Modal.jsx'
import students from './data/students.js'

export default function App() {
  const [selectedStudent, setSelectedStudent] = useState(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  const openModal = (student) => {
    setSelectedStudent(student)
    setIsModalOpen(true)
  }

  const closeModal = () => {
    setIsModalOpen(false)
    setSelectedStudent(null)
  }

  return (
    <>
      <Header title="Student Academic Management System" count={students.length} />
      <main>
        <StudentList students={students} onView={openModal} />
      </main>
      <Modal isOpen={isModalOpen} onClose={closeModal} title="Student Details">
        {selectedStudent && <StudentDetails student={selectedStudent} />}
      </Modal>
    </>
  )
}
