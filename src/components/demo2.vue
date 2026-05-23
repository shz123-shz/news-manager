<template>
  <div class="user-page">
    <div class="page-top">
      <h2 class="card-title">👥 用户管理</h2>
      <el-button type="primary" class="add-btn" :icon="Plus" @click="openAdd">新增用户</el-button>
    </div>

    <!-- 搜索栏 -->
    <div class="toolbar">
      <el-input
        v-model="searchKeyword"
        placeholder="搜索用户名或邮箱..."
        :prefix-icon="Search"
        clearable
        class="search-input"
      />
      <el-select v-model="roleFilter" placeholder="角色筛选" clearable class="role-select">
        <el-option label="管理员" value="admin" />
        <el-option label="编辑" value="editor" />
        <el-option label="访客" value="guest" />
      </el-select>
    </div>

    <!-- 用户表格卡片 -->
    <div class="user-card">
      <div class="card-topbar">
        <span class="card-count">共 <em>{{ filteredUsers.length }}</em> 个用户</span>
      </div>
      <el-table :data="filteredUsers" stripe style="width: 100%">
        <el-table-column prop="id" label="ID" width="60" />
        <el-table-column prop="username" label="用户名" width="140">
          <template #default="{ row }">
            <div class="user-cell">
              <el-avatar :size="28" :src="row.avatar" />
              <span>{{ row.username }}</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column prop="email" label="邮箱" min-width="200" show-overflow-tooltip />
        <el-table-column prop="role" label="角色" width="100" align="center">
          <template #default="{ row }">
            <el-tag v-if="row.role === 'admin'" type="danger" size="small">管理员</el-tag>
            <el-tag v-else-if="row.role === 'editor'" type="primary" size="small">编辑</el-tag>
            <el-tag v-else type="info" size="small">访客</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="createdAt" label="创建时间" width="160" sortable />
        <el-table-column prop="status" label="状态" width="90" align="center">
          <template #default="{ row }">
            <el-switch
              :model-value="row.status === 'active'"
              @change="(val: boolean) => toggleStatus(row.id, val)"
            />
          </template>
        </el-table-column>
        <el-table-column label="操作" width="160" fixed="right">
          <template #default="{ row }">
            <el-button size="small" type="primary" link :icon="Edit" @click="openEdit(row)">编辑</el-button>
            <el-button size="small" type="danger" link :icon="Delete" @click="removeUser(row.id)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
    </div>

    <!-- 新增/编辑对话框 -->
    <el-dialog
      v-model="dialogVisible"
      :title="isEditing ? '编辑用户' : '新增用户'"
      width="480px"
      destroy-on-close
    >
      <el-form :model="form" label-width="80px">
        <el-form-item label="用户名">
          <el-input v-model="form.username" placeholder="请输入用户名" maxlength="15" />
        </el-form-item>
        <el-form-item label="邮箱">
          <el-input v-model="form.email" placeholder="请输入邮箱地址" />
        </el-form-item>
        <el-form-item label="角色">
          <el-select v-model="form.role" style="width: 100%">
            <el-option label="管理员" value="admin" />
            <el-option label="编辑" value="editor" />
            <el-option label="访客" value="guest" />
          </el-select>
        </el-form-item>
        <el-form-item v-if="!isEditing" label="密码">
          <el-input v-model="form.password" type="password" placeholder="请输入初始密码" show-password />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="submitForm">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script lang="ts" setup>
import { ref, reactive, computed } from 'vue'
import { Search, Plus, Edit, Delete } from '@element-plus/icons-vue'
import { ElMessage, ElMessageBox } from 'element-plus'

interface User {
  id: number
  username: string
  email: string
  role: 'admin' | 'editor' | 'guest'
  avatar: string
  status: 'active' | 'disabled'
  createdAt: string
}

const users = ref<User[]>([
  { id: 1, username: '管理员', email: 'admin@news.com', role: 'admin', avatar: 'https://api.dicebear.com/9.x/initials/svg?seed=admin', status: 'active', createdAt: '2026-01-15 09:00' },
  { id: 2, username: '张三', email: 'zhangsan@news.com', role: 'editor', avatar: 'https://api.dicebear.com/9.x/initials/svg?seed=zs', status: 'active', createdAt: '2026-03-20 14:30' },
  { id: 3, username: '李四', email: 'lisi@news.com', role: 'editor', avatar: 'https://api.dicebear.com/9.x/initials/svg?seed=ls', status: 'active', createdAt: '2026-04-10 10:00' },
  { id: 4, username: '王五', email: 'wangwu@news.com', role: 'guest', avatar: 'https://api.dicebear.com/9.x/initials/svg?seed=ww', status: 'disabled', createdAt: '2026-05-01 11:15' },
  { id: 5, username: '赵六', email: 'zhaoliu@news.com', role: 'guest', avatar: 'https://api.dicebear.com/9.x/initials/svg?seed=zl', status: 'active', createdAt: '2026-05-12 16:45' },
])

const searchKeyword = ref('')
const roleFilter = ref('')
const dialogVisible = ref(false)
const isEditing = ref(false)
const editingId = ref<number | null>(null)
const form = reactive({ username: '', email: '', role: 'editor' as User['role'], password: '' })

const filteredUsers = computed(() => {
  let result = users.value
  if (roleFilter.value) result = result.filter(u => u.role === roleFilter.value)
  if (searchKeyword.value.trim()) {
    const kw = searchKeyword.value.trim().toLowerCase()
    result = result.filter(u => u.username.toLowerCase().includes(kw) || u.email.toLowerCase().includes(kw))
  }
  return result
})

const openAdd = () => {
  isEditing.value = false
  editingId.value = null
  form.username = ''
  form.email = ''
  form.role = 'editor'
  form.password = ''
  dialogVisible.value = true
}

const openEdit = (user: User) => {
  isEditing.value = true
  editingId.value = user.id
  form.username = user.username
  form.email = user.email
  form.role = user.role
  form.password = ''
  dialogVisible.value = true
}

const submitForm = () => {
  if (!form.username.trim() || !form.email.trim()) {
    ElMessage.warning('请填写用户名和邮箱')
    return
  }
  if (!isEditing.value && !form.password.trim()) {
    ElMessage.warning('请填写初始密码')
    return
  }
  if (isEditing.value && editingId.value) {
    const u = users.value.find(u => u.id === editingId.value)
    if (u) {
      u.username = form.username.trim()
      u.email = form.email.trim()
      u.role = form.role
    }
    ElMessage.success('修改成功')
  } else {
    const newId = Math.max(0, ...users.value.map(u => u.id)) + 1
    users.value.push({
      id: newId,
      username: form.username.trim(),
      email: form.email.trim(),
      role: form.role,
      avatar: `https://api.dicebear.com/9.x/initials/svg?seed=${form.username}`,
      status: 'active',
      createdAt: new Date().toISOString().replace('T', ' ').slice(0, 16),
    })
    ElMessage.success('新增成功')
  }
  dialogVisible.value = false
}

const toggleStatus = (id: number, val: boolean) => {
  const u = users.value.find(u => u.id === id)
  if (u) {
    u.status = val ? 'active' : 'disabled'
    ElMessage.success(val ? '用户已启用' : '用户已禁用')
  }
}

const removeUser = (id: number) => {
  if (id === 1) {
    ElMessage.warning('不能删除超级管理员')
    return
  }
  ElMessageBox.confirm('确定删除该用户吗？', '提示', { type: 'warning' }).then(() => {
    users.value = users.value.filter(u => u.id !== id)
    ElMessage.success('删除成功')
  }).catch(() => {})
}
</script>

<style scoped>
.user-page { max-width: 1200px; margin: 0 auto; }

/* 顶部标题区 */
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
.add-btn {
  border-radius: 40px;
  padding: 8px 24px;
  font-weight: 500;
}

/* 搜索栏 */
.toolbar {
  display: flex;
  gap: 12px;
  margin-bottom: 20px;
}
.search-input { width: 300px; }
.role-select { width: 140px; }

/* 表格卡片 */
.user-card {
  background: linear-gradient(145deg, #ffffff 0%, #f8f9ff 100%);
  border-radius: 28px;
  box-shadow: 0 20px 35px -12px rgba(0, 32, 64, 0.18),
              0 0 0 1px rgba(156, 180, 204, 0.2);
  padding: 20px 24px 28px 24px;
  transition: box-shadow 0.2s ease;
}
.user-card:hover {
  box-shadow: 0 24px 40px -14px rgba(0, 80, 120, 0.25),
              0 0 0 1px rgba(64, 128, 255, 0.3);
}
.card-topbar {
  margin-bottom: 16px;
}
.card-count {
  font-size: 13px;
  color: #909399;
}
.card-count em {
  color: #3b82f6;
  font-weight: 700;
  font-style: normal;
}

/* 表格内微调 */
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
