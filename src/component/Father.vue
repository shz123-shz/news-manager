<template>
<div class="father">
  <h2>我是父组件</h2>
  <h2>子给的：{{ toy }}</h2>
  <Child @sendtoy="savetoy"></Child><!--监听子组件事件-->
</div>
</template>
<script setup lang="ts" name="Father">  
import {ref,reactive} from 'vue'
let toy = ref('玩具') //定义一个响应式变量来接收子组件传递的值
import Child from './Child.vue'

function savetoy(toy:string){
    console.log('父组件接收到的值：',toy)
}
</script>
<style scoped>
</style>