<template>
  <header class="site-header">
    <div class="header-inner">
      <router-link to="/" class="logo">
        <span class="logo-icon">◆</span>
        <span class="logo-text">CreativeHub</span>
      </router-link>

      <nav class="nav-menu" :class="{ open: menuOpen }">
        <router-link to="/" @click="menuOpen = false">首页</router-link>
        <router-link to="/ranking" @click="menuOpen = false">排行榜</router-link>
        <router-link to="/about" @click="menuOpen = false">关于</router-link>
      </nav>

      <div class="header-right">
        <div class="search-box" v-if="!isBackend">
          <input
            v-model="searchKey"
            placeholder="搜索作品..."
            @keyup.enter="doSearch"
          />
          <button class="search-btn" @click="doSearch">🔍</button>
        </div>

        <template v-if="userStore.isLoggedIn">
          <el-dropdown trigger="click" @command="handleCommand">
            <div class="user-avatar-wrap">
              <img :src="userStore.currentUser?.avatar" class="user-avatar" />
              <span class="user-name">{{ userStore.currentUser?.username }}</span>
            </div>
            <template #dropdown>
              <el-dropdown-menu>
                <el-dropdown-item :command="'profile-' + userStore.currentUser?.id">个人主页</el-dropdown-item>
                <el-dropdown-item command="dashboard">创作者中心</el-dropdown-item>
                <el-dropdown-item command="settings">个人设置</el-dropdown-item>
                <el-dropdown-item command="logout" divided>退出登录</el-dropdown-item>
              </el-dropdown-menu>
            </template>
          </el-dropdown>
        </template>
        <template v-else>
          <router-link to="/login" class="btn btn-primary btn-sm">登录</router-link>
        </template>

        <button class="mobile-menu-btn" @click="menuOpen = !menuOpen">☰</button>
      </div>
    </div>
  </header>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useUserStore } from '../stores/userStore'

const router = useRouter()
const route = useRoute()
const userStore = useUserStore()
const searchKey = ref('')
const menuOpen = ref(false)

const isBackend = computed(() => {
  return route.path.startsWith('/dashboard') ||
    route.path.startsWith('/manage') ||
    route.path.startsWith('/upload') ||
    route.path.startsWith('/edit') ||
    route.path.startsWith('/drafts') ||
    route.path.startsWith('/settings')
})

function doSearch() {
  if (searchKey.value.trim()) {
    router.push({ path: '/search', query: { q: searchKey.value.trim() } })
    searchKey.value = ''
  }
}

function handleCommand(cmd) {
  if (cmd === 'logout') {
    userStore.logout()
    router.push('/')
  } else if (cmd === 'dashboard') {
    router.push('/dashboard')
  } else if (cmd === 'settings') {
    router.push('/settings')
  } else if (cmd.startsWith('profile-')) {
    const id = cmd.split('-')[1]
    router.push('/user/' + id)
  }
}
</script>

<style scoped>
.site-header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: 64px;
  background: #fff;
  box-shadow: 0 1px 8px rgba(0,0,0,0.06);
  z-index: 1000;
}
.header-inner {
  max-width: 1200px;
  margin: 0 auto;
  height: 100%;
  display: flex;
  align-items: center;
  padding: 0 20px;
  gap: 30px;
}
.logo {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 20px;
  font-weight: 700;
  color: var(--primary);
  text-decoration: none;
  flex-shrink: 0;
}
.logo-icon {
  color: var(--accent);
  font-size: 24px;
}
.nav-menu {
  display: flex;
  gap: 24px;
}
.nav-menu a {
  color: var(--text-primary);
  font-size: 15px;
  font-weight: 500;
  text-decoration: none;
  padding: 4px 0;
  position: relative;
}
.nav-menu a:hover,
.nav-menu a.router-link-exact-active {
  color: var(--accent);
}
.nav-menu a.router-link-exact-active::after {
  content: '';
  position: absolute;
  bottom: -2px;
  left: 0;
  right: 0;
  height: 2px;
  background: var(--accent);
  border-radius: 1px;
}
.header-right {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-left: auto;
}
.search-box {
  display: flex;
  align-items: center;
  background: var(--bg);
  border-radius: 20px;
  padding: 0 12px;
  overflow: hidden;
}
.search-box input {
  border: none;
  background: transparent;
  padding: 6px 8px;
  font-size: 14px;
  width: 180px;
  color: var(--text-primary);
}
.search-box input::placeholder {
  color: var(--text-light);
}
.search-btn {
  background: none;
  font-size: 16px;
  padding: 4px;
}
.user-avatar-wrap {
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
}
.user-avatar {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  object-fit: cover;
  background: var(--bg);
}
.user-name {
  font-size: 14px;
  color: var(--text-primary);
  font-weight: 500;
}
.mobile-menu-btn {
  display: none;
  background: none;
  font-size: 22px;
  padding: 4px;
  color: var(--text-primary);
}

@media (max-width: 768px) {
  .nav-menu {
    display: none;
    position: absolute;
    top: 64px;
    left: 0;
    right: 0;
    background: #fff;
    flex-direction: column;
    padding: 16px 20px;
    gap: 12px;
    box-shadow: 0 4px 12px rgba(0,0,0,0.1);
  }
  .nav-menu.open { display: flex; }
  .mobile-menu-btn { display: block; }
  .search-box input { width: 120px; }
  .user-name { display: none; }
}
</style>
