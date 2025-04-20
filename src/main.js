import { createApp } from 'vue'
import App from './App.vue'
import 'virtual:uno.css'
import '@unocss/reset/normalize.css'
// 引入svg图标
import 'virtual:svg-icons-register'
import SvgIcon from './components/SvgIcon/index.vue'

import pinia from './store';

const app = createApp(App)
// 全局方法.属性
// 注册全局组件
app.component('SvgIcon', SvgIcon)
// 全局注册指令

// 全局注册
app.use(pinia);
// 挂载
app.mount('#app')

