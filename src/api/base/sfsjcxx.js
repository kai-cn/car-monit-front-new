import request from '@/utils/request'

// 查询收费所基础信息列表
export function listSfsjcxx(query) {
  return request({
    url: '/base/sfsjcxx/list',
    method: 'get',
    params: query
  })
}

// 查询收费所基础信息详细
export function getSfsjcxx(agentPk) {
  return request({
    url: '/base/sfsjcxx/' + agentPk,
    method: 'get'
  })
}

// 新增收费所基础信息
export function addSfsjcxx(data) {
  return request({
    url: '/base/sfsjcxx',
    method: 'post',
    data: data
  })
}

// 修改收费所基础信息
export function updateSfsjcxx(data) {
  return request({
    url: '/base/sfsjcxx',
    method: 'put',
    data: data
  })
}

// 删除收费所基础信息
export function delSfsjcxx(agentPk) {
  return request({
    url: '/base/sfsjcxx/' + agentPk,
    method: 'delete'
  })
}

// 导出收费所基础信息
export function exportSfsjcxx(query) {
  return request({
    url: '/base/sfsjcxx/export',
    method: 'get',
    params: query
  })
}