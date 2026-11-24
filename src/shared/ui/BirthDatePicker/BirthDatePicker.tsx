import React from 'react'
import DatePicker, { registerLocale } from 'react-datepicker'
import { ru } from 'date-fns/locale/ru'
import { format, parseISO, isValid, getMonth, getYear } from 'date-fns'
import { CalendarIcon } from '../icons/CalendarIcon'
import { ArrowDownIcon } from '../icons/ArrowDownIcon'

import 'react-datepicker/dist/react-datepicker.css'
import styles from './BirthDatePicker.module.css'

registerLocale('ru', ru)

const MONTHS = Array.from({ length: 12 }, (_, i) =>
  ru.localize.month(i as 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11),
)

const CURRENT_YEAR = getYear(new Date())
const YEARS = Array.from({ length: CURRENT_YEAR - 1920 + 1 }, (_, i) => CURRENT_YEAR - i)

export type BirthDatePickerProps = {
  value: string // '' or YYYY-MM-DD
  onChange: (value: string) => void
}

export const BirthDatePicker: React.FC<BirthDatePickerProps> = ({ value, onChange }) => {
  const parsedDate = value ? parseISO(value) : null
  const selectedDate = parsedDate && isValid(parsedDate) ? parsedDate : null

  const handleDateChange = (date: Date | null) => {
    if (!date) {
      onChange('')
      return
    }
    onChange(format(date, 'yyyy-MM-dd'))
  }

  return (
    <div className={styles.wrapper}>
      <DatePicker
        selected={selectedDate}
        onChange={handleDateChange}
        locale="ru"
        dateFormat="dd.MM.yyyy"
        placeholderText="дд.мм.гггг"
        maxDate={new Date()}
        popperPlacement="bottom-start"
        className={styles.input}
        calendarClassName={styles.calendar}
        showPopperArrow={false}
        renderCustomHeader={({ date, changeYear, changeMonth }) => (
          <div className={styles.customHeader}>
            <div className={styles.selectWrapper}>
              <select
                className={styles.select}
                value={getMonth(date)}
                onChange={({ target }) => changeMonth(Number(target.value))}
              >
                {MONTHS.map((month, index) => (
                  <option key={month} value={index}>
                    {month}
                  </option>
                ))}
              </select>
              <ArrowDownIcon size={24} className={styles.selectIcon} />
            </div>

            <div className={styles.selectWrapper}>
              <select
                className={styles.select}
                value={getYear(date)}
                onChange={({ target }) => changeYear(Number(target.value))}
              >
                {YEARS.map((year) => (
                  <option key={year} value={year}>
                    {year}
                  </option>
                ))}
              </select>
              <ArrowDownIcon size={24} className={styles.selectIcon} />
            </div>
          </div>
        )}
      />
      <CalendarIcon size={24} className={styles.icon} aria-hidden="true" />
    </div>
  )
}
