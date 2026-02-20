import { useEffect, useMemo, useState } from 'react'
import { ConfigProvider } from 'antd'
import { ThemeContext } from '@/theme/theme.context'
import { getAntdTheme, type AppTheme } from '@/theme/antTheme'

const STORAGE_KEY = 'app-theme'

function getInitialTheme(): AppTheme {
  if (typeof window === 'undefined') return 'light'

  const saved = localStorage.getItem(STORAGE_KEY) as AppTheme | null
  return saved ?? 'light'
}

export const ThemeProvider: React.FC<React.PropsWithChildren> = ({
  children,
}) => {
  const [mode, setMode] = useState<AppTheme>(getInitialTheme)
  console.log(mode)

  const toggleTheme = () =>
    setMode(prev => (prev === 'light' ? 'dark' : 'light'))

  const themeConfig = useMemo(() => getAntdTheme(mode), [mode])

  const value = useMemo(
    () => ({ mode, toggleTheme, setTheme: setMode }),
    [mode],
  )

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, mode)
    document.documentElement.dataset.theme = mode
  }, [mode])

  return (
    <ThemeContext.Provider value={value}>
      <ConfigProvider theme={themeConfig}>{children}</ConfigProvider>
    </ThemeContext.Provider>
  )
}
