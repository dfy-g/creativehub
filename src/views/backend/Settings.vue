<template>
  <div class="backend-layout">
    <aside class="sidebar">
      <div class="sidebar-header"><router-link to="/" class="logo-link"><span class="logo-icon">◆</span><span>CreativeHub</span></router-link></div>
      <nav class="sidebar-nav">
        <router-link to="/dashboard" class="nav-item">📊 仪表盘</router-link>
        <router-link to="/manage/works" class="nav-item">📂 作品管理</router-link>
        <router-link to="/upload" class="nav-item">📤 上传作品</router-link>
        <router-link to="/drafts" class="nav-item">📝 草稿箱</router-link>
        <router-link to="/settings" class="nav-item active">⚙️ 个人设置</router-link>
      </nav>
      <div class="sidebar-footer">
        <div class="user-info"><img :src="userStore.currentUser?.avatar" class="user-avt" /><span>{{ userStore.currentUser?.username }}</span></div>
        <button class="logout-btn" @click="userStore.logout(); $router.push('/')">退出</button>
      </div>
    </aside>

    <main class="backend-main">
      <div class="backend-content">
        <h2 class="page-title">⚙️ 个人设置</h2>

        <div class="settings-form card">
          <div class="avatar-section">
            <img :src="form.avatar" class="settings-avatar" />
            <p class="avatar-tip">头像由系统自动生成</p>
          </div>

          <el-form ref="formRef" :model="form" :rules="rules" label-position="top" style="max-width:500px">
            <el-form-item label="用户名" prop="username">
              <el-input v-model="form.username" disabled />
              <div class="form-tip">用户名不可修改</div>
            </el-form-item>
            <el-form-item label="邮箱" prop="email">
              <el-input v-model="form.email" disabled />
              <div class="form-tip">邮箱不可修改</div>
            </el-form-item>
            <el-form-item label="个人简介" prop="bio">
              <el-input v-model="form.bio" type="textarea" :rows="3" placeholder="介绍一下自己吧" maxlength="200" show-word-limit />
            </el-form-item>
            <el-form-item label="技能标签">
              <div class="tags-input">
                <el-tag v-for="(skill, idx) in form.skills" :key="idx" closable @close="removeSkill(idx)" style="margin-right:6px">{{ skill }}</el-tag>
                <el-input v-if="form.skills.length < 10" v-model="skillInput" size="small" style="width:140px" placeholder="回车添加" @keyup.enter="addSkill" />
              </div>
            </el-form-item>
            <el-form-item label="个人网站">
              <el-input v-model="form.website" placeholder="https://" />
            </el-form-item>
            <el-form-item>
              <el-button type="primary" @click="handleSave">保存修改</el-button>
            </el-form-item>
          </el-form>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { useUserStore } from '../../stores/userStore'
import { ElMessage } from 'element-plus'

const userStore = useUserStore()
const formRef = ref(null)
const skillInput = ref('')

const form = reactive({
  username: '',
  email: '',
  avatar: '',
  bio: '',
  skills: [],
  website: ''
})

const rules = {
  bio: [{ max: 200, message: '个人简介不超过200字符', trigger: 'blur' }]
}

function addSkill() {
  const val = skillInput.value.trim()
  if (val && !form.skills.includes(val) && form.skills.length < 10) {
    form.skills.push(val)
    skillInput.value = ''
  }
}

function removeSkill(idx) {
  form.skills.splice(idx, 1)
}

function handleSave() {
  userStore.updateProfile({
    bio: form.bio,
    skills: [...form.skills],
    website: form.website
  })
  ElMessage.success('保存成功')
}

onMounted(() => {
  if (userStore.currentUser) {
    form.username = userStore.currentUser.username
    form.email = userStore.currentUser.email
    form.avatar = userStore.currentUser.avatar
    form.bio = userStore.currentUser.bio || ''
    form.skills = [...(userStore.currentUser.skills || [])]
    form.website = userStore.currentUser.website || ''
  }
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
.settings-form { padding:30px; }
.avatar-section { text-align:center; margin-bottom:24px; }
.settings-avatar { width:80px; height:80px; border-radius:50%; object-fit:cover; margin:0 auto 8px; background:var(--bg); }
.avatar-tip { font-size:12px; color:var(--text-light); }
.tags-input { display:flex; flex-wrap:wrap; align-items:center; gap:6px; }
.form-tip { font-size:12px; color:var(--text-light); margin-top:4px; }
</style>
