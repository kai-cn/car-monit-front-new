import request from '@/utils/request'

// 查询收费站基础信息列表
export function listTollstationinfo(query) {
  return request({
    url: '/base/tollstationinfo/list',
    method: 'get',
    params: query
  })
}

// 查询收费站基础信息详细
export function getTollstationinfo(id) {
  return request({
    url: '/base/tollstationinfo/' + id,
    method: 'get'
  })
}

// 新增收费站基础信息
export function addTollstationinfo(data) {
  return request({
    url: '/base/tollstationinfo',
    method: 'post',
    data: data
  })
}

// 修改收费站基础信息
export function updateTollstationinfo(data) {
  return request({
    url: '/base/tollstationinfo',
    method: 'put',
    data: data
  })
}

// 删除收费站基础信息
export function delTollstationinfo(id) {
  return request({
    url: '/base/tollstationinfo/' + id,
    method: 'delete'
  })
}

// 导出收费站基础信息
export function exportTollstationinfo(query) {
  return request({
    url: '/base/tollstationinfo/export',
    method: 'get',
    params: query
  })
}