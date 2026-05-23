<template>
  <!-- 双卡片并排容器 -->
  <div class="two-cards-wrapper">
    <!-- 原有卡片（左侧） -->
    <div class="news-tree-card">
      <h3 class="card-title">📋 新闻分类树 · 勾选你感兴趣的新闻</h3>
      <el-tree
        ref="treeRef"
        :data="newsTreeData"
        show-checkbox
        default-expand-all
        node-key="id"
        highlight-current
        :props="treeProps"
        class="bright-tree"
        @node-click="handleNodeClick"
      />
      <div class="button-group">
        <el-button type="primary" plain @click="getCheckedNewsNodes">📌 获取勾选的新闻</el-button>
        <el-button type="success" plain @click="getCheckedNewsIds">🔑 获取勾选的新闻ID</el-button>
        <el-button type="warning" plain @click="setCheckedNewsByIds">🎯 设置默认勾选(国内/科技)</el-button>
        <el-button type="danger" plain @click="resetCheckedNews">🗑️ 清空勾选</el-button>
      </div>
    </div>

    <!-- 右侧卡片：新建/编辑新闻 -->
    <div class="news-tree-card">
      <h3 class="card-title">{{ editingId ? '✏️ 编辑新闻' : '📝 新建新闻' }}</h3>

      <el-form :model="newsForm" label-width="80px" class="news-form">
        <el-form-item label="新闻标题">
          <el-input v-model="newsForm.title" placeholder="请输入新闻标题" maxlength="50" show-word-limit />
        </el-form-item>

        <el-form-item label="所属分类">
          <el-tree-select
            v-model="newsForm.categoryId"
            :data="categoryOptions"
            :render-after-expand="false"
            placeholder="请选择分类"
            style="width: 100%"
          />
        </el-form-item>

        <el-form-item label="发布者">
          <el-input v-model="newsForm.author" placeholder="请输入发布者名称" maxlength="20" />
        </el-form-item>

        <el-form-item label="新闻摘要">
          <el-input
            v-model="newsForm.summary"
            type="textarea"
            :rows="4"
            placeholder="请输入新闻摘要（200字以内）"
            maxlength="200"
            show-word-limit
          />
        </el-form-item>

        <el-form-item label="发布日期">
          <el-date-picker
            v-model="newsForm.publishDate"
            type="datetime"
            placeholder="选择发布日期"
            style="width: 100%"
          />
        </el-form-item>

        <el-form-item label="置顶">
          <el-switch v-model="newsForm.isTop" />
        </el-form-item>
      </el-form>

      <div class="button-group">
        <el-button type="primary" @click="submitNews">
          {{ editingId ? '💾 保存修改' : '✅ 提交新闻' }}
        </el-button>
        <el-button v-if="editingId" type="info" plain @click="cancelEdit">
          取消编辑
        </el-button>
        <el-button type="warning" plain @click="resetForm">
          🔄 重置表单
        </el-button>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref, reactive } from 'vue'
import { ElMessage } from 'element-plus'
import type { TreeInstance } from 'element-plus'
import { useNewsStore } from '@/store/news'

const newsStore = useNewsStore()

interface NewsNode {
  id: number
  label: string
  isCategory?: boolean
  children?: NewsNode[]
}

const treeRef = ref<TreeInstance>()

const newsTreeData: NewsNode[] = [
  {
    id: 1,
    label: '📰 国内新闻',
    isCategory: true,
    children: [
      { id: 101, label: '国务院印发《新一轮消费品以旧换新实施方案》', isCategory: false },
      { id: 102, label: '五一假期全国预计发送旅客超2.7亿人次', isCategory: false },
      { id: 103, label: 'C919国产大飞机执飞“上海—香港”航线', isCategory: false },
    ],
  },
  {
    id: 2,
    label: '🌍 国际新闻',
    isCategory: true,
    children: [
      { id: 201, label: '美联储宣布维持基准利率不变', isCategory: false },
      { id: 202, label: '巴黎奥运会火炬传递路线公布', isCategory: false },
      { id: 203, label: '特斯拉Cybertruck国内开启巡展', isCategory: false },
    ],
  },
  {
    id: 3,
    label: '💻 科技新闻',
    isCategory: true,
    children: [
      { id: 301, label: 'OpenAI发布GPT-5预览版', isCategory: false },
      { id: 302, label: '华为Pura 80系列官宣6月发布', isCategory: false },
      { id: 303, label: '中国量子计算机“九章四号”取得突破', isCategory: false },
    ],
  },
]

const treeProps = {
  children: 'children',
  label: 'label',
}

const getCheckedNewsNodes = () => {
  const checkedNodes = treeRef.value!.getCheckedNodes(false, false)
  const newsNodes = checkedNodes.filter(node => !node.isCategory && !node.children)
  console.log('勾选的新闻条目:', newsNodes)
  return newsNodes
}

const getCheckedNewsIds = () => {
  const checkedKeys = treeRef.value!.getCheckedKeys(false)
  const newsIds = checkedKeys.filter(id => typeof id === 'number' && id > 100)
  console.log('勾选的新闻ID:', newsIds)
  return newsIds
}

const setCheckedNewsByIds = () => {
  treeRef.value!.setCheckedKeys([101, 301], false)
  console.log('已默认勾选: 新闻ID 101、301')
}

const resetCheckedNews = () => {
  treeRef.value!.setCheckedKeys([], false)
  console.log('已清空所有勾选')
}

// --- 新闻表单 ---
const editingId = ref<number | null>(null)

const newsForm = reactive({
  title: '',
  categoryId: null as number | null,
  author: '',
  summary: '',
  publishDate: '',
  isTop: false,
})

const categoryOptions = [
  {
    value: 1,
    label: '国内新闻',
    children: [
      { value: 101, label: '时政' },
      { value: 102, label: '经济' },
      { value: 103, label: '社会' },
    ],
  },
  {
    value: 2,
    label: '国际新闻',
    children: [
      { value: 201, label: '美洲' },
      { value: 202, label: '欧洲' },
      { value: 203, label: '亚太' },
    ],
  },
  {
    value: 3,
    label: '科技新闻',
    children: [
      { value: 301, label: '人工智能' },
      { value: 302, label: '硬件' },
      { value: 303, label: '互联网' },
    ],
  },
]

const submitNews = () => {
  if (!newsForm.title.trim() || !newsForm.author.trim()) {
    ElMessage.warning('请至少填写新闻标题和发布者')
    return
  }
  if (!newsForm.categoryId) {
    ElMessage.warning('请选择所属分类')
    return
  }

  const catId = newsForm.categoryId
  let parent = newsTreeData.find(n => n.id === catId)
  if (!parent) {
    for (const cat of newsTreeData) {
      if (cat.children?.some(c => c.id === catId)) {
        parent = cat
        break
      }
    }
  }
  if (!parent) return

  if (!parent.children) parent.children = []

  const label = newsForm.summary
    ? `${newsForm.title} —— ${newsForm.author}（${newsForm.summary.slice(0, 20)}...）`
    : `${newsForm.title} —— ${newsForm.author}`

  if (editingId.value !== null) {
    // 编辑模式：更新已有节点
    const editNode = parent.children.find(c => c.id === editingId.value)
    if (editNode) {
      editNode.label = label
    }
    ElMessage.success('修改成功')
  } else {
    // 新增模式：追加到对应分类下
    const allIds = newsTreeData.flatMap(n => [n.id, ...(n.children?.map(c => c.id) ?? [])])
    const newId = Math.max(...allIds, 300) + 1
    parent.children.push({ id: newId, label, isCategory: false })
    newsStore.add({ id: newId, title: newsForm.title.trim(), author: newsForm.author.trim() })
    ElMessage.success('新闻发布成功')
  }

  resetForm()
}

const cancelEdit = () => {
  editingId.value = null
  resetForm()
}

const handleNodeClick = (node: NewsNode) => {
  if (node.isCategory || node.children) return  // 只处理叶子新闻节点

  // 找到该节点所属的父分类
  let parentCat: NewsNode | null = null
  for (const cat of newsTreeData) {
    if (cat.children?.some(c => c.id === node.id)) {
      parentCat = cat
      break
    }
  }

  editingId.value = node.id
  const parts = node.label.split(' —— ')
  newsForm.title = parts[0] ?? node.label
  newsForm.author = parts[1]?.split('（')[0] ?? ''
  newsForm.categoryId = parentCat?.id ?? null
  newsForm.summary = ''
  newsForm.publishDate = ''
  newsForm.isTop = false
  ElMessage.info('已载入新闻，修改后点击保存')
}

const resetForm = () => {
  editingId.value = null
  newsForm.title = ''
  newsForm.categoryId = null
  newsForm.author = ''
  newsForm.summary = ''
  newsForm.publishDate = ''
  newsForm.isTop = false
}
</script>

<style scoped>
/* 双卡片并排容器 —— Flex 布局，等高度，自动间距 */
.two-cards-wrapper {
  display: flex;
  flex-wrap: wrap;
  gap: 24px;               /* 两个卡片之间的间距 */
  align-items: stretch;    /* 确保两个卡片高度一致（由最高者决定） */
}

/* 原卡片样式微调：改为弹性宽度，移除固定最大宽度限制，使两个卡片均等分配剩余空间 */
.news-tree-card {
  flex: 1 1 0;             /* 等比伸缩，基础宽度为0 → 两个卡片宽度相等 */
  min-width: 280px;        /* 防止过窄，保证可读性 */
  /* 以下保留原有样式，仅覆盖会冲突的 max-width */
  max-width: 100%;         /* 解除原 750px 限制，让flex控制宽度 */
  margin: 0;               /* 原卡片有 margin 24px 0，改为0，由父容器gap控制间距 */
  background: linear-gradient(145deg, #ffffff 0%, #f8f9ff 100%);
  border-radius: 28px;
  box-shadow: 0 20px 35px -12px rgba(0, 32, 64, 0.18),
              0 0 0 1px rgba(156, 180, 204, 0.2);
  padding: 20px 24px 28px 24px;
  transition: box-shadow 0.2s ease;
}

/* 卡片悬浮效果保留 */
.news-tree-card:hover {
  box-shadow: 0 24px 40px -14px rgba(0, 80, 120, 0.25),
              0 0 0 1px rgba(64, 128, 255, 0.3);
}

/* 以下所有样式（.card-title, .bright-tree, 按钮组等）保持不变 */
.card-title {
  margin: 0 0 20px 0;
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

.bright-tree {
  border: 1px solid #e2e9f2;
  border-radius: 20px;
  background: #ffffff;
  padding: 12px 8px;
  font-size: 14px;
  --el-tree-node-hover-bg-color: #eef4ff;
  --el-tree-node-current-bg-color: #e0edff;
}

:deep(.el-tree-node__content:hover) {
  background-color: #eef4ff !important;
  border-radius: 12px;
  transition: all 0.2s;
}

:deep(.el-tree-node.is-current > .el-tree-node__content) {
  background-color: #dfeaff !important;
  border-radius: 12px;
  font-weight: 500;
  color: #1d4ed8;
}

:deep(.el-checkbox__inner) {
  width: 18px;
  height: 18px;
  border-radius: 5px;
  border: 1.5px solid #60a5fa;
  transition: all 0.15s;
}

:deep(.el-checkbox__input.is-checked .el-checkbox__inner) {
  background-color: #3b82f6;
  border-color: #3b82f6;
}

:deep(.el-checkbox__input.is-indeterminate .el-checkbox__inner) {
  background-color: #3b82f6;
  border-color: #3b82f6;
}

:deep(.el-tree-node__content .el-tree-node__label) {
  font-weight: 500;
}

:deep(.el-tree-node__children .el-tree-node__label) {
  font-weight: normal;
  color: #2c3e50;
}

.button-group {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 24px;
  justify-content: flex-start;
}

.button-group .el-button {
  border-radius: 40px;
  padding: 8px 20px;
  font-weight: 500;
  transition: all 0.2s ease;
  backdrop-filter: blur(2px);
}

.button-group .el-button--primary.is-plain {
  background-color: #f0f7ff;
  border-color: #7ab3ff;
  color: #1e5bc0;
}

.button-group .el-button--primary.is-plain:hover {
  background-color: #3b82f6;
  border-color: #3b82f6;
  color: white;
  transform: translateY(-1px);
}

.button-group .el-button--success.is-plain {
  background-color: #edfaf3;
  border-color: #5bc48a;
  color: #2b7d4e;
}

.button-group .el-button--success.is-plain:hover {
  background-color: #10b981;
  border-color: #10b981;
  color: white;
}

.button-group .el-button--warning.is-plain {
  background-color: #fff7e6;
  border-color: #fbbf24;
  color: #b85e00;
}

.button-group .el-button--warning.is-plain:hover {
  background-color: #f59e0b;
  border-color: #f59e0b;
  color: white;
}

.button-group .el-button--danger.is-plain {
  background-color: #fff0f0;
  border-color: #f98c8c;
  color: #c0392b;
}

.button-group .el-button--danger.is-plain:hover {
  background-color: #ef4444;
  border-color: #ef4444;
  color: white;
}

/* 表单样式 */
.news-form :deep(.el-form-item__label) {
  font-weight: 500;
  color: #334155;
}
.news-form :deep(.el-input__wrapper),
.news-form :deep(.el-textarea__inner) {
  border-radius: 10px;
  background: #f8fafc;
  transition: all 0.2s;
}
.news-form :deep(.el-input__wrapper:hover),
.news-form :deep(.el-textarea__inner:hover) {
  background: #fff;
  box-shadow: 0 0 0 1px #93c5fd inset;
}
.news-form :deep(.el-form-item:last-child) {
  margin-bottom: 0;
}

/* 小屏适配 */
@media (max-width: 720px) {
  .two-cards-wrapper {
    flex-direction: column;
  }
  .news-tree-card {
    max-width: 100%;
  }
}
</style>