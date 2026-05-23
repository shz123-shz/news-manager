

import { createApp } from 'vue'//引入createApp函数
import App from './App.vue' //引入根组件
import router from './router' //引入路由实例
import { createPinia } from 'pinia' //引入createPinii函数
import ElementPlus from 'element-plus' //引入Element Plus组件库 
import 'element-plus/dist/index.css' //引入Element Plus样式 
import * as ElementPlusIconsVue from '@element-plus/icons-vue' //引入Element Plus图标库

const app = createApp(App)//创建应用实例
const pinia = createPinia()//创建Pinia实例
const elementPlus = ElementPlus //创建Element Plus实例

app.use(elementPlus) //安装Element Plus插件
app.use(pinia) //安装Pinia插件
app.use(router) //安装路由插件
app.mount('#app')//挂载应用实例到页面上

//全局注册Element Plus图标组件
for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
  app.component(key, component)
}
