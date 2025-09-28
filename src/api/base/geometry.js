import request from '@/utils/request'

// 查询车辆信息列表
export function listGeometry(query) {
  return request({
    url: '/base/geometry/list',
    method: 'get',
    params: query
  })
}

// 查询车辆信息详细
export function getGeometry(ID) {
  return request({
    url: '/base/geometry/' + ID,
    method: 'get'
  })
}

// 新增车辆信息
export function addGeometry(data) {
  return request({
    url: '/base/geometry',
    method: 'post',
    data: data
  })
}

// 修改车辆信息
export function updateGeometry(data) {
  return request({
    url: '/base/geometry',
    method: 'put',
    data: data
  })
}

// 删除车辆信息
export function delGeometry(ID) {
  return request({
    url: '/base/geometry/' + ID,
    method: 'delete'
  })
}

// 导出车辆信息
export function exportGeometry(query) {
  return request({
    url: '/base/geometry/export',
    method: 'get',
    params: query
  })
}