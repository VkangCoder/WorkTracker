import { darkGray, lightGray } from '@/theme/token/theme.tokens'
import { useTheme } from '@/theme/useTheme'
import { Button, Result } from 'antd'
import React from 'react'
import { useNavigate } from 'react-router-dom'

const ErrorPage: React.FC = () => {
  const { mode } = useTheme()
  const navigate = useNavigate()

  const isDark = mode === 'dark'
  const bgColor = isDark ? darkGray[100] : lightGray[0]

  return (
    <Result
      style={{
        height: '100vh',
        background: bgColor,
      }}
      status="403"
      title="403"
      subTitle="Sorry, you are not authorized to access this page."
      extra={
        <Button type="primary" onClick={() => navigate('/dashboard')}>
          Back Home
        </Button>
      }
    />
  )
}

export default ErrorPage
