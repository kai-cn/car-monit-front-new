import request from '@/utils/request'

// 查询门架信息列表
export function listGantry(query) {
  return request({
    url: '/base/gantry/list',
    method: 'get',
    params: query
  })
}


// 查询门架信息列表
export function listGantryAll(query) {
  return request({
    url: '/base/gantry/listAll',
    method: 'get',
    params: query
  })
}

// 查询门架信息详细
export function getGantry(id) {
  return request({
    url: '/base/gantry/' + id,
    method: 'get'
  })
}

// 新增门架信息
export function addGantry(data) {
  return request({
    url: '/base/gantry',
    method: 'post',
    data: data
  })
}

// 修改门架信息
export function updateGantry(data) {
  return request({
    url: '/base/gantry',
    method: 'put',
    data: data
  })
}

// 删除门架信息
export function delGantry(id) {
  return request({
    url: '/base/gantry/' + id,
    method: 'delete'
  })
}

// 导出门架信息
export function exportGantry(query) {
  return request({
    url: '/base/gantry/export',
    method: 'get',
    params: query
  })
}