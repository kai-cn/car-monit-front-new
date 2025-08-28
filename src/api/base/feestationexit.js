import request from '@/utils/request'

// 查询收费站出口流水列表
export function listFeestationexit(query) {
  return request({
    url: '/base/feestationexit/list',
    method: 'get',
    params: query
  })
}

// 查询收费站出口流水详细
export function getFeestationexit(bigId) {
  return request({
    url: '/base/feestationexit/' + bigId,
    method: 'get'
  })
}

// 新增收费站出口流水
export function addFeestationexit(data) {
  return request({
    url: '/base/feestationexit',
    method: 'post',
    data: data
  })
}

// 修改收费站出口流水
export function updateFeestationexit(data) {
  return request({
    url: '/base/feestationexit',
    method: 'put',
    data: data
  })
}

// 删除收费站出口流水
export function delFeestationexit(bigId) {
  return request({
    url: '/base/feestationexit/' + bigId,
    method: 'delete'
  })
}

// 导出收费站出口流水
export function exportFeestationexit(query) {
  return request({
    url: '/base/feestationexit/export',
    method: 'get',
    params: query
  })
}