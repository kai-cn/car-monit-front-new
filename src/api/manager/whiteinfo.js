import request from '@/utils/request'

// 查询车俩白名单列表
export function listWhiteinfo(query) {
  return request({
    url: '/manager/whiteinfo/list',
    method: 'get',
    params: query
  })
}

// 查询车俩白名单详细
export function getWhiteinfo(id) {
  return request({
    url: '/manager/whiteinfo/' + id,
    method: 'get'
  })
}

// 新增车俩白名单
export function addWhiteinfo(data) {
  return request({
    url: '/manager/whiteinfo',
    method: 'post',
    data: data
  })
}

// 修改车俩白名单
export function updateWhiteinfo(data) {
  return request({
    url: '/manager/whiteinfo',
    method: 'put',
    data: data
  })
}

// 删除车俩白名单
export function delWhiteinfo(id) {
  return request({
    url: '/manager/whiteinfo/' + id,
    method: 'delete'
  })
}

// 导出车俩白名单
export function exportWhiteinfo(query) {
  return request({
    url: '/manager/whiteinfo/export',
    method: 'get',
    params: query
  })
}