import { createRouter, createWebHistory } from 'vue-router'
import DashboardPage from '@/pages/dashboard/DashboardPage.vue'
import LoginPage from '@/pages/auth/LoginPage.vue'
import NotFoundPage from '@/pages/404/NotFoundPage.vue'
import navigations from '@/router/navigations.js'


const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      redirect: '/dashboard',
    },
    {
      path: '/dashboard',
      name: 'Dashboard',
      component: DashboardPage,
      children: navigations,
    },
    {
      path: '/login',
      name: 'LoginPage',
      component: LoginPage,
    },
    {
      path: '/:pathMatch(.*)*',
      component: NotFoundPage,
      name: 'MainNotFound',
      meta: {
        authorize: [],
      },
    },
  ],
})

export default router
