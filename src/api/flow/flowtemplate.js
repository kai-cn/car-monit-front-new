import request from '@/utils/request'

// 查询流程节点列表
export function listFlowtemplate(query) {
  return request({
    url: '/flow/flowtemplate/list',
    method: 'get',
    params: query
  })
}

// 查询流程节点详细
export function getFlowtemplate(id) {
  return request({
    url: '/flow/flowtemplate/' + id,
    method: 'get'
  })
}

// 新增流程节点
export function addFlowtemplate(data) {
  return request({
    url: '/flow/flowtemplate',
    method: 'post',
    data: data
  })
}

// 修改流程节点
export function updateFlowtemplate(data) {
  return request({
    url: '/flow/flowtemplate',
    method: 'put',
    data: data
  })
}

// 删除流程节点
export function delFlowtemplate(id) {
  return request({
    url: '/flow/flowtemplate/' + id,
    method: 'delete'
  })
}

// 导出流程节点
export function exportFlowtemplate(query) {
  return request({
    url: '/flow/flowtemplate/export',
    method: 'get',
    params: query
  })
}


// 查询流程节点列表
export function fetchFlowtemplatelist(query) {
    return request({
      url: '/flow/flowtemplate/flowlist',
      method: 'get',
      params: query
    })
  }