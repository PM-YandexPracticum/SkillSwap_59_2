import { type ReactNode } from 'react'
import { Button } from '@/shared/ui/Button'
import { CloseIcon, SkillSwapLogo } from '@/shared/ui/icons'
import { SocialAuthButtons } from './SocialAuthButtons'
import styles from './AuthLayout.module.css'

import lightbulbImg from './assets/light-bulb.svg'
import personImg from './assets/user-info.svg'
import boardImg from './assets/school-board.svg'

const TOTAL_STEPS = 3
type TStep = 0 | 1 | 2 | 3

export interface AuthLayoutProps {
  children: ReactNode
  step?: TStep
  onClose: () => void
}

type StepContent = {
  image: string
  imageTitle: string
  text: string
}

const welcomeContent: StepContent = {
  image: lightbulbImg,
  imageTitle: 'Добро пожаловать в SkillSwap!',
  text: 'Присоединяйтесь к SkillSwap и обменивайтесь знаниями и навыками с другими людьми',
}

const contentMap: Record<TStep, StepContent> = {
  0: welcomeContent,
  1: welcomeContent,
  2: {
    image: personImg,
    imageTitle: 'Расскажите немного о себе',
    text: 'Это поможет другим людям лучше вас узнать, чтобы выбрать для обмена',
  },
  3: {
    image: boardImg,
    imageTitle: 'Укажите, чем вы готовы поделиться',
    text: 'Так другие люди смогут увидеть ваши предложения и предложить вам обмен!',
  },
}

export function AuthLayout({ children, step, onClose }: AuthLayoutProps) {
  const currentStep: TStep = step ?? 0
  const content = contentMap[currentStep]
  const showSocial = currentStep <= 1
  const title = currentStep > 0 ? `Шаг ${currentStep} из ${TOTAL_STEPS}` : ''

  return (
    <div className={styles.layout}>
      <header className={styles.header}>
        <div className={styles.logoWrapper}>
          <SkillSwapLogo size={40} />
          <span className={styles.logoText}>SkillSwap</span>
        </div>

        <Button variant="tertiary" onClick={onClose} iconRight={<CloseIcon size={20} />}>
          Закрыть
        </Button>
      </header>

      {currentStep > 0 && (
        <div className={styles.stepHeader}>
          <h2 className={styles.stepTitle}>{title}</h2>
          <div className={styles.indicator}>
            {Array.from({ length: TOTAL_STEPS }, (_, i) => i + 1).map((i) => (
              <div
                key={i}
                className={`${styles.indicatorPart} ${i <= currentStep ? styles.indicatorActive : ''}`}
              />
            ))}
          </div>
        </div>
      )}

      <main className={`${styles.main} ${currentStep === 0 ? styles.noIndicator : ''}`}>
        <div className={styles.leftPanel}>
          {showSocial && <SocialAuthButtons />}
          <div className={styles.childrenWrapper}>{children}</div>
        </div>

        <div className={styles.rightPanel}>
          <svg className={styles.illustration} viewBox="0 0 300 300" aria-hidden="true">
            <use href={`${content.image}#illustration`} />
          </svg>
          <div className={styles.textWrapper}>
            <h3 className={styles.imageTitle}>{content.imageTitle}</h3>
            <p className={styles.imageText}>{content.text}</p>
          </div>
        </div>
      </main>
    </div>
  )
}
