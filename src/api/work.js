// 作品相关 API（基于 localStorage 的模拟接口）
import { useWorkStore } from '../stores/workStore'
import { useCategoryStore } from '../stores/categoryStore'

export const workApi = {
  getWorks() {
    const store = useWorkStore()
    store.fetchWorks()
    return store.publishedWorks
  },
  getWorkById(id) {
    const store = useWorkStore()
    return store.getWorkDetail(id)
  },
  createWork(data) {
    const store = useWorkStore()
    const catStore = useCategoryStore()
    const newWork = store.createWork(data)
    if (newWork.status === 'published') {
      catStore.updateWorksCount(newWork.categoryId, 1)
    }
    return newWork
  },
  updateWork(id, data) {
    const store = useWorkStore()
    return store.updateWork(id, data)
  },
  deleteWork(id) {
    const store = useWorkStore()
    const work = store.getWorkById(id)
    if (work && work.status === 'published') {
      const catStore = useCategoryStore()
      catStore.updateWorksCount(work.categoryId, -1)
    }
    store.deleteWork(id)
  },
  getWorksByCategory(categoryId) {
    const store = useWorkStore()
    store.fetchWorks()
    return store.worksByCategory(categoryId)
  },
  getWorksByTag(tag) {
    const store = useWorkStore()
    store.fetchWorks()
    return store.worksByTag(tag)
  },
  getWorksByAuthor(authorId) {
    const store = useWorkStore()
    store.fetchWorks()
    return store.worksByAuthor(authorId)
  },
  searchWorks(keyword) {
    const store = useWorkStore()
    store.fetchWorks()
    return store.searchWorks(keyword)
  },
  getHotWorks() {
    const store = useWorkStore()
    store.fetchWorks()
    return store.hotWorks
  },
  getDrafts() {
    const store = useWorkStore()
    store.fetchWorks()
    return store.draftWorks
  },
  getCategories() {
    const store = useCategoryStore()
    return store.fetchCategories()
  },
  getAllTags() {
    const store = useWorkStore()
    store.fetchWorks()
    return store.allTags
  }
}
