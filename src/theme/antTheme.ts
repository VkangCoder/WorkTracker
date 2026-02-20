import type { ThemeConfig } from 'antd'
import { theme } from 'antd'
import { darkGray, lightGray } from '@/theme/token/theme.tokens'

export type AppTheme = 'light' | 'dark'

/* ================= LIGHT ================= */

const lightTheme: ThemeConfig = {
  algorithm: theme.defaultAlgorithm,

  token: {
    colorPrimary: '#1677ff',

    /* Background */
    colorBgBase: lightGray[0],
    colorBgLayout: lightGray[50],
    colorBgContainer: lightGray[100],
    colorBgElevated: lightGray[100],
    colorBgSpotlight: lightGray[200],

    /* Border */
    colorBorder: lightGray[200],
    colorBorderSecondary: lightGray[300],

    /* Text */
    colorText: lightGray[900],
    colorTextSecondary: lightGray[600],
    colorTextTertiary: lightGray[500],

    borderRadius: 6,
    fontSize: 14,
  },

  components: {
    Layout: {
      headerBg: lightGray[100],
      bodyBg: lightGray[50],
      siderBg: lightGray[100],
    },

    Menu: {
      itemBg: '',
      itemColor: lightGray[800],
      itemHoverBg: lightGray[200],
      itemSelectedBg: lightGray[300],
      itemSelectedColor: lightGray[900],
    },

    Table: {
      headerBg: lightGray[200],
      headerColor: lightGray[900],
      rowHoverBg: lightGray[100],
      borderColor: lightGray[200],
    },

    Card: {
      colorBgContainer: lightGray[100],
      headerBg: lightGray[200],
    },
  },
}

/* ================= DARK ================= */

const darkTheme: ThemeConfig = {
  algorithm: theme.darkAlgorithm,

  token: {
    colorPrimary: '#1677ff',

    /* Background */
    colorBgBase: darkGray[0],
    colorBgLayout: darkGray[50],
    colorBgContainer: darkGray[100],
    colorBgElevated: darkGray[100],
    colorBgSpotlight: darkGray[200],

    /* Border */
    colorBorder: darkGray[200],
    colorBorderSecondary: darkGray[300],

    /* Text */
    colorText: lightGray[0],
    colorTextSecondary: lightGray[0],
    colorTextTertiary: lightGray[0],

    borderRadius: 6,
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
      itemColor: darkGray[800],
      itemHoverBg: darkGray[200],
      itemSelectedBg: darkGray[300],
      itemSelectedColor: darkGray[900],
    },

    Table: {
      headerBg: darkGray[200],
      headerColor: darkGray[900],
      rowHoverBg: darkGray[100],
      borderColor: darkGray[200],
    },

    Card: {
      colorBgContainer: darkGray[100],
      headerBg: darkGray[200],
    },
  },
}

/* ================= EXPORT ================= */

export const getAntdTheme = (mode: AppTheme): ThemeConfig =>
  mode === 'dark' ? darkTheme : lightTheme
