<template>
  <div class="settings-page">
    <h2 class="card-title">⚙️ 系统设置</h2>

    <div class="settings-grid">
      <!-- 基本信息 -->
      <div class="setting-card">
        <h3 class="card-heading"><el-icon><Setting /></el-icon> 基本信息</h3>
        <el-form :model="basicForm" label-width="100px">
          <el-form-item label="网站名称">
            <el-input v-model="basicForm.siteName" placeholder="请输入网站名称" maxlength="20" show-word-limit />
          </el-form-item>
          <el-form-item label="网站描述">
            <el-input v-model="basicForm.description" type="textarea" :rows="3" placeholder="请输入网站描述" maxlength="200" show-word-limit />
          </el-form-item>
          <el-form-item label="关键词">
            <el-input v-model="basicForm.keywords" placeholder="多个关键词用逗号分隔" />
          </el-form-item>
          <el-form-item label="Logo URL">
            <el-input v-model="basicForm.logoUrl" placeholder="请输入 Logo 图片地址" />
          </el-form-item>
          <el-form-item label="备案号">
            <el-input v-model="basicForm.icp" placeholder="例如：京ICP备XXXXXXXX号" />
          </el-form-item>
        </el-form>
      </div>

      <!-- 功能开关 -->
      <div class="setting-card">
        <h3 class="card-heading"><el-icon><Switch /></el-icon> 功能开关</h3>
        <el-form label-width="140px">
          <el-form-item label="开放用户注册">
            <el-switch v-model="features.allowRegister" />
          </el-form-item>
          <el-form-item label="评论审核">
            <el-switch v-model="features.commentReview" />
          </el-form-item>
          <el-form-item label="邮件通知">
            <el-switch v-model="features.emailNotify" />
          </el-form-item>
          <el-form-item label="维护模式">
            <el-switch v-model="features.maintenance" />
          </el-form-item>
          <el-form-item label="验证码">
            <el-switch v-model="features.captcha" />
          </el-form-item>
        </el-form>
      </div>

      <!-- 安全设置 -->
      <div class="setting-card">
        <h3 class="card-heading"><el-icon><Lock /></el-icon> 安全设置</h3>
        <el-form label-width="120px">
          <el-form-item label="登录失败锁定次数">
            <el-input-number v-model="security.loginRetry" :min="3" :max="10" />
          </el-form-item>
          <el-form-item label="会话超时(分钟)">
            <el-input-number v-model="security.sessionTimeout" :min="15" :max="480" :step="15" />
          </el-form-item>
          <el-form-item label="密码最小长度">
            <el-input-number v-model="security.passMinLen" :min="6" :max="32" />
          </el-form-item>
          <el-form-item label="强制修改初始密码">
            <el-switch v-model="security.forcePassChange" />
          </el-form-item>
        </el-form>
      </div>
    </div>

    <!-- 操作按钮 -->
    <div class="actions">
      <el-button type="primary" class="save-btn" :icon="Select" @click="saveSettings">保存设置</el-button>
      <el-button class="reset-btn" :icon="Refresh" @click="resetSettings">恢复默认</el-button>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { reactive } from 'vue'
import { Setting, Switch, Lock, Select, Refresh } from '@element-plus/icons-vue'
import { ElMessage, ElMessageBox } from 'element-plus'

const basicForm = reactive({
  siteName: '新闻管理系统',
  description: '专业的新闻管理与发布平台',
  keywords: '新闻,管理系统,发布',
  logoUrl: '',
  icp: '',
})

const features = reactive({
  allowRegister: false,
  commentReview: true,
  emailNotify: true,
  maintenance: false,
  captcha: true,
})

const security = reactive({
  loginRetry: 5,
  sessionTimeout: 120,
  passMinLen: 8,
  forcePassChange: true,
})

const saveSettings = () => {
  const allSettings = { basic: { ...basicForm }, features: { ...features }, security: { ...security } }
  localStorage.setItem('siteSettings', JSON.stringify(allSettings))
  console.log('设置已保存：', allSettings)
  ElMessage.success('设置保存成功')
}

const resetSettings = () => {
  ElMessageBox.confirm('确定恢复默认设置吗？', '提示', { type: 'warning' }).then(() => {
    basicForm.siteName = '新闻管理系统'
    basicForm.description = '专业的新闻管理与发布平台'
    basicForm.keywords = '新闻,管理系统,发布'
    basicForm.logoUrl = ''
    basicForm.icp = ''
    features.allowRegister = false
    features.commentReview = true
    features.emailNotify = true
    features.maintenance = false
    features.captcha = true
    security.loginRetry = 5
    security.sessionTimeout = 120
    security.passMinLen = 8
    security.forcePassChange = true
    ElMessage.success('已恢复默认设置')
  }).catch(() => {})
}
</script>

<style scoped>
.settings-page { max-width: 1000px; margin: 0 auto; }

/* 页面标题 — 与 demo3 .card-title 一致 */
.card-title {
  margin: 0 0 24px 0;
  font-size: 1.5rem;
  font-weight: 600;
  background: linear-gradient(135deg, #1e6f9f, #3b82f6);
  background-clip: text;
  -webkit-background-clip: text;
  color: transparent;
  border-left: 5px solid #3b82f6;
  padding-left: 16px;
  letter-spacing: -0.2px;
}

/* 卡片网格 */
.settings-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(420px, 1fr));
  gap: 24px;
  margin-bottom: 28px;
}

/* 单个设置卡片 — 完全匹配 demo3 .news-tree-card */
.setting-card {
  background: linear-gradient(145deg, #ffffff 0%, #f8f9ff 100%);
  border-radius: 28px;
  box-shadow: 0 20px 35px -12px rgba(0, 32, 64, 0.18),
              0 0 0 1px rgba(156, 180, 204, 0.2);
  padding: 24px 28px 28px 28px;
  transition: box-shadow 0.2s ease;
}
.setting-card:hover {
  box-shadow: 0 24px 40px -14px rgba(0, 80, 120, 0.25),
              0 0 0 1px rgba(64, 128, 255, 0.3);
}

/* 卡片内标题 — 蓝色渐变字 + 图标 */
.card-heading {
  display: flex;
  align-items: center;
  gap: 8px;
  margin: 0 0 22px 0;
  font-size: 1.1rem;
  font-weight: 600;
  background: linear-gradient(135deg, #1e6f9f, #3b82f6);
  background-clip: text;
  -webkit-background-clip: text;
  color: transparent;
  border-left: 4px solid #3b82f6;
  padding-left: 12px;
}

/* 表单行 */
.setting-card :deep(.el-form-item) { margin-bottom: 18px; }
.setting-card :deep(.el-form-item:last-child) { margin-bottom: 0; }
.setting-card :deep(.el-form-item__label) {
  font-weight: 500;
  color: #334155;
}

/* 输入框 */
.setting-card :deep(.el-input__wrapper),
.setting-card :deep(.el-textarea__inner) {
  border-radius: 10px;
  background: #f8fafc;
  transition: box-shadow 0.2s, background 0.2s;
}
.setting-card :deep(.el-input__wrapper:hover),
.setting-card :deep(.el-textarea__inner:hover) {
  background: #fff;
  box-shadow: 0 0 0 1px #93c5fd inset;
}
.setting-card :deep(.el-input__wrapper.is-focus) {
  box-shadow: 0 0 0 2px #3b82f6 inset !important;
}
.setting-card :deep(.el-input-number .el-input__wrapper) {
  border-radius: 10px;
}

/* 操作按钮 */
.actions { display: flex; gap: 12px; }
.save-btn {
  border-radius: 40px;
  padding: 8px 28px;
  font-weight: 500;
}
.reset-btn {
  border-radius: 40px;
  padding: 8px 28px;
  font-weight: 500;
}
</style>
