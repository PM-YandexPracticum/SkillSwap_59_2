import { Button } from '@/shared/ui/Button'
import { EditIcon } from '@/shared/ui/icons'
import React, { useEffect, useLayoutEffect, useRef, useState } from 'react'
import styles from './RegisterPreview.module.css'
import defaultImage from './assets/default.png'

type RegisterPreviewProps = {
  title: string
  categoryName: string
  subcategoryName: string
  description: string
  images: File[]
  onEdit: () => void
  onConfirm: () => void
  isLoading?: boolean
  error?: string | null
}

export const RegisterPreview = ({
  title,
  categoryName,
  subcategoryName,
  description,
  images,
  onEdit,
  onConfirm,
  isLoading = false,
  error,
}: RegisterPreviewProps): React.JSX.Element => {
  const dialogRef = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (dialog && dialog.isConnected && !dialog.open) {
      dialog.showModal()
    }

    return () => {
      if (dialog?.open) {
        dialog.close()
      }
    }
  }, [])
  const [imageUrls, setImageUrls] = useState<string[]>([])

  useLayoutEffect(() => {
    const urls = images.map((file) => URL.createObjectURL(file))
    setImageUrls(urls)

    return () => {
      urls.forEach((url) => URL.revokeObjectURL(url))
    }
  }, [images])

  const displayImages =
    imageUrls.length > 0 ? imageUrls : [defaultImage, defaultImage, defaultImage, defaultImage]

  const mainImage = displayImages[0]
  const sideImages = displayImages.slice(1, 4)
  const extraCount = displayImages.length - 3

  return (
    <dialog
      ref={dialogRef}
      className={styles.modal}
      onCancel={(e) => {
        e.preventDefault()
        onEdit()
      }}
    >
      <div>
        <div className={styles.header}>
          <h2 id="preview-modal-title" className={styles.modalTitle}>
            Ваше предложение
          </h2>
          <p className={styles.modalSubtitle}>
            Пожалуйста, проверьте и подтвердите правильность данных
          </p>
        </div>

        <div className={styles.content}>
          <div className={styles.infoColumn}>
            <div className={styles.textBlock}>
              <h3 className={styles.skillTitle}>{title}</h3>
              <p className={styles.categoryPath}>
                {categoryName} / {subcategoryName}
              </p>
              <p className={styles.description}>{description}</p>
            </div>

            {error && <p className={styles.error}>{error}</p>}

            <div className={styles.actions}>
              <Button
                type="button"
                variant="secondary"
                iconRight={<EditIcon />}
                onClick={onEdit}
                disabled={isLoading}
                isFullWidth
              >
                Редактировать
              </Button>
              <Button
                type="button"
                variant="primary"
                onClick={onConfirm}
                disabled={isLoading}
                isFullWidth
              >
                {isLoading ? 'Создаём профиль' : 'Готово'}
              </Button>
            </div>
          </div>

          <div className={styles.gallery}>
            <div className={styles.mainImageWrapper}>
              <img src={mainImage} alt={title} className={styles.mainImage} />
            </div>

            {sideImages.length > 0 && (
              <div className={styles.sideImages}>
                {sideImages.map((url, index) => {
                  const isLastWithOverlay = index === 2 && extraCount > 0
                  return (
                    <div key={`${url}-${index}`} className={styles.sideImageWrapper}>
                      <img
                        src={url}
                        alt={`${title} — фото ${index + 2}`}
                        className={styles.image}
                      />
                      {isLastWithOverlay && <div className={styles.moreOverlay}>+{extraCount}</div>}
                    </div>
                  )
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </dialog>
  )
}

export default RegisterPreview
