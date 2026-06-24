<template>
  <div class="backend-layout">
    <!-- 侧边栏 -->
    <aside class="sidebar">
      <div class="sidebar-header">
        <router-link to="/" class="logo-link">
          <span class="logo-icon">◆</span>
          <span>CreativeHub</span>
        </router-link>
      </div>
      <nav class="sidebar-nav">
        <router-link to="/dashboard" class="nav-item" :class="{ active: $route.path === '/dashboard' }">📊 仪表盘</router-link>
        <router-link to="/manage/works" class="nav-item" :class="{ active: $route.path === '/manage/works' }">📂 作品管理</router-link>
        <router-link to="/upload" class="nav-item" :class="{ active: $route.path === '/upload' }">📤 上传作品</router-link>
        <router-link to="/drafts" class="nav-item" :class="{ active: $route.path === '/drafts' }">📝 草稿箱</router-link>
        <router-link to="/settings" class="nav-item" :class="{ active: $route.path === '/settings' }">⚙️ 个人设置</router-link>
      </nav>
      <div class="sidebar-footer">
        <div class="user-info" @click="router.push('/user/' + userStore.currentUserId)">
          <img :src="userStore.currentUser?.avatar" class="user-avt" />
          <span>{{ userStore.currentUser?.username }}</span>
        </div>
        <button class="logout-btn" @click="handleLogout">退出</button>
      </div>
    </aside>

    <!-- 主内容 -->
    <main class="backend-main">
      <div class="backend-content">
        <!-- 仪表盘 -->
        <h2 class="page-title">📊 仪表盘</h2>
        <div class="stat-cards">
          <div class="stat-card">
            <div class="stat-icon">🖼️</div>
            <div class="stat-body">
              <span class="stat-value">{{ myWorksCount }}</span>
              <span class="stat-label">作品数</span>
            </div>
          </div>
          <div class="stat-card">
            <div class="stat-icon">👁️</div>
            <div class="stat-body">
              <span class="stat-value">{{ totalViews }}</span>
              <span class="stat-label">总浏览量</span>
            </div>
          </div>
          <div class="stat-card">
            <div class="stat-icon">❤️</div>
            <div class="stat-body">
              <span class="stat-value">{{ totalLikes }}</span>
              <span class="stat-label">总获赞</span>
            </div>
          </div>
          <div class="stat-card">
            <div class="stat-icon">👥</div>
            <div class="stat-body">
              <span class="stat-value">{{ userStore.currentUser?.followersCount || 0 }}</span>
              <span class="stat-label">粉丝数</span>
            </div>
          </div>
        </div>

        <!-- 数据分析 -->
        <div class="analysis-section">
          <h3>数据统计</h3>
          <div class="analysis-grid">
            <div class="analysis-card card">
              <h4>平均点赞率</h4>
              <div class="analysis-value">{{ avgLikeRate }}%</div>
              <p class="analysis-desc">点赞数 / 浏览量</p>
            </div>
            <div class="analysis-card card">
              <h4>互动率</h4>
              <div class="analysis-value">{{ interactionRate }}%</div>
              <p class="analysis-desc">(点赞+收藏+评论) / 浏览量</p>
            </div>
            <div class="analysis-card card">
              <h4>分类分布</h4>
              <div class="category-distribution">
                <div v-for="cat in categoryStats" :key="cat.name" class="cat-bar">
                  <span class="cat-label">{{ cat.name }}</span>
                  <div class="cat-progress">
                    <div class="cat-fill" :style="{ width: cat.percent + '%' }"></div>
                  </div>
                  <span class="cat-num">{{ cat.count }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- 快捷操作 -->
        <div class="quick-actions">
          <router-link to="/upload" class="action-card card">
            <span class="action-icon">📤</span>
            <span>上传新作品</span>
          </router-link>
          <router-link to="/drafts" class="action-card card">
            <span class="action-icon">📝</span>
            <span>查看草稿 ({{ draftCount }})</span>
          </router-link>
        </div>

        <!-- 最新评论 -->
        <div class="recent-comments" v-if="recentComments.length">
          <h3>最新评论</h3>
          <div class="comment-list">
            <div v-for="c in recentComments" :key="c.id" class="recent-comment-item">
              <img :src="c.userAvatar" class="rc-avatar" />
              <div class="rc-body">
                <span class="rc-user">{{ c.userName }}</span>
                <span class="rc-content">{{ c.content }}</span>
              </div>
              <span class="rc-time">{{ timeAgo(c.createTime) }}</span>
            </div>
          </div>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '../../stores/userStore'
import { useWorkStore } from '../../stores/workStore'
import { useInteractionStore } from '../../stores/interactionStore'
import { useCategoryStore } from '../../stores/categoryStore'
import { timeAgo } from '../../utils/date'

const router = useRouter()
const userStore = useUserStore()
const workStore = useWorkStore()
const interactionStore = useInteractionStore()
const categoryStore = useCategoryStore()

const recentComments = ref([])

const myWorks = computed(() => {
  if (!userStore.currentUserId) return []
  return workStore.works.filter(w => w.authorId === userStore.currentUserId)
})

const myPublishedWorks = computed(() => myWorks.value.filter(w => w.status === 'published'))
const myWorksCount = computed(() => myPublishedWorks.value.length)
const totalViews = computed(() => myPublishedWorks.value.reduce((s, w) => s + w.views, 0))
const totalLikes = computed(() => myPublishedWorks.value.reduce((s, w) => s + w.likes, 0))
const draftCount = computed(() => myWorks.value.filter(w => w.status === 'draft').length)

const avgLikeRate = computed(() => {
  if (totalViews.value === 0) return 0
  return ((totalLikes.value / totalViews.value) * 100).toFixed(1)
})

const interactionRate = computed(() => {
  if (totalViews.value === 0) return 0
  const totalCollects = myPublishedWorks.value.reduce((s, w) => s + w.collects, 0)
  const totalComments = myPublishedWorks.value.reduce((s, w) => s + w.comments, 0)
  return (((totalLikes.value + totalCollects + totalComments) / totalViews.value) * 100).toFixed(1)
})

const categoryStats = computed(() => {
  categoryStore.fetchCategories()
  const stats = {}
  myPublishedWorks.value.forEach(w => {
    stats[w.categoryName] = (stats[w.categoryName] || 0) + 1
  })
  const total = myPublishedWorks.value.length || 1
  return Object.entries(stats).map(([name, count]) => ({
    name,
    count,
    percent: (count / total * 100).toFixed(0)
  }))
})

function handleLogout() {
  userStore.logout()
  router.push('/')
}

onMounted(() => {
  workStore.fetchWorks()
  interactionStore.loadData()
  if (userStore.currentUserId) {
    const myWorkIds = myWorks.value.map(w => w.id)
    recentComments.value = interactionStore.comments
      .filter(c => myWorkIds.includes(c.workId))
      .sort((a, b) => b.createTime - a.createTime)
      .slice(0, 5)
  }
})
</script>

<style scoped>
.backend-layout {
  display: flex;
  min-height: 100vh;
}
.sidebar {
  width: 240px;
  background: var(--primary);
  color: #ccc;
  display: flex;
  flex-direction: column;
  position: fixed;
  top: 0;
  left: 0;
  bottom: 0;
  z-index: 100;
}
.sidebar-header {
  padding: 20px;
  border-bottom: 1px solid rgba(255,255,255,0.1);
}
.logo-link {
  display: flex;
  align-items: center;
  gap: 8px;
  color: #fff;
  font-size: 18px;
  font-weight: 700;
  text-decoration: none;
}
.logo-icon {
  color: var(--accent);
}
.sidebar-nav {
  flex: 1;
  padding: 16px 12px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.nav-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 16px;
  border-radius: 8px;
  color: #aaa;
  text-decoration: none;
  font-size: 14px;
  transition: var(--transition);
}
.nav-item:hover {
  color: #fff;
  background: rgba(255,255,255,0.08);
}
.nav-item.active {
  color: #fff;
  background: var(--accent);
}
.sidebar-footer {
  padding: 16px;
  border-top: 1px solid rgba(255,255,255,0.1);
}
.user-info {
  display: flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
  margin-bottom: 10px;
}
.user-avt {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: rgba(255,255,255,0.1);
}
.user-info span {
  font-size: 14px;
  color: #ddd;
}
.logout-btn {
  width: 100%;
  padding: 8px;
  background: rgba(255,255,255,0.08);
  color: #aaa;
  border: none;
  border-radius: 6px;
  font-size: 13px;
  cursor: pointer;
  transition: var(--transition);
}
.logout-btn:hover {
  background: var(--danger);
  color: #fff;
}
.backend-main {
  margin-left: 240px;
  flex: 1;
  background: var(--bg);
  min-height: 100vh;
}
.backend-content {
  padding: 30px;
  max-width: 1100px;
}
.page-title {
  font-size: 22px;
  font-weight: 700;
  margin-bottom: 24px;
  color: var(--primary);
}
.stat-cards {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
  margin-bottom: 30px;
}
.stat-card {
  background: #fff;
  border-radius: var(--radius-lg);
  padding: 20px;
  display: flex;
  align-items: center;
  gap: 14px;
  box-shadow: var(--shadow);
}
.stat-icon {
  font-size: 28px;
}
.stat-value {
  display: block;
  font-size: 24px;
  font-weight: 700;
  color: var(--text-primary);
}
.stat-label {
  font-size: 13px;
  color: var(--text-secondary);
}
.analysis-section {
  margin-bottom: 30px;
}
.analysis-section h3 {
  font-size: 18px;
  font-weight: 600;
  margin-bottom: 16px;
}
.analysis-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
}
.analysis-card {
  padding: 20px;
}
.analysis-card h4 {
  font-size: 14px;
  color: var(--text-secondary);
  margin-bottom: 10px;
}
.analysis-value {
  font-size: 28px;
  font-weight: 700;
  color: var(--accent);
  margin-bottom: 4px;
}
.analysis-desc {
  font-size: 12px;
  color: var(--text-light);
}
.category-distribution {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.cat-bar {
  display: flex;
  align-items: center;
  gap: 8px;
}
.cat-label {
  font-size: 13px;
  color: var(--text-primary);
  width: 60px;
  text-align: right;
  flex-shrink: 0;
}
.cat-progress {
  flex: 1;
  height: 8px;
  background: var(--bg);
  border-radius: 4px;
  overflow: hidden;
}
.cat-fill {
  height: 100%;
  background: var(--accent);
  border-radius: 4px;
  transition: width 0.5s ease;
}
.cat-num {
  font-size: 12px;
  color: var(--text-secondary);
  width: 20px;
}
.quick-actions {
  display: flex;
  gap: 16px;
  margin-bottom: 30px;
}
.action-card {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 18px 24px;
  text-decoration: none;
  color: var(--text-primary);
  font-weight: 500;
  transition: var(--transition);
}
.action-card:hover {
  border-color: var(--accent);
  color: var(--accent);
}
.action-icon {
  font-size: 24px;
}
.recent-comments h3 {
  font-size: 18px;
  font-weight: 600;
  margin-bottom: 12px;
}
.recent-comment-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 0;
  border-bottom: 1px solid #f0f0f0;
}
.rc-avatar {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background: var(--bg);
}
.rc-body {
  flex: 1;
  min-width: 0;
}
.rc-user {
  font-size: 13px;
  font-weight: 600;
  color: var(--text-primary);
  margin-right: 6px;
}
.rc-content {
  font-size: 13px;
  color: var(--text-secondary);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.rc-time {
  font-size: 12px;
  color: var(--text-light);
  flex-shrink: 0;
}

@media (max-width: 1024px) {
  .stat-cards { grid-template-columns: repeat(2, 1fr); }
  .analysis-grid { grid-template-columns: 1fr; }
}
@media (max-width: 768px) {
  .sidebar { width: 60px; }
  .sidebar .logo-link span,
  .sidebar .nav-item span,
  .sidebar-footer .user-info span { display: none; }
  .backend-main { margin-left: 60px; }
  .stat-cards { grid-template-columns: 1fr; }
}
</style>
