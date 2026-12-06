import { Button } from '@/shared/ui/Button'
import { EditIcon } from '@/shared/ui/icons'
import { ImageGallery } from '@/shared/ui/ImageGallery'
import React, { useEffect, useId, useLayoutEffect, useRef, useState } from 'react'
import styles from './RegisterPreview.module.css'
import defaultImage from '@/shared/ui/ImageGallery/assets/default.png'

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
  const titleId = useId()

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

  const galleryImages = imageUrls.map((url, index) => ({
    url,
    id: `preview-${index}`,
  }))

  return (
    <dialog
      ref={dialogRef}
      className={styles.modal}
      aria-labelledby={titleId}
      onCancel={(e) => {
        e.preventDefault()
        onEdit()
      }}
    >
      <div>
        <div className={styles.header}>
          <h2 id={titleId} className={styles.modalTitle}>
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

            {error && (
              <p className={styles.error} role="alert">
                {error}
              </p>
            )}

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

          <ImageGallery
            images={galleryImages}
            fallbackImage={defaultImage}
            title={title}
            withNavigation={false}
          />
        </div>
      </div>
    </dialog>
  )
}

export default RegisterPreview
