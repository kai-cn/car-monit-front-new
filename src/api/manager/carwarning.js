import request from '@/utils/request'

// 查询预警车辆列表
export function listCarwarning(query) {
  return request({
    url: '/manager/carwarning/list',
    method: 'get',
    params: query
  })
}

// 查询预警车辆详细
export function getCarwarning(id) {
  return request({
    url: '/manager/carwarning/' + id,
    method: 'get'
  })
}

// 新增预警车辆
export function addCarwarning(data) {
  return request({
    url: '/manager/carwarning',
    method: 'post',
    data: data
  })
}

// 修改预警车辆
export function updateCarwarning(data) {
  return request({
    url: '/manager/carwarning',
    method: 'put',
    data: data
  })
}

// 删除预警车辆
export function delCarwarning(id) {
  return request({
    url: '/manager/carwarning/' + id,
    method: 'delete'
  })
}

// 导出预警车辆
export function exportCarwarning(query) {
  return request({
    url: '/manager/carwarning/export',
    method: 'get',
    params: query
  })
}