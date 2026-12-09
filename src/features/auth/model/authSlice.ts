import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { getAuthToken, getMe, loginUser, logoutUser, registerUser } from '@/api'
import type { CurrentUser, LoginInput, RegisterInput } from '@/shared/types'
import type { RootState } from '@/store'
import { getLoginErrorMessage } from './loginErrors'

interface AuthState {
  user: CurrentUser | null
  isAuthChecked: boolean
  authCheckError: string | null
  isLoading: boolean
  error: string | null
}

const initialState: AuthState = {
  user: null,
  isAuthChecked: false,
  authCheckError: null,
  isLoading: false,
  error: null,
}

export const checkAuth = createAsyncThunk('auth/checkAuth', async () => {
  if (!getAuthToken()) return null

  try {
    return await getMe()
  } catch (error) {
    if ((error as { statusCode?: number }).statusCode === 401) return null
    throw error
  }
})

export const login = createAsyncThunk<CurrentUser, LoginInput, { rejectValue: string }>(
  'auth/login',
  async (data, { rejectWithValue }) => {
    try {
      const response = await loginUser(data)
      return response.user
    } catch (error) {
      const message =
        error instanceof Error && 'statusCode' in error && error.message
          ? getLoginErrorMessage(error.message)
          : 'Не удалось войти'

      return rejectWithValue(message)
    }
  },
)

export const register = createAsyncThunk<CurrentUser, RegisterInput, { rejectValue: string }>(
  'auth/register',
  async (data, { rejectWithValue }) => {
    try {
      const response = await registerUser(data)
      return response.user
    } catch (error) {
      const message =
        error instanceof Error && 'statusCode' in error && error.message
          ? error.message
          : 'Не удалось зарегистрироваться'

      return rejectWithValue(message)
    }
  },
)

export const logout = createAsyncThunk('auth/logout', async () => {
  try {
    await logoutUser()
  } catch {
    // logoutUser удаляет локальный токен даже при ошибке запроса.
  }
})

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(checkAuth.fulfilled, (state, action) => {
        state.user = action.payload
        state.isAuthChecked = true
        state.authCheckError = null
      })
      .addCase(checkAuth.rejected, (state, action) => {
        state.isAuthChecked = true
        state.authCheckError = action.error.message ?? 'Не удалось проверить авторизацию'
      })
      .addCase(login.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(login.fulfilled, (state, action) => {
        state.user = action.payload
        state.isAuthChecked = true
        state.authCheckError = null
        state.isLoading = false
      })
      .addCase(login.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.payload ?? 'Не удалось войти'
      })
      .addCase(register.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(register.fulfilled, (state, action) => {
        state.user = action.payload
        state.isAuthChecked = true
        state.authCheckError = null
        state.isLoading = false
      })
      .addCase(register.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.payload ?? 'Не удалось зарегистрироваться'
      })
      .addCase(logout.pending, (state) => {
        state.isLoading = true
      })
      .addCase(logout.fulfilled, (state) => {
        state.user = null
        state.isAuthChecked = true
        state.authCheckError = null
        state.isLoading = false
        state.error = null
      })
  },
})

export const { clearError } = authSlice.actions

export const selectAuthUser = (state: RootState) => state.auth.user
export const selectIsAuthChecked = (state: RootState) => state.auth.isAuthChecked
export const selectAuthCheckError = (state: RootState) => state.auth.authCheckError
export const selectAuthIsLoading = (state: RootState) => state.auth.isLoading
export const selectAuthError = (state: RootState) => state.auth.error

export default authSlice.reducer
