import { useEffect, useMemo, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { AuthLayout } from '@/features/auth/ui/AuthLayout'
import { RegisterAccountForm } from '@/features/auth/ui/RegisterAccountForm'
import {
  RegisterPersonalForm,
  type PersonalData,
} from '@/features/auth/ui/RegisterPersonalForm'
import {
  RegisterSkillForm,
  type SkillData,
} from '@/features/auth/ui/RegisterSkillForm'
import { RegisterPreview } from '@/features/auth/ui/RegisterPreview'
import { clearError, register, selectAuthError, selectAuthIsLoading } from '@/features/auth/model/authSlice'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { getCities, getCategories, getSubcategories } from '@/api'
import { getReturnPath } from '@/shared/lib/returnPath'
import { normalizeEmail } from '@/shared/lib/email'
import type {
  City,
  Category,
  Subcategory,
  RegisterInput,
} from '@/shared/types'
import { Modal } from '@/shared/ui/Modal'
import { Button } from '@/shared/ui/Button'
import styles from './RegisterPage.module.css'

type TStep = 1 | 2 | 3

export default function RegisterPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const from = getReturnPath(location.state)
  const dispatch = useAppDispatch()

  const isLoading = useAppSelector(selectAuthIsLoading)
  const error = useAppSelector(selectAuthError)
  const [dataError, setDataError] = useState<string | null>(null)

  const clearServerError = () => {
    if (error) dispatch(clearError())
  }

  const [step, setStep] = useState<TStep>(1)
  const [isPreviewOpen, setIsPreviewOpen] = useState(false)
  const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false)

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const [personalData, setPersonalData] = useState<PersonalData>({
    avatar: null,
    name: '',
    birth_date: '',
    gender: null,
    city_id: null,
    wanted_subcategory_ids: [],
  })

  const [skillData, setSkillData] = useState<SkillData>({
    skill_title: '',
    teach_subcategory_id: null,
    skill_description: '',
    skill_images: [],
  })

  const [cities, setCities] = useState<City[]>([])
  const [categories, setCategories] = useState<Category[]>([])
  const [subcategories, setSubcategories] = useState<Subcategory[]>([])

  const handleEmailChange = (value: string) => {
    setEmail(value)
    clearServerError()
  }

  const handlePasswordChange = (value: string) => {
    setPassword(value)
    clearServerError()
  }

  const handlePersonalChange = (patch: Partial<PersonalData>) => {
    setPersonalData((prev) => ({ ...prev, ...patch }))
    clearServerError()
  }

  const handleSkillChange = (patch: Partial<SkillData>) => {
    setSkillData((prev) => ({ ...prev, ...patch }))
    clearServerError()
  }

  useEffect(() => {
    const loadData = async () => {
      try {
        const [citiesRes, categoriesRes, subcategoriesRes] =
          await Promise.all([
            getCities(),
            getCategories(),
            getSubcategories(),
          ])

        setCities(citiesRes)
        setCategories(categoriesRes)
        setSubcategories(subcategoriesRes)
      } catch (err) {
        setDataError(
          'Не удалось загрузить данные. Пожалуйста, обновите страницу.',
        )
        console.error('Ошибка при загрузке данных:', err)
      }
    }

    void loadData()
  }, [])

  const handleNextFromStep1 = () => setStep(2)
  const handleNextFromStep2 = () => setStep(3)
  const handleNextFromStep3 = () => setIsPreviewOpen(true)

  const handleBack = () => {
    setStep((prev) => (prev > 1 ? ((prev - 1) as TStep) : prev))
  }

  const handleClose = () => navigate('/')
  const handleLoginClick = () => navigate('/login', { state: { from } })

  const handleSuccessClose = () => {
    setIsSuccessModalOpen(false)
    navigate(from, { replace: true })
  }

  const handleConfirm = async () => {
    if (
      isLoading ||
      !skillData.teach_subcategory_id ||
      personalData.city_id === null
    ) {
      return
    }

    const registerInput: RegisterInput = {
      email: normalizeEmail(email),
      password,
      name: personalData.name,
      birth_date: personalData.birth_date,
      gender: personalData.gender,
      city_id: personalData.city_id,
      wanted_subcategory_ids: personalData.wanted_subcategory_ids,
      teach_subcategory_id: skillData.teach_subcategory_id,
      skill_title: skillData.skill_title,
      skill_description: skillData.skill_description,
      avatar: personalData.avatar,
      skill_images: skillData.skill_images,
    }

    try {
      await dispatch(register(registerInput)).unwrap()

      setIsPreviewOpen(false)
      setIsSuccessModalOpen(true)
    } catch (err) {
      console.error('Ошибка регистрации:', err)
    }
  }

  const handleEdit = () => {
    if (!isLoading) {
      setIsPreviewOpen(false)
    }
  }

  const { selectedSub, selectedCategory } = useMemo(() => {
    const sub = subcategories.find(
      (s) => s.id === skillData.teach_subcategory_id,
    )
    const cat = categories.find((c) => c.id === sub?.category_id)

    return { selectedSub: sub, selectedCategory: cat }
  }, [subcategories, categories, skillData.teach_subcategory_id])

  return (
    <>
      {dataError && <div className={styles.errorBox}>{dataError}</div>}

      <AuthLayout step={step} onClose={handleClose}>
        {step === 1 && (
          <RegisterAccountForm
            email={email}
            password={password}
            onEmailChange={handleEmailChange}
            onPasswordChange={handlePasswordChange}
            onNext={handleNextFromStep1}
            onLoginClick={handleLoginClick}
            error={error}
          />
        )}

        {step === 2 && (
          <RegisterPersonalForm
            data={personalData}
            cities={cities}
            categories={categories}
            subcategories={subcategories}
            onChange={handlePersonalChange}
            onBack={handleBack}
            onNext={handleNextFromStep2}
          />
        )}

        {step === 3 && (
          <RegisterSkillForm
            data={skillData}
            categories={categories}
            subcategories={subcategories}
            onChange={handleSkillChange}
            onBack={handleBack}
            onNext={handleNextFromStep3}
          />
        )}
      </AuthLayout>

      {isPreviewOpen && (
        <RegisterPreview
          title={skillData.skill_title}
          categoryName={selectedCategory?.name ?? ''}
          subcategoryName={selectedSub?.name ?? ''}
          description={skillData.skill_description}
          images={skillData.skill_images}
          onEdit={handleEdit}
          onConfirm={handleConfirm}
          isLoading={isLoading}
          error={error}
        />
      )}

      <Modal
        isOpen={isSuccessModalOpen}
        onClose={handleSuccessClose}
        ariaLabel="Ваше предложение создано"
      >
        <div className={styles.successContent}>
          <svg
            className={styles.successIcon}
            viewBox="0 0 100 100"
            fill="none"
            aria-hidden="true"
          >
            <circle
              cx="50"
              cy="50"
              r="47"
              stroke="currentColor"
              strokeWidth="2"
            />
            <path
              d="M32 50 L44 62 L68 38"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>

          <div className={styles.successText}>
            <h2 className={styles.successTitle}>
              Ваше предложение создано
            </h2>

            <p className={styles.successDescription}>
              Теперь вы можете предложить обмен
            </p>
          </div>

          <Button
            type="button"
            variant="primary"
            isFullWidth
            onClick={handleSuccessClose}
          >
            Готово
          </Button>
        </div>
      </Modal>
    </>
  )
}
