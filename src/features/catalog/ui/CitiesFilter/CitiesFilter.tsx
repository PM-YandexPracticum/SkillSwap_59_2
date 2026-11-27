import { useState } from 'react'
import type { City } from '@/shared/types'
import { Checkbox } from '@/shared/ui/Checkbox'
import { Button } from '@/shared/ui/Button'
import { ArrowDownIcon } from '@/shared/ui/icons'
import styles from './CitiesFilter.module.css'

export type CitiesFilterProps = {
  cities: City[]
  selectedCityIds: number[]
  onChange: (ids: number[]) => void
}

const INITIAL_VISIBLE_COUNT = 5

export const CitiesFilter = ({ cities, selectedCityIds, onChange }: CitiesFilterProps) => {
  const [isExpanded, setIsExpanded] = useState(false)

  const visibleCities = isExpanded ? cities : cities.slice(0, INITIAL_VISIBLE_COUNT)

  const hasMoreCities = cities.length > INITIAL_VISIBLE_COUNT

  const handleCityChange = (cityId: number, checked: boolean) => {
    const nextSelectedCityIds = checked
      ? [...selectedCityIds, cityId]
      : selectedCityIds.filter((id) => id !== cityId)

    onChange(nextSelectedCityIds)
  }

  return (
    <section className={styles.citiesFilter}>
      <h3 className={styles.title}>Город</h3>

      <div className={styles.citiesList}>
        {visibleCities.map((city) => (
          <Checkbox
            key={city.id}
            className={styles.cityItem}
            checked={selectedCityIds.includes(city.id)}
            onChange={(checked) => handleCityChange(city.id, checked)}
          >
            {city.name}
          </Checkbox>
        ))}
      </div>

      {hasMoreCities && (
        <Button
          type="button"
          variant="text"
          className={styles.toggleButton}
          aria-expanded={isExpanded}
          onClick={() => setIsExpanded((prev) => !prev)}
          iconRight={<ArrowDownIcon className={isExpanded ? styles.arrowExpanded : styles.arrow} />}
        >
          {isExpanded ? 'Свернуть' : 'Все города'}
        </Button>
      )}
    </section>
  )
}
