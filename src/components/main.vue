<template>
   <div class="app">
    <div class="header">
      <h1>新闻管理系统</h1>
     <nav class="nav-menu">
  <RouterLink to="/main/demo1" class="nav-link"><el-icon><HomeFilled /></el-icon>首页</RouterLink>
  <RouterLink to="/main/demo2" class="nav-link"><el-icon><UserFilled /></el-icon>用户管理</RouterLink>
  <RouterLink to="/main/demo3" class="nav-link"><el-icon><Plus /></el-icon>添加新闻</RouterLink>
  <RouterLink to="/main/demo4" class="nav-link"><el-icon><ChatDotRound /></el-icon>评论管理</RouterLink>
  <RouterLink to="/main/demo5" class="nav-link"><el-icon><Setting /></el-icon>系统设置</RouterLink>
 </nav>
    </div>
    <div class="main-content">
      <RouterView>
      </RouterView>

    </div>
  </div>
</template>

<script setup lang="ts" name="Main">
import { RouterLink, RouterView } from 'vue-router';




</script>

<style scoped>

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

/* 确保 html 和 body 没有边距 */
html, body {
  margin: 0;
  padding: 0;
  width: 100%;
  height: 100%;
}

.app {
  min-height: 100vh;
  background: #f5f7fa;
  display: flex;
  margin: 0;
  padding: 0;
}

.header {
  flex: 1;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 30px 20px;
  box-shadow: 2px 0 10px rgba(0,0,0,0.1);
  min-width: 250px;
  width: 250px;        /* 固定宽度 */
  display: flex;
  flex-direction: column;
  height: 100vh;
  position: fixed;     /* 完全固定 */
  top: 0;
  left: 0;             /* 确保贴在左侧 */
  bottom: 0;
  overflow-y: auto;    /* 如果导航项过多，允许滚动 */
}

/* 右边内容区紧贴导航区 */
.main-content {
  flex: 3;
  padding: 30px;
  overflow-y: auto;
  margin-left: 250px;  /* 等于导航栏的宽度，让内容从导航栏右侧开始 */
  min-height: 100vh;
  background: #f5f7fa;
  text-align: left;    /* 文字靠左对齐 */
}

/* 可选：如果你想完全去掉内边距，让内容更贴近 */
/* .main-content {
  padding: 0;
  margin-left: 250px;
} */

.header h1 {
  margin: 0 0 30px 0;
  font-size: 24px;
  text-align: center;
  padding-bottom: 20px;
  border-bottom: 2px solid rgba(255,255,255,0.2);
}

.nav-menu {
  display: flex;
  flex-direction: column;
  gap: 15px;
  flex: 1;
}

.nav-link {
  color: white;
  text-decoration: none;
  padding: 12px 20px;
  border-radius: 8px;
  transition: all 0.3s ease;
  font-size: 16px;
  text-align: left;
  display: block;
}

.nav-link:hover {
  background: rgba(255,255,255,0.2);
  transform: translateX(5px);
}

.router-link-active {
  background: rgba(255,255,255,0.3);
  font-weight: bold;
  border-left: 4px solid white;
}

/* 响应式设计：小屏幕时导航在上方 */
@media (max-width: 768px) {
  .header {
    position: relative;  /* 小屏幕时恢复相对定位 */
    min-width: auto;
    width: 100%;         /* 小屏幕时占满宽度 */
    height: auto;
    padding: 20px;
    left: auto;
    bottom: auto;
  }
  
  .main-content {
    margin-left: 0;      /* 小屏幕时移除左边距 */
    padding: 20px;
  }
  
  .nav-menu {
    flex-direction: row;
    justify-content: center;
    flex-wrap: wrap;
  }
  
  .nav-link {
    text-align: center;
    padding: 8px 16px;
  }
  
  .nav-link:hover {
    transform: translateY(-2px);
  }
  
  .router-link-active {
    border-left: none;
    border-bottom: 4px solid white;
  }
}
</style>