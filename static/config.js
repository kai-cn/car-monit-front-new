let baseUrl = ''
if (process.env.NODE_ENV === 'development') {
    // 开发环境
    // 开发环境（可用环境变量 VUE_APP_PROXY_TARGET 覆盖，便于同时连多个后端做对比）
    baseUrl = process.env.VUE_APP_PROXY_TARGET || 'http://localhost:9989'
} else {
    // 生产环境/测试环境（WSL 部署通过 VUE_APP_BASE_BACKEND_URL 覆盖，默认保持历史生产地址）
    baseUrl = process.env.VUE_APP_BASE_BACKEND_URL || 'http://172.30.100.102:9989'
}
module.exports = {
    baseUrl
}
