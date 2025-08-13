import request from '@/utils/request'

// 查询流程_当前节点列表
export function listCurrentnode(query) {
  return request({
    url: '/flow/currentnode/list',
    method: 'get',
    params: query
  })
}

// 查询流程_当前节点详细
export function getCurrentnode(id) {
  return request({
    url: '/flow/currentnode/' + id,
    method: 'get'
  })
}


// 查询流程_当前节点详细
export function getInfoByBillId(billOid) {
    return request({
      url: '/flow/currentnode/getInfoByBillId/' + billOid,
      method: 'get'
    })
  }


// 新增流程_当前节点
export function addCurrentnode(data) {
  return request({
    url: '/flow/currentnode',
    method: 'post',
    data: data
  })
}

// 修改流程_当前节点
export function updateCurrentnode(data) {
  return request({
    url: '/flow/currentnode',
    method: 'put',
    data: data
  })
}

// 删除流程_当前节点
export function delCurrentnode(id) {
  return request({
    url: '/flow/currentnode/' + id,
    method: 'delete'
  })
}

// 导出流程_当前节点
export function exportCurrentnode(query) {
  return request({
    url: '/flow/currentnode/export',
    method: 'get',
    params: query
  })
}


// 修改流程_当前节点
export function saveFlowAuit(data) {
    return request({
      url: '/flow/currentnode/saveFlowAuit',
      method: 'put',
      data: data
    })
}

// 委托-办理流程
export function submitEntrustFlow(data) {
  return request({
    url: '/flow/currentnode/submitEntrustFlow',
    method: 'POST',
    data: data
  })
}
