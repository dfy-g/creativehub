<template>
  <div class="work-detail" v-if="work">
    <!-- 图片轮播 -->
    <div class="detail-gallery">
      <div class="main-image">
        <img :src="currentImage" :alt="work.title" @click="fullscreen = true" />
      </div>
      <div class="thumb-list" v-if="work.images.length > 1">
        <img
          v-for="(img, idx) in work.images"
          :key="idx"
          :src="img"
          :class="['thumb-item', { active: currentIdx === idx }]"
          @click="currentIdx = idx"
        />
      </div>
    </div>

    <!-- 作品信息 -->
    <div class="detail-info">
      <div class="detail-main">
        <h1 class="detail-title">{{ work.title }}</h1>
        <p class="detail-desc">{{ work.description }}</p>
        <div class="detail-tags">
          <router-link :to="'/category/' + work.categoryId" class="tag">{{ work.categoryName }}</router-link>
          <router-link v-for="t in work.tags" :key="t" :to="'/tag/' + t" class="tag">#{{ t }}</router-link>
        </div>
        <div class="detail-tools" v-if="work.toolsUsed?.length">
          <span class="tools-label">使用工具：</span>
          <span v-for="tool in work.toolsUsed" :key="tool" class="tool-tag">{{ tool }}</span>
        </div>
        <div class="detail-meta">
          <span>📅 {{ formatDate(work.publishTime) }}</span>
          <span>👁 {{ work.views }} 浏览</span>
        </div>

        <!-- 互动按钮 -->
        <div class="action-bar">
          <button :class="['action-btn', { active: isLiked }]" @click="handleLike">
            {{ isLiked ? '❤️' : '🤍' }} {{ work.likes }}
          </button>
          <button :class="['action-btn', { active: isCollected }]" @click="handleCollect">
            {{ isCollected ? '⭐' : '☆' }} {{ work.collects }}
          </button>
          <span class="action-btn">💬 {{ work.comments }}</span>
        </div>

        <!-- 评论 -->
        <div class="comments-section">
          <h3>评论 ({{ comments.length }})</h3>
          <CommentList :comments="comments" :workId="work.id" @commented="refreshComments" />
        </div>
      </div>

      <!-- 作者卡片 -->
      <div class="detail-sidebar">
        <div class="author-card card">
          <img :src="work.authorAvatar" class="author-avatar-lg" />
          <h4 class="author-name">{{ work.authorName }}</h4>
          <p class="author-bio">{{ author?.bio || '' }}</p>
          <div class="author-stats">
            <div><strong>{{ author?.worksCount || 0 }}</strong><span>作品</span></div>
            <div><strong>{{ author?.followersCount || 0 }}</strong><span>粉丝</span></div>
          </div>
          <button
            v-if="userStore.isLoggedIn && work.authorId !== userStore.currentUserId"
            class="btn btn-sm"
            :class="isFollowed ? 'btn-outline' : 'btn-primary'"
            @click="handleFollow"
            style="width:100%"
          >{{ isFollowed ? '已关注' : '+ 关注' }}</button>
          <router-link :to="'/user/' + work.authorId" class="btn btn-sm btn-outline" style="width:100%;text-align:center;margin-top:6px">查看主页</router-link>
        </div>

        <!-- 同作者作品 -->
        <div class="related-section" v-if="sameAuthorWorks.length">
          <h4>TA 的其他作品</h4>
          <div class="related-list">
            <div v-for="w in sameAuthorWorks" :key="w.id" class="related-item" @click="goWork(w.id)">
              <img :src="w.coverImage" />
              <span>{{ w.title }}</span>
            </div>
          </div>
        </div>

        <!-- 同分类推荐 -->
        <div class="related-section" v-if="sameCategoryWorks.length">
          <h4>同类推荐</h4>
          <div class="related-list">
            <div v-for="w in sameCategoryWorks" :key="w.id" class="related-item" @click="goWork(w.id)">
              <img :src="w.coverImage" />
              <span>{{ w.title }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 全屏查看 -->
    <div v-if="fullscreen" class="fullscreen-overlay" @click="fullscreen = false">
      <img :src="currentImage" @click.stop />
    </div>
  </div>
  <div v-else class="empty-state">
    <div class="icon">🔍</div>
    <p>作品不存在或已删除</p>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useWorkStore } from '../../stores/workStore'
import { useUserStore } from '../../stores/userStore'
import { useInteractionStore } from '../../stores/interactionStore'
import { formatDate } from '../../utils/date'
import CommentList from '../../components/CommentList.vue'

const route = useRoute()
const router = useRouter()
const workStore = useWorkStore()
const userStore = useUserStore()
const interactionStore = useInteractionStore()

const work = ref(null)
const author = ref(null)
const comments = ref([])
const currentIdx = ref(0)
const fullscreen = ref(false)
const isLiked = ref(false)
const isCollected = ref(false)
const isFollowed = ref(false)

const currentImage = computed(() => work.value?.images[currentIdx.value] || '')

const sameAuthorWorks = computed(() => {
  if (!work.value) return []
  return workStore.worksByAuthor(work.value.authorId).filter(w => w.id !== work.value.id).slice(0, 4)
})

const sameCategoryWorks = computed(() => {
  if (!work.value) return []
  return workStore.worksByCategory(work.value.categoryId).filter(w => w.id !== work.value.id).slice(0, 4)
})

function loadData() {
  const id = route.params.id
  workStore.fetchWorks()
  work.value = workStore.getWorkDetail(id)
  if (work.value) {
    interactionStore.loadData()
    comments.value = interactionStore.commentsByWork(id)
    if (userStore.isLoggedIn) {
      isLiked.value = interactionStore.hasLiked(userStore.currentUserId, id)
      isCollected.value = interactionStore.hasCollected(userStore.currentUserId, id)
      isFollowed.value = interactionStore.hasFollowed(userStore.currentUserId, work.value.authorId)
    }
    userStore.loadUsers()
    author.value = userStore.getUserById(work.value.authorId)
  }
}

function refreshComments() {
  interactionStore.loadData()
  comments.value = interactionStore.commentsByWork(route.params.id)
  if (work.value) {
    workStore.loadWorks()
    const updated = workStore.getWorkById(route.params.id)
    if (updated) work.value.comments = updated.comments
  }
}

function handleLike() {
  if (!userStore.isLoggedIn) { router.push('/login'); return }
  interactionStore.toggleLike(userStore.currentUserId, route.params.id, workStore)
  isLiked.value = !isLiked.value
  workStore.loadWorks()
  const updated = workStore.getWorkById(route.params.id)
  if (updated) work.value.likes = updated.likes
}

function handleCollect() {
  if (!userStore.isLoggedIn) { router.push('/login'); return }
  interactionStore.toggleCollect(userStore.currentUserId, route.params.id, workStore)
  isCollected.value = !isCollected.value
  workStore.loadWorks()
  const updated = workStore.getWorkById(route.params.id)
  if (updated) work.value.collects = updated.collects
}

function handleFollow() {
  if (!userStore.isLoggedIn) { router.push('/login'); return }
  interactionStore.toggleFollow(userStore.currentUserId, work.value.authorId, userStore)
  isFollowed.value = !isFollowed.value
  userStore.loadUsers()
  author.value = userStore.getUserById(work.value.authorId)
}

function goWork(id) {
  router.push('/work/' + id)
  currentIdx.value = 0
}

onMounted(loadData)
watch(() => route.params.id, loadData)
</script>

<style scoped>
.work-detail {
  max-width: 1100px;
  margin: 0 auto;
}
.detail-gallery {
  margin-bottom: 30px;
}
.main-image {
  border-radius: var(--radius-lg);
  overflow: hidden;
  background: #f5f5f5;
  cursor: zoom-in;
}
.main-image img {
  width: 100%;
  max-height: 600px;
  object-fit: contain;
  display: block;
  margin: 0 auto;
}
.thumb-list {
  display: flex;
  gap: 8px;
  margin-top: 12px;
  overflow-x: auto;
  padding-bottom: 4px;
}
.thumb-item {
  width: 72px;
  height: 52px;
  object-fit: cover;
  border-radius: 6px;
  cursor: pointer;
  border: 2px solid transparent;
  opacity: 0.7;
  transition: var(--transition);
}
.thumb-item.active,
.thumb-item:hover {
  border-color: var(--accent);
  opacity: 1;
}
.detail-info {
  display: flex;
  gap: 30px;
}
.detail-main {
  flex: 1;
  min-width: 0;
}
.detail-sidebar {
  width: 280px;
  flex-shrink: 0;
}
.detail-title {
  font-size: 26px;
  font-weight: 700;
  color: var(--primary);
  margin-bottom: 16px;
  line-height: 1.3;
}
.detail-desc {
  font-size: 15px;
  line-height: 1.8;
  color: var(--text-primary);
  white-space: pre-wrap;
  margin-bottom: 16px;
}
.detail-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: 12px;
}
.detail-tools {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: 12px;
}
.tools-label {
  font-size: 13px;
  color: var(--text-secondary);
}
.tool-tag {
  padding: 2px 10px;
  background: #f0f0f0;
  border-radius: 4px;
  font-size: 12px;
  color: var(--text-secondary);
}
.detail-meta {
  display: flex;
  gap: 20px;
  font-size: 13px;
  color: var(--text-secondary);
  margin-bottom: 20px;
}
.action-bar {
  display: flex;
  gap: 12px;
  padding: 16px 0;
  border-top: 1px solid #f0f0f0;
  border-bottom: 1px solid #f0f0f0;
}
.action-btn {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 8px 16px;
  border-radius: 20px;
  font-size: 14px;
  background: #f5f5f5;
  color: var(--text-secondary);
  border: none;
  cursor: pointer;
  transition: var(--transition);
}
.action-btn:hover {
  background: #eee;
}
.action-btn.active {
  color: var(--danger);
  font-weight: 600;
}
.author-card {
  padding: 24px;
  text-align: center;
}
.author-avatar-lg {
  width: 72px;
  height: 72px;
  border-radius: 50%;
  object-fit: cover;
  margin: 0 auto 12px;
  background: var(--bg);
}
.author-name {
  font-size: 16px;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 6px;
}
.author-bio {
  font-size: 13px;
  color: var(--text-secondary);
  margin-bottom: 14px;
}
.author-stats {
  display: flex;
  justify-content: center;
  gap: 30px;
  margin-bottom: 16px;
}
.author-stats div {
  text-align: center;
}
.author-stats strong {
  display: block;
  font-size: 18px;
  color: var(--text-primary);
}
.author-stats span {
  font-size: 12px;
  color: var(--text-secondary);
}
.related-section {
  margin-top: 20px;
}
.related-section h4 {
  font-size: 15px;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 10px;
}
.related-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.related-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px;
  background: #fff;
  border-radius: var(--radius);
  cursor: pointer;
  transition: var(--transition);
}
.related-item:hover {
  background: var(--bg);
}
.related-item img {
  width: 56px;
  height: 40px;
  object-fit: cover;
  border-radius: 4px;
}
.related-item span {
  font-size: 13px;
  color: var(--text-primary);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.comments-section {
  margin-top: 30px;
}
.comments-section h3 {
  font-size: 18px;
  font-weight: 600;
  margin-bottom: 12px;
}
.fullscreen-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0,0,0,0.9);
  z-index: 9999;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: zoom-out;
}
.fullscreen-overlay img {
  max-width: 90vw;
  max-height: 90vh;
  object-fit: contain;
}

@media (max-width: 768px) {
  .detail-info {
    flex-direction: column;
  }
  .detail-sidebar {
    width: 100%;
  }
}
</style>
