import Vue from 'vue'

// 注册指令-按钮防抖 在按钮上添加 v-debounce
import '@/utils/directive'

import Element from 'element-ui'
import './assets/styles/element-variables.scss'

import '@/assets/styles/index.scss' // global css
import '@/assets/styles/ruoyi.scss' // ruoyi css
import App from './App'
import store from './store'
import router from './router'
import permission from './directive/permission'
import '@/assets/styles/shop.scss'
import '@/utils/rem.js'

import './assets/icons' // icon
import './permission' // permission control
import {
    getDicts,
    getDictMore
} from "@/api/system/dict/data";

import {
    resetForm,
    addDateRange,
    selectDictLabel,
    selectDictLabels,
    download,
    isType
} from "@/utils/ruoyi";
import {
    getTableDic,
    getTableDicCustom,
    getTableDicMore
} from "@/utils"


// 自定义表格工具扩展
import moment from 'moment'
import {
    baseUrl
} from '../static/config.js'
window.baseUrl = baseUrl

Vue.prototype.$moment = moment
    // 全局方法挂载
Vue.prototype.getDicts = getDicts
Vue.prototype.getDictMore = getDictMore

Vue.prototype.resetForm = resetForm
Vue.prototype.addDateRange = addDateRange
Vue.prototype.selectDictLabel = selectDictLabel
Vue.prototype.selectDictLabels = selectDictLabels
Vue.prototype.download = download

Vue.prototype.msgSuccess = function(o) {
    this.$message.closeAll()
    if (isType('String')(o)) {
        this.$message({
            showClose: true,
            message: o,
            type: "success"
        });
    } else {
        let obj = o
        obj.title = '提示'
        obj.type = 'success'
        obj.duration = 3 * 1000
        this.$message(obj)
    }
}

Vue.prototype.msgError = function(o) {
    this.$message.closeAll()
    if (isType('String')(o)) {
        this.$message({
            showClose: true,
            message: o,
            type: "error",
            duration: 3 * 1000
        });
    } else {
        let obj = o
        obj.title = '提示'
        obj.type = 'error'
        obj.duration = 3 * 1000
        this.$message(obj)
    }

}
Vue.prototype.msgWarning = function(o) {
    this.$message.closeAll()
    if (isType('String')(o)) {
        this.$message({
            title: '提示',
            showClose: true,
            message: o,
            type: "error",
            offset: 200,
            duration: 0
        })
    } else {
        let obj = o
        obj.title = '提示'
        obj.type = 'error'
        obj.offset = 200
        this.$message(obj)
    }

}
Vue.prototype.msgInfo = function(o) {
    this.$message.closeAll()
    if (isType('String')(o)) {
        this.$message({
            showClose: true,
            message: o,
            type: "info"
        })
    } else {
        let obj = o
        obj.title = '提示'
        obj.type = 'info'
        obj.duration = 3 * 1000
        this.$message(obj)
    }

}


Vue.prototype.getTableDic = getTableDic
Vue.prototype.getTableDicCustom = getTableDicCustom
Vue.prototype.getTableDicMore = getTableDicMore


// 全局组件挂载
Vue.use(permission)

/**
 * If you don't want to use mock-server
 * you want to use MockJs for mock api
 * you can execute: mockXHR()
 *
 * Currently MockJs will be used in the production environment,
 * please remove it before going online! ! !
 */

Element.Dialog.props.closeOnClickModal.default = false
Vue.use(Element)



Vue.config.productionTip = false

new Vue({
    el: '#app',
    router,
    store,
    render: h => h(App)
})
