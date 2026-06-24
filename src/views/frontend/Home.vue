<template>
  <div class="home-page">
    <!-- 分类入口 -->
    <section class="section categories-section">
      <h2 class="section-title">探索分类</h2>
      <CategoryNav :categories="categories" :activeId="0" @select="goCategory" />
    </section>

    <!-- 排序选项 -->
    <section class="section works-section">
      <div class="section-header">
        <h2 class="section-title">精选作品</h2>
        <div class="sort-options">
          <button
            v-for="opt in sortOptions"
            :key="opt.value"
            :class="['sort-btn', { active: currentSort === opt.value }]"
            @click="currentSort = opt.value"
          >{{ opt.label }}</button>
        </div>
      </div>
      <WorkList :works="sortedWorks" :hasMore="hasMore" @loadMore="loadMore" />
    </section>

    <!-- 热门标签 -->
    <section class="section tags-section">
      <h2 class="section-title">热门标签</h2>
      <TagCloud :tags="allTags" :showCount="true" />
    </section>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useWorkStore } from '../../stores/workStore'
import { useCategoryStore } from '../../stores/categoryStore'
import CategoryNav from '../../components/CategoryNav.vue'
import WorkList from '../../components/WorkList.vue'
import TagCloud from '../../components/TagCloud.vue'

const router = useRouter()
const workStore = useWorkStore()
const categoryStore = useCategoryStore()

const categories = ref([])
const allTags = ref([])
const currentSort = ref('latest')
const pageSize = 12
const currentPage = ref(1)

const sortOptions = [
  { label: '最新', value: 'latest' },
  { label: '最热', value: 'hot' },
  { label: '推荐', value: 'recommend' }
]

const sortedWorks = computed(() => {
  let works = [...workStore.publishedWorks]
  if (currentSort.value === 'hot') {
    works.sort((a, b) => b.likes - a.likes)
  } else if (currentSort.value === 'recommend') {
    works.sort((a, b) => (b.views + b.likes * 5) - (a.views + a.likes * 5))
  }
  return works.slice(0, currentPage.value * pageSize)
})

const hasMore = computed(() => {
  return workStore.publishedWorks.length > currentPage.value * pageSize
})

function loadMore() {
  currentPage.value++
}

function goCategory(id) {
  router.push('/category/' + id)
}

onMounted(() => {
  workStore.fetchWorks()
  categoryStore.fetchCategories()
  categories.value = categoryStore.categories
  allTags.value = workStore.allTags
})
</script>

<style scoped>
.home-page {
  padding-bottom: 40px;
}
.section {
  margin-bottom: 36px;
}
.section-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 20px;
}
.section-title {
  font-size: 22px;
  font-weight: 700;
  color: var(--primary);
  margin-bottom: 16px;
}
.section-header .section-title {
  margin-bottom: 0;
}
.sort-options {
  display: flex;
  gap: 4px;
  background: var(--bg);
  border-radius: 20px;
  padding: 3px;
}
.sort-btn {
  padding: 6px 16px;
  border-radius: 16px;
  font-size: 13px;
  border: none;
  background: transparent;
  color: var(--text-secondary);
  cursor: pointer;
  transition: var(--transition);
}
.sort-btn.active {
  background: #fff;
  color: var(--accent);
  box-shadow: 0 1px 4px rgba(0,0,0,0.08);
}
</style>
