<template>
  <div class="tag-page">
    <div class="page-header">
      <h1>#{{ tagName }}</h1>
    </div>
    <WorkList :works="works" />
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useWorkStore } from '../../stores/workStore'
import WorkList from '../../components/WorkList.vue'

const route = useRoute()
const workStore = useWorkStore()

const tagName = computed(() => route.params.name)
const works = computed(() => workStore.worksByTag(tagName.value))

onMounted(() => workStore.fetchWorks())
watch(() => route.params.name, () => workStore.fetchWorks())
</script>

<style scoped>
.page-header h1 {
  font-size: 28px;
  font-weight: 700;
  color: var(--accent);
  margin-bottom: 20px;
}
</style>
