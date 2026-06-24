import { defineStore } from 'pinia'

export const useWorkStore = defineStore('work', {
  state: () => ({
    works: [],
    currentWork: null
  }),
  getters: {
    publishedWorks: (state) => {
      return state.works.filter(w => w.status === 'published').sort((a, b) => b.publishTime - a.publishTime)
    },
    worksByCategory: (state) => (categoryId) => {
      return state.works.filter(w => w.categoryId === Number(categoryId) && w.status === 'published')
    },
    worksByAuthor: (state) => (authorId) => {
      return state.works.filter(w => w.authorId === Number(authorId) && w.status === 'published')
    },
    draftWorks: (state) => {
      return state.works.filter(w => w.status === 'draft')
    },
    worksByTag: (state) => (tag) => {
      return state.works.filter(w => w.tags.includes(tag) && w.status === 'published')
    },
    hotWorks: (state) => {
      return [...state.works]
        .filter(w => w.status === 'published')
        .sort((a, b) => b.likes - a.likes)
    },
    getWorkById: (state) => (id) => {
      return state.works.find(w => w.id === Number(id))
    },
    searchWorks: (state) => (keyword) => {
      const kw = keyword.toLowerCase()
      return state.works.filter(w =>
        w.status === 'published' &&
        (w.title.toLowerCase().includes(kw) || w.description.toLowerCase().includes(kw) || w.tags.some(t => t.toLowerCase().includes(kw)))
      )
    },
    allTags: (state) => {
      const tagMap = {}
      state.works.filter(w => w.status === 'published').forEach(w => {
        w.tags.forEach(t => {
          tagMap[t] = (tagMap[t] || 0) + 1
        })
      })
      return Object.entries(tagMap).map(([name, count]) => ({ name, count })).sort((a, b) => b.count - a.count)
    }
  },
  actions: {
    loadWorks() {
      const data = localStorage.getItem('creativehub_works')
      if (data) this.works = JSON.parse(data)
    },
    saveWorks() {
      localStorage.setItem('creativehub_works', JSON.stringify(this.works))
    },
    fetchWorks() {
      this.loadWorks()
      return this.works
    },
    getWorkDetail(id) {
      this.loadWorks()
      const work = this.works.find(w => w.id === Number(id))
      if (work) {
        work.views++
        this.saveWorks()
        this.currentWork = { ...work }
      }
      return work
    },
    createWork(workData) {
      this.loadWorks()
      const newWork = {
        ...workData,
        id: Date.now(),
        views: 0,
        likes: 0,
        collects: 0,
        comments: 0,
        createTime: Date.now(),
        updateTime: Date.now(),
        publishTime: workData.status === 'published' ? Date.now() : 0
      }
      this.works.unshift(newWork)
      this.saveWorks()
      return newWork
    },
    updateWork(id, updates) {
      this.loadWorks()
      const index = this.works.findIndex(w => w.id === Number(id))
      if (index !== -1) {
        const wasDraft = this.works[index].status === 'draft'
        this.works[index] = { ...this.works[index], ...updates, updateTime: Date.now() }
        if (wasDraft && updates.status === 'published') {
          this.works[index].publishTime = Date.now()
        }
        this.saveWorks()
        return this.works[index]
      }
      return null
    },
    deleteWork(id) {
      this.loadWorks()
      this.works = this.works.filter(w => w.id !== Number(id))
      this.saveWorks()
    },
    incrementLikes(id) {
      this.loadWorks()
      const work = this.works.find(w => w.id === Number(id))
      if (work) {
        work.likes++
        this.saveWorks()
      }
    },
    decrementLikes(id) {
      this.loadWorks()
      const work = this.works.find(w => w.id === Number(id))
      if (work) {
        work.likes = Math.max(0, work.likes - 1)
        this.saveWorks()
      }
    },
    incrementCollects(id) {
      this.loadWorks()
      const work = this.works.find(w => w.id === Number(id))
      if (work) {
        work.collects++
        this.saveWorks()
      }
    },
    decrementCollects(id) {
      this.loadWorks()
      const work = this.works.find(w => w.id === Number(id))
      if (work) {
        work.collects = Math.max(0, work.collects - 1)
        this.saveWorks()
      }
    },
    incrementComments(id) {
      this.loadWorks()
      const work = this.works.find(w => w.id === Number(id))
      if (work) {
        work.comments++
        this.saveWorks()
      }
    }
  }
})
