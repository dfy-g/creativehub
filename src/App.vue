<template>
  <div id="app-root">
    <Header v-if="showHeader" />
    <main :class="['main-content', { 'no-header': !showHeader, 'backend-layout': isBackend }]">
      <router-view />
    </main>
    <Footer v-if="showFooter" />
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import Header from './components/Header.vue'
import Footer from './components/Footer.vue'

const route = useRoute()

const showHeader = computed(() => {
  return !['/login'].includes(route.path)
})

const showFooter = computed(() => {
  return !['/login'].includes(route.path)
})

const isBackend = computed(() => {
  return route.path.startsWith('/dashboard') ||
    route.path.startsWith('/manage') ||
    route.path.startsWith('/upload') ||
    route.path.startsWith('/edit') ||
    route.path.startsWith('/drafts') ||
    route.path.startsWith('/settings')
})
</script>

<style scoped>
#app-root {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}
.main-content {
  flex: 1;
  max-width: 1200px;
  width: 100%;
  margin: 0 auto;
  padding: 20px;
  margin-top: 64px;
}
.main-content.backend-layout {
  max-width: 100%;
  margin-top: 0;
  padding: 0;
}
.main-content.no-header {
  margin-top: 0;
}
</style>
