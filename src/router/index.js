import { createRouter, createWebHistory } from 'vue-router'
import Compress from '../views/Compress.vue'
import Converter from '../views/Convert.vue'

const routes = [
  { path: '/', component: Converter },
  { path: '/compress', component: Compress }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
