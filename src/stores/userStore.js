import { defineStore } from 'pinia'

export const useUserStore = defineStore('user', {
  state: () => ({
    currentUser: null,
    users: [],
    isLoggedIn: false
  }),
  getters: {
    currentUserId: (state) => {
      return state.currentUser?.id || null
    },
    getUserById: (state) => (id) => {
      return state.users.find(u => u.id === Number(id))
    },
    searchUsers: (state) => (keyword) => {
      const kw = keyword.toLowerCase()
      return state.users.filter(u =>
        u.username.toLowerCase().includes(kw) || (u.bio && u.bio.toLowerCase().includes(kw))
      )
    }
  },
  actions: {
    loadUsers() {
      const data = localStorage.getItem('creativehub_users')
      if (data) this.users = JSON.parse(data)
    },
    saveUsers() {
      localStorage.setItem('creativehub_users', JSON.stringify(this.users))
    },
    login(email, password) {
      this.loadUsers()
      const user = this.users.find(u => u.email === email && u.password === password)
      if (user) {
        user.lastLogin = Date.now()
        this.currentUser = { ...user }
        this.isLoggedIn = true
        this.saveUsers()
        localStorage.setItem('creativehub_current_user', JSON.stringify(this.currentUser))
        return { success: true, user }
      }
      return { success: false, message: '邮箱或密码错误' }
    },
    register(userData) {
      this.loadUsers()
      const emailExists = this.users.find(u => u.email === userData.email)
      if (emailExists) {
        return { success: false, message: '该邮箱已被注册' }
      }
      const usernameExists = this.users.find(u => u.username === userData.username)
      if (usernameExists) {
        return { success: false, message: '该用户名已被使用' }
      }
      const newUser = {
        id: Date.now(),
        username: userData.username,
        email: userData.email,
        password: userData.password,
        avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${userData.username}`,
        bio: '',
        skills: [],
        website: '',
        worksCount: 0,
        likesCount: 0,
        viewsCount: 0,
        followersCount: 0,
        followingCount: 0,
        createTime: Date.now(),
        lastLogin: Date.now()
      }
      this.users.push(newUser)
      this.currentUser = { ...newUser }
      this.isLoggedIn = true
      this.saveUsers()
      localStorage.setItem('creativehub_current_user', JSON.stringify(this.currentUser))
      return { success: true, user: newUser }
    },
    logout() {
      this.currentUser = null
      this.isLoggedIn = false
      localStorage.removeItem('creativehub_current_user')
    },
    restoreSession() {
      const data = localStorage.getItem('creativehub_current_user')
      if (data) {
        this.currentUser = JSON.parse(data)
        this.isLoggedIn = true
      }
      this.loadUsers()
    },
    updateProfile(updates) {
      this.loadUsers()
      const index = this.users.findIndex(u => u.id === this.currentUser.id)
      if (index !== -1) {
        this.users[index] = { ...this.users[index], ...updates }
        this.currentUser = { ...this.users[index] }
        this.saveUsers()
        localStorage.setItem('creativehub_current_user', JSON.stringify(this.currentUser))
        return { success: true }
      }
      return { success: false, message: '用户不存在' }
    },
    updateWorksCount(userId, delta) {
      this.loadUsers()
      const user = this.users.find(u => u.id === Number(userId))
      if (user) {
        user.worksCount = Math.max(0, user.worksCount + delta)
        this.saveUsers()
        if (this.currentUser && this.currentUser.id === Number(userId)) {
          this.currentUser.worksCount = user.worksCount
          localStorage.setItem('creativehub_current_user', JSON.stringify(this.currentUser))
        }
      }
    }
  }
})
