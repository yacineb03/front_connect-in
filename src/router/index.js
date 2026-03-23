import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '../stores/auth'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'home', component: () => import('../views/HomeView.vue') },
    { path: '/login', name: 'login', component: () => import('../views/LoginView.vue') },
    { path: '/register', name: 'register', component: () => import('../views/RegisterView.vue') },
    { path: '/profile', name: 'profile', component: () => import('../views/ProfileView.vue') },
    { path: '/profile/edit', name: 'profile-edit', component: () => import('../views/ProfileEditView.vue') },
    { path: '/user/:id', name: 'user', component: () => import('../views/UserView.vue') }
  ],
})

router.beforeEach((to, from, next) => {
  const auth = useAuthStore()
  if (!['/login', '/register'].includes(to.path) && !auth.token) next('/login')
  else next()
})

export default router
