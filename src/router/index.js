/**
 * router/index.ts
 *
 * Automatic routes for `./src/pages/*.vue`
 */

// Composables
import { createRouter, createWebHistory } from 'vue-router'
import Home from '@/views/Home.vue'
import Forbidden from '@/views/Forbidden.vue'
import Login from '@/views/Login.vue'
import ControlPanel from '@/views/ControlPanel.vue'

const routes = [
  { path: '/', name: 'Guestlist', component: Home },
  { path: '/not-allowed', name: '403 - Forbidden', component: Forbidden },
  { path: '/login', name: 'Login | Guestlist', component: Login },
  { path: '/control-panel', name: 'Control Panel | Guestlis', component: ControlPanel }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

// Workaround for https://github.com/vitejs/vite/issues/11804
router.onError((err, to) => {
  if (err?.message?.includes?.('Failed to fetch dynamically imported module')) {
    if (localStorage.getItem('vuetify:dynamic-reload')) {
      console.error('Dynamic import error, reloading page did not fix it', err)
    } else {
      console.log('Reloading page to fix dynamic import error')
      localStorage.setItem('vuetify:dynamic-reload', 'true')
      location.assign(to.fullPath)
    }
  } else {
    console.error(err)
  }
})

router.isReady().then(() => {
  localStorage.removeItem('vuetify:dynamic-reload')
})

export default router
