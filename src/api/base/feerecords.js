import request from '@/utils/request'

// 查询基础-收费流水列表
export function listFeerecords(query) {
  return request({
    url: '/base/feerecords/list',
    method: 'get',
    params: query
  })
}

// 查询基础-收费流水详细
export function getFeerecords(bigId) {
  return request({
    url: '/base/feerecords/' + bigId,
    method: 'get'
  })
}

// 新增基础-收费流水
export function addFeerecords(data) {
  return request({
    url: '/base/feerecords',
    method: 'post',
    data: data
  })
}

// 修改基础-收费流水
export function updateFeerecords(data) {
  return request({
    url: '/base/feerecords',
    method: 'put',
    data: data
  })
}

// 删除基础-收费流水
export function delFeerecords(bigId) {
  return request({
    url: '/base/feerecords/' + bigId,
    method: 'delete'
  })
}

// 导出基础-收费流水
export function exportFeerecords(query) {
  return request({
    url: '/base/feerecords/export',
    method: 'get',
    params: query
  })
}