<template>
  <div class="login-page">
    <!-- 动态装饰圆 -->
    <div class="bg-bubble bubble-1" />
    <div class="bg-bubble bubble-2" />
    <div class="bg-bubble bubble-3" />

    <div class="login-card">
      <!-- Logo 区 -->
      <div class="card-top">
        <div class="logo-icon">
          <el-icon :size="28" color="#fff"><DataAnalysis /></el-icon>
        </div>
        <h1>新闻管理系统</h1>
        <p>登录您的账号以继续</p>
      </div>

      <!-- 表单 -->
      <el-form :model="form" class="login-form" @submit.prevent>
        <el-form-item label="用户名">
          <el-input
            v-model="form.username"
            placeholder="admin"
            :prefix-icon="User"
            size="large"
            clearable
          />
        </el-form-item>
        <el-form-item label="密码">
          <el-input
            v-model="form.password"
            type="password"
            placeholder="123456"
            :prefix-icon="Lock"
            size="large"
            show-password
            @keyup.enter="handleLogin"
          />
        </el-form-item>
        <el-form-item>
          <el-button
            type="primary"
            class="login-btn"
            size="large"
            :loading="loading"
            @click="handleLogin"
          >
            {{ loading ? '登录中...' : '登 录' }}
          </el-button>
        </el-form-item>
      </el-form>

      <div class="login-footer">
        <el-icon><InfoFilled /></el-icon>
        测试账号：admin / 123456
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup name="Login">
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { User, Lock, DataAnalysis, InfoFilled } from '@element-plus/icons-vue'

const emit = defineEmits(['login-success'])
const router = useRouter()
const loading = ref(false)
const form = reactive({
  username: '',
  password: ''
})

function handleLogin() {
  if (!form.username.trim() || !form.password.trim()) {
    ElMessage.warning('请输入用户名和密码')
    return
  }

  loading.value = true
  // 模拟异步请求
  setTimeout(() => {
    loading.value = false
    if (form.username === 'admin' && form.password === '123456') {
      localStorage.setItem('token', 'fake-token')
      ElMessage.success('登录成功')
      emit('login-success')
      router.push('/main')
    } else {
      ElMessage.error('用户名或密码错误')
    }
  }, 600)
}
</script>

<style scoped>
.login-page {
  position: relative;
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 24px;
  background: #f8fafc;
  overflow: hidden;
}

/* 动态装饰圆 — 使用 cyan 色系 */
.bg-bubble {
  position: absolute;
  border-radius: 50%;
  opacity: 0.12;
  animation: float 14s ease-in-out infinite;
}
.bubble-1 {
  width: 480px;
  height: 480px;
  background: #0891B2;
  top: -160px;
  right: -100px;
  animation-delay: 0s;
}
.bubble-2 {
  width: 320px;
  height: 320px;
  background: #22D3EE;
  bottom: -120px;
  left: -80px;
  animation-delay: -4s;
  animation-duration: 18s;
}
.bubble-3 {
  width: 200px;
  height: 200px;
  background: #06B6D4;
  top: 40%;
  left: 15%;
  animation-delay: -8s;
  animation-duration: 11s;
}

@keyframes float {
  0%, 100% {
    transform: translate(0, 0) scale(1);
  }
  33% {
    transform: translate(24px, -36px) scale(1.04);
  }
  66% {
    transform: translate(-18px, 16px) scale(0.96);
  }
}

/* 卡片 */
.login-card {
  position: relative;
  z-index: 1;
  width: 400px;
  background: #fff;
  border-radius: 20px;
  padding: 48px 40px 36px;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05),
              0 10px 30px -8px rgba(0, 0, 0, 0.1);
}

/* Logo 区 */
.card-top {
  text-align: center;
  margin-bottom: 36px;
}
.logo-icon {
  width: 52px;
  height: 52px;
  border-radius: 14px;
  background: linear-gradient(135deg, #0891B2, #06B6D4);
  display: inline-flex;
  justify-content: center;
  align-items: center;
  margin-bottom: 16px;
}
.card-top h1 {
  margin: 0;
  font-size: 22px;
  font-weight: 700;
  color: #164E63;
}
.card-top p {
  margin: 6px 0 0;
  font-size: 14px;
  color: #64748B;
}

/* 表单 */
.login-form :deep(.el-form-item__label) {
  font-weight: 500;
  color: #334155;
  font-size: 14px;
  margin-bottom: 4px;
}
.login-form :deep(.el-input__wrapper) {
  border-radius: 10px;
  box-shadow: 0 0 0 1px #E2E8F0 inset;
  transition: box-shadow 0.2s, background 0.2s;
}
.login-form :deep(.el-input__wrapper:hover) {
  box-shadow: 0 0 0 1px #94A3B8 inset;
}
.login-form :deep(.el-input__wrapper.is-focus) {
  box-shadow: 0 0 0 2px #0891B2 inset !important;
}
.login-form :deep(.el-form-item) {
  margin-bottom: 20px;
}

/* 按钮 */
.login-btn {
  width: 100%;
  border-radius: 10px;
  font-size: 16px;
  letter-spacing: 4px;
  height: 44px;
  background: #0891B2;
  border: none;
  transition: background 0.2s, transform 0.15s;
}
.login-btn:hover {
  background: #0E7490;
}
.login-btn:active {
  transform: scale(0.98);
}

/* 底部提示 */
.login-footer {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  font-size: 13px;
  color: #94A3B8;
}
</style>
