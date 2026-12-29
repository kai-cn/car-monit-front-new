import request from '@/utils/request'

// 查询车辆行驶轨迹列表
export function listCartrackinfo(query) {
  return request({
    url: '/manager/cartrackinfo/list',
    method: 'get',
    params: query
  })
}

// 查询车辆行驶轨迹详细
export function getCartrackinfo(id) {
  return request({
    url: '/manager/cartrackinfo/' + id,
    method: 'get'
  })
}

// 新增车辆行驶轨迹
export function addCartrackinfo(data) {
  return request({
    url: '/manager/cartrackinfo',
    method: 'post',
    data: data
  })
}

// 修改车辆行驶轨迹
export function updateCartrackinfo(data) {
  return request({
    url: '/manager/cartrackinfo',
    method: 'put',
    data: data
  })
}

// 删除车辆行驶轨迹
export function delCartrackinfo(id) {
  return request({
    url: '/manager/cartrackinfo/' + id,
    method: 'delete'
  })
}

// 导出车辆行驶轨迹
export function exportCartrackinfo(query) {
  return request({
    url: '/manager/cartrackinfo/export',
    method: 'get',
    params: query
  })
}


// 查询车辆行驶轨迹列表:通过车俩编号查询
export function listByCarId(query) {
  return request({
    url: '/manager/cartrackinfo/listByCarId',
    method: 'get',
    params: query
  })
}

// 查询车辆行驶轨迹列表:历史轨迹菜单查询
export function listByCarByTime(query) {
  return request({
    url: '/manager/cartrackinfo/listByCarByTime',
    method: 'get',
    params: query
  })
}


// 修改车辆行驶轨迹
export function changeTrailInfo(data) {
  return request({
    url: '/manager/cartrackinfo/changeTrailInfo',
    method: 'put',
    data: data
  })
}
// 轨迹点回查（67/68 号 P3）：按 pointUuid + stateType 反查来源流水（设备编号/图片/车牌颜色等）
export function trailPoint(query) {
  return request({
    url: '/manager/cartrackinfo/trailPoint',
    method: 'get',
    params: query
  })
}
