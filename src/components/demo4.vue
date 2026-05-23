<template>
  <div class="comment-page">
    <!-- 顶部 -->
    <div class="page-top">
      <h2 class="card-title">💬 评论管理</h2>
      <el-button type="danger" plain class="batch-btn" :icon="Delete" @click="batchDelete" :disabled="selectedIds.length === 0">
        批量删除 ({{ selectedIds.length }})
      </el-button>
    </div>

    <!-- 统计卡片 -->
    <div class="stat-card">
      <div class="stat-item stat-total">
        <div class="stat-num">{{ totalComments }}</div>
        <div class="stat-label">总评论</div>
      </div>
      <div class="stat-item stat-approved">
        <div class="stat-num">{{ approvedCount }}</div>
        <div class="stat-label">已通过</div>
      </div>
      <div class="stat-item stat-pending">
        <div class="stat-num">{{ pendingCount }}</div>
        <div class="stat-label">待审核</div>
      </div>
      <div class="stat-item stat-rejected">
        <div class="stat-num">{{ rejectedCount }}</div>
        <div class="stat-label">已拒绝</div>
      </div>
    </div>

    <!-- 搜索栏 -->
    <div class="toolbar">
      <el-input
        v-model="searchKeyword"
        placeholder="搜索评论内容或评论人..."
        :prefix-icon="Search"
        clearable
        class="search-input"
      />
      <el-select v-model="statusFilter" placeholder="审核状态" clearable class="status-select">
        <el-option label="已通过" value="approved" />
        <el-option label="待审核" value="pending" />
        <el-option label="已拒绝" value="rejected" />
      </el-select>
      <el-select v-model="newsFilter" placeholder="按新闻筛选" clearable class="news-select">
        <el-option
          v-for="news in newsOptions"
          :key="news.id"
          :label="news.title"
          :value="news.id"
        />
      </el-select>
    </div>

    <!-- 评论表格卡片 -->
    <div class="table-card">
      <el-table
        :data="filteredComments"
        style="width: 100%"
        @selection-change="handleSelectionChange"
        stripe
      >
        <el-table-column type="selection" width="45" />
        <el-table-column prop="id" label="ID" width="60" />
        <el-table-column prop="content" label="评论内容" min-width="240" show-overflow-tooltip />
        <el-table-column prop="newsTitle" label="所属新闻" width="160" show-overflow-tooltip />
        <el-table-column prop="user" label="评论人" width="100">
          <template #default="{ row }">
            <div class="user-cell">
              <el-avatar :size="24" :src="row.avatar" />
              <span>{{ row.user }}</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column prop="time" label="时间" width="160" sortable />
        <el-table-column prop="status" label="状态" width="90" align="center">
          <template #default="{ row }">
            <el-tag v-if="row.status === 'approved'" type="success" size="small">已通过</el-tag>
            <el-tag v-else-if="row.status === 'pending'" type="warning" size="small">待审核</el-tag>
            <el-tag v-else type="danger" size="small">已拒绝</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="200" fixed="right">
          <template #default="{ row }">
            <el-button
              v-if="row.status === 'pending'"
              size="small"
              type="success"
              link
              :icon="Select"
              @click="approveComment(row.id)"
            >通过</el-button>
            <el-button
              v-if="row.status === 'pending'"
              size="small"
              type="danger"
              link
              :icon="Close"
              @click="rejectComment(row.id)"
            >拒绝</el-button>
            <el-button
              size="small"
              type="danger"
              link
              :icon="Delete"
              @click="deleteComment(row.id)"
            >删除</el-button>
          </template>
        </el-table-column>
      </el-table>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref, computed } from 'vue'
import { Search, Select, Close, Delete } from '@element-plus/icons-vue'
import { ElMessage, ElMessageBox } from 'element-plus'

interface Comment {
  id: number
  content: string
  newsId: number
  newsTitle: string
  user: string
  avatar: string
  time: string
  status: 'approved' | 'pending' | 'rejected'
}

const comments = ref<Comment[]>([
  { id: 1, content: '这篇新闻写得很好，信息量很大！', newsId: 1, newsTitle: 'Vue 3.5 正式发布', user: '张三', avatar: 'https://api.dicebear.com/9.x/initials/svg?seed=zs', time: '2026-05-15 14:30', status: 'approved' },
  { id: 2, content: '期待已久的功能终于来了，点赞', newsId: 1, newsTitle: 'Vue 3.5 正式发布', user: '李四', avatar: 'https://api.dicebear.com/9.x/initials/svg?seed=ls', time: '2026-05-15 16:20', status: 'approved' },
  { id: 3, content: '这篇文章内容不实，建议核实后再发布', newsId: 3, newsTitle: 'Vite 6.0 构建速度再创新高', user: '王五', avatar: 'https://api.dicebear.com/9.x/initials/svg?seed=ww', time: '2026-05-16 09:00', status: 'pending' },
  { id: 4, content: '广告垃圾信息，请管理员删除!!!!!!!!', newsId: 2, newsTitle: 'Pinia 成为 Vue 官方推荐', user: '广告号001', avatar: 'https://api.dicebear.com/9.x/initials/svg?seed=ad', time: '2026-05-16 10:15', status: 'pending' },
  { id: 5, content: '什么玩意，写的太差了', newsId: 5, newsTitle: 'TypeScript 5.7 新特性一览', user: '匿名用户', avatar: 'https://api.dicebear.com/9.x/initials/svg?seed=nm', time: '2026-05-16 11:40', status: 'rejected' },
  { id: 6, content: '请问有详细的教程链接吗？', newsId: 4, newsTitle: 'Element Plus 2.14 更新日志', user: '小明', avatar: 'https://api.dicebear.com/9.x/initials/svg?seed=xm', time: '2026-05-17 08:20', status: 'approved' },
  { id: 7, content: '支持国产技术！中国加油！', newsId: 6, newsTitle: 'ES2025 标准正式定稿', user: '爱国青年', avatar: 'https://api.dicebear.com/9.x/initials/svg?seed=ag', time: '2026-05-17 12:00', status: 'pending' },
  { id: 8, content: '小编整理得很用心，收藏了', newsId: 4, newsTitle: 'Element Plus 2.14 更新日志', user: '前端新人', avatar: 'https://api.dicebear.com/9.x/initials/svg?seed=qd', time: '2026-05-17 15:30', status: 'approved' },
])

const searchKeyword = ref('')
const statusFilter = ref('')
const newsFilter = ref<number | ''>('')
const selectedIds = ref<number[]>([])

const newsOptions = computed(() => {
  const set = new Map<number, string>()
  comments.value.forEach(c => set.set(c.newsId, c.newsTitle))
  return Array.from(set.entries()).map(([id, title]) => ({ id, title }))
})

// 统计
const totalComments = computed(() => comments.value.length)
const approvedCount = computed(() => comments.value.filter(c => c.status === 'approved').length)
const pendingCount = computed(() => comments.value.filter(c => c.status === 'pending').length)
const rejectedCount = computed(() => comments.value.filter(c => c.status === 'rejected').length)

// 筛选
const filteredComments = computed(() => {
  let result = comments.value
  if (statusFilter.value) {
    result = result.filter(c => c.status === statusFilter.value)
  }
  if (newsFilter.value !== '') {
    result = result.filter(c => c.newsId === newsFilter.value)
  }
  if (searchKeyword.value.trim()) {
    const kw = searchKeyword.value.trim().toLowerCase()
    result = result.filter(c => c.content.toLowerCase().includes(kw) || c.user.toLowerCase().includes(kw))
  }
  return result
})

// 表格多选
const handleSelectionChange = (rows: Comment[]) => {
  selectedIds.value = rows.map(r => r.id)
}

// 操作
const approveComment = (id: number) => {
  const item = comments.value.find(c => c.id === id)
  if (item) {
    item.status = 'approved'
    ElMessage.success('评论已通过')
  }
}

const rejectComment = (id: number) => {
  const item = comments.value.find(c => c.id === id)
  if (item) {
    item.status = 'rejected'
    ElMessage.success('评论已拒绝')
  }
}

const deleteComment = (id: number) => {
  ElMessageBox.confirm('确定删除该评论吗？', '提示', { type: 'warning' }).then(() => {
    comments.value = comments.value.filter(c => c.id !== id)
    ElMessage.success('删除成功')
  }).catch(() => {})
}

const batchDelete = () => {
  if (selectedIds.value.length === 0) return
  ElMessageBox.confirm(`确定删除选中的 ${selectedIds.value.length} 条评论吗？`, '批量删除', { type: 'warning' }).then(() => {
    const ids = new Set(selectedIds.value)
    comments.value = comments.value.filter(c => !ids.has(c.id))
    selectedIds.value = []
    ElMessage.success('批量删除成功')
  }).catch(() => {})
}
</script>

<style scoped>
.comment-page { max-width: 1200px; margin: 0 auto; }

/* 顶部标题 */
.page-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}
.card-title {
  margin: 0;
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
.batch-btn { border-radius: 40px; padding: 8px 20px; font-weight: 500; }

/* 统计卡片 — 与 demo3 卡片一致 */
.stat-card {
  display: flex;
  gap: 16px;
  margin-bottom: 20px;
  background: linear-gradient(145deg, #ffffff 0%, #f8f9ff 100%);
  border-radius: 28px;
  box-shadow: 0 20px 35px -12px rgba(0, 32, 64, 0.18),
              0 0 0 1px rgba(156, 180, 204, 0.2);
  padding: 20px 24px;
}
.stat-item {
  flex: 1;
  padding: 14px 16px;
  border-radius: 16px;
  text-align: center;
  background: #fff;
  border-bottom: 3px solid;
}
.stat-num { font-size: 26px; font-weight: 700; }
.stat-label { font-size: 13px; color: #909399; margin-top: 4px; }
.stat-total { color: #409eff; border-color: #409eff; }
.stat-approved { color: #67c23a; border-color: #67c23a; }
.stat-pending { color: #e6a23c; border-color: #e6a23c; }
.stat-rejected { color: #f56c6c; border-color: #f56c6c; }

/* 搜索栏 */
.toolbar { display: flex; gap: 12px; margin-bottom: 20px; }
.search-input { width: 320px; }
.status-select { width: 140px; }
.news-select { width: 200px; }

/* 表格卡片 — 与 demo3 卡片一致 */
.table-card {
  background: linear-gradient(145deg, #ffffff 0%, #f8f9ff 100%);
  border-radius: 28px;
  box-shadow: 0 20px 35px -12px rgba(0, 32, 64, 0.18),
              0 0 0 1px rgba(156, 180, 204, 0.2);
  padding: 20px 24px 28px 24px;
  transition: box-shadow 0.2s ease;
}
.table-card:hover {
  box-shadow: 0 24px 40px -14px rgba(0, 80, 120, 0.25),
              0 0 0 1px rgba(64, 128, 255, 0.3);
}

/* 表格内 */
.user-cell { display: flex; align-items: center; gap: 8px; }

/* 输入框圆角 */
:deep(.el-input__wrapper) {
  border-radius: 10px;
  transition: box-shadow 0.2s;
}
:deep(.el-input__wrapper:hover) {
  box-shadow: 0 0 0 1px #93c5fd inset;
}
:deep(.el-input__wrapper.is-focus) {
  box-shadow: 0 0 0 2px #3b82f6 inset !important;
}
</style>
