import request from '@/utils/request'

// 查询机构信息列表
export function listOrg(query) {
  return request({
    url: '/base/org/list',
    method: 'get',
    params: query
  })
}

// 查询机构信息详细
export function getOrg(bigId) {
  return request({
    url: '/base/org/' + bigId,
    method: 'get'
  })
}

// 新增机构信息
export function addOrg(data) {
  return request({
    url: '/base/org',
    method: 'post',
    data: data
  })
}

// 修改机构信息
export function updateOrg(data) {
  return request({
    url: '/base/org',
    method: 'put',
    data: data
  })
}

// 删除机构信息
export function delOrg(bigId) {
  return request({
    url: '/base/org/' + bigId,
    method: 'delete'
  })
}

// 导出机构信息
export function exportOrg(query) {
  return request({
    url: '/base/org/export',
    method: 'get',
    params: query
  })
}