import { useState, useRef, useEffect, useId } from 'react'
import type { City } from '@/shared/types'
import { Input } from '@/shared/ui/Input/Input'
import { Button } from '@/shared/ui/Button/Button'
import { ArrowDownIcon, CloseIcon } from '@/shared/ui/icons'
import styles from './CitySelect.module.css'

type CitySelectProps = {
  cities: City[]
  selectedCityId: number | null
  onCityChange: (cityId: number | null) => void
  isError?: boolean
  'aria-describedby'?: string
}

export const CitySelect = ({
  cities,
  selectedCityId,
  onCityChange,
  isError = false,
  'aria-describedby': ariaDescribedBy,
}: CitySelectProps) => {
  const [isOpen, setIsOpen] = useState(false)
  const [query, setQuery] = useState('')

  const containerRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  const listId = useId()

  useEffect(() => {
    if (!isOpen) return

    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        event.target instanceof Node &&
        !containerRef.current.contains(event.target)
      ) {
        setIsOpen(false)
        setQuery('')
      }
    }

    document.addEventListener('mousedown', handleClickOutside)

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [isOpen])

  const selectedCity = cities.find((city) => city.id === selectedCityId)

  const visibleCities = cities.filter((city) =>
    city.name.toLowerCase().includes(query.trim().toLowerCase()),
  )

  const handleSearch = (value: string) => {
    setQuery(value)

    if (selectedCityId !== null) {
      onCityChange(null)
    }
  }

  const handleCitySelect = (city: City) => {
    onCityChange(city.id)
    setQuery('')
    setIsOpen(false)
  }

  const handleClear = () => {
    onCityChange(null)
    setQuery('')
    inputRef.current?.focus()
  }

  const handleOpen = () => {
    setIsOpen(true)
    inputRef.current?.focus()

    if (!isOpen && selectedCityId !== null) {
      inputRef.current?.select()
    }
  }

  return (
    <div ref={containerRef} className={`${styles.citySelect} ${isOpen ? styles.open : ''}`}>
      <div className={styles.inputWrapper}>
        <Input
          ref={inputRef}
          label="Город"
          value={selectedCity?.name ?? query}
          placeholder="Не указан"
          onFocus={handleOpen}
          onClick={handleOpen}
          onChange={(event) => handleSearch(event.target.value)}
          aria-expanded={isOpen}
          aria-controls={isOpen ? listId : undefined}
          isError={isError}
          aria-describedby={ariaDescribedBy}
          autoComplete="off"
          spellCheck={false}
        />

        <Button
          type="button"
          variant="text"
          className={styles.actionButton}
          iconRight={isOpen ? <CloseIcon /> : <ArrowDownIcon />}
          onClick={isOpen ? handleClear : handleOpen}
          aria-label={isOpen ? 'Очистить город' : 'Открыть список городов'}
        />
      </div>

      {isOpen && (
        <ul className={styles.cityList} id={listId}>
          {visibleCities.length > 0 ? (
            visibleCities.map((city) => (
              <li key={city.id}>
                <button
                  className={styles.cityOption}
                  type="button"
                  onClick={() => handleCitySelect(city)}
                >
                  {city.name}
                </button>
              </li>
            ))
          ) : (
            <li className={styles.emptyMessage}>Город не найден</li>
          )}
        </ul>
      )}
    </div>
  )
}
