import request from '@/utils/request'

// 查询租户流程功能配置列表
export function listConfig(query) {
  return request({
    url: '/system/tenant/process/config/list',
    method: 'get',
    params: query
  })
}

// 查询租户流程功能配置详细
export function getConfig(id) {
  return request({
    url: '/system/tenant/process/config/' + id,
    method: 'get'
  })
}

// 新增租户流程功能配置
export function addConfig(data) {
  return request({
    url: '/system/tenant/process/config',
    method: 'post',
    data: data
  })
}

// 修改租户流程功能配置
export function updateConfig(data) {
  return request({
    url: '/system/tenant/process/config',
    method: 'put',
    data: data
  })
}

// 删除租户流程功能配置
export function delConfig(id) {
  return request({
    url: '/system/tenant/process/config/' + id,
    method: 'delete'
  })
}

// 导出租户流程功能配置
export function exportConfig(query) {
  return request({
    url: '/system/tenant/process/config/export',
    method: 'get',
    params: query
  })
}
// // 获取单位列表-不分页
export function getCompanyList(query) {
  return request({
    url: '/system/dept/getCompanyList',
    method: 'get',
    params: query
  })
}