import request from '@/utils/request'

// 查询系统消息处理人列表
export function listMessagedispose(query) {
  return request({
    url: '/flow/messagedispose/list',
    method: 'get',
    params: query
  })
}

// 查询系统消息处理人详细
export function getMessagedispose(id) {
  return request({
    url: '/flow/messagedispose/' + id,
    method: 'get'
  })
}

// 新增系统消息处理人
export function addMessagedispose(data) {
  return request({
    url: '/flow/messagedispose',
    method: 'post',
    data: data
  })
}

// 修改系统消息处理人
export function updateMessagedispose(data) {
  return request({
    url: '/flow/messagedispose',
    method: 'put',
    data: data
  })
}

// 删除系统消息处理人
export function delMessagedispose(id) {
  return request({
    url: '/flow/messagedispose/' + id,
    method: 'delete'
  })
}

// 导出系统消息处理人
export function exportMessagedispose(query) {
  return request({
    url: '/flow/messagedispose/export',
    method: 'get',
    params: query
  })
}