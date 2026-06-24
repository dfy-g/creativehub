// 互动相关 API
import { useInteractionStore } from '../stores/interactionStore'
import { useWorkStore } from '../stores/workStore'
import { useUserStore } from '../stores/userStore'

export const interactionApi = {
  toggleLike(userId, workId) {
    const store = useInteractionStore()
    const workStore = useWorkStore()
    store.loadData()
    store.toggleLike(userId, workId, workStore)
  },
  toggleCollect(userId, workId) {
    const store = useInteractionStore()
    const workStore = useWorkStore()
    store.loadData()
    store.toggleCollect(userId, workId, workStore)
  },
  addComment(data) {
    const store = useInteractionStore()
    const workStore = useWorkStore()
    store.loadData()
    return store.addComment(data, workStore)
  },
  toggleFollow(followerId, followingId) {
    const store = useInteractionStore()
    const userStore = useUserStore()
    store.loadData()
    userStore.loadUsers()
    store.toggleFollow(followerId, followingId, userStore)
  },
  hasLiked(userId, workId) {
    const store = useInteractionStore()
    store.loadData()
    return store.hasLiked(userId, workId)
  },
  hasCollected(userId, workId) {
    const store = useInteractionStore()
    store.loadData()
    return store.hasCollected(userId, workId)
  },
  hasFollowed(followerId, followingId) {
    const store = useInteractionStore()
    store.loadData()
    return store.hasFollowed(followerId, followingId)
  },
  getComments(workId) {
    const store = useInteractionStore()
    store.loadData()
    return store.commentsByWork(workId)
  },
  getCollectedWorks(userId) {
    const store = useInteractionStore()
    store.loadData()
    return store.collectedWorks(userId)
  }
}
