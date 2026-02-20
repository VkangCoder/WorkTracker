import { createContext } from 'react'
import type { AppTheme } from '@/theme/antTheme'

export interface ThemeContextType {
  mode: AppTheme
  toggleTheme: () => void
  setTheme: (mode: AppTheme) => void
}
export const ThemeContext = createContext<ThemeContextType | null>(null)
