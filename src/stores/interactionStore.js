import { defineStore } from 'pinia'

export const useInteractionStore = defineStore('interaction', {
  state: () => ({
    likes: [],
    collects: [],
    comments: [],
    follows: []
  }),
  getters: {
    hasLiked: (state) => (userId, workId) => {
      return state.likes.some(l => l.userId === Number(userId) && l.workId === Number(workId))
    },
    hasCollected: (state) => (userId, workId) => {
      return state.collects.some(c => c.userId === Number(userId) && c.workId === Number(workId))
    },
    hasFollowed: (state) => (followerId, followingId) => {
      return state.follows.some(f => f.followerId === Number(followerId) && f.followingId === Number(followingId))
    },
    commentsByWork: (state) => (workId) => {
      return state.comments
        .filter(c => c.workId === Number(workId))
        .sort((a, b) => b.createTime - a.createTime)
    },
    followersOf: (state) => (userId) => {
      return state.follows.filter(f => f.followingId === Number(userId))
    },
    followingOf: (state) => (userId) => {
      return state.follows.filter(f => f.followerId === Number(userId))
    },
    collectedWorks: (state) => (userId) => {
      return state.collects.filter(c => c.userId === Number(userId))
    }
  },
  actions: {
    loadData() {
      const likes = localStorage.getItem('creativehub_likes')
      const collects = localStorage.getItem('creativehub_collects')
      const comments = localStorage.getItem('creativehub_comments')
      const follows = localStorage.getItem('creativehub_follows')
      if (likes) this.likes = JSON.parse(likes)
      if (collects) this.collects = JSON.parse(collects)
      if (comments) this.comments = JSON.parse(comments)
      if (follows) this.follows = JSON.parse(follows)
    },
    saveLikes() { localStorage.setItem('creativehub_likes', JSON.stringify(this.likes)) },
    saveCollects() { localStorage.setItem('creativehub_collects', JSON.stringify(this.collects)) },
    saveComments() { localStorage.setItem('creativehub_comments', JSON.stringify(this.comments)) },
    saveFollows() { localStorage.setItem('creativehub_follows', JSON.stringify(this.follows)) },

    toggleLike(userId, workId, workStore) {
      this.loadData()
      const idx = this.likes.findIndex(l => l.userId === Number(userId) && l.workId === Number(workId))
      if (idx !== -1) {
        this.likes.splice(idx, 1)
        workStore && workStore.decrementLikes(workId)
      } else {
        this.likes.push({ userId: Number(userId), workId: Number(workId), createTime: Date.now() })
        workStore && workStore.incrementLikes(workId)
      }
      this.saveLikes()
    },

    toggleCollect(userId, workId, workStore) {
      this.loadData()
      const idx = this.collects.findIndex(c => c.userId === Number(userId) && c.workId === Number(workId))
      if (idx !== -1) {
        this.collects.splice(idx, 1)
        workStore && workStore.decrementCollects(workId)
      } else {
        this.collects.push({ userId: Number(userId), workId: Number(workId), createTime: Date.now() })
        workStore && workStore.incrementCollects(workId)
      }
      this.saveCollects()
    },

    addComment(comment, workStore) {
      this.loadData()
      const newComment = {
        id: Date.now(),
        workId: Number(comment.workId),
        userId: Number(comment.userId),
        userName: comment.userName,
        userAvatar: comment.userAvatar,
        content: comment.content,
        createTime: Date.now()
      }
      this.comments.push(newComment)
      this.saveComments()
      workStore && workStore.incrementComments(comment.workId)
      return newComment
    },

    toggleFollow(followerId, followingId, userStore) {
      this.loadData()
      const idx = this.follows.findIndex(f => f.followerId === Number(followerId) && f.followingId === Number(followingId))
      if (idx !== -1) {
        this.follows.splice(idx, 1)
        if (userStore) {
          const target = userStore.users.find(u => u.id === Number(followingId))
          const me = userStore.users.find(u => u.id === Number(followerId))
          if (target) target.followersCount = Math.max(0, target.followersCount - 1)
          if (me) me.followingCount = Math.max(0, me.followingCount - 1)
          userStore.saveUsers()
        }
      } else {
        this.follows.push({ followerId: Number(followerId), followingId: Number(followingId), createTime: Date.now() })
        if (userStore) {
          const target = userStore.users.find(u => u.id === Number(followingId))
          const me = userStore.users.find(u => u.id === Number(followerId))
          if (target) target.followersCount++
          if (me) me.followingCount++
          userStore.saveUsers()
        }
      }
      this.saveFollows()
    }
  }
})
