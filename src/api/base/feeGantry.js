import request from '@/utils/request'

// 查询交易流水列表
export function listFeeGantry(query) {
  return request({
    url: '/base/feeGantry/list',
    method: 'get',
    params: query
  })
}

// 查询交易流水详细
export function getFeeGantry(bigId) {
  return request({
    url: '/base/feeGantry/' + bigId,
    method: 'get'
  })
}

// 新增交易流水
export function addFeeGantry(data) {
  return request({
    url: '/base/feeGantry',
    method: 'post',
    data: data
  })
}

// 修改交易流水
export function updateFeeGantry(data) {
  return request({
    url: '/base/feeGantry',
    method: 'put',
    data: data
  })
}

// 删除交易流水
export function delFeeGantry(bigId) {
  return request({
    url: '/base/feeGantry/' + bigId,
    method: 'delete'
  })
}

// 导出交易流水
export function exportFeeGantry(query) {
  return request({
    url: '/base/feeGantry/export',
    method: 'get',
    params: query
  })
}
