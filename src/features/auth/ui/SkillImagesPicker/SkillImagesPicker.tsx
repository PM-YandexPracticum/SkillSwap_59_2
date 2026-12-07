import { useRef, useState } from 'react'
import { CloseIcon, ImagePlusIcon } from '@/shared/ui/icons'
import styles from './SkillImagesPicker.module.css'

export interface SkillImagesPickerProps {
  files: File[]
  onChange: (files: File[]) => void
}

export const SkillImagesPicker = ({ files, onChange }: SkillImagesPickerProps) => {
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [error, setError] = useState<string | null>(null)
  const [isDragOver, setIsDragOver] = useState(false)

  const processFiles = (newFiles: File[]) => {
    const validFiles: File[] = []
    let hasError = false

    newFiles.forEach((file) => {
      const isValidType = ['image/jpeg', 'image/png'].includes(file.type)
      const isValidSize = file.size <= 5 * 1024 * 1024 // 5 MB

      if (!isValidType) {
        setError('Поддерживаются только форматы JPG и PNG.')
        hasError = true
      } else if (!isValidSize) {
        setError('Размер файла не должен превышать 5 МБ.')
        hasError = true
      } else {
        validFiles.push(file)
      }
    })

    if (!hasError) {
      setError(null)
    }

    if (validFiles.length > 0) {
      onChange([...files, ...validFiles])
    }
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newFiles = Array.from(e.target.files || [])
    processFiles(newFiles)

    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  const handleRemoveFile = (indexToRemove: number) => {
    onChange(files.filter((_, index) => index !== indexToRemove))
    setError(null)
  }

  const handleZoneClick = () => {
    fileInputRef.current?.click()
  }

  // Обработчики для Drag-and-Drop
  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    setIsDragOver(true)
  }

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    setIsDragOver(false)
  }

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    setIsDragOver(false)

    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const droppedFiles = Array.from(e.dataTransfer.files)
      processFiles(droppedFiles)
    }
  }

  return (
    <div className={styles.container}>
      <div
        className={`${styles.dropzone} ${isDragOver ? styles.dragOver : ''}`}
        onClick={handleZoneClick}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault()
            handleZoneClick()
          }
        }}
      >
        <p className={styles.text}>Перетащите или выберите изображения навыка</p>

        <div className={styles.action}>
          <ImagePlusIcon size={20} />
          <span className={styles.actionText}>Выбрать изображения</span>
        </div>

        <input
          type="file"
          multiple
          accept=".jpg,.jpeg,.png"
          ref={fileInputRef}
          onChange={handleFileChange}
          className={styles.hiddenInput}
          aria-label="Выбрать изображения навыка"
        />
      </div>

      {error && <p className={styles.error}>{error}</p>}

      {files.length > 0 && (
        <ul className={styles.fileList}>
          {files.map((file, index) => (
            <li key={`${file.name}-${index}`} className={styles.fileItem}>
              <span className={styles.fileName} title={file.name}>{file.name}</span>
              <button
                type="button"
                className={styles.removeButton}
                onClick={() => handleRemoveFile(index)}
                aria-label={`Удалить файл ${file.name}`}
              >
                <CloseIcon size={20} />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}