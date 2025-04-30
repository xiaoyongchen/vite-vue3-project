import cdnImport from 'vite-plugin-cdn-import'
import { viteExternalsPlugin } from 'vite-plugin-externals'
// 第三方库加载cdn， 可能需要vite-plugin-externals 配合使用 
// 'vue-router': 'VueRouter', axios: 'axios',
// todo: mark 本地npm i 导入的axios，生产使用cdn，所以package.json 必须要锁版本。
export default function createCdnImport(isBuild) {
    if (!isBuild) {
        return [];
    }
    return [
        viteExternalsPlugin({
            vue: 'Vue',
            pinia: 'Pinia',
            axios: 'axios',
            'vue-router': 'VueRouter',
            // 'vue-i18n': 'VueI18n',
            // 'element-plus': 'ElementPlus',
            // '@element-plus/icons-vue': 'ElementPlusIconsVue',
            // 'vue-echarts': 'VueECharts',
            // 'echarts': 'echarts',
            // 'vue-cropperjs': 'VueCropper',
            // 'vue-video-player': 'VueVideoPlayer',

        }),
        cdnImport({
            modules: [
                { name: 'vue', var: 'Vue', path: 'https://cdn.jsdelivr.net/npm/vue@3.5.13/dist/vue.global.js' },
                { name: 'pinia', var: "Pinia", path: 'https://cdn.jsdelivr.net/npm/pinia@3.0.2/dist/pinia.iife.min.js' },
                { name: 'axios', var: 'axios', path: 'https://cdn.jsdelivr.net/npm/axios@1.8.4/dist/axios.min.js' },
                { name: 'vue-router', var: 'VueRouter', path: 'https://cdn.jsdelivr.net/npm/vue-router@4.5.0/dist/vue-router.global.prod.js' },
            ]
        })
    ]
}
