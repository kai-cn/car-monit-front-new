import request from '@/utils/request'

// 查询审核历史记录列表
export function listFlowlist(query) {
  return request({
    url: '/flow/flowlist/list',
    method: 'get',
    params: query
  })
}

export function fetchFlowList(query) {
    return request({
      url: '/flow/flowlist/listnew',
      method: 'get',
      params: query
    })
  }

// 查询审核历史记录详细
export function getFlowlist(id) {
  return request({
    url: '/flow/flowlist/' + id,
    method: 'get'
  })
}

// 新增审核历史记录
export function addFlowlist(data) {
  return request({
    url: '/flow/flowlist',
    method: 'post',
    data: data
  })
}

// 修改审核历史记录
export function updateFlowlist(data) {
  return request({
    url: '/flow/flowlist',
    method: 'put',
    data: data
  })
}

// 删除审核历史记录
export function delFlowlist(id) {
  return request({
    url: '/flow/flowlist/' + id,
    method: 'delete'
  })
}

// 导出审核历史记录
export function exportFlowlist(query) {
  return request({
    url: '/flow/flowlist/export',
    method: 'get',
    params: query
  })
}