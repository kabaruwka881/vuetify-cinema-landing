import { createVuetify } from 'vuetify'
import '@mdi/font/css/materialdesignicons.css'

import 'vuetify/styles'

export default createVuetify({
  theme: {
    defaultTheme: 'dark',
    themes: {
      light: {
        dark: false,
        colors: {
          primary: '#6750A4',
          secondary: '#625B71',
        },
      },
      dark: {
        dark: true,
        colors: {
          primary: '#D0BCFF',
          secondary: '#CCC2DC',
        },
      },
    },
  },
})
