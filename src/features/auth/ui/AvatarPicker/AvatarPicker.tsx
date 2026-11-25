import React, { useEffect, useRef, useState } from 'react'
import styles from './AvatarPicker.module.css'

import { AvatarIcon, CloseIcon } from '@/shared/ui/icons'

const MAX_FILE_SIZE = 5 * 1024 * 1024 // 5 МБ
const ALLOWED_TYPES = ['image/jpeg', 'image/png']

export type AvatarPickerProps = {
  value: File | null
  onChange: (file: File | null) => void
}

export const AvatarPicker: React.FC<AvatarPickerProps> = ({ value, onChange }) => {
  const inputRef = useRef<HTMLInputElement | null>(null)
  const [previewUrl, setPreviewUrl] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!value) {
      setPreviewUrl(null)
      return
    }

    const objectUrl = URL.createObjectURL(value)
    setPreviewUrl(objectUrl)

    return () => {
      URL.revokeObjectURL(objectUrl)
    }
  }, [value])

  const handleOpenFileDialog = () => {
    inputRef.current?.click()
  }

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]

    event.target.value = ''

    if (!file) {
      return
    }

    if (!ALLOWED_TYPES.includes(file.type)) {
      setError('Допустимы только форматы JPG и PNG')
      return
    }

    if (file.size > MAX_FILE_SIZE) {
      setError('Размер файла не должен превышать 5 МБ')
      return
    }

    setError(null)
    onChange(file)
  }

  const handleRemove = () => {
    setError(null)
    onChange(null)
  }

  return (
    <div className={styles.container}>
      <div className={styles.avatarWrapper}>
        <button
          type="button"
          className={styles.avatarButton}
          onClick={handleOpenFileDialog}
          aria-label={previewUrl ? 'Заменить фотографию' : 'Выбрать фотографию'}
        >
          {previewUrl ? (
            <img src={previewUrl} alt="Предпросмотр аватара" className={styles.previewImage} />
          ) : (
            <span className={styles.placeholderWrapper}>
              <AvatarIcon size={72} />
              <span className={styles.plusBadge} aria-hidden="true">
                +
              </span>
            </span>
          )}
        </button>

        {value && (
          <button
            type="button"
            className={styles.removeButton}
            onClick={handleRemove}
            aria-label="Удалить фотографию"
          >
            <CloseIcon size={16} />
          </button>
        )}
      </div>

      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png"
        onChange={handleFileChange}
        className={styles.hiddenInput}
      />

      {error && <span className={styles.errorText}>{error}</span>}
    </div>
  )
}
