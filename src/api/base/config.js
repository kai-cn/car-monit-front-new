import request from '@/utils/request'

// 查询服务区判定规则列表
export function listConfig(query) {
  return request({
    url: '/base/config/list',
    method: 'get',
    params: query
  })
}

// 查询服务区判定规则详细
export function getConfig(id) {
  return request({
    url: '/base/config/' + id,
    method: 'get'
  })
}

// 新增服务区判定规则
export function addConfig(data) {
  return request({
    url: '/base/config',
    method: 'post',
    data: data
  })
}

// 修改服务区判定规则
export function updateConfig(data) {
  return request({
    url: '/base/config',
    method: 'put',
    data: data
  })
}

// 删除服务区判定规则
export function delConfig(id) {
  return request({
    url: '/base/config/' + id,
    method: 'delete'
  })
}

// 导出服务区判定规则
export function exportConfig(query) {
  return request({
    url: '/base/config/export',
    method: 'get',
    params: query
  })
}


// 查询服务区列表
export function listConfigServiceArea(query) {
  return request({
    url: '/base/configServiceArea/listQuery',
    method: 'get',
    params: query
  })
}