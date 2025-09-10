import request from '@/utils/request'

// 查询路段信息列表
export function listSection(query) {
  return request({
    url: '/base/section/list',
    method: 'get',
    params: query
  })
}

// 查询路段信息列表
export function listSectionAll(query) {
  return request({
    url: '/base/section/listAll',
    method: 'get',
    params: query
  })
}

// 查询路段信息详细
export function getSection(id) {
  return request({
    url: '/base/section/' + id,
    method: 'get'
  })
}

// 新增路段信息
export function addSection(data) {
  return request({
    url: '/base/section',
    method: 'post',
    data: data
  })
}

// 修改路段信息
export function updateSection(data) {
  return request({
    url: '/base/section',
    method: 'put',
    data: data
  })
}

// 删除路段信息
export function delSection(id) {
  return request({
    url: '/base/section/' + id,
    method: 'delete'
  })
}

// 导出路段信息
export function exportSection(query) {
  return request({
    url: '/base/section/export',
    method: 'get',
    params: query
  })
}