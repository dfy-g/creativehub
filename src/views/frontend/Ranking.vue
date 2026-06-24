<template>
  <div class="ranking-page">
    <h1 class="page-title">🏆 排行榜</h1>

    <div class="ranking-tabs">
      <button :class="['tab-btn', { active: tab === 'works' }]" @click="tab = 'works'">热门作品</button>
      <button :class="['tab-btn', { active: tab === 'creators' }]" @click="tab = 'creators'">人气创作者</button>
    </div>

    <!-- 热门作品排行 -->
    <div v-if="tab === 'works'" class="ranking-list">
      <div v-for="(work, idx) in hotWorks" :key="work.id" class="rank-item" @click="goWork(work.id)">
        <span class="rank-num" :class="'rank-' + (idx + 1)">{{ idx + 1 }}</span>
        <img :src="work.coverImage" class="rank-cover" />
        <div class="rank-info">
          <h3>{{ work.title }}</h3>
          <p class="rank-author">{{ work.authorName }}</p>
        </div>
        <div class="rank-stats">
          <span>❤ {{ work.likes }}</span>
          <span>👁 {{ work.views }}</span>
        </div>
      </div>
    </div>

    <!-- 人气创作者排行 -->
    <div v-if="tab === 'creators'" class="ranking-list">
      <div v-for="(u, idx) in hotCreators" :key="u.id" class="rank-item" @click="goUser(u.id)">
        <span class="rank-num" :class="'rank-' + (idx + 1)">{{ idx + 1 }}</span>
        <img :src="u.avatar" class="rank-avatar" />
        <div class="rank-info">
          <h3>{{ u.username }}</h3>
          <p>{{ u.worksCount }} 个作品 · {{ u.followersCount }} 粉丝</p>
        </div>
        <div class="rank-stats">
          <span>❤ {{ u.likesCount || 0 }} 获赞</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useWorkStore } from '../../stores/workStore'
import { useUserStore } from '../../stores/userStore'

const router = useRouter()
const workStore = useWorkStore()
const userStore = useUserStore()
const tab = ref('works')

const hotWorks = computed(() => {
  return [...workStore.hotWorks].slice(0, 20)
})

const hotCreators = computed(() => {
  userStore.loadUsers()
  return [...userStore.users].sort((a, b) => b.followersCount - a.followersCount).slice(0, 20)
})

function goWork(id) { router.push('/work/' + id) }
function goUser(id) { router.push('/user/' + id) }

onMounted(() => {
  workStore.fetchWorks()
  userStore.loadUsers()
})
</script>

<style scoped>
.page-title {
  font-size: 28px;
  font-weight: 700;
  margin-bottom: 20px;
  color: var(--primary);
}
.ranking-tabs {
  display: flex;
  gap: 8px;
  margin-bottom: 24px;
}
.tab-btn {
  padding: 8px 20px;
  border-radius: 20px;
  border: 1px solid var(--border);
  background: #fff;
  font-size: 14px;
  cursor: pointer;
  transition: var(--transition);
}
.tab-btn.active {
  background: var(--accent);
  color: #fff;
  border-color: var(--accent);
}
.ranking-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.rank-item {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 14px 18px;
  background: #fff;
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow);
  cursor: pointer;
  transition: var(--transition);
}
.rank-item:hover {
  box-shadow: var(--shadow-hover);
  transform: translateX(4px);
}
.rank-num {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 14px;
  background: var(--bg);
  color: var(--text-secondary);
  flex-shrink: 0;
}
.rank-1 { background: #FFD700; color: #fff; }
.rank-2 { background: #C0C0C0; color: #fff; }
.rank-3 { background: #CD7F32; color: #fff; }
.rank-cover {
  width: 64px;
  height: 44px;
  object-fit: cover;
  border-radius: 6px;
}
.rank-avatar {
  width: 44px;
  height: 44px;
  border-radius: 50%;
  object-fit: cover;
}
.rank-info {
  flex: 1;
}
.rank-info h3 {
  font-size: 15px;
  font-weight: 600;
  color: var(--text-primary);
}
.rank-info p {
  font-size: 13px;
  color: var(--text-secondary);
}
.rank-stats {
  display: flex;
  gap: 14px;
  font-size: 13px;
  color: var(--text-secondary);
}
</style>
