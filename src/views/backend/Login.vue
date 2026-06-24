<template>
  <div class="login-page">
    <div class="login-card">
      <div class="login-header">
        <span class="logo-icon">◆</span>
        <h1>{{ isRegister ? '注册账号' : '欢迎回来' }}</h1>
        <p>{{ isRegister ? '加入 CreativeHub，展示你的创意' : '登录 CreativeHub' }}</p>
      </div>

      <el-form ref="formRef" :model="form" :rules="rules" label-position="top" @submit.prevent="handleSubmit">
        <el-form-item v-if="isRegister" label="用户名" prop="username">
          <el-input v-model="form.username" placeholder="3-20个字符" />
        </el-form-item>
        <el-form-item label="邮箱" prop="email">
          <el-input v-model="form.email" placeholder="请输入邮箱" />
        </el-form-item>
        <el-form-item label="密码" prop="password">
          <el-input v-model="form.password" type="password" placeholder="至少6位" show-password />
        </el-form-item>
        <el-form-item v-if="isRegister" label="确认密码" prop="confirmPassword">
          <el-input v-model="form.confirmPassword" type="password" placeholder="再次输入密码" show-password />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" :loading="loading" @click="handleSubmit" style="width:100%">
            {{ isRegister ? '注册' : '登录' }}
          </el-button>
        </el-form-item>
      </el-form>

      <div class="login-footer">
        <span>{{ isRegister ? '已有账号？' : '没有账号？' }}</span>
        <a href="#" @click.prevent="toggleMode">{{ isRegister ? '去登录' : '去注册' }}</a>
      </div>

      <div class="demo-accounts" v-if="!isRegister">
        <p>演示账号：</p>
        <div v-for="acc in demoAccounts" :key="acc.email" class="demo-item" @click="fillDemo(acc)">
          {{ acc.username }} - {{ acc.email }}
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useUserStore } from '../../stores/userStore'
import { ElMessage } from 'element-plus'

const router = useRouter()
const route = useRoute()
const userStore = useUserStore()

const isRegister = ref(false)
const loading = ref(false)
const formRef = ref(null)

const form = reactive({
  username: '',
  email: '',
  password: '',
  confirmPassword: ''
})

const validateConfirmPass = (rule, value, callback) => {
  if (value !== form.password) {
    callback(new Error('两次密码不一致'))
  } else {
    callback()
  }
}

const rules = {
  username: [
    { required: true, message: '请输入用户名', trigger: 'blur' },
    { min: 3, max: 20, message: '长度为 3-20 个字符', trigger: 'blur' }
  ],
  email: [
    { required: true, message: '请输入邮箱', trigger: 'blur' },
    { type: 'email', message: '邮箱格式不正确', trigger: 'blur' }
  ],
  password: [
    { required: true, message: '请输入密码', trigger: 'blur' },
    { min: 6, message: '密码至少6位', trigger: 'blur' }
  ],
  confirmPassword: [
    { required: true, message: '请确认密码', trigger: 'blur' },
    { validator: validateConfirmPass, trigger: 'blur' }
  ]
}

const demoAccounts = [
  { username: 'designer_lee', email: 'lee@example.com', password: '123456' },
  { username: 'art_wang', email: 'wang@example.com', password: '123456' },
  { username: 'photo_zhang', email: 'zhang@example.com', password: '123456' }
]

function toggleMode() {
  isRegister.value = !isRegister.value
}

function fillDemo(acc) {
  form.email = acc.email
  form.password = acc.password
}

async function handleSubmit() {
  const valid = await formRef.value.validate().catch(() => false)
  if (!valid) return

  loading.value = true
  try {
    if (isRegister.value) {
      const res = userStore.register({
        username: form.username,
        email: form.email,
        password: form.password
      })
      if (res.success) {
        ElMessage.success('注册成功！')
        const redirect = route.query.redirect || '/dashboard'
        router.push(redirect)
      } else {
        ElMessage.error(res.message)
      }
    } else {
      const res = userStore.login(form.email, form.password)
      if (res.success) {
        ElMessage.success('登录成功！')
        const redirect = route.query.redirect || '/dashboard'
        router.push(redirect)
      } else {
        ElMessage.error(res.message)
      }
    }
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.login-page {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, var(--accent), var(--primary));
  padding: 20px;
}
.login-card {
  background: #fff;
  border-radius: var(--radius-lg);
  padding: 40px;
  width: 100%;
  max-width: 420px;
  box-shadow: 0 20px 60px rgba(0,0,0,0.2);
}
.login-header {
  text-align: center;
  margin-bottom: 30px;
}
.logo-icon {
  font-size: 32px;
  color: var(--accent);
}
.login-header h1 {
  font-size: 24px;
  font-weight: 700;
  color: var(--primary);
  margin: 10px 0 4px;
}
.login-header p {
  color: var(--text-secondary);
  font-size: 14px;
}
.login-footer {
  text-align: center;
  margin-top: 16px;
  font-size: 14px;
  color: var(--text-secondary);
}
.login-footer a {
  color: var(--accent);
  text-decoration: none;
  font-weight: 500;
}
.demo-accounts {
  margin-top: 20px;
  padding-top: 16px;
  border-top: 1px solid #f0f0f0;
}
.demo-accounts p {
  font-size: 13px;
  color: var(--text-secondary);
  margin-bottom: 8px;
}
.demo-item {
  padding: 6px 10px;
  font-size: 12px;
  color: var(--accent);
  cursor: pointer;
  border-radius: 6px;
  transition: var(--transition);
}
.demo-item:hover {
  background: rgba(52, 152, 219, 0.08);
}
</style>
