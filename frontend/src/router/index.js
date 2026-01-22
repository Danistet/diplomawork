
import { createRouter, createWebHistory } from 'vue-router'
import LoginView from '../views/LoginView.vue'
import MainWindiwView from '../views/MainWindiwView.vue'

const routes = [
  { path: '/', component: LoginView },
  { path: '/mainwindow', component: MainWindiwView }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router