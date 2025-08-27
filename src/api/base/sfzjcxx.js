import request from '@/utils/request'

// 查询收费站基础信息位置列表
export function listSfzjcxx(query) {
  return request({
    url: '/base/sfzjcxx/list',
    method: 'get',
    params: query
  })
}

// 查询收费站基础信息位置详细
export function getSfzjcxx(agentPk) {
  return request({
    url: '/base/sfzjcxx/' + agentPk,
    method: 'get'
  })
}

// 新增收费站基础信息位置
export function addSfzjcxx(data) {
  return request({
    url: '/base/sfzjcxx',
    method: 'post',
    data: data
  })
}

// 修改收费站基础信息位置
export function updateSfzjcxx(data) {
  return request({
    url: '/base/sfzjcxx',
    method: 'put',
    data: data
  })
}

// 删除收费站基础信息位置
export function delSfzjcxx(agentPk) {
  return request({
    url: '/base/sfzjcxx/' + agentPk,
    method: 'delete'
  })
}

// 导出收费站基础信息位置
export function exportSfzjcxx(query) {
  return request({
    url: '/base/sfzjcxx/export',
    method: 'get',
    params: query
  })
}