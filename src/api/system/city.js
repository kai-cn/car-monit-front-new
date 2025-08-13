import request from '@/utils/request'

// 查询省市列表
export function listCity(query) {
  return request({
    url: '/system/city/list',
    method: 'get',
    params: query
  })
}

// 查询省市详细
export function getCity(id) {
  return request({
    url: '/system/city/' + id,
    method: 'get'
  })
}

// 新增省市
export function addCity(data) {
  return request({
    url: '/system/city',
    method: 'post',
    data: data
  })
}

// 修改省市
export function updateCity(data) {
  return request({
    url: '/system/city',
    method: 'put',
    data: data
  })
}

// 删除省市
export function delCity(id) {
  return request({
    url: '/system/city/' + id,
    method: 'delete'
  })
}

// 导出省市
export function exportCity(query) {
  return request({
    url: '/system/city/export',
    method: 'get',
    params: query
  })
}

// 联动查询省市列表
export function listCityLd(query) {
    return request({
      url: '/system/city/listld',
      method: 'get',
      params: query
    })
  }