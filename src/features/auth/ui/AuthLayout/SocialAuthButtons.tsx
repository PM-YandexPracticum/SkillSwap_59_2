import { Button } from '@/shared/ui/Button'
import { GoogleIcon, AppleIcon } from '@/shared/ui/icons'
import styles from './AuthLayout.module.css'

export const SocialAuthButtons = (): JSX.Element => {
  return (
    <>
      <div className={styles.socialSection}>
        <Button variant="secondary" iconLeft={<GoogleIcon />} isFullWidth>
          Продолжить с Google
        </Button>
        <Button variant="secondary" iconLeft={<AppleIcon />} isFullWidth>
          Продолжить с Apple
        </Button>
      </div>
      <div className={styles.divider} role="separator" aria-label="или">
        <span className={styles.dividerText}>или</span>
      </div>
    </>
  )
}
