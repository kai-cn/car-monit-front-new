import request from '@/utils/request'

// 查询服务区基础信息列表
export function listFwqjcxx(query) {
  return request({
    url: '/base/fwqjcxx/list',
    method: 'get',
    params: query
  })
}

// 查询服务区基础信息详细
export function getFwqjcxx(agentPk) {
  return request({
    url: '/base/fwqjcxx/' + agentPk,
    method: 'get'
  })
}

// 新增服务区基础信息
export function addFwqjcxx(data) {
  return request({
    url: '/base/fwqjcxx',
    method: 'post',
    data: data
  })
}

// 修改服务区基础信息
export function updateFwqjcxx(data) {
  return request({
    url: '/base/fwqjcxx',
    method: 'put',
    data: data
  })
}

// 删除服务区基础信息
export function delFwqjcxx(agentPk) {
  return request({
    url: '/base/fwqjcxx/' + agentPk,
    method: 'delete'
  })
}

// 导出服务区基础信息
export function exportFwqjcxx(query) {
  return request({
    url: '/base/fwqjcxx/export',
    method: 'get',
    params: query
  })
}