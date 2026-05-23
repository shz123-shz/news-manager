<template>
<h2>VUE路由测试</h2>
<!-- 导航链接 -->
<div class="navigate">
<RouterLink :to="{ path: '/home' }">首页</RouterLink>


</div>
<!-- 展示区-->
 <div class="display">
<RouterView></RouterView>
 </div>
</template>

<script lang="ts" setup name="Person">
import { RouterView} from 'vue-router'   


// 数据

</script>

<style scoped>
/* 建议添加 scoped 避免样式污染 */
</style>