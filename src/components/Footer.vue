<template>
  <footer class="site-footer">
    <div class="footer-inner">
      <div class="footer-brand">
        <span class="logo-icon">◆</span> CreativeHub
        <p class="footer-desc">创意作品展示与社区交流平台，帮助创作者建立个人品牌</p>
      </div>
      <div class="footer-links">
        <div class="footer-col">
          <h4>浏览</h4>
          <router-link to="/">首页</router-link>
          <router-link to="/ranking">排行榜</router-link>
          <router-link to="/about">关于</router-link>
        </div>
        <div class="footer-col">
          <h4>创作</h4>
          <router-link to="/upload" v-if="userStore.isLoggedIn">上传作品</router-link>
          <router-link to="/dashboard" v-if="userStore.isLoggedIn">创作者中心</router-link>
          <router-link to="/login" v-else>登录</router-link>
        </div>
      </div>
    </div>
    <div class="footer-bottom">
      <p>&copy; {{ year }} CreativeHub · Web程序设计实验课课程设计</p>
    </div>
  </footer>
</template>

<script setup>
import { useUserStore } from '../stores/userStore'
const userStore = useUserStore()
const year = new Date().getFullYear()
</script>

<style scoped>
.site-footer {
  background: var(--primary);
  color: #ccc;
  margin-top: auto;
}
.footer-inner {
  max-width: 1200px;
  margin: 0 auto;
  padding: 40px 20px 20px;
  display: flex;
  justify-content: space-between;
  gap: 40px;
}
.footer-brand {
  max-width: 300px;
}
.footer-brand .logo-icon {
  color: var(--accent);
  font-size: 20px;
}
.footer-brand {
  font-size: 18px;
  font-weight: 700;
  color: #fff;
}
.footer-desc {
  margin-top: 10px;
  font-size: 14px;
  color: #999;
  line-height: 1.6;
}
.footer-links {
  display: flex;
  gap: 60px;
}
.footer-col h4 {
  color: #fff;
  font-size: 15px;
  margin-bottom: 12px;
}
.footer-col a {
  display: block;
  color: #999;
  font-size: 14px;
  margin-bottom: 8px;
  text-decoration: none;
}
.footer-col a:hover {
  color: #fff;
}
.footer-bottom {
  border-top: 1px solid rgba(255,255,255,0.1);
  text-align: center;
  padding: 16px;
  font-size: 13px;
  color: #666;
}
@media (max-width: 768px) {
  .footer-inner {
    flex-direction: column;
    gap: 24px;
  }
  .footer-links { gap: 30px; }
}
</style>
