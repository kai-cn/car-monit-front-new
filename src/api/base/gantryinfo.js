import request from '@/utils/request'

// 查询门架信息列表
export function listGantryinfo(query) {
  return request({
    url: '/base/gantryinfo/list',
    method: 'get',
    params: query
  })
}

// 查询门架信息详细
export function getGantryinfo(id) {
  return request({
    url: '/base/gantryinfo/' + id,
    method: 'get'
  })
}

// 新增门架信息
export function addGantryinfo(data) {
  return request({
    url: '/base/gantryinfo',
    method: 'post',
    data: data
  })
}

// 修改门架信息
export function updateGantryinfo(data) {
  return request({
    url: '/base/gantryinfo',
    method: 'put',
    data: data
  })
}

// 删除门架信息
export function delGantryinfo(id) {
  return request({
    url: '/base/gantryinfo/' + id,
    method: 'delete'
  })
}

// 导出门架信息
export function exportGantryinfo(query) {
  return request({
    url: '/base/gantryinfo/export',
    method: 'get',
    params: query
  })
}