<template>
  <div class="category-page">
    <div class="page-header">
      <h1>{{ category?.icon }} {{ category?.name || '分类' }}</h1>
      <p>{{ category?.description }}</p>
    </div>
    <div class="sort-bar">
      <button :class="['sort-btn', { active: sort === 'latest' }]" @click="sort = 'latest'">最新</button>
      <button :class="['sort-btn', { active: sort === 'hot' }]" @click="sort = 'hot'">最热</button>
    </div>
    <WorkList :works="sortedWorks" />
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useWorkStore } from '../../stores/workStore'
import { useCategoryStore } from '../../stores/categoryStore'
import WorkList from '../../components/WorkList.vue'

const route = useRoute()
const workStore = useWorkStore()
const categoryStore = useCategoryStore()
const sort = ref('latest')
const category = ref(null)

const sortedWorks = computed(() => {
  let works = [...workStore.worksByCategory(route.params.id)]
  if (sort.value === 'hot') works.sort((a, b) => b.likes - a.likes)
  return works
})

function loadData() {
  workStore.fetchWorks()
  categoryStore.fetchCategories()
  category.value = categoryStore.getCategoryById(route.params.id)
}

onMounted(loadData)
watch(() => route.params.id, loadData)
</script>

<style scoped>
.page-header {
  margin-bottom: 24px;
}
.page-header h1 {
  font-size: 28px;
  font-weight: 700;
  color: var(--primary);
  margin-bottom: 6px;
}
.page-header p {
  color: var(--text-secondary);
  font-size: 15px;
}
.sort-bar {
  display: flex;
  gap: 8px;
  margin-bottom: 20px;
}
.sort-btn {
  padding: 6px 16px;
  border-radius: 16px;
  border: 1px solid var(--border);
  background: #fff;
  font-size: 13px;
  cursor: pointer;
  transition: var(--transition);
}
.sort-btn.active {
  background: var(--accent);
  color: #fff;
  border-color: var(--accent);
}
</style>
