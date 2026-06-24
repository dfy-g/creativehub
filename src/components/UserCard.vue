<template>
  <div class="user-card" @click="goProfile">
    <img :src="user.avatar" class="uc-avatar" />
    <div class="uc-info">
      <h4 class="uc-name">{{ user.username }}</h4>
      <p class="uc-bio">{{ user.bio || '这个人很懒，什么都没写' }}</p>
      <div class="uc-stats">
        <span>作品 {{ user.worksCount }}</span>
        <span>粉丝 {{ user.followersCount }}</span>
      </div>
    </div>
    <button
      v-if="showFollow && userStore.isLoggedIn && user.id !== userStore.currentUserId"
      class="btn btn-sm"
      :class="isFollowed ? 'btn-outline' : 'btn-primary'"
      @click.stop="handleFollow"
    >
      {{ isFollowed ? '已关注' : '+ 关注' }}
    </button>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '../stores/userStore'
import { useInteractionStore } from '../stores/interactionStore'

const props = defineProps({
  user: { type: Object, required: true },
  showFollow: { type: Boolean, default: true }
})

const router = useRouter()
const userStore = useUserStore()
const interactionStore = useInteractionStore()
const isFollowed = ref(false)

onMounted(() => {
  if (userStore.isLoggedIn) {
    interactionStore.loadData()
    isFollowed.value = interactionStore.hasFollowed(userStore.currentUserId, props.user.id)
  }
})

function goProfile() {
  router.push('/user/' + props.user.id)
}

function handleFollow() {
  if (!userStore.isLoggedIn) {
    router.push('/login')
    return
  }
  interactionStore.toggleFollow(userStore.currentUserId, props.user.id, userStore)
  isFollowed.value = !isFollowed.value
}
</script>

<style scoped>
.user-card {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px;
  background: #fff;
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow);
  cursor: pointer;
  transition: var(--transition);
}
.user-card:hover {
  box-shadow: var(--shadow-hover);
}
.uc-avatar {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  object-fit: cover;
  background: var(--bg);
  flex-shrink: 0;
}
.uc-info {
  flex: 1;
  min-width: 0;
}
.uc-name {
  font-size: 15px;
  font-weight: 600;
  color: var(--text-primary);
}
.uc-bio {
  font-size: 13px;
  color: var(--text-secondary);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  margin: 2px 0;
}
.uc-stats {
  display: flex;
  gap: 12px;
  font-size: 12px;
  color: var(--text-secondary);
}
</style>
