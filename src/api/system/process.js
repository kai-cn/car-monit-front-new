import request from '@/utils/request'

// 查询基础流程功能列表
export function listProcess(query) {
    return request({
        url: '/system/process/list',
        method: 'get',
        params: query
    })
}
// 获取树结构
export function treeProcess(query) {
    return request({
        url: '/system/process/tree',
        method: 'get',
        params: query
    })
}

// 查询基础流程功能详细
export function getProcess(id) {
    return request({
        url: '/system/process/' + id,
        method: 'get'
    })
}

/* 新增基础流程功能
* 
    // 流程名称
    "processName": "",
    // 流程key
    "processKey": "",
    // 父流程id, 顶级节点 父流程id为0
    "parentProcessId": "",
    // 流程排序
    "processSort": "",
    // 备注
    "remark":: ""
**/
export function addProcess(data) {
    return request({
        url: '/system/process',
        method: 'post',
        data: data
    })
}

// 修改基础流程功能
export function updateProcess(data) {
    return request({
        url: '/system/process',
        method: 'put',
        data: data
    })
}

// 删除基础流程功能
export function delProcess(id) {
    return request({
        url: '/system/process/' + id,
        method: 'delete'
    })
}

// 导出基础流程功能
export function exportProcess(query) {
    return request({
        url: '/system/process/export',
        method: 'get',
        params: query
    })
}

// 供应商获取页面流程配置
export function getTenantProcessConfig(tenantId) {
    return request({
        url: `system/tenant/process/config/getTenantProcessConfig/${tenantId}`,
        method: 'get'
    })
}