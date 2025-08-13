import request from '@/utils/request'

// 查询系统内部消息列表
export function listMessageinfo(query) {
  return request({
    url: '/flow/messageinfo/list',
    method: 'get',
    params: query
  })
}

// 查询系统内部消息详细
export function getMessageinfo(id) {
  return request({
    url: '/flow/messageinfo/' + id,
    method: 'get'
  })
}

// 新增系统内部消息
export function addMessageinfo(data) {
  return request({
    url: '/flow/messageinfo',
    method: 'post',
    data: data
  })
}

// 修改系统内部消息
export function updateMessageinfo(data) {
  return request({
    url: '/flow/messageinfo',
    method: 'put',
    data: data
  })
}

// 删除系统内部消息
export function delMessageinfo(id) {
  return request({
    url: '/flow/messageinfo/' + id,
    method: 'delete'
  })
}

// 导出系统内部消息
export function exportMessageinfo(query) {
  return request({
    url: '/flow/messageinfo/export',
    method: 'get',
    params: query
  })
}


// 查询系统内部消息列表 -已办
export function listMessageinfoyb(query) {
    return request({
      url: '/flow/messageinfo/listyb',
      method: 'get',
      params: query
    })
  }

// 查询系统内部消息列表 -已结
export function listMessageinfoyj(query) {
    return request({
      url: '/flow/messageinfo/listyj',
      method: 'get',
      params: query
    })
  }