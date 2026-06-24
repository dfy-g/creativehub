import { defineStore } from 'pinia'

export const useCategoryStore = defineStore('category', {
  state: () => ({
    categories: []
  }),
  getters: {
    getCategoryById: (state) => (id) => {
      return state.categories.find(c => c.id === Number(id))
    },
    getCategoryName: (state) => (id) => {
      const cat = state.categories.find(c => c.id === Number(id))
      return cat ? cat.name : '未分类'
    }
  },
  actions: {
    loadCategories() {
      const data = localStorage.getItem('creativehub_categories')
      if (data) this.categories = JSON.parse(data)
    },
    saveCategories() {
      localStorage.setItem('creativehub_categories', JSON.stringify(this.categories))
    },
    fetchCategories() {
      this.loadCategories()
      return this.categories
    },
    updateWorksCount(categoryId, delta) {
      this.loadCategories()
      const cat = this.categories.find(c => c.id === Number(categoryId))
      if (cat) {
        cat.worksCount = Math.max(0, cat.worksCount + delta)
        this.saveCategories()
      }
    }
  }
})
