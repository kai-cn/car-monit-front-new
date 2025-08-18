import request from '@/utils/request'

// 查询拆分流水列表
export function listSplitrecord(query) {
  return request({
    url: '/manager/splitrecord/list',
    method: 'get',
    params: query
  })
}

// 查询拆分流水详细
export function getSplitrecord(id) {
  return request({
    url: '/manager/splitrecord/' + id,
    method: 'get'
  })
}

// 新增拆分流水
export function addSplitrecord(data) {
  return request({
    url: '/manager/splitrecord',
    method: 'post',
    data: data
  })
}

// 修改拆分流水
export function updateSplitrecord(data) {
  return request({
    url: '/manager/splitrecord',
    method: 'put',
    data: data
  })
}

// 删除拆分流水
export function delSplitrecord(id) {
  return request({
    url: '/manager/splitrecord/' + id,
    method: 'delete'
  })
}

// 导出拆分流水
export function exportSplitrecord(query) {
  return request({
    url: '/manager/splitrecord/export',
    method: 'get',
    params: query
  })
}