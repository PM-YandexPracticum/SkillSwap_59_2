import { useEffect, useRef, useState } from 'react'
import { getCities, updateMe, uploadMyAvatar } from '@/api'
import type { City, CurrentUser, ProfileUpdate } from '@/shared/types'
import { checkAuth, selectAuthUser } from '@/features/auth/model/authSlice'
import { ProfileSidebar } from '@/features/profile/ui/ProfileSidebar'
import { PersonalDataForm } from '@/features/profile/ui/PersonalDataForm'
import type { ProfileFormData } from '@/features/profile/ui/PersonalDataForm'
import { ProfileAvatarPicker } from '@/features/profile/ui/ProfileAvatarPicker'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { normalizeEmail } from '@/shared/lib/email'
import styles from './ProfilePage.module.css'

type ProfileContentProps = {
  user: CurrentUser
}

const ProfileContent = ({ user }: ProfileContentProps) => {
  const dispatch = useAppDispatch()
  const [formData, setFormData] = useState<ProfileFormData>({
    email: user.email,
    name: user.name,
    birth_date: user.birth_date,
    gender: user.gender,
    city_id: user.city_id,
    about: user.about,
  })
  const [avatarFile, setAvatarFile] = useState<File | null>(null)
  const [cities, setCities] = useState<City[]>([])
  const [citiesError, setCitiesError] = useState<string | null>(null)
  const [isSaving, setIsSaving] = useState(false)
  const [saveError, setSaveError] = useState<string | null>(null)
  const isSavingRef = useRef(false)

  useEffect(() => {
    let isActual = true

    getCities()
      .then((result) => {
        if (isActual) setCities(result)
      })
      .catch(() => {
        if (isActual) setCitiesError('Не удалось загрузить список городов')
      })

    return () => {
      isActual = false
    }
  }, [])

  const handleChange = (patch: ProfileUpdate) => {
    setFormData((prev) => ({ ...prev, ...patch }))
  }

  const handleSave = async () => {
    if (isSavingRef.current) return

    isSavingRef.current = true
    setIsSaving(true)
    setSaveError(null)

    let isProfileSaved = false

    try {
      await updateMe({ ...formData, email: normalizeEmail(formData.email) })
      isProfileSaved = true
      setFormData((prev) => ({ ...prev, password: undefined }))

      if (avatarFile) {
        await uploadMyAvatar(avatarFile)
        setAvatarFile(null)
      }
    } catch (error) {
      setSaveError(error instanceof Error ? error.message : 'Не удалось сохранить данные')
    } finally {
      if (isProfileSaved) {
        await dispatch(checkAuth())
      }

      isSavingRef.current = false
      setIsSaving(false)
    }
  }

  return (
    <div className={styles.page}>
      <h1 className="visually-hidden">Личные данные</h1>
      <div className={styles.sidebar}>
        <ProfileSidebar activeItem="personal" />
      </div>
      <section className={styles.content}>
        <div className={styles.data}>
          <p role="alert" className={styles.error}>
            {citiesError}
          </p>
          <PersonalDataForm
            data={formData}
            cities={cities}
            onChange={handleChange}
            onSave={handleSave}
            isSaving={isSaving}
            error={saveError}
          />
        </div>
        <ProfileAvatarPicker
          avatarUrl={user.avatar_url}
          file={avatarFile}
          onChange={setAvatarFile}
        />
      </section>
    </div>
  )
}

export default function ProfilePage() {
  const user = useAppSelector(selectAuthUser)

  if (!user) return null

  return <ProfileContent user={user} />
}
