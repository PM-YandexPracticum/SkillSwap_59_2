import { useCallback, useEffect, useRef, useState } from 'react'

interface UseInfiniteUsersProps {
  totalCount: number
  initialCount: number
  pageSize: number
  resetKey: string | number
}

export const useInfiniteUsers = ({
  totalCount,
  initialCount,
  pageSize,
  resetKey,
}: UseInfiniteUsersProps) => {
  const [visibleCount, setVisibleCount] = useState(initialCount)
  const [isLoadingMore, setIsLoadingMore] = useState(false)
  const [hasUserScrolled, setHasUserScrolled] = useState(false)
  useEffect(() => {
    const handleScroll = () => {
      setHasUserScrolled(true)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })

    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  const observerRef = useRef<IntersectionObserver | null>(null)
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    setVisibleCount(initialCount)
    setIsLoadingMore(false)
    setHasUserScrolled(false)

    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current)
    }
  }, [initialCount, resetKey])

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current)
      }
      observerRef.current?.disconnect()
    }
  }, [])

  const loadMore = useCallback(() => {
    if (!hasUserScrolled || isLoadingMore || visibleCount >= totalCount) return

    setIsLoadingMore(true)

    timeoutRef.current = setTimeout(() => {
      setVisibleCount((currentCount) => Math.min(currentCount + pageSize, totalCount))
      setIsLoadingMore(false)
    }, 1000)
  }, [hasUserScrolled, isLoadingMore, visibleCount, totalCount, pageSize])

  const observerTargetRef = useCallback(
    (node: HTMLDivElement | null) => {
      observerRef.current?.disconnect()

      if (!node) return

      observerRef.current = new IntersectionObserver(
        (entries) => {
          if (entries[0]?.isIntersecting) {
            loadMore()
          }
        },
        {
          rootMargin: '100px',
        },
      )

      observerRef.current.observe(node)
    },
    [loadMore],
  )

  return {
    visibleCount,
    isLoadingMore,
    observerTargetRef,
  }
}
