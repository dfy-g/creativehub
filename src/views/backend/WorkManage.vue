<template>
  <div class="backend-layout">
    <aside class="sidebar">
      <div class="sidebar-header">
        <router-link to="/" class="logo-link"><span class="logo-icon">◆</span><span>CreativeHub</span></router-link>
      </div>
      <nav class="sidebar-nav">
        <router-link to="/dashboard" class="nav-item">📊 仪表盘</router-link>
        <router-link to="/manage/works" class="nav-item active">📂 作品管理</router-link>
        <router-link to="/upload" class="nav-item">📤 上传作品</router-link>
        <router-link to="/drafts" class="nav-item">📝 草稿箱</router-link>
        <router-link to="/settings" class="nav-item">⚙️ 个人设置</router-link>
      </nav>
      <div class="sidebar-footer">
        <div class="user-info"><img :src="userStore.currentUser?.avatar" class="user-avt" /><span>{{ userStore.currentUser?.username }}</span></div>
        <button class="logout-btn" @click="userStore.logout(); $router.push('/')">退出</button>
      </div>
    </aside>

    <main class="backend-main">
      <div class="backend-content">
        <div class="page-header-row">
          <h2 class="page-title">📂 作品管理</h2>
          <router-link to="/upload" class="btn btn-primary">+ 上传作品</router-link>
        </div>

        <!-- 筛选 -->
        <div class="filter-bar">
          <el-input v-model="searchTitle" placeholder="搜索作品标题" style="width:200px" clearable />
          <el-select v-model="filterCategory" placeholder="分类" clearable style="width:140px">
            <el-option v-for="c in categories" :key="c.id" :label="c.name" :value="c.id" />
          </el-select>
          <el-select v-model="filterStatus" placeholder="状态" clearable style="width:120px">
            <el-option label="已发布" value="published" />
            <el-option label="草稿" value="draft" />
          </el-select>
          <el-select v-model="sortBy" placeholder="排序" style="width:120px">
            <el-option label="最新" value="latest" />
            <el-option label="浏览量" value="views" />
            <el-option label="点赞数" value="likes" />
          </el-select>
        </div>

        <!-- 表格 -->
        <el-table :data="pagedWorks" stripe style="width:100%">
          <el-table-column label="封面" width="80">
            <template #default="{ row }">
              <img :src="row.coverImage" style="width:56px;height:40px;object-fit:cover;border-radius:4px" />
            </template>
          </el-table-column>
          <el-table-column prop="title" label="标题" min-width="180" show-overflow-tooltip />
          <el-table-column prop="categoryName" label="分类" width="100" />
          <el-table-column label="状态" width="90">
            <template #default="{ row }">
              <el-tag :type="row.status === 'published' ? 'success' : 'info'" size="small">
                {{ row.status === 'published' ? '已发布' : '草稿' }}
              </el-tag>
            </template>
          </el-table-column>
          <el-table-column prop="views" label="浏览量" width="80" sortable />
          <el-table-column prop="likes" label="点赞数" width="80" sortable />
          <el-table-column label="发布时间" width="110">
            <template #default="{ row }">{{ formatDate(row.publishTime || row.createTime) }}</template>
          </el-table-column>
          <el-table-column label="操作" width="160" fixed="right">
            <template #default="{ row }">
              <el-button size="small" @click="$router.push('/edit/' + row.id)">编辑</el-button>
              <el-button size="small" type="danger" @click="handleDelete(row.id)">删除</el-button>
            </template>
          </el-table-column>
        </el-table>

        <div class="pagination">
          <el-pagination
            v-model:current-page="currentPage"
            :page-size="pageSize"
            :total="filteredWorks.length"
            layout="prev, pager, next"
          />
        </div>
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useUserStore } from '../../stores/userStore'
import { useWorkStore } from '../../stores/workStore'
import { useCategoryStore } from '../../stores/categoryStore'
import { formatDate } from '../../utils/date'
import { ElMessage, ElMessageBox } from 'element-plus'

const userStore = useUserStore()
const workStore = useWorkStore()
const categoryStore = useCategoryStore()

const searchTitle = ref('')
const filterCategory = ref('')
const filterStatus = ref('')
const sortBy = ref('latest')
const currentPage = ref(1)
const pageSize = 10
const categories = ref([])

const myWorks = computed(() => {
  workStore.fetchWorks()
  return workStore.works.filter(w => w.authorId === userStore.currentUserId)
})

const filteredWorks = computed(() => {
  let list = [...myWorks.value]
  if (searchTitle.value) list = list.filter(w => w.title.includes(searchTitle.value))
  if (filterCategory.value) list = list.filter(w => w.categoryId === filterCategory.value)
  if (filterStatus.value) list = list.filter(w => w.status === filterStatus.value)
  if (sortBy.value === 'views') list.sort((a, b) => b.views - a.views)
  else if (sortBy.value === 'likes') list.sort((a, b) => b.likes - a.likes)
  else list.sort((a, b) => b.createTime - a.createTime)
  return list
})

const pagedWorks = computed(() => {
  const start = (currentPage.value - 1) * pageSize
  return filteredWorks.value.slice(start, start + pageSize)
})

async function handleDelete(id) {
  try {
    await ElMessageBox.confirm('确定要删除这个作品吗？此操作不可恢复。', '提示', { type: 'warning' })
    workStore.deleteWork(id)
    ElMessage.success('删除成功')
  } catch { /* cancelled */ }
}

onMounted(() => {
  categoryStore.fetchCategories()
  categories.value = categoryStore.categories
})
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
.user-info { display:flex; align-items:center; gap:10px; cursor:pointer; margin-bottom:10px; }
.user-avt { width:32px; height:32px; border-radius:50%; background:rgba(255,255,255,0.1); }
.user-info span { font-size:14px; color:#ddd; }
.logout-btn { width:100%; padding:8px; background:rgba(255,255,255,0.08); color:#aaa; border:none; border-radius:6px; font-size:13px; cursor:pointer; }
.logout-btn:hover { background:var(--danger); color:#fff; }
.backend-main { margin-left:240px; flex:1; background:var(--bg); }
.backend-content { padding:30px; max-width:1100px; }
.page-header-row { display:flex; align-items:center; justify-content:space-between; margin-bottom:20px; }
.page-title { font-size:22px; font-weight:700; color:var(--primary); }
.filter-bar { display:flex; gap:12px; margin-bottom:20px; flex-wrap:wrap; }
.pagination { margin-top:20px; display:flex; justify-content:center; }
</style>
