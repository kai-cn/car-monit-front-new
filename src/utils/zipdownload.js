import axios from 'axios'
import { getToken } from '@/utils/auth'

const mimeMap = {
    xlsx: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    zip: 'application/zip'
}

const baseUrl = process.env.VUE_APP_BASE_API
export function downLoadZip(str, filename) {
    var url = baseUrl + str
    axios({
        method: 'get',
        url: url,
        responseType: 'blob',
        headers: { 'Authorization': 'Bearer ' + getToken() }
    }).then(res => {
        resolveBlob(res, mimeMap.zip)
    })
}
/**
 * 解析blob响应内容并下载
 * @param {*} res blob响应内容
 * @param {String} mimeType MIME类型
 */
export function resolveBlob(res, mimeType) {
    const aLink = document.createElement('a')
    var blob = new Blob([res.data], { type: mimeType })
        // //从response的headers中获取filename, 后端response.setHeader("Content-disposition", "attachment; filename=xxxx.docx") 设置的文件名;
    var patt = new RegExp('filename=([^;]+\\.[^\\.;]+);*')
    var contentDisposition = decodeURI(res.headers['content-disposition'])
    var result = patt.exec(contentDisposition)
    var fileName = result[1]
    fileName = fileName.replace(/\"/g, '')
    aLink.href = URL.createObjectURL(blob)
    aLink.setAttribute('download', fileName) // 设置下载文件名称
    document.body.appendChild(aLink)
    aLink.click()
    document.body.removeChild(aLink);
}
/**
 * 复制内容
 * @param {*} code 需要复制的值
 */
export function copyCode(code, fn = function() {}) {
    // 旧写法
    // let copyInput = document.createElement('input');//创建input元素
    // document.body.appendChild(copyInput);//向页面底部追加输入框
    // copyInput.setAttribute('value', code);//添加属性，将code赋值给input元素的value属性
    // copyInput.select();//选择input元素
    // document.execCommand("Copy");//执行复制命令
    // this.$message.success("内容已复制！");//弹出提示信息，不同组件可能存在写法不同
    // //复制之后再删除元素，否则无法成功赋值
    // copyInput.remove();//删除动态创建的节点
    // 新写法
    navigator.clipboard.writeText(code).then(() => {
        fn()
    });
}