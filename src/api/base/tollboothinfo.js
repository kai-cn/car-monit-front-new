import request from '@/utils/request'

// 查询收费所基础信息列表
export function listTollboothinfo(query) {
  return request({
    url: '/base/tollboothinfo/list',
    method: 'get',
    params: query
  })
}

// 查询收费所基础信息详细
export function getTollboothinfo(agentPk) {
  return request({
    url: '/base/tollboothinfo/' + agentPk,
    method: 'get'
  })
}

// 新增收费所基础信息
export function addTollboothinfo(data) {
  return request({
    url: '/base/tollboothinfo',
    method: 'post',
    data: data
  })
}

// 修改收费所基础信息
export function updateTollboothinfo(data) {
  return request({
    url: '/base/tollboothinfo',
    method: 'put',
    data: data
  })
}

// 删除收费所基础信息
export function delTollboothinfo(agentPk) {
  return request({
    url: '/base/tollboothinfo/' + agentPk,
    method: 'delete'
  })
}

// 导出收费所基础信息
export function exportTollboothinfo(query) {
  return request({
    url: '/base/tollboothinfo/export',
    method: 'get',
    params: query
  })
}