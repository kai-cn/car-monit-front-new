import request from '@/utils/request'

// 查询常用路线列表
export function listRouteinfo(query) {
  return request({
    url: '/manager/routeinfo/list',
    method: 'get',
    params: query
  })
}

// 查询常用路线详细
export function getRouteinfo(id) {
  return request({
    url: '/manager/routeinfo/' + id,
    method: 'get'
  })
}

// 新增常用路线
export function addRouteinfo(data) {
  return request({
    url: '/manager/routeinfo',
    method: 'post',
    data: data
  })
}

// 修改常用路线
export function updateRouteinfo(data) {
  return request({
    url: '/manager/routeinfo',
    method: 'put',
    data: data
  })
}

// 删除常用路线
export function delRouteinfo(id) {
  return request({
    url: '/manager/routeinfo/' + id,
    method: 'delete'
  })
}

// 导出常用路线
export function exportRouteinfo(query) {
  return request({
    url: '/manager/routeinfo/export',
    method: 'get',
    params: query
  })
}