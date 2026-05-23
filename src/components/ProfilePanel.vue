<template>
  <div class="profile-overlay" @click.self="emit('close')">
    <div class="profile-card">
      <div class="profile-header">
        <h3>个人中心</h3>
        <el-button :icon="Close" circle size="small" @click="emit('close')" />
      </div>
      <div class="profile-body">
        <div class="profile-avatar">
          <el-avatar :size="72" :src="userStore.avatar" />
          <span class="change-avatar" @click="triggerUpload">更换头像</span>
        </div>
        <input
          ref="fileInput"
          type="file"
          accept="image/*"
          style="display: none"
          @change="handleAvatarUpload"
        />
        <el-form :model="form" label-width="80px">
          <el-form-item label="用户名">
            <el-input v-model="form.username" placeholder="请输入用户名" />
          </el-form-item>
          <el-form-item label="邮箱">
            <el-input v-model="form.email" placeholder="请输入邮箱" />
          </el-form-item>
          <el-form-item label="手机号">
            <el-input v-model="form.phone" placeholder="请输入手机号" />
          </el-form-item>
          <el-form-item label="角色">
            <el-input :model-value="form.role" disabled />
          </el-form-item>
        </el-form>
      </div>
      <div class="profile-footer">
        <el-button @click="emit('close')">取消</el-button>
        <el-button type="primary" @click="handleSave">保存</el-button>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref, reactive } from 'vue'
import { Close } from '@element-plus/icons-vue'
import { ElMessage } from 'element-plus'
import { useUserStore } from '@/store/user'

const emit = defineEmits<{ close: [] }>()

const userStore = useUserStore()

const form = reactive({
  username: userStore.name,
  email: userStore.email,
  phone: userStore.phone,
  role: '管理员',
})

const fileInput = ref<HTMLInputElement>()
const triggerUpload = () => fileInput.value?.click()

const handleAvatarUpload = (e: Event) => {
  const file = (e.target as HTMLInputElement).files?.[0]
  if (!file) return
  const reader = new FileReader()
  reader.onload = () => {
    userStore.setAvatar(reader.result as string)
    ElMessage.success('头像更换成功')
  }
  reader.readAsDataURL(file)
}

const handleSave = () => {
  userStore.setProfile(form.username, form.email, form.phone)
  ElMessage.success('个人信息保存成功')
  emit('close')
}
</script>

<style scoped>
.profile-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.3);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
}
.profile-card {
  width: 460px;
  background: #fff;
  border-radius: 20px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.2);
  overflow: hidden;
}
.profile-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px 24px 0;
}
.profile-header h3 {
  margin: 0;
  font-size: 18px;
  color: #303133;
}
.profile-body {
  padding: 24px;
}
.profile-avatar {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  margin-bottom: 24px;
}
.change-avatar {
  font-size: 13px;
  color: #409eff;
  cursor: pointer;
}
.change-avatar:hover {
  color: #337ecc;
}
.profile-footer {
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  padding: 0 24px 20px;
}
</style>
