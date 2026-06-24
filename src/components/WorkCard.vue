<template>
  <div class="work-card" @click="goDetail">
    <div class="card-cover">
      <img :src="work.coverImage" :alt="work.title" loading="lazy" />
      <div class="card-overlay">
        <span class="overlay-item">👁 {{ formatNumber(work.views) }}</span>
        <span class="overlay-item">❤ {{ work.likes }}</span>
      </div>
    </div>
    <div class="card-info">
      <h3 class="card-title">{{ work.title }}</h3>
      <div class="card-meta">
        <img :src="work.authorAvatar" class="author-avatar" />
        <span class="author-name">{{ work.authorName }}</span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { formatNumber } from '../utils/date'

const props = defineProps({
  work: { type: Object, required: true }
})

const router = useRouter()

function goDetail() {
  router.push('/work/' + props.work.id)
}
</script>

<style scoped>
.work-card {
  background: #fff;
  border-radius: var(--radius-lg);
  overflow: hidden;
  box-shadow: var(--shadow);
  cursor: pointer;
  transition: var(--transition);
  break-inside: avoid;
  margin-bottom: 20px;
}
.work-card:hover {
  box-shadow: var(--shadow-hover);
  transform: translateY(-4px);
}
.card-cover {
  position: relative;
  overflow: hidden;
}
.card-cover img {
  width: 100%;
  display: block;
  object-fit: cover;
  transition: transform 0.5s ease;
}
.work-card:hover .card-cover img {
  transform: scale(1.05);
}
.card-overlay {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 8px 12px;
  background: linear-gradient(transparent, rgba(0,0,0,0.6));
  display: flex;
  gap: 16px;
  opacity: 0;
  transition: var(--transition);
}
.work-card:hover .card-overlay {
  opacity: 1;
}
.overlay-item {
  color: #fff;
  font-size: 13px;
}
.card-info {
  padding: 12px 14px;
}
.card-title {
  font-size: 15px;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 8px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.card-meta {
  display: flex;
  align-items: center;
  gap: 8px;
}
.author-avatar {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  object-fit: cover;
  background: var(--bg);
}
.author-name {
  font-size: 13px;
  color: var(--text-secondary);
}
</style>
