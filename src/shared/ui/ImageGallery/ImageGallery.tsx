import { useState, useMemo, useEffect } from 'react'
import { GalleryArrowLeftIcon, GalleryArrowRightIcon } from '@/shared/ui/icons'
import styles from './ImageGallery.module.css'

export type ImageItem = {
  url: string
  id?: number | string
}

type ImageGalleryProps = {
  images: ImageItem[]
  fallbackImage: string
  title: string
  withNavigation?: boolean
}

export const ImageGallery = ({
  images,
  fallbackImage,
  title,
  withNavigation = false,
}: ImageGalleryProps) => {
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    setActiveIndex(0)
  }, [images])

  const displayImages = useMemo(() => {
    if (images.length > 0) return images
    return [
      { url: fallbackImage, id: 'fallback-1' },
      { url: fallbackImage, id: 'fallback-2' },
      { url: fallbackImage, id: 'fallback-3' },
      { url: fallbackImage, id: 'fallback-4' },
    ]
  }, [images, fallbackImage])

  const mainImage = displayImages[activeIndex]?.url || fallbackImage
  const sideImages = displayImages.slice(1, 4)
  const extraCount = displayImages.length - 3

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? displayImages.length - 1 : prev - 1))
  }

  const handleNext = () => {
    setActiveIndex((prev) => (prev === displayImages.length - 1 ? 0 : prev + 1))
  }

  const showArrows = withNavigation && images.length > 1

  return (
    <div className={styles.gallery}>
      <div className={styles.mainImageWrapper}>
        <img src={mainImage} alt={title} className={styles.mainImage} />

        {showArrows && (
          <>
            <button
              type="button"
              onClick={handlePrev}
              className={`${styles.arrowButton} ${styles.arrowLeft}`}
              aria-label="Предыдущее изображение"
            >
              <GalleryArrowLeftIcon size={16} />
            </button>
            <button
              type="button"
              onClick={handleNext}
              className={`${styles.arrowButton} ${styles.arrowRight}`}
              aria-label="Следующее изображение"
            >
              <GalleryArrowRightIcon size={16} />
            </button>
          </>
        )}
      </div>

      {sideImages.length > 0 && (
        <div className={styles.sideImages}>
          {sideImages.map((image, index) => {
            const isLastWithOverlay = index === 2 && extraCount > 0
            return (
              <div key={image.id || index} className={styles.sideImageWrapper}>
                <img
                  src={image.url}
                  alt={`${title} — фото ${index + 1}`}
                  className={styles.image}
                />
                {isLastWithOverlay && <div className={styles.moreOverlay}>+{extraCount}</div>}
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
