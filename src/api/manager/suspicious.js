import request from '@/utils/request'

// 查询可疑车辆列表
export function listSuspicious(query) {
  return request({
    url: '/manager/suspicious/list',
    method: 'get',
    params: query
  })
}


// 查询可疑车辆列表
export function listSuspiciousFileCarNo(query) {
  return request({
    url: '/manager/suspicious/listFileCarNo',
    method: 'get',
    params: query
  })
}

// 查询可疑车辆列表
export function listSuspiciousAll(query) {
  return request({
    url: '/manager/suspicious/listAll',
    method: 'get',
    params: query
  })
}

// 查询可疑车辆详细
export function getSuspicious(id) {
  return request({
    url: '/manager/suspicious/' + id,
    method: 'get'
  })
}

// 新增可疑车辆
export function addSuspicious(data) {
  return request({
    url: '/manager/suspicious',
    method: 'post',
    data: data
  })
}

// 选择抓拍图片
export function uploadByUrl(data) {
  return request({
    url: '/system/file/uploadByUrl',
    method: 'post',
    data: data
  })
}

// 修改可疑车辆
export function updateSuspicious(data) {
  return request({
    url: '/manager/suspicious',
    method: 'put',
    data: data
  })
}

// 删除可疑车辆
export function delSuspicious(id) {
  return request({
    url: '/manager/suspicious/' + id,
    method: 'delete'
  })
}

// 导出可疑车辆
export function exportSuspicious(query) {
  return request({
    url: '/manager/suspicious/export',
    method: 'get',
    params: query
  })
}

// 核实
export function checkSuspicious(data) {
  return request({
    url: '/manager/suspicious/check',
    method: 'put',
    data: data
  })
}



// 查询可疑车辆列表
export function listSuspiciousHistory(query) {
  return request({
    url: '/manager/suspicious/listHistory',
    method: 'get',
    params: query
  })
}

// 查询可疑车辆详细
export function getSuspiciousHistory(id) {
  return request({
    url: '/manager/suspicious/history/' + id,
    method: 'get'
  })
}