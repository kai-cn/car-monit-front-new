import request from '@/utils/request'

// 查询异常车辆流水列表
export function listExceptrecord(query) {
  return request({
    url: '/manager/exceptrecord/list',
    method: 'get',
    params: query
  })
}

// 查询异常车辆流水列表
export function listExceptrecordCarNo(query) {
  return request({
    url: '/manager/exceptrecord/listCarNo',
    method: 'get',
    params: query
  })
}

// 查询异常车辆流水id查询
export function listExceptrecordExceptId(query) {
  return request({
    url: '/manager/exceptrecord/listExceptId',
    method: 'get',
    params: query
  })
}

// 查询异常车辆流水详细
export function getExceptrecord(id) {
  return request({
    url: '/manager/exceptrecord/' + id,
    method: 'get'
  })
}

// 新增异常车辆流水
export function addExceptrecord(data) {
  return request({
    url: '/manager/exceptrecord',
    method: 'post',
    data: data
  })
}

// 修改异常车辆流水
export function updateExceptrecord(data) {
  return request({
    url: '/manager/exceptrecord',
    method: 'put',
    data: data
  })
}

// 删除异常车辆流水
export function delExceptrecord(id) {
  return request({
    url: '/manager/exceptrecord/' + id,
    method: 'delete'
  })
}

// 导出异常车辆流水
export function exportExceptrecord(query) {
  return request({
    url: '/manager/exceptrecord/export',
    method: 'get',
    params: query
  })
}

// 查询异常车辆流水统计
export function exceptRecordCount(query) {
  return request({
    url: '/manager/exceptrecord/exceptRecordCount',
    method: 'get',
    params: query
  })
}

export function getConfirmId(id) {
  return request({
    url: '/manager/exceptrecord/getConfirmId/' + id,
    method: 'get',
  })
}


// 查询异常车辆流水列表
export function listExceptrecordOrgId(query) {
  return request({
    url: '/manager/exceptrecord/listCarOrgId',
    method: 'get',
    params: query
  })
}

