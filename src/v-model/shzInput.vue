<template>
  <input 
    type="text" 
    :value="modelValue" 
    @input="$emit('update:modelValue', ($event.target as HTMLInputElement)?.value)"
  >

</template>

<script setup lang="ts" name="shzInput">

// 方式一：运行时声明（适用于不需要复杂类型时）
defineProps({
  modelValue: String
})

// 方式二：TypeScript 泛型声明（推荐，类型更安全）
// defineProps<{ modelValue: string }>()

defineEmits(['update:modelValue'])
</script>
<style scoped>
/* 基础样式：保留原有内边距和圆角，提升视觉效果 */
input {
  width: 50%;
  padding: 12px 16px;
  font-size: 16px;
  font-family: inherit; /* 继承父级字体，更统一 */
  
  /* 边框润色：更柔和的颜色，加上微内阴影增加层次 */
  border: 1.5px solid #e2e8f0;
  border-radius: 12px; /* 更现代的大圆角 */
  
  /* 背景与过渡 */
  background-color: #ffffff;
  transition: all 0.25s ease;
  
  /* 移除默认 outline，后续用自定义 focus 样式 */
  outline: none;
  
  /* 可选：添加一个极浅的内阴影，让输入框更有质感 */
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.02);
}

/* hover 时边框加深 + 轻微阴影 */
input:hover {
  border-color: #cbd5e1;
  background-color: #fefefe;
}

/* focus（聚焦）时：主色调边框 + 外发光（类似品牌效果） */
input:focus {
  border-color: #3b82f6;      /* 靓丽的蓝色，可改为你项目的主色调 */
  box-shadow: 0 0 0 4px rgba(59, 130, 246, 0.15); /* 外发光，提升现代感 */
  background-color: #ffffff;
}

/* 占位符样式美化（可选） */
input::placeholder {
  color: #94a3b8;
  font-weight: 400;
  font-size: 14px;
}

/* 禁用状态样式（可选，增强交互完整性） */
input:disabled {
  background-color: #f1f5f9;
  border-color: #e2e8f0;
  color: #64748b;
  cursor: not-allowed;
}

/* 适配深色模式（body 有 dark 类时，可伴随自动切换，这里给出示例） */
@media (prefers-color-scheme: dark) {
  input {
    background-color: #1e293b;
    border-color: #334155;
    color: #f1f5f9;
  }
  input:hover {
    border-color: #475569;
    background-color: #0f172a;
  }
  input:focus {
    border-color: #60a5fa;
    box-shadow: 0 0 0 4px rgba(96, 165, 250, 0.2);
  }
  input::placeholder {
    color: #64748b;
  }
}
</style>
