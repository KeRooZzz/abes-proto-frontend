import { createApp } from 'vue'
import App from './App.vue'

import 'vuetify/styles'
import { createVuetify } from 'vuetify'
import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'

const customTheme = {
    dark: false,
    colors: {
        primary: '#4d67ff',      // violet principal
        secondary: '#243895',    // violet clair pastel
        accent: '#FF6F61',       // accent doux
        background: '#181819',   // fond pastel violet très clair
        surface: '#e0e0ff',      // cartes
        info: '#8ab4f8',
        success: '#4CAF50',
        warning: '#FB8C00',
        error: '#FF5252',
    }
}

const vuetify = createVuetify({
    components,
    directives,
    theme: {
        defaultTheme: 'customTheme',
        themes: {
            customTheme,
        },
    },
})

createApp(App)
    .use(vuetify)
    .mount('#app')
