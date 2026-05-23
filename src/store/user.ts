import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useUserStore = defineStore('user', () => {
  const name = ref(localStorage.getItem('profile_name') || '管理员')
  const avatar = ref(localStorage.getItem('avatar') || 'https://api.dicebear.com/9.x/initials/svg?seed=admin')
  const email = ref(localStorage.getItem('profile_email') || 'admin@news.com')
  const phone = ref(localStorage.getItem('profile_phone') || '13800000000')

  function setAvatar(url: string) {
    avatar.value = url
    localStorage.setItem('avatar', url)
  }

  function setProfile(n: string, e: string, p: string) {
    name.value = n
    email.value = e
    phone.value = p
    localStorage.setItem('profile_name', n)
    localStorage.setItem('profile_email', e)
    localStorage.setItem('profile_phone', p)
  }

  return { name, avatar, email, phone, setAvatar, setProfile }
})
