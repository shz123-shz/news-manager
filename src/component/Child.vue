<template>
<div class="child">
  <h3>我是子组件</h3>
    <button @click="emit('sendtoy', toy)">点击向父组件传值</button>
  </div>
</template>
<script setup lang="ts" name="Child">
import {ref,reactive} from 'vue'
 let toy = ref("玩具")//定义要传递的值
 const emit = defineEmits(['sendtoy'])//定义事件 
</script>
<style scoped>  
</style>