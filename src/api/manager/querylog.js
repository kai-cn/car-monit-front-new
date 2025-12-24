import request from '@/utils/request'

// 查询查询日志列表
export function listQuerylog(query) {
  return request({
    url: '/manager/querylog/list',
    method: 'get',
    params: query
  })
}

// 查询查询日志详细
export function getQuerylog(id) {
  return request({
    url: '/manager/querylog/' + id,
    method: 'get'
  })
}

// 新增查询日志
export function addQuerylog(data) {
  return request({
    url: '/manager/querylog',
    method: 'post',
    data: data
  })
}

// 修改查询日志
export function updateQuerylog(data) {
  return request({
    url: '/manager/querylog',
    method: 'put',
    data: data
  })
}

// 删除查询日志
export function delQuerylog(id) {
  return request({
    url: '/manager/querylog/' + id,
    method: 'delete'
  })
}

// 导出查询日志
export function exportQuerylog(query) {
  return request({
    url: '/manager/querylog/export',
    method: 'get',
    params: query
  })
}

// 查询查询日志列表带时间范围
export function listQuerylogByDate(query) {
  return request({
    url: '/manager/querylog/carStatics',
    method: 'get',
    params: query
  })
}