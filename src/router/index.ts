import { createRouter, createWebHistory } from 'vue-router'
import LoginView from '../views/LoginView.vue'
import LoginNewView from '../views/LoginNewView.vue'
import LoginForgetView from '../views/LoginForgetView.vue'
import AskYesView from '../views/AskYesView.vue'
import AskNoView from '../views/AskNoView.vue'
import RoleChooseView from '@/views/RoleChooseView.vue'
import HomeView from '@/views/HomeView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/homeView/:type',
      name: 'homeView',
      component: HomeView
    },
    {
      path: '/login',
      name: 'login',
      component: LoginView
    },
    {
      path: '/',
      name: 'loginNew',
      component: LoginNewView
    },
    {
      path: '/loginForget',
      name: 'loginForget',
      component: LoginForgetView
    },
    {
      path: '/askYesView',
      name: 'askYesView',
      component: AskYesView
    },
    {
      path: '/askNoView',
      name: 'askNoView',
      component: AskNoView
    },
    {
      path: '/roleChooseView',
      name: 'roleChooseView',
      component: RoleChooseView
    }
  ]
})

export default router