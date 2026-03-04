import type { ThemeConfig } from 'antd'
import { theme } from 'antd'
import { darkGray, lightGray } from '@/theme/token/theme.tokens'

export type AppTheme = 'light' | 'dark'

const PRIMARY_COLOR = '#2F2B25'
const PRIMARY_COLOR_DARK = '#C9C1B4'

const lightTheme: ThemeConfig = {
  algorithm: theme.defaultAlgorithm,
  token: {
    colorPrimary: PRIMARY_COLOR,
    colorInfo: PRIMARY_COLOR,

    colorBgBase: lightGray[0],
    colorBgLayout: lightGray[50],
    colorBgContainer: lightGray[0],
    colorBgElevated: lightGray[0],

    colorBorder: lightGray[200],
    colorBorderSecondary: lightGray[100],

    colorText: lightGray[700],
    colorTextSecondary: lightGray[500],
    colorTextTertiary: lightGray[400],

    borderRadius: 4,
    fontSize: 14,
    fontFamily: `"Inter", sans-serif`,
  },

  components: {
    Layout: {
      headerBg: lightGray[0],
      bodyBg: lightGray[50],
      siderBg: lightGray[0],
    },

    Menu: {
      itemBg: 'transparent',
      itemColor: lightGray[600],
      itemSelectedBg: lightGray[100],
      itemSelectedColor: lightGray[900],
      activeBarBorderWidth: 0,
    },

    Card: {
      colorBgContainer: lightGray[0],
      boxShadowTertiary: '0 2px 8px rgba(0,0,0,0.03)',
    },

    Table: {
      headerBg: lightGray[50],
      headerColor: lightGray[700],
      rowHoverBg: lightGray[100],
    },

    Button: {
      controlHeight: 34,
      borderRadius: 4,
    },
  },
}

const darkTheme: ThemeConfig = {
  algorithm: theme.darkAlgorithm,

  token: {
    colorPrimary: PRIMARY_COLOR_DARK,
    colorInfo: PRIMARY_COLOR_DARK,

    colorBgBase: darkGray[50],
    colorBgLayout: darkGray[0],
    colorBgContainer: darkGray[100],
    colorBgElevated: darkGray[100],

    colorBorder: darkGray[200],
    colorBorderSecondary: darkGray[300],

    colorText: darkGray[900],
    colorTextSecondary: darkGray[600],
    colorTextTertiary: darkGray[500],

    borderRadius: 4,
    fontSize: 14,
  },

  components: {
    Layout: {
      headerBg: darkGray[100],
      bodyBg: darkGray[50],
      siderBg: darkGray[100],
    },

    Menu: {
      itemBg: 'transparent',
      itemColor: darkGray[600],
      itemSelectedBg: darkGray[200],
      itemSelectedColor: darkGray[900],
      activeBarBorderWidth: 0,
    },

    Card: {
      colorBgContainer: darkGray[100],
      boxShadowTertiary: '0 2px 10px rgba(0,0,0,0.25)',
    },

    Table: {
      headerBg: darkGray[200],
      headerColor: darkGray[900],
      rowHoverBg: darkGray[200],
      borderColor: darkGray[300],
    },

    Button: {
      controlHeight: 34,
      borderRadius: 4,
    },
  },
}

export const getAntdTheme = (mode: AppTheme): ThemeConfig =>
  mode === 'dark' ? darkTheme : lightTheme
