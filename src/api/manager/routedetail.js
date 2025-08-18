import request from '@/utils/request'

// 查询常用路线明细列表
export function listRoutedetail(query) {
  return request({
    url: '/manager/routedetail/list',
    method: 'get',
    params: query
  })
}

// 查询常用路线明细详细
export function getRoutedetail(id) {
  return request({
    url: '/manager/routedetail/' + id,
    method: 'get'
  })
}

// 新增常用路线明细
export function addRoutedetail(data) {
  return request({
    url: '/manager/routedetail',
    method: 'post',
    data: data
  })
}

// 修改常用路线明细
export function updateRoutedetail(data) {
  return request({
    url: '/manager/routedetail',
    method: 'put',
    data: data
  })
}

// 删除常用路线明细
export function delRoutedetail(id) {
  return request({
    url: '/manager/routedetail/' + id,
    method: 'delete'
  })
}

// 导出常用路线明细
export function exportRoutedetail(query) {
  return request({
    url: '/manager/routedetail/export',
    method: 'get',
    params: query
  })
}