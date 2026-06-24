<template>
  <div class="backend-layout">
    <aside class="sidebar">
      <div class="sidebar-header"><router-link to="/" class="logo-link"><span class="logo-icon">◆</span><span>CreativeHub</span></router-link></div>
      <nav class="sidebar-nav">
        <router-link to="/dashboard" class="nav-item">📊 仪表盘</router-link>
        <router-link to="/manage/works" class="nav-item">📂 作品管理</router-link>
        <router-link to="/upload" class="nav-item">📤 上传作品</router-link>
        <router-link to="/drafts" class="nav-item active">📝 草稿箱</router-link>
        <router-link to="/settings" class="nav-item">⚙️ 个人设置</router-link>
      </nav>
      <div class="sidebar-footer">
        <div class="user-info"><img :src="userStore.currentUser?.avatar" class="user-avt" /><span>{{ userStore.currentUser?.username }}</span></div>
        <button class="logout-btn" @click="userStore.logout(); $router.push('/')">退出</button>
      </div>
    </aside>

    <main class="backend-main">
      <div class="backend-content">
        <h2 class="page-title">📝 草稿箱</h2>

        <div v-if="drafts.length === 0" class="empty-state">
          <div class="icon">📝</div>
          <p>暂无草稿</p>
          <router-link to="/upload" class="btn btn-primary" style="margin-top:12px">写新作品</router-link>
        </div>

        <div v-else class="draft-grid">
          <div v-for="draft in drafts" :key="draft.id" class="draft-card card">
            <img v-if="draft.coverImage" :src="draft.coverImage" class="draft-cover" />
            <div v-else class="draft-cover draft-no-img">暂无图片</div>
            <div class="draft-body">
              <h3>{{ draft.title }}</h3>
              <p>{{ draft.description?.slice(0, 60) || '暂无描述' }}...</p>
              <div class="draft-meta">保存于 {{ formatDate(draft.updateTime) }}</div>
              <div class="draft-actions">
                <el-button size="small" @click="$router.push('/edit/' + draft.id)">继续编辑</el-button>
                <el-button size="small" type="primary" @click="handlePublish(draft.id)">发布</el-button>
                <el-button size="small" type="danger" @click="handleDelete(draft.id)">删除</el-button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup>
import { computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '../../stores/userStore'
import { useWorkStore } from '../../stores/workStore'
import { useCategoryStore } from '../../stores/categoryStore'
import { formatDate } from '../../utils/date'
import { ElMessage, ElMessageBox } from 'element-plus'

const router = useRouter()
const userStore = useUserStore()
const workStore = useWorkStore()
const categoryStore = useCategoryStore()

const drafts = computed(() => {
  workStore.fetchWorks()
  return workStore.works.filter(w => w.authorId === userStore.currentUserId && w.status === 'draft')
})

function handlePublish(id) {
  workStore.updateWork(id, { status: 'published' })
  const work = workStore.getWorkById(id)
  if (work) categoryStore.updateWorksCount(work.categoryId, 1)
  ElMessage.success('发布成功！')
}

async function handleDelete(id) {
  try {
    await ElMessageBox.confirm('确定要删除这个草稿吗？', '提示', { type: 'warning' })
    workStore.deleteWork(id)
    ElMessage.success('已删除')
  } catch { /* cancelled */ }
}

onMounted(() => workStore.fetchWorks())
</script>

<style scoped>
.backend-layout { display:flex; min-height:100vh; }
.sidebar { width:240px; background:var(--primary); color:#ccc; display:flex; flex-direction:column; position:fixed; top:0; left:0; bottom:0; z-index:100; }
.sidebar-header { padding:20px; border-bottom:1px solid rgba(255,255,255,0.1); }
.logo-link { display:flex; align-items:center; gap:8px; color:#fff; font-size:18px; font-weight:700; text-decoration:none; }
.logo-icon { color:var(--accent); }
.sidebar-nav { flex:1; padding:16px 12px; display:flex; flex-direction:column; gap:4px; }
.nav-item { display:flex; align-items:center; gap:10px; padding:10px 16px; border-radius:8px; color:#aaa; text-decoration:none; font-size:14px; transition:var(--transition); }
.nav-item:hover { color:#fff; background:rgba(255,255,255,0.08); }
.nav-item.active { color:#fff; background:var(--accent); }
.sidebar-footer { padding:16px; border-top:1px solid rgba(255,255,255,0.1); }
.user-info { display:flex; align-items:center; gap:10px; margin-bottom:10px; }
.user-avt { width:32px; height:32px; border-radius:50%; background:rgba(255,255,255,0.1); }
.user-info span { font-size:14px; color:#ddd; }
.logout-btn { width:100%; padding:8px; background:rgba(255,255,255,0.08); color:#aaa; border:none; border-radius:6px; font-size:13px; cursor:pointer; }
.logout-btn:hover { background:var(--danger); color:#fff; }
.backend-main { margin-left:240px; flex:1; background:var(--bg); }
.backend-content { padding:30px; }
.page-title { font-size:22px; font-weight:700; color:var(--primary); margin-bottom:24px; }
.draft-grid { display:grid; grid-template-columns:repeat(auto-fill, minmax(300px, 1fr)); gap:16px; }
.draft-card { overflow:hidden; }
.draft-cover { width:100%; height:160px; object-fit:cover; }
.draft-no-img { display:flex; align-items:center; justify-content:center; background:var(--bg); color:var(--text-light); font-size:14px; }
.draft-body { padding:16px; }
.draft-body h3 { font-size:16px; font-weight:600; margin-bottom:6px; color:var(--text-primary); }
.draft-body p { font-size:13px; color:var(--text-secondary); line-height:1.5; margin-bottom:8px; }
.draft-meta { font-size:12px; color:var(--text-light); margin-bottom:12px; }
.draft-actions { display:flex; gap:8px; }
</style>
