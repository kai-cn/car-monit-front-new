import request from '@/utils/request'

// 查询服务区基础信息列表
export function listServiceareainfo(query) {
  return request({
    url: '/base/serviceareainfo/list',
    method: 'get',
    params: query
  })
}

// 查询服务区基础信息详细
export function getServiceareainfo(agentPk) {
  return request({
    url: '/base/serviceareainfo/' + agentPk,
    method: 'get'
  })
}

// 新增服务区基础信息
export function addServiceareainfo(data) {
  return request({
    url: '/base/serviceareainfo',
    method: 'post',
    data: data
  })
}

// 修改服务区基础信息
export function updateServiceareainfo(data) {
  return request({
    url: '/base/serviceareainfo',
    method: 'put',
    data: data
  })
}

// 删除服务区基础信息
export function delServiceareainfo(agentPk) {
  return request({
    url: '/base/serviceareainfo/' + agentPk,
    method: 'delete'
  })
}

// 导出服务区基础信息
export function exportServiceareainfo(query) {
  return request({
    url: '/base/serviceareainfo/export',
    method: 'get',
    params: query
  })
}