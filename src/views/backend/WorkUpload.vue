<template>
  <div class="backend-layout">
    <aside class="sidebar">
      <div class="sidebar-header"><router-link to="/" class="logo-link"><span class="logo-icon">◆</span><span>CreativeHub</span></router-link></div>
      <nav class="sidebar-nav">
        <router-link to="/dashboard" class="nav-item">📊 仪表盘</router-link>
        <router-link to="/manage/works" class="nav-item">📂 作品管理</router-link>
        <router-link to="/upload" class="nav-item active">📤 上传作品</router-link>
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
        <h2 class="page-title">📤 上传作品</h2>

        <div class="upload-form card">
          <el-form ref="formRef" :model="form" :rules="rules" label-width="100px" label-position="top">
            <el-form-item label="作品标题" prop="title">
              <el-input v-model="form.title" placeholder="3-50个字符" maxlength="50" show-word-limit />
            </el-form-item>

            <el-form-item label="作品描述" prop="description">
              <el-input v-model="form.description" type="textarea" :rows="5" placeholder="10-500个字符" maxlength="500" show-word-limit />
            </el-form-item>

            <el-form-item label="分类" prop="categoryId">
              <el-select v-model="form.categoryId" placeholder="请选择分类" style="width:100%">
                <el-option v-for="c in categories" :key="c.id" :label="c.icon + ' ' + c.name" :value="c.id" />
              </el-select>
            </el-form-item>

            <el-form-item label="标签">
              <div class="tags-input">
                <el-tag v-for="(tag, idx) in form.tags" :key="idx" closable @close="removeTag(idx)" style="margin-right:6px">{{ tag }}</el-tag>
                <el-input
                  v-if="form.tags.length < 5"
                  v-model="tagInput"
                  size="small"
                  style="width:120px"
                  placeholder="回车添加"
                  @keyup.enter="addTag"
                />
              </div>
              <div class="form-tip">最多5个标签</div>
            </el-form-item>

            <el-form-item label="使用工具">
              <el-checkbox-group v-model="form.toolsUsed">
                <el-checkbox v-for="tool in toolOptions" :key="tool" :label="tool">{{ tool }}</el-checkbox>
              </el-checkbox-group>
            </el-form-item>

            <el-form-item label="图片" prop="images">
              <div class="upload-area">
                <div v-for="(img, idx) in imagePreviews" :key="idx" class="preview-item">
                  <img :src="img" />
                  <button class="remove-btn" @click="removeImage(idx)">✕</button>
                </div>
                <div v-if="form.images.length < 9" class="upload-trigger" @click="triggerUpload" @dragover.prevent @drop.prevent="handleDrop">
                  <span>+</span>
                  <span>上传图片</span>
                </div>
              </div>
              <input ref="fileInput" type="file" accept="image/*" multiple hidden @change="handleFileChange" />
              <div class="form-tip">1-9张图片，单张不超过5MB</div>
            </el-form-item>

            <el-form-item>
              <div class="form-actions">
                <el-button type="primary" @click="handleSubmit('published')">立即发布</el-button>
                <el-button @click="handleSubmit('draft')">保存草稿</el-button>
                <el-button @click="$router.back()">取消</el-button>
              </div>
            </el-form-item>
          </el-form>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '../../stores/userStore'
import { useWorkStore } from '../../stores/workStore'
import { useCategoryStore } from '../../stores/categoryStore'
import { ElMessage } from 'element-plus'

const router = useRouter()
const userStore = useUserStore()
const workStore = useWorkStore()
const categoryStore = useCategoryStore()
const formRef = ref(null)
const fileInput = ref(null)
const tagInput = ref('')
const imagePreviews = ref([])
const categories = ref([])

const toolOptions = ['Photoshop', 'Illustrator', 'Figma', 'Sketch', 'Procreate', 'Blender', 'Cinema4D', 'Premiere', 'After Effects', 'Lightroom']

const form = reactive({
  title: '',
  description: '',
  categoryId: '',
  tags: [],
  toolsUsed: [],
  images: []
})

const rules = {
  title: [
    { required: true, message: '请输入作品标题', trigger: 'blur' },
    { min: 3, max: 50, message: '标题长度为 3-50 个字符', trigger: 'blur' }
  ],
  description: [
    { required: true, message: '请输入作品描述', trigger: 'blur' },
    { min: 10, max: 500, message: '描述长度为 10-500 个字符', trigger: 'blur' }
  ],
  categoryId: [
    { required: true, message: '请选择分类', trigger: 'change' }
  ],
  images: [
    { required: true, message: '请至少上传一张图片', trigger: 'change' }
  ]
}

function addTag() {
  const val = tagInput.value.trim()
  if (val && !form.tags.includes(val) && form.tags.length < 5) {
    form.tags.push(val)
    tagInput.value = ''
  }
}

function removeTag(idx) {
  form.tags.splice(idx, 1)
}

function triggerUpload() {
  fileInput.value.click()
}

function handleFileChange(e) {
  const files = Array.from(e.target.files)
  processFiles(files)
  e.target.value = ''
}

function handleDrop(e) {
  const files = Array.from(e.dataTransfer.files).filter(f => f.type.startsWith('image/'))
  processFiles(files)
}

async function processFiles(files) {
  for (const file of files) {
    if (form.images.length >= 9) break
    if (file.size > 5 * 1024 * 1024) {
      ElMessage.warning(`${file.name} 超过5MB限制`)
      continue
    }
    const base64 = await fileToBase64(file)
    form.images.push(base64)
    imagePreviews.value.push(base64)
  }
}

function fileToBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(reader.result)
    reader.onerror = reject
    reader.readAsDataURL(file)
  })
}

function removeImage(idx) {
  form.images.splice(idx, 1)
  imagePreviews.value.splice(idx, 1)
}

async function handleSubmit(status) {
  if (status === 'published') {
    const valid = await formRef.value.validate().catch(() => false)
    if (!valid) return
  } else {
    if (!form.title) {
      ElMessage.warning('草稿至少需要标题')
      return
    }
  }

  const cat = categories.value.find(c => c.id === form.categoryId)
  const newWork = {
    title: form.title,
    description: form.description,
    categoryId: form.categoryId,
    categoryName: cat?.name || '',
    tags: [...form.tags],
    images: [...form.images],
    coverImage: form.images[0] || '',
    toolsUsed: [...form.toolsUsed],
    authorId: userStore.currentUserId,
    authorName: userStore.currentUser.username,
    authorAvatar: userStore.currentUser.avatar,
    status
  }

  workStore.createWork(newWork)
  if (status === 'published' && form.categoryId) {
    categoryStore.updateWorksCount(form.categoryId, 1)
  }
  userStore.updateWorksCount(userStore.currentUserId, 1)

  ElMessage.success(status === 'published' ? '发布成功！' : '已保存到草稿箱')
  router.push(status === 'published' ? '/manage/works' : '/drafts')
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
.user-info { display:flex; align-items:center; gap:10px; margin-bottom:10px; }
.user-avt { width:32px; height:32px; border-radius:50%; background:rgba(255,255,255,0.1); }
.user-info span { font-size:14px; color:#ddd; }
.logout-btn { width:100%; padding:8px; background:rgba(255,255,255,0.08); color:#aaa; border:none; border-radius:6px; font-size:13px; cursor:pointer; }
.logout-btn:hover { background:var(--danger); color:#fff; }
.backend-main { margin-left:240px; flex:1; background:var(--bg); }
.backend-content { padding:30px; max-width:900px; }
.page-title { font-size:22px; font-weight:700; color:var(--primary); margin-bottom:24px; }
.upload-form { padding:30px; }
.tags-input { display:flex; flex-wrap:wrap; align-items:center; gap:6px; }
.form-tip { font-size:12px; color:var(--text-light); margin-top:4px; }
.upload-area { display:flex; flex-wrap:wrap; gap:10px; }
.preview-item { position:relative; width:120px; height:90px; }
.preview-item img { width:100%; height:100%; object-fit:cover; border-radius:6px; }
.remove-btn { position:absolute; top:2px; right:2px; width:20px; height:20px; border-radius:50%; background:rgba(0,0,0,0.5); color:#fff; border:none; cursor:pointer; font-size:12px; display:flex; align-items:center; justify-content:center; }
.upload-trigger { width:120px; height:90px; border:2px dashed var(--border); border-radius:6px; display:flex; flex-direction:column; align-items:center; justify-content:center; cursor:pointer; color:var(--text-light); transition:var(--transition); }
.upload-trigger:hover { border-color:var(--accent); color:var(--accent); }
.upload-trigger span:first-child { font-size:24px; }
.upload-trigger span:last-child { font-size:12px; margin-top:2px; }
.form-actions { display:flex; gap:12px; }
</style>
