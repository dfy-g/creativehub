<template>
  <div class="tag-cloud">
    <router-link
      v-for="tag in tags"
      :key="tag.name"
      :to="'/tag/' + tag.name"
      class="tag-item"
      :style="{ fontSize: getTagSize(tag.count) + 'px' }"
    >
      #{{ tag.name }}
      <span class="tag-count" v-if="showCount">{{ tag.count }}</span>
    </router-link>
  </div>
</template>

<script setup>
defineProps({
  tags: { type: Array, default: () => [] },
  showCount: { type: Boolean, default: false }
})

function getTagSize(count) {
  const min = 12
  const max = 22
  const maxCount = 10
  return min + Math.min(count, maxCount) / maxCount * (max - min)
}
</script>

<style scoped>
.tag-cloud {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  align-items: center;
}
.tag-item {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 4px 12px;
  background: #fff;
  border-radius: 20px;
  color: var(--accent);
  text-decoration: none;
  transition: var(--transition);
  box-shadow: 0 1px 4px rgba(0,0,0,0.06);
}
.tag-item:hover {
  background: var(--accent);
  color: #fff;
  transform: scale(1.05);
}
.tag-count {
  font-size: 11px;
  opacity: 0.6;
}
</style>
