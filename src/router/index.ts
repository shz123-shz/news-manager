import { createRouter, createWebHistory } from 'vue-router'
import Demo1 from '../components/demo1.vue'
import Demo2 from '../components/demo2.vue'
import Demo3 from '../components/demo3.vue'
import Demo4 from '../components/demo4.vue'
import Demo5 from '../components/demo5.vue'
import Main from '../components/main.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', redirect: '/login' },                    // 根路径重定向到登录页
    { path: '/login', name: 'Login', component: () => import('../components/login.vue') },
    {
      path: '/main',
      name: 'Main',
      component: Main,
       redirect: '/main/demo1',                           // 访问 /main 时自动重定向到 demo1
      children: [
        { path: 'demo1', component: Demo1 },
        { path: 'demo2', component: Demo2 },
        { path: 'demo3', component: Demo3 },
        { path: 'demo4', component: Demo4 },
        { path: 'demo5', component: Demo5 }
      ]
    }
  ]
})

// 路由守卫：未登录时只能访问 /login
router.beforeEach((to, from, next) => {
  const isLoggedIn = !!localStorage.getItem('token')
  if (to.path !== '/login' && !isLoggedIn) {
    next('/login')
  } else {
    next()
  }
})

export default router