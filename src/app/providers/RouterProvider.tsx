import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { lazy, Suspense, useEffect } from 'react'
import { checkAuth } from '@/features/auth/model/authSlice'
import { ROUTES } from '@/shared/lib/constants'
import { useAppDispatch } from '@/store/hooks'
import { MainLayout } from '@/app/layouts/MainLayout'
import { ProtectedRoute } from './ProtectedRoute'

// Lazy-загрузка страниц — каждая страница грузится только при переходе на неё
const CatalogPage = lazy(() => import('@/pages/CatalogPage'))
const ProfilePage = lazy(() => import('@/pages/ProfilePage'))
const FavoritesPage = lazy(() => import('@/pages/FavoritesPage'))
const CreateSkillPage = lazy(() => import('@/pages/CreateSkillPage'))
const RegisterPage = lazy(() => import('@/pages/RegisterPage'))
const LoginPage = lazy(() => import('@/pages/LoginPage'))
const NotFoundPage = lazy(() => import('@/pages/NotFoundPage'))
const CategoriesPage = lazy(() => import('@/pages/CategoriesPage'))
const ServerErrorPage = lazy(() => import('@/pages/ServerErrorPage'))
const AboutProjectPage = lazy(() => import('@/pages/AboutProjectPage'))
const UserDetailPage = lazy(() => import('@/pages/UserDetailPage'))

export function AppRouter() {
  const dispatch = useAppDispatch()

  useEffect(() => {
    void dispatch(checkAuth())
  }, [dispatch])

  return (
    <BrowserRouter>
      <Suspense fallback={<div>Загрузка...</div>}>
        <Routes>
          <Route path={ROUTES.LOGIN} element={<LoginPage />} />
          <Route path={ROUTES.REGISTER} element={<RegisterPage />} />

          <Route element={<MainLayout />}>
            <Route path={ROUTES.HOME} element={<CatalogPage />} />
            <Route path={ROUTES.USER_DETAIL} element={<UserDetailPage />} />

            <Route element={<ProtectedRoute />}>
              <Route path={ROUTES.FAVORITES} element={<FavoritesPage />} />
              <Route path={ROUTES.PROFILE} element={<ProfilePage />} />
            </Route>

            <Route path={ROUTES.CREATE} element={<CreateSkillPage />} />
            <Route path={ROUTES.CATEGORIES} element={<CategoriesPage />} />
            <Route path="/about" element={<AboutProjectPage />} />
            <Route path="/500" element={<ServerErrorPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  )
}
