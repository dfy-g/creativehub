<template>
  <div class="profile-page" v-if="user">
    <div class="profile-header card">
      <div class="profile-banner"></div>
      <div class="profile-main">
        <img :src="user.avatar" class="profile-avatar" />
        <div class="profile-info">
          <h1>{{ user.username }}</h1>
          <p class="profile-bio">{{ user.bio || '这个人很懒，什么都没写~' }}</p>
          <div class="profile-skills" v-if="user.skills?.length">
            <span v-for="s in user.skills" :key="s" class="tag">{{ s }}</span>
          </div>
          <a v-if="user.website" :href="user.website" target="_blank" class="profile-website">🌐 {{ user.website }}</a>
        </div>
        <div class="profile-actions" v-if="isOther">
          <button
            class="btn"
            :class="isFollowed ? 'btn-outline' : 'btn-primary'"
            @click="handleFollow"
          >{{ isFollowed ? '已关注' : '+ 关注' }}</button>
        </div>
        <div class="profile-actions" v-else-if="isSelf">
          <router-link to="/settings" class="btn btn-outline">编辑资料</router-link>
          <router-link to="/dashboard" class="btn btn-primary">创作者中心</router-link>
        </div>
      </div>
      <div class="profile-stats">
        <div class="stat-item"><strong>{{ user.worksCount }}</strong><span>作品</span></div>
        <div class="stat-item"><strong>{{ user.viewsCount || 0 }}</strong><span>浏览</span></div>
        <div class="stat-item"><strong>{{ user.likesCount || 0 }}</strong><span>获赞</span></div>
        <div class="stat-item"><strong>{{ user.followersCount }}</strong><span>粉丝</span></div>
        <div class="stat-item"><strong>{{ user.followingCount }}</strong><span>关注</span></div>
      </div>
    </div>

    <div class="profile-works">
      <h2>作品集 ({{ works.length }})</h2>
      <WorkList v-if="works.length" :works="works" />
      <div v-else class="empty-state">
        <div class="icon">🎨</div>
        <p>还没有发布作品</p>
      </div>
    </div>
  </div>
  <div v-else class="empty-state">
    <div class="icon">🔍</div>
    <p>用户不存在</p>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useWorkStore } from '../../stores/workStore'
import { useUserStore } from '../../stores/userStore'
import { useInteractionStore } from '../../stores/interactionStore'
import WorkList from '../../components/WorkList.vue'

const route = useRoute()
const workStore = useWorkStore()
const userStore = useUserStore()
const interactionStore = useInteractionStore()

const user = ref(null)
const isFollowed = ref(false)

const works = computed(() => workStore.worksByAuthor(route.params.id))
const isSelf = computed(() => userStore.isLoggedIn && userStore.currentUserId === Number(route.params.id))
const isOther = computed(() => userStore.isLoggedIn && userStore.currentUserId !== Number(route.params.id))

function loadData() {
  workStore.fetchWorks()
  userStore.loadUsers()
  user.value = userStore.getUserById(route.params.id)
  if (user.value && userStore.isLoggedIn) {
    interactionStore.loadData()
    isFollowed.value = interactionStore.hasFollowed(userStore.currentUserId, route.params.id)
  }
}

function handleFollow() {
  if (!user.value) return
  interactionStore.toggleFollow(userStore.currentUserId, user.value.id, userStore)
  isFollowed.value = !isFollowed.value
  userStore.loadUsers()
  user.value = userStore.getUserById(route.params.id)
}

onMounted(loadData)
watch(() => route.params.id, loadData)
</script>

<style scoped>
.profile-banner {
  height: 140px;
  background: linear-gradient(135deg, var(--accent), var(--primary));
}
.profile-main {
  display: flex;
  align-items: flex-start;
  gap: 20px;
  padding: 0 30px 20px;
  margin-top: -40px;
}
.profile-avatar {
  width: 100px;
  height: 100px;
  border-radius: 50%;
  border: 4px solid #fff;
  object-fit: cover;
  background: var(--bg);
  flex-shrink: 0;
}
.profile-info {
  flex: 1;
  padding-top: 44px;
}
.profile-info h1 {
  font-size: 24px;
  font-weight: 700;
  color: var(--text-primary);
}
.profile-bio {
  color: var(--text-secondary);
  font-size: 14px;
  margin: 6px 0;
}
.profile-skills {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
  margin-bottom: 6px;
}
.profile-website {
  font-size: 13px;
}
.profile-actions {
  padding-top: 50px;
  display: flex;
  gap: 8px;
}
.profile-stats {
  display: flex;
  justify-content: center;
  gap: 40px;
  padding: 20px;
  border-top: 1px solid #f0f0f0;
}
.stat-item {
  text-align: center;
}
.stat-item strong {
  display: block;
  font-size: 20px;
  color: var(--text-primary);
}
.stat-item span {
  font-size: 13px;
  color: var(--text-secondary);
}
.profile-works {
  margin-top: 30px;
}
.profile-works h2 {
  font-size: 20px;
  font-weight: 700;
  margin-bottom: 16px;
  color: var(--text-primary);
}

@media (max-width: 768px) {
  .profile-main {
    flex-direction: column;
    align-items: center;
    text-align: center;
  }
  .profile-actions {
    padding-top: 10px;
    justify-content: center;
  }
  .profile-stats {
    gap: 20px;
  }
}
</style>
