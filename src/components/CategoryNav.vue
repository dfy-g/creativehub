<template>
  <div class="category-nav">
    <div
      v-for="cat in categories"
      :key="cat.id"
      class="cat-item"
      :class="{ active: activeId === cat.id }"
      @click="$emit('select', cat.id)"
    >
      <span class="cat-icon">{{ cat.icon }}</span>
      <span class="cat-name">{{ cat.name }}</span>
      <span class="cat-count">{{ cat.worksCount }}</span>
    </div>
  </div>
</template>

<script setup>
defineProps({
  categories: { type: Array, default: () => [] },
  activeId: { type: Number, default: 0 }
})

defineEmits(['select'])
</script>

<style scoped>
.category-nav {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
}
.cat-item {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 10px 18px;
  background: #fff;
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow);
  cursor: pointer;
  transition: var(--transition);
  border: 2px solid transparent;
}
.cat-item:hover {
  border-color: var(--accent);
  transform: translateY(-2px);
}
.cat-item.active {
  background: var(--accent);
  color: #fff;
  border-color: var(--accent);
}
.cat-icon {
  font-size: 20px;
}
.cat-name {
  font-size: 14px;
  font-weight: 500;
}
.cat-count {
  font-size: 12px;
  opacity: 0.7;
  background: rgba(0,0,0,0.08);
  padding: 1px 8px;
  border-radius: 10px;
}
.cat-item.active .cat-count {
  background: rgba(255,255,255,0.2);
}
</style>
