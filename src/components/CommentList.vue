<template>
  <div class="comment-list">
    <div v-if="comments.length === 0" class="empty-comments">
      暂无评论，快来抢沙发~
    </div>
    <div v-for="comment in displayComments" :key="comment.id" class="comment-item">
      <img :src="comment.userAvatar" class="comment-avatar" />
      <div class="comment-body">
        <div class="comment-header">
          <span class="comment-user">{{ comment.userName }}</span>
          <span class="comment-time">{{ timeAgo(comment.createTime) }}</span>
        </div>
        <p class="comment-content">{{ comment.content }}</p>
      </div>
    </div>
    <div v-if="comments.length > displayLimit" class="more-comments">
      <button class="btn btn-sm btn-outline" @click="showAll = true">
        查看全部 {{ comments.length }} 条评论
      </button>
    </div>

    <div class="comment-input" v-if="userStore.isLoggedIn">
      <img :src="userStore.currentUser?.avatar" class="comment-avatar" />
      <div class="input-wrap">
        <input
          v-model="content"
          placeholder="写下你的评论..."
          maxlength="200"
          @keyup.enter="submitComment"
        />
        <button class="btn btn-primary btn-sm" @click="submitComment" :disabled="!content.trim()">发送</button>
      </div>
    </div>
    <div v-else class="login-tip">
      <router-link to="/login">登录</router-link> 后可以评论
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useUserStore } from '../stores/userStore'
import { useInteractionStore } from '../stores/interactionStore'
import { useWorkStore } from '../stores/workStore'
import { timeAgo } from '../utils/date'

const props = defineProps({
  comments: { type: Array, default: () => [] },
  workId: { type: [Number, String], required: true }
})

const emit = defineEmits(['commented'])

const userStore = useUserStore()
const interactionStore = useInteractionStore()
const workStore = useWorkStore()
const content = ref('')
const showAll = ref(false)
const displayLimit = 10

const displayComments = computed(() => {
  if (showAll.value) return props.comments
  return props.comments.slice(0, displayLimit)
})

function submitComment() {
  if (!content.value.trim()) return
  interactionStore.loadData()
  interactionStore.addComment({
    workId: props.workId,
    userId: userStore.currentUserId,
    userName: userStore.currentUser.username,
    userAvatar: userStore.currentUser.avatar,
    content: content.value.trim()
  }, workStore)
  content.value = ''
  emit('commented')
}
</script>

<style scoped>
.comment-list {
  margin-top: 20px;
}
.empty-comments {
  text-align: center;
  color: var(--text-secondary);
  padding: 20px;
  font-size: 14px;
}
.comment-item {
  display: flex;
  gap: 12px;
  padding: 14px 0;
  border-bottom: 1px solid #f0f0f0;
}
.comment-item:last-child {
  border-bottom: none;
}
.comment-avatar {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  object-fit: cover;
  background: var(--bg);
  flex-shrink: 0;
}
.comment-body {
  flex: 1;
}
.comment-header {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 4px;
}
.comment-user {
  font-size: 14px;
  font-weight: 600;
  color: var(--text-primary);
}
.comment-time {
  font-size: 12px;
  color: var(--text-light);
}
.comment-content {
  font-size: 14px;
  color: var(--text-primary);
  line-height: 1.6;
}
.more-comments {
  text-align: center;
  padding: 12px;
}
.comment-input {
  display: flex;
  gap: 12px;
  align-items: flex-start;
  padding: 16px 0;
  margin-top: 10px;
  border-top: 1px solid #f0f0f0;
}
.input-wrap {
  flex: 1;
  display: flex;
  gap: 8px;
}
.input-wrap input {
  flex: 1;
  padding: 8px 14px;
  border: 1px solid var(--border);
  border-radius: 20px;
  font-size: 14px;
  transition: var(--transition);
}
.input-wrap input:focus {
  border-color: var(--accent);
}
.login-tip {
  text-align: center;
  padding: 16px;
  color: var(--text-secondary);
  font-size: 14px;
}
</style>
