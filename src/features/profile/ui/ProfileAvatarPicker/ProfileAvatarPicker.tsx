import { useEffect, useRef, useState } from 'react'
import type { ChangeEvent } from 'react'
import { AvatarIcon, ImagePlusIcon } from '@/shared/ui/icons'
import styles from './ProfileAvatarPicker.module.css'

const MAX_FILE_SIZE = 5 * 1024 * 1024
const ALLOWED_TYPES = ['image/jpeg', 'image/png']

export type ProfileAvatarPickerProps = {
  avatarUrl: string | null
  file: File | null
  onChange: (file: File | null) => void
}

export const ProfileAvatarPicker = ({ avatarUrl, file, onChange }: ProfileAvatarPickerProps) => {
  const inputRef = useRef<HTMLInputElement>(null)
  const [fileUrl, setFileUrl] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!file) {
      setFileUrl(null)
      return
    }

    const objectUrl = URL.createObjectURL(file)
    setFileUrl(objectUrl)

    return () => {
      URL.revokeObjectURL(objectUrl)
    }
  }, [file])

  const imageUrl = fileUrl ?? avatarUrl
  const hasPhoto = Boolean(file || avatarUrl)

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const selectedFile = event.target.files?.[0]

    event.target.value = ''

    if (!selectedFile) {
      return
    }

    if (!ALLOWED_TYPES.includes(selectedFile.type)) {
      setError('Допустимы только форматы JPG и PNG')
      return
    }

    if (selectedFile.size > MAX_FILE_SIZE) {
      setError('Размер файла не должен превышать 5 МБ')
      return
    }

    setError(null)
    onChange(selectedFile)
  }

  return (
    <div className={styles.picker}>
      <div className={styles.frame}>
        {imageUrl ? (
          <img
            src={imageUrl}
            alt="Фото профиля"
            width={244}
            height={244}
            className={styles.photo}
          />
        ) : (
          <AvatarIcon aria-hidden="true" />
        )}
        <button
          type="button"
          className={styles.button}
          aria-label={hasPhoto ? 'Изменить фото' : 'Загрузить фото'}
          onClick={() => inputRef.current?.click()}
        >
          <ImagePlusIcon size={20} aria-hidden="true" />
        </button>
      </div>

      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png"
        hidden
        onChange={handleFileChange}
      />

      <p role="alert" className={styles.error}>
        {error}
      </p>
    </div>
  )
}
