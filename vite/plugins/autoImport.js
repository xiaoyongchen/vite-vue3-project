import autoImport from 'unplugin-auto-import/vite'

/**
 * 自动导入
 * @des 常用的 vue vue-router pinia axios
 * @returns 
 */
export default function createAutoImport() {
    return autoImport({
        presets: [
            'vue',
            'vue-router',
            'pinia',
            'axios',
        ],
        dts: false
    })
}
