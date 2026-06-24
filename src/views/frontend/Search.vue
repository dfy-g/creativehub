<template>
  <div class="search-page">
    <div class="search-header">
      <h1>搜索 "{{ keyword }}"</h1>
    </div>

    <div class="search-tabs">
      <button :class="['tab-btn', { active: tab === 'works' }]" @click="tab = 'works'">作品 ({{ workResults.length }})</button>
      <button :class="['tab-btn', { active: tab === 'users' }]" @click="tab = 'users'">用户 ({{ userResults.length }})</button>
    </div>

    <div v-if="tab === 'works'">
      <WorkList v-if="workResults.length" :works="workResults" />
      <div v-else class="empty-state">
        <div class="icon">🔍</div>
        <p>未找到相关作品</p>
      </div>
    </div>

    <div v-if="tab === 'users'" class="user-results">
      <UserCard v-for="u in userResults" :key="u.id" :user="u" />
      <div v-if="!userResults.length" class="empty-state">
        <div class="icon">🔍</div>
        <p>未找到相关用户</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useWorkStore } from '../../stores/workStore'
import { useUserStore } from '../../stores/userStore'
import WorkList from '../../components/WorkList.vue'
import UserCard from '../../components/UserCard.vue'

const route = useRoute()
const workStore = useWorkStore()
const userStore = useUserStore()

const tab = ref('works')
const keyword = computed(() => route.query.q || '')

const workResults = computed(() => workStore.searchWorks(keyword.value))
const userResults = computed(() => userStore.searchUsers(keyword.value))

onMounted(() => {
  workStore.fetchWorks()
  userStore.loadUsers()
})
watch(() => route.query.q, () => {
  workStore.fetchWorks()
  userStore.loadUsers()
})
</script>

<style scoped>
.search-header h1 {
  font-size: 24px;
  font-weight: 700;
  margin-bottom: 20px;
  color: var(--primary);
}
.search-tabs {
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
.user-results {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 12px;
}
</style>
