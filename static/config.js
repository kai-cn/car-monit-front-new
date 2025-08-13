let baseUrl = ''
if (process.env.NODE_ENV === 'development') {
    // 开发环境
    baseUrl = 'http://127.0.0.1:9999'
} else {
    // 生产环境/测试环境
    baseUrl = 'http://172.30.100.107:9994'
}
module.exports = {
    baseUrl
}
