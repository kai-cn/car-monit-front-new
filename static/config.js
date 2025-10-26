let baseUrl = ''
if (process.env.NODE_ENV === 'development') {
    // 开发环境
    // baseUrl = 'http://localhost:9999'
    // baseUrl = 'http://172.30.100.102:9989'
    baseUrl = 'http://172.30.101.26:9999'

} else {
    // 生产环境/测试环境
    baseUrl = 'http://172.30.100.102:9989'
}
module.exports = {
    baseUrl
}
