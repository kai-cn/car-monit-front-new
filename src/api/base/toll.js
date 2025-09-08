import request from '@/utils/request'

// 查询收费站基础信息列表
export function listToll(query) {
  return request({
    url: '/base/toll/list',
    method: 'get',
    params: query
  })
}

// 查询收费站基础信息列表
export function listTollAll(query) {
  return request({
    url: '/base/toll/listAll',
    method: 'get',
    params: query
  })
}

// 查询收费站基础信息详细
export function getToll(id) {
  return request({
    url: '/base/toll/' + id,
    method: 'get'
  })
}

// 新增收费站基础信息
export function addToll(data) {
  return request({
    url: '/base/toll',
    method: 'post',
    data: data
  })
}

// 修改收费站基础信息
export function updateToll(data) {
  return request({
    url: '/base/toll',
    method: 'put',
    data: data
  })
}

// 删除收费站基础信息
export function delToll(id) {
  return request({
    url: '/base/toll/' + id,
    method: 'delete'
  })
}

// 导出收费站基础信息
export function exportToll(query) {
  return request({
    url: '/base/toll/export',
    method: 'get',
    params: query
  })
}