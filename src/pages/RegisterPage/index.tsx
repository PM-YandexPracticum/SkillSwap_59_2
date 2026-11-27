import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AuthLayout } from '@/features/auth/ui/AuthLayout'
import { RegisterAccountForm } from '@/features/auth/ui/RegisterAccountForm'
import { RegisterPersonalForm, type PersonalData } from '@/features/auth/ui/RegisterPersonalForm'
import { RegisterSkillForm, type SkillData } from '@/features/auth/ui/RegisterSkillForm'
import { RegisterPreview } from '@/features/auth/ui/RegisterPreview'
import { register } from '@/features/auth/model/authSlice'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { getCities, getCategories, getSubcategories } from '@/api'
import type { City, Category, Subcategory, RegisterInput } from '@/shared/types'

export default function RegisterPage() {
  const navigate = useNavigate()
  const dispatch = useAppDispatch()

  // Redux'tan kayıt durumunu alıyoruz (yükleniyor mu, hata var mı?)
  const { isLoading, error } = useAppSelector((state) => state.auth)

  // Sayfa adımları ve önizleme durumu
  const [step, setStep] = useState<1 | 2 | 3>(1)
  const [isPreviewOpen, setIsPreviewOpen] = useState(false)

  // Adım 1 (Hesap) Verileri
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  // Adım 2 (Kişisel) Verileri
  const [personalData, setPersonalData] = useState<PersonalData>({
    avatar: null,
    name: '',
    birth_date: '',
    gender: null,
    city_id: null,
    wanted_subcategory_ids: [],
  })

  // Adım 3 (Yetenek) Verileri
  const [skillData, setSkillData] = useState<SkillData>({
    skill_title: '',
    teach_subcategory_id: null,
    skill_description: '',
    skill_images: [],
  })

  // API'den gelen listeler
  const [cities, setCities] = useState<City[]>([])
  const [categories, setCategories] = useState<Category[]>([])
  const [subcategories, setSubcategories] = useState<Subcategory[]>([])

  // Sayfa açıldığında 1 kez veri çek
  useEffect(() => {
    const loadData = async () => {
      try {
        const [citiesRes, categoriesRes, subcategoriesRes] = await Promise.all([
          getCities(),
          getCategories(),
          getSubcategories(),
        ])
        setCities(citiesRes)
        setCategories(categoriesRes)
        setSubcategories(subcategoriesRes)
      } catch (err) {
        console.error('Ошибка при загрузке данных:', err)
      }
    }
    void loadData()
  }, [])

  // Adımlar arası ileri geçişler
  const handleNextFromStep1 = () => setStep(2)
  const handleNextFromStep2 = () => setStep(3)
  const handleNextFromStep3 = () => setIsPreviewOpen(true)

  // Geri gitme (Veriler state'te tutulduğu için silinmez)
  const handleBack = () => {
    setStep((prev) => (prev > 1 ? ((prev - 1) as 1 | 2 | 3) : prev))
  }

  // Kapatma ve Yönlendirmeler
  const handleClose = () => navigate('/')
  const handleLoginClick = () => navigate('/login')

  // Önizlemede "Готово" (Tamam) butonuna basıldığında
  const handleConfirm = async () => {
    if (!skillData.teach_subcategory_id || personalData.city_id === null) {
      console.error('Не хватает обязательных данных для отправки')
      return
    }

    // Task'ta istenen RegisterInput objesini birleştiriyoruz
    const registerInput: RegisterInput = {
      email,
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
      navigate('/') // Başarılıysa ana sayfaya yönlendir
    } catch (err) {
      console.error('Ошибка регистрации:', err)
      // Hata mesajı Redux'tan `error` olarak okunup Preview içinde gösterilecek
    }
  }

  // Önizlemede "Редактировать" (Düzenle) butonuna basıldığında
  const handleEdit = () => {
    setIsPreviewOpen(false) // Önizlemeyi kapat, 3. adımdaki dolu forma geri dön
  }

  // 3. Adım verileri için Kategori ve Alt Kategori isimlerini bul (Önizleme için)
  const selectedSub = subcategories.find((s) => s.id === skillData.teach_subcategory_id)
  const selectedCategory = categories.find((c) => c.id === selectedSub?.category_id)

  return (
    <>
      <AuthLayout step={step} onClose={handleClose}>
        {step === 1 && (
          <RegisterAccountForm
            email={email}
            password={password}
            onEmailChange={setEmail}
            onPasswordChange={setPassword}
            onNext={handleNextFromStep1}
            onLoginClick={handleLoginClick}
            error={error} // API hatası varsa göster
          />
        )}

        {step === 2 && (
          <RegisterPersonalForm
            data={personalData}
            cities={cities}
            categories={categories}
            subcategories={subcategories}
            onChange={(patch) => setPersonalData((prev) => ({ ...prev, ...patch }))}
            onBack={handleBack}
            onNext={handleNextFromStep2}
          />
        )}

        {step === 3 && (
          <RegisterSkillForm
            data={skillData}
            categories={categories}
            subcategories={subcategories}
            onChange={(patch) => setSkillData((prev) => ({ ...prev, ...patch }))}
            onBack={handleBack}
            onNext={handleNextFromStep3}
          />
        )}
      </AuthLayout>

      {/* 3. adım bittiyse ve önizleme açıksa RegisterPreview'yi göster */}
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
    </>
  )
}
