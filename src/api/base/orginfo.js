import request from '@/utils/request'

// 查询机构信息列表
export function listOrginfo(query) {
  return request({
    url: '/base/orginfo/list',
    method: 'get',
    params: query
  })
}

// 查询机构信息详细
export function getOrginfo(bigId) {
  return request({
    url: '/base/orginfo/' + bigId,
    method: 'get'
  })
}

// 新增机构信息
export function addOrginfo(data) {
  return request({
    url: '/base/orginfo',
    method: 'post',
    data: data
  })
}

// 修改机构信息
export function updateOrginfo(data) {
  return request({
    url: '/base/orginfo',
    method: 'put',
    data: data
  })
}

// 删除机构信息
export function delOrginfo(bigId) {
  return request({
    url: '/base/orginfo/' + bigId,
    method: 'delete'
  })
}

// 导出机构信息
export function exportOrginfo(query) {
  return request({
    url: '/base/orginfo/export',
    method: 'get',
    params: query
  })
}