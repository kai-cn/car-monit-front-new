import request from '@/utils/request'

// 查询收费流水列表
export function listFeerecord(query) {
  return request({
    url: '/manager/feerecord/list',
    method: 'get',
    params: query
  })
}

// 查询收费流水详细
export function getFeerecord(id) {
  return request({
    url: '/manager/feerecord/' + id,
    method: 'get'
  })
}

// 新增收费流水
export function addFeerecord(data) {
  return request({
    url: '/manager/feerecord',
    method: 'post',
    data: data
  })
}

// 修改收费流水
export function updateFeerecord(data) {
  return request({
    url: '/manager/feerecord',
    method: 'put',
    data: data
  })
}

// 删除收费流水
export function delFeerecord(id) {
  return request({
    url: '/manager/feerecord/' + id,
    method: 'delete'
  })
}

// 导出收费流水
export function exportFeerecord(query) {
  return request({
    url: '/manager/feerecord/export',
    method: 'get',
    params: query
  })
}