import request from '@/utils/request'

// 查询我的申请列表
export function listApplyinfo(query) {
  return request({
    url: '/flow/applyinfo/list',
    method: 'get',
    params: query
  })
}

// 查询我的申请详细
export function getApplyinfo(id) {
  return request({
    url: '/flow/applyinfo/' + id,
    method: 'get'
  })
}

// 新增我的申请
export function addApplyinfo(data) {
  return request({
    url: '/flow/applyinfo',
    method: 'post',
    data: data
  })
}

// 修改我的申请
export function updateApplyinfo(data) {
  return request({
    url: '/flow/applyinfo',
    method: 'put',
    data: data
  })
}

// 删除我的申请
export function delApplyinfo(id) {
  return request({
    url: '/flow/applyinfo/' + id,
    method: 'delete'
  })
}

// 导出我的申请
export function exportApplyinfo(query) {
  return request({
    url: '/flow/applyinfo/export',
    method: 'get',
    params: query
  })
}

// 提交撤销
export function submitReturn(data) {
    return request({
      url: '/flow/currentnode/submitReturn',
      method: 'post',
      data: data
    })
  }