import { useEffect, useId, useRef } from 'react'

export default function Modal({ isOpen, onClose, title, children }) {
  const dialogRef = useRef(null)
  const titleId = useId()

  // showModal() traps focus and makes the page behind inert
  useEffect(() => {
    const dialog = dialogRef.current
    if (isOpen && !dialog.open) dialog.showModal()
    if (!isOpen && dialog.open) dialog.close()
  }, [isOpen])

  // Escape key fires "cancel": let React state do the closing
  const handleCancel = (event) => {
    event.preventDefault()
    onClose()
  }

  // A click on the backdrop targets the <dialog> element itself
  const handleClick = (event) => {
    if (event.target === dialogRef.current) onClose()
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      aria-modal="true"
      onCancel={handleCancel}
      onClose={() => isOpen && onClose()}
      onClick={handleClick}
    >
      <div className="modal-body">
        <h2 id={titleId}>{title}</h2>
        {children}
        <button onClick={onClose} autoFocus>Close</button>
      </div>
    </dialog>
  )
}
