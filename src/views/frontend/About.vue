<template>
  <div class="about-page">
    <div class="about-hero">
      <h1>◆ CreativeHub</h1>
      <p class="about-slogan">创意作品展示与社区交流平台</p>
    </div>

    <div class="about-content">
      <div class="about-section card">
        <h2>📖 关于平台</h2>
        <p>CreativeHub 是为数字媒体技术专业的学生设计的创意作品展示与社区交流平台。类似 Behance + 小红书的校园版，帮助数媒学生建立个人品牌、积累作品集、相互学习交流。</p>
      </div>

      <div class="about-section card">
        <h2>🎯 解决的问题</h2>
        <ul>
          <li>作品散落各处，没有集中展示的地方</li>
          <li>缺少与同行交流的渠道</li>
          <li>求职时需要快速整理作品集</li>
          <li>需要了解自己作品的受欢迎程度</li>
        </ul>
      </div>

      <div class="about-section card">
        <h2>✨ 核心功能</h2>
        <div class="feature-grid">
          <div class="feature-item">
            <span class="feature-icon">🖼️</span>
            <h3>作品展示</h3>
            <p>瀑布流布局，精美呈现创意作品</p>
          </div>
          <div class="feature-item">
            <span class="feature-icon">📤</span>
            <h3>作品管理</h3>
            <p>上传、编辑、草稿箱一站式管理</p>
          </div>
          <div class="feature-item">
            <span class="feature-icon">❤️</span>
            <h3>社区互动</h3>
            <p>点赞、收藏、评论、关注</p>
          </div>
          <div class="feature-item">
            <span class="feature-icon">📊</span>
            <h3>数据统计</h3>
            <p>浏览量、点赞数、互动率分析</p>
          </div>
          <div class="feature-item">
            <span class="feature-icon">🔍</span>
            <h3>搜索发现</h3>
            <p>按关键词、分类、标签搜索作品</p>
          </div>
          <div class="feature-item">
            <span class="feature-icon">🏆</span>
            <h3>热门排行</h3>
            <p>热门作品与人气创作者排行</p>
          </div>
        </div>
      </div>

      <div class="about-section card">
        <h2>🛠️ 技术栈</h2>
        <div class="tech-list">
          <span class="tech-tag">Vue 3</span>
          <span class="tech-tag">Vue Router 4</span>
          <span class="tech-tag">Pinia</span>
          <span class="tech-tag">Element Plus</span>
          <span class="tech-tag">Vite</span>
          <span class="tech-tag">localStorage</span>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.about-hero {
  text-align: center;
  padding: 60px 20px 40px;
  background: linear-gradient(135deg, var(--accent), var(--primary));
  border-radius: var(--radius-lg);
  color: #fff;
  margin-bottom: 30px;
}
.about-hero h1 {
  font-size: 36px;
  font-weight: 700;
  margin-bottom: 10px;
}
.about-slogan {
  font-size: 18px;
  opacity: 0.9;
}
.about-content {
  display: flex;
  flex-direction: column;
  gap: 20px;
}
.about-section {
  padding: 30px;
}
.about-section h2 {
  font-size: 20px;
  font-weight: 700;
  margin-bottom: 14px;
  color: var(--primary);
}
.about-section p {
  font-size: 15px;
  line-height: 1.8;
  color: var(--text-primary);
}
.about-section ul {
  list-style: none;
  padding: 0;
}
.about-section li {
  padding: 6px 0;
  font-size: 15px;
  color: var(--text-primary);
}
.about-section li::before {
  content: '• ';
  color: var(--accent);
  font-weight: bold;
}
.feature-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 16px;
}
.feature-item {
  text-align: center;
  padding: 20px;
  background: var(--bg);
  border-radius: var(--radius);
}
.feature-icon {
  font-size: 32px;
  display: block;
  margin-bottom: 8px;
}
.feature-item h3 {
  font-size: 15px;
  font-weight: 600;
  margin-bottom: 4px;
  color: var(--text-primary);
}
.feature-item p {
  font-size: 13px;
  color: var(--text-secondary);
}
.tech-list {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.tech-tag {
  padding: 4px 14px;
  background: rgba(52, 152, 219, 0.1);
  color: var(--accent);
  border-radius: 20px;
  font-size: 14px;
  font-weight: 500;
}
</style>
