import { useEffect, useRef } from 'react'
import type { MouseEvent, ReactNode } from 'react'
import styles from './Modal.module.css'

export type ModalProps = {
  isOpen: boolean
  onClose: () => void
  children: ReactNode
  ariaLabel: string
}

export const Modal = ({
  isOpen,
  onClose,
  children,
  ariaLabel,
}: ModalProps) => {
  const dialogRef = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = dialogRef.current

    if (!dialog || !isOpen) return

    const previousActiveElement = document.activeElement
    const previousOverflow = document.body.style.overflow

    dialog.showModal()
    document.body.style.overflow = 'hidden'

    return () => {
      dialog.close()
      document.body.style.overflow = previousOverflow

      if (previousActiveElement instanceof HTMLElement) {
        previousActiveElement.focus()
      }
    }
  }, [isOpen])

  const handleBackdropClick = (
    event: MouseEvent<HTMLDialogElement>,
  ) => {
    if (event.target !== event.currentTarget) return

    const rect = event.currentTarget.getBoundingClientRect()

    const isOutside =
      event.clientX < rect.left ||
      event.clientX > rect.right ||
      event.clientY < rect.top ||
      event.clientY > rect.bottom

    if (isOutside) {
      onClose()
    }
  }

  return (
    <dialog
      ref={dialogRef}
      className={styles.modal}
      aria-label={ariaLabel}
      aria-modal="true"
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
      onClick={handleBackdropClick}
    >
      {children}
    </dialog>
  )
}