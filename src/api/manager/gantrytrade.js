import request from '@/utils/request'

// 查询门架交易查询列表
export function listGantrytrade(query) {
  return request({
    url: '/manager/gantrytrade/list',
    method: 'get',
    params: query
  })
}

// 查询门架交易查询详细
export function getGantrytrade(id) {
  return request({
    url: '/manager/gantrytrade/' + id,
    method: 'get'
  })
}

// 新增门架交易查询
export function addGantrytrade(data) {
  return request({
    url: '/manager/gantrytrade',
    method: 'post',
    data: data
  })
}

// 修改门架交易查询
export function updateGantrytrade(data) {
  return request({
    url: '/manager/gantrytrade',
    method: 'put',
    data: data
  })
}

// 删除门架交易查询
export function delGantrytrade(id) {
  return request({
    url: '/manager/gantrytrade/' + id,
    method: 'delete'
  })
}

// 导出门架交易查询
export function exportGantrytrade(query) {
  return request({
    url: '/manager/gantrytrade/export',
    method: 'get',
    params: query
  })
}