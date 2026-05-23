import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export interface NewsItem {
  id: number
  title: string
  author: string
}

export const useNewsStore = defineStore('news', () => {
  const list = ref<NewsItem[]>([
    { id: 1, title: 'Vue 3.5 正式发布', author: '尤雨溪' },
    { id: 2, title: 'Pinia 成为 Vue 官方推荐状态管理', author: 'Eduardo' },
    { id: 3, title: 'Vite 6.0 构建速度再创新高', author: 'Evan You' },
    { id: 4, title: 'Element Plus 2.14 更新日志', author: 'Element Team' },
    { id: 5, title: 'TypeScript 5.7 新特性一览', author: 'Microsoft' },
    { id: 6, title: 'ES2025 标准正式定稿', author: 'TC39' },
  ])

  const total = computed(() => list.value.length)
  const authorCount = computed(() => new Set(list.value.map(n => n.author)).size)

  function add(item: NewsItem) {
    list.value.push(item)
  }

  function update(id: number, title: string, author: string) {
    const item = list.value.find(n => n.id === id)
    if (item) {
      item.title = title
      item.author = author
    }
  }

  function remove(id: number) {
    list.value = list.value.filter(n => n.id !== id)
  }

  return { list, total, authorCount, add, update, remove }
})
