<template>
  <div class="home-page">
    <!-- 顶部欢迎区 -->
    <div class="welcome-bar">
      <div class="welcome-text">
        <h2>首页概览</h2>
        <p>新闻管理系统 · 共 <span>{{ newsCount }}</span> 条新闻</p>
      </div>
      <div class="user-area">
        <el-button type="primary" @click="addNews" :icon="Plus">新增新闻</el-button>

        <el-dropdown trigger="click">
          <div class="avatar-wrap">
            <el-avatar :size="36" :src="userStore.avatar" />
            <span class="user-name">{{ userStore.name }}</span>
            <el-icon class="arrow-icon"><ArrowDown /></el-icon>
          </div>
          <template #dropdown>
            <el-dropdown-menu>
              <el-dropdown-item>
                <div class="dropdown-item">
                  <el-avatar :size="48" :src="userStore.avatar" />
                  <div class="dropdown-user">
                    <div class="dropdown-name">{{ userStore.name }}</div>
                    <div class="dropdown-role">管理员</div>
                  </div>
                </div>
              </el-dropdown-item>
              <el-divider style="margin: 4px 0" />
              <el-dropdown-item :icon="Camera" @click="triggerUpload">
                <span>更换头像</span>
              </el-dropdown-item>
              <el-divider style="margin: 4px 0" />
              <el-dropdown-item :icon="UserFilled">
                <span @click="goProfile">个人中心</span>
              </el-dropdown-item>
              <el-dropdown-item :icon="Setting">
                <span @click="goSettings">账号设置</span>
              </el-dropdown-item>
              <el-divider style="margin: 4px 0" />
              <el-dropdown-item :icon="SwitchButton">
                <span @click="handleLogout" class="logout-text">退出登录</span>
              </el-dropdown-item>
            </el-dropdown-menu>
          </template>
        </el-dropdown>

        <!-- 隐藏的文件选择框，用于上传头像 -->
        <input
          ref="fileInput"
          type="file"
          accept="image/*"
          style="display: none"
          @change="handleAvatarUpload"
        />
      </div>
    </div>

    <!-- 统计卡片 -->
    <el-row :gutter="16" class="stats-row">
      <el-col :span="8">
        <el-card shadow="hover" class="stat-card">
          <div class="stat-content">
            <el-icon class="stat-icon" color="#409eff"><Collection /></el-icon>
            <div class="stat-info">
              <div class="stat-num">{{ newsCount }}</div>
              <div class="stat-label">新闻总数</div>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="8">
        <el-card shadow="hover" class="stat-card">
          <div class="stat-content">
            <el-icon class="stat-icon" color="#67c23a"><View /></el-icon>
            <div class="stat-info">
              <div class="stat-num">{{ todayCount }}</div>
              <div class="stat-label">今日发布</div>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="8">
        <el-card shadow="hover" class="stat-card">
          <div class="stat-content">
            <el-icon class="stat-icon" color="#e6a23c"><User /></el-icon>
            <div class="stat-info">
              <div class="stat-num">{{ authorCount }}</div>
              <div class="stat-label">作者数量</div>
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>

    <!-- 搜索栏 -->
    <div class="search-bar">
      <el-input
        v-model="searchKeyword"
        placeholder="输入关键词搜索新闻..."
        clearable
        :prefix-icon="Search"
        class="search-input"
        @keyup.enter="searchNews"
      />
      <el-button type="primary" @click="searchNews" :icon="Search">搜索</el-button>
    </div>

    <!-- 新闻卡片网格 -->
    <el-row :gutter="16" v-if="filteredNews.length > 0">
      <el-col
        v-for="news in filteredNews"
        :key="news.id"
        :xs="24"
        :sm="12"
        :lg="8"
      >
        <el-card shadow="hover" class="news-card">
          <template #header>
            <div class="card-header">
              <span class="news-title">{{ news.title }}</span>
              <el-tag size="small" type="info">#{{ news.id }}</el-tag>
            </div>
          </template>
          <div class="card-body">
            <div class="news-author">
              <el-icon><User /></el-icon>
              <span>{{ news.author }}</span>
            </div>
            <div class="card-actions">
              <el-button size="small" type="primary" plain @click="editNews(news)" :icon="Edit">编辑</el-button>
              <el-button size="small" type="danger" plain @click="deleteNews(news.id)" :icon="Delete">删除</el-button>
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>
    <el-empty v-else description="暂无新闻数据" />

    <!-- 浏览量曲线图 -->
    <div class="chart-card">
      <div class="chart-title">📈 近7天浏览量统计</div>
      <div ref="chartRef" class="chart-box" />
    </div>

    <!-- 新增/编辑对话框 -->
    <el-dialog
      v-model="dialogVisible"
      :title="isEditing ? '编辑新闻' : '新增新闻'"
      width="480px"
      destroy-on-close
    >
    <!-- 表单内容 -->
      <el-form :model="form" label-width="80px">
        <el-form-item label="新闻标题">
          <el-input v-model="form.title" placeholder="请输入新闻标题" maxlength="30" show-word-limit />
        </el-form-item>
        <el-form-item label="发布者">
          <el-input v-model="form.author" placeholder="请输入发布者名称" maxlength="15" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="submitForm">确定</el-button>
      </template>
    </el-dialog>

    <ProfilePanel
      v-if="showProfile"
      @close="showProfile = false"
    />

    <AccountSettings
      v-if="showSettings"
      @close="showSettings = false"
    />
  </div>
</template>



<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted, nextTick, unref } from 'vue'
import { useRouter } from 'vue-router'
import { Search, Plus, Edit, Delete, Collection, View, User, ArrowDown, UserFilled, Setting, SwitchButton, Camera } from '@element-plus/icons-vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import * as echarts from 'echarts'
import ProfilePanel from './ProfilePanel.vue'
import AccountSettings from './AccountSettings.vue'
import { useNewsStore } from '@/store/news'
import { useUserStore } from '@/store/user'
import type { NewsItem } from '@/store/news'

const router = useRouter()
const newsStore = useNewsStore()
const userStore = useUserStore()
const newsCount = computed(() => unref(newsStore.list).length)

// --- 搜索 ---
const searchKeyword = ref('')// 搜索关键词
const filteredNews = computed(() => {
  if (!searchKeyword.value.trim()) return newsStore.list.value
  const kw = searchKeyword.value.trim().toLowerCase()// 搜索逻辑：标题或作者包含关键词（不区分大小写）
  return newsStore.list.value.filter(
    n => n.title.toLowerCase().includes(kw) || n.author.toLowerCase().includes(kw)
  )
})// 搜索结果由 computed 自动计算，无需额外函数，但可以在 searchNews 中做其他逻辑

const searchNews = () => {
  // 搜索由 computed 自动完成，这里可以做其他逻辑
}

// --- 统计 ---
const todayCount = computed(() => 2) // 模拟今日发布
const authorCount = computed(() => newsStore.authorCount)

// --- 新增/编辑 ---
const dialogVisible = ref(false)// 对话框显示状态
const isEditing = ref(false)// 编辑状态标志
const editingId = ref<number | null>(null)// 当前编辑的新闻ID
const form = ref({ title: '', author: '' })// 表单数据

// --- 用户信息 ---
const fileInput = ref<HTMLInputElement>()

const triggerUpload = () => {
  fileInput.value?.click()
}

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

// --- 浏览量图表 ---
const chartRef = ref<HTMLDivElement>()
let chartInstance: echarts.ECharts | null = null

// 初始化图表函数：设置图表实例和配置项
const initChart = () => {
  if (!chartRef.value) return
  chartInstance = echarts.init(chartRef.value)

  const days = ['5/13', '5/14', '5/15', '5/16', '5/17', '5/18', '5/19']
  chartInstance.setOption({
    tooltip: { trigger: 'axis' },
    legend: { data: ['总浏览量', '今日浏览'], bottom: 0 },
    grid: { left: 10, right: 20, top: 20, bottom: 40 },
    xAxis: { type: 'category', data: days, axisLine: { lineStyle: { color: '#cbd5e1' } } },
    yAxis: { type: 'value', splitLine: { lineStyle: { color: '#f1f5f9' } } },
    series: [
      {
        name: '总浏览量',
        type: 'line',
        smooth: true,
        data: [820, 932, 901, 1134, 1290, 1487, 1623],
        lineStyle: { color: '#3b82f6', width: 3 },
        itemStyle: { color: '#3b82f6' },
        areaStyle: { color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
          { offset: 0, color: 'rgba(59,130,246,0.25)' },
          { offset: 1, color: 'rgba(59,130,246,0.02)' }
        ])},
      },
      {
        name: '今日浏览',
        type: 'line',
        smooth: true,
        data: [120, 142, 138, 156, 184, 209, 247],
        lineStyle: { color: '#67c23a', width: 2 },
        itemStyle: { color: '#67c23a' },
      },
    ],
  })
}

onMounted(() => {
  nextTick(() => initChart())
  window.addEventListener('resize', () => chartInstance?.resize())
})

onUnmounted(() => {
  chartInstance?.dispose()
})

// --- 头像下拉菜单 ---
const showProfile = ref(false)// 显示个人中心面板
const goProfile = () => { showProfile.value = true }
const showSettings = ref(false)
const goSettings = () => { showSettings.value = true }

// 退出登录：清除 token 并跳转到登录页
const handleLogout = () => {
  localStorage.removeItem('token')
  router.push('/login')
}

// --- 操作函数 ---
const addNews = () => {
  isEditing.value = false// 新增时不需要编辑ID
  editingId.value = null// 清空表单数据
  form.value = { title: '', author: '' }// 打开对话框
  dialogVisible.value = true
}

// 编辑新闻时，预填充表单数据
const editNews = (news: NewsItem) => {
  isEditing.value = true// 设置编辑状态和当前编辑的新闻ID
  editingId.value = news.id
  form.value = { title: news.title, author: news.author }
  dialogVisible.value = true
}

const submitForm = () => {
  if (!form.value.title.trim() || !form.value.author.trim()) {
    ElMessage.warning('请填写完整信息')
    return
  }
  if (isEditing.value && editingId.value !== null) {
    newsStore.update(editingId.value, form.value.title.trim(), form.value.author.trim())
    ElMessage.success('修改成功')
  } else {
    const newId = Math.max(0, ...newsStore.list.value.map(n => n.id)) + 1
    newsStore.add({ id: newId, title: form.value.title.trim(), author: form.value.author.trim() })
    ElMessage.success('新增成功')
  }
  dialogVisible.value = false
}

const deleteNews = (id: number) => {
  ElMessageBox.confirm('确定删除该新闻吗？', '提示', {
    type: 'warning',
    confirmButtonText: '删除',
    cancelButtonText: '取消',
  }).then(() => {
    newsStore.remove(id)
    ElMessage.success('删除成功')
  }).catch(() => {})
}
</script>




<style scoped>
.home-page {
  max-width: 1200px;
  margin: 0 auto;
}

/* 顶部欢迎区 */
.welcome-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}
.welcome-bar h2 {
  margin: 0;
  font-size: 22px;
  color: #303133;
}
.welcome-bar p {
  margin: 4px 0 0;
  font-size: 13px;
  color: #909399;
}
.welcome-bar p span {
  color: #409eff;
  font-weight: 600;
}

/* 统计卡片 */
.stats-row {
  margin-bottom: 20px;
}
.stat-card .stat-content {
  display: flex;
  align-items: center;
  gap: 16px;
}
.stat-icon {
  font-size: 40px;
}
.stat-num {
  font-size: 24px;
  font-weight: 700;
  color: #303133;
}
.stat-label {
  font-size: 13px;
  color: #909399;
  margin-top: 2px;
}

/* 搜索栏 */
.search-bar {
  display: flex;
  gap: 12px;
  margin-bottom: 20px;
}
.search-input {
  max-width: 360px;
}

/* 浏览量图表卡片 — 与统计卡片风格统一 */
.chart-card {
  background: linear-gradient(145deg, #ffffff 0%, #f8f9ff 100%);
  border-radius: 28px;
  box-shadow: 0 20px 35px -12px rgba(0, 32, 64, 0.18),
              0 0 0 1px rgba(156, 180, 204, 0.2);
  padding: 20px 24px 28px 24px;
  margin-bottom: 20px;
  transition: box-shadow 0.2s ease;
}
.chart-card:hover {
  box-shadow: 0 24px 40px -14px rgba(0, 80, 120, 0.25),
              0 0 0 1px rgba(64, 128, 255, 0.3);
}
.chart-title {
  font-size: 1rem;
  font-weight: 600;
  background: linear-gradient(135deg, #1e6f9f, #3b82f6);
  background-clip: text;
  -webkit-background-clip: text;
  color: transparent;
  border-left: 4px solid #3b82f6;
  padding-left: 12px;
  margin-bottom: 16px;
}
.chart-box {
  width: 100%;
  height: 320px;
}

/* 新闻卡片网格 */
.news-card {
  margin-bottom: 16px;
  transition: transform 0.2s;
}
.news-card:hover {
  transform: translateY(-2px);
}
.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.news-title {
  font-weight: 600;
  font-size: 15px;
  color: #303133;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.card-body {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.news-author {
  display: flex;
  align-items: center;
  gap: 6px;
  color: #909399;
  font-size: 13px;
}
.card-actions {
  display: flex;
  gap: 8px;
}

/* 用户头像区域 */
.user-area {
  display: flex;
  align-items: center;
  gap: 16px;
}
.avatar-wrap {
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  padding: 4px 8px;
  border-radius: 8px;
  transition: background 0.2s;
}
.avatar-wrap:hover {
  background: #f0f2f5;
}
.user-name {
  font-size: 14px;
  color: #303133;
}
.arrow-icon {
  font-size: 12px;
  color: #909399;
  transition: transform 0.2s;
}

/* 下拉面板内用户信息 */
.dropdown-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 4px 0;
}
.dropdown-name {
  font-size: 15px;
  font-weight: 600;
  color: #303133;
}
.dropdown-role {
  font-size: 12px;
  color: #909399;
  margin-top: 2px;
}
.logout-text {
  color: #e6a23c;
}
</style>
