import request from '@/utils/request'

// 查询预警规则列表
export function listWarningrule(query) {
  return request({
    url: '/manager/warningrule/list',
    method: 'get',
    params: query
  })
}

// 查询预警规则详细
export function getWarningrule(id) {
  return request({
    url: '/manager/warningrule/' + id,
    method: 'get'
  })
}

// 新增预警规则
export function addWarningrule(data) {
  return request({
    url: '/manager/warningrule',
    method: 'post',
    data: data
  })
}

// 修改预警规则
export function updateWarningrule(data) {
  return request({
    url: '/manager/warningrule',
    method: 'put',
    data: data
  })
}

// 删除预警规则
export function delWarningrule(id) {
  return request({
    url: '/manager/warningrule/' + id,
    method: 'delete'
  })
}

// 导出预警规则
export function exportWarningrule(query) {
  return request({
    url: '/manager/warningrule/export',
    method: 'get',
    params: query
  })
}