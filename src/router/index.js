import { createRouter, createWebHistory } from 'vue-router'
import { useUserStore } from '../stores/userStore'

const routes = [
  // 前台页面
  {
    path: '/',
    name: 'Home',
    component: () => import('../views/frontend/Home.vue')
  },
  {
    path: '/work/:id',
    name: 'WorkDetail',
    component: () => import('../views/frontend/WorkDetail.vue')
  },
  {
    path: '/category/:id',
    name: 'Category',
    component: () => import('../views/frontend/Category.vue')
  },
  {
    path: '/tag/:name',
    name: 'Tag',
    component: () => import('../views/frontend/Tag.vue')
  },
  {
    path: '/search',
    name: 'Search',
    component: () => import('../views/frontend/Search.vue')
  },
  {
    path: '/user/:id',
    name: 'UserProfile',
    component: () => import('../views/frontend/UserProfile.vue')
  },
  {
    path: '/ranking',
    name: 'Ranking',
    component: () => import('../views/frontend/Ranking.vue')
  },
  {
    path: '/about',
    name: 'About',
    component: () => import('../views/frontend/About.vue')
  },
  // 后台页面
  {
    path: '/login',
    name: 'Login',
    component: () => import('../views/backend/Login.vue')
  },
  {
    path: '/dashboard',
    name: 'Dashboard',
    component: () => import('../views/backend/Dashboard.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/manage/works',
    name: 'WorkManage',
    component: () => import('../views/backend/WorkManage.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/upload',
    name: 'WorkUpload',
    component: () => import('../views/backend/WorkUpload.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/edit/:id',
    name: 'WorkEdit',
    component: () => import('../views/backend/WorkEdit.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/drafts',
    name: 'Draft',
    component: () => import('../views/backend/Draft.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/settings',
    name: 'Settings',
    component: () => import('../views/backend/Settings.vue'),
    meta: { requiresAuth: true }
  },
  // 404
  {
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    component: () => import('../views/frontend/About.vue')
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior() {
    return { top: 0 }
  }
})

router.beforeEach((to, from, next) => {
  const userStore = useUserStore()
  if (to.meta.requiresAuth && !userStore.isLoggedIn) {
    next({ name: 'Login', query: { redirect: to.fullPath } })
  } else {
    next()
  }
})

export default router
