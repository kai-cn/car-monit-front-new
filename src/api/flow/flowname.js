import request from '@/utils/request'

// 查询流程名称列表
export function listFlowname(query) {
  return request({
    url: '/flow/flowname/list',
    method: 'get',
    params: query
  })
}


// 查询流程名称列表 -- 自己单位的
export function listFlownameQuery(query) {
    return request({
      url: '/flow/flowname/listQuery',
      method: 'get',
      params: query
    })
  }


// 查询流程名称详细
export function getFlowname(id) {
  return request({
    url: '/flow/flowname/' + id,
    method: 'get'
  })
}

// 新增流程名称
export function addFlowname(data) {
  return request({
    url: '/flow/flowname',
    method: 'post',
    data: data
  })
}

// 修改流程名称
export function updateFlowname(data) {
  return request({
    url: '/flow/flowname',
    method: 'put',
    data: data
  })
}

// 删除流程名称
export function delFlowname(id) {
  return request({
    url: '/flow/flowname/' + id,
    method: 'delete'
  })
}

// 导出流程名称
export function exportFlowname(query) {
  return request({
    url: '/flow/flowname/export',
    method: 'get',
    params: query
  })
}


// 同步
export function tbFlow(data) {
    return request({
      url: '/flow/flowname/tbFlow',
      method: 'post',
      data: data
    })
  }