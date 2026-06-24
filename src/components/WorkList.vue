<template>
  <div class="work-list">
    <div v-if="works.length === 0" class="empty-state">
      <div class="icon">📭</div>
      <p>暂无作品</p>
    </div>
    <div v-else class="waterfall-grid">
      <WorkCard v-for="work in works" :key="work.id" :work="work" />
    </div>
    <div v-if="hasMore" class="load-more">
      <button class="btn btn-outline" @click="$emit('loadMore')">加载更多</button>
    </div>
  </div>
</template>

<script setup>
import WorkCard from './WorkCard.vue'

defineProps({
  works: { type: Array, default: () => [] },
  hasMore: { type: Boolean, default: false }
})

defineEmits(['loadMore'])
</script>

<style scoped>
.waterfall-grid {
  column-count: 4;
  column-gap: 20px;
}
.waterfall-grid > * {
  break-inside: avoid;
}
.load-more {
  text-align: center;
  padding: 30px 0;
}
@media (max-width: 1199px) {
  .waterfall-grid { column-count: 3; }
}
@media (max-width: 768px) {
  .waterfall-grid { column-count: 2; }
}
@media (max-width: 480px) {
  .waterfall-grid { column-count: 1; }
}
</style>
