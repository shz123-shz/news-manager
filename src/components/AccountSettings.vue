<template>
  <div class="settings-overlay" @click.self="emit('close')">
    <div class="settings-card">
      <div class="settings-header">
        <h3>账号设置</h3>
        <el-button :icon="Close" circle size="small" @click="emit('close')" />
      </div>

      <div class="settings-body">
        <!-- 更换账号 -->
        <div class="section">
          <h4>更换账号</h4>
          <el-form :model="accountForm" label-width="80px">
            <el-form-item label="新账号">
              <el-input v-model="accountForm.newUsername" placeholder="请输入新账号" />
            </el-form-item>
            <el-form-item label="当前密码">
              <el-input v-model="accountForm.currentPass" type="password" placeholder="请输入当前密码" show-password />
            </el-form-item>
          </el-form>
          <el-button type="primary" plain size="small" @click="changeAccount">更换账号</el-button>
        </div>

        <el-divider />

        <!-- 修改密码 -->
        <div class="section">
          <h4>修改密码</h4>
          <el-form :model="passwordForm" label-width="80px">
            <el-form-item label="旧密码">
              <el-input v-model="passwordForm.oldPass" type="password" placeholder="请输入旧密码" show-password />
            </el-form-item>
            <el-form-item label="新密码">
              <el-input v-model="passwordForm.newPass" type="password" placeholder="请输入新密码" show-password />
            </el-form-item>
            <el-form-item label="确认密码">
              <el-input v-model="passwordForm.confirmPass" type="password" placeholder="请再次输入新密码" show-password />
            </el-form-item>
          </el-form>
          <el-button type="primary" plain size="small" @click="changePassword">修改密码</el-button>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { reactive } from 'vue'
import { Close } from '@element-plus/icons-vue'
import { ElMessage } from 'element-plus'

const emit = defineEmits<{ close: [] }>()

const accountForm = reactive({ newUsername: '', currentPass: '' })
const passwordForm = reactive({ oldPass: '', newPass: '', confirmPass: '' })

const changeAccount = () => {
  if (!accountForm.newUsername.trim() || !accountForm.currentPass.trim()) {
    ElMessage.warning('请填写完整')
    return
  }
  if (accountForm.currentPass !== '123456') {
    ElMessage.error('当前密码错误')
    return
  }
  localStorage.setItem('profile_name', accountForm.newUsername.trim())
  ElMessage.success('账号更换成功，重新登录后生效')
  accountForm.newUsername = ''
  accountForm.currentPass = ''
}

const changePassword = () => {
  if (!passwordForm.oldPass.trim() || !passwordForm.newPass.trim() || !passwordForm.confirmPass.trim()) {
    ElMessage.warning('请填写完整')
    return
  }
  if (passwordForm.oldPass !== '123456') {
    ElMessage.error('旧密码错误')
    return
  }
  if (passwordForm.newPass.length < 6) {
    ElMessage.warning('新密码至少6位')
    return
  }
  if (passwordForm.newPass !== passwordForm.confirmPass) {
    ElMessage.warning('两次输入的密码不一致')
    return
  }
  ElMessage.success('密码修改成功（当前为模拟，未持久化）')
  passwordForm.oldPass = ''
  passwordForm.newPass = ''
  passwordForm.confirmPass = ''
}
</script>

<style scoped>
.settings-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.3);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
}
.settings-card {
  width: 460px;
  background: #fff;
  border-radius: 20px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.2);
}
.settings-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px 24px 0;
}
.settings-header h3 {
  margin: 0;
  font-size: 18px;
  color: #303133;
}
.settings-body {
  padding: 24px;
}
.section h4 {
  margin: 0 0 16px;
  font-size: 14px;
  color: #606266;
}
.section .el-button {
  margin-top: 4px;
}
</style>
