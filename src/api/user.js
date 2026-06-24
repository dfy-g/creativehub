// 用户相关 API
import { useUserStore } from '../stores/userStore'

export const userApi = {
  login(email, password) {
    const store = useUserStore()
    return store.login(email, password)
  },
  register(data) {
    const store = useUserStore()
    return store.register(data)
  },
  logout() {
    const store = useUserStore()
    store.logout()
  },
  getUserById(id) {
    const store = useUserStore()
    store.loadUsers()
    return store.getUserById(id)
  },
  searchUsers(keyword) {
    const store = useUserStore()
    store.loadUsers()
    return store.searchUsers(keyword)
  },
  updateProfile(data) {
    const store = useUserStore()
    return store.updateProfile(data)
  }
}
