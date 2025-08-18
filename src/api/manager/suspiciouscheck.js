import request from '@/utils/request'

// 查询可疑车辆人工核实列表
export function listSuspiciouscheck(query) {
  return request({
    url: '/manager/suspiciouscheck/list',
    method: 'get',
    params: query
  })
}

// 查询可疑车辆人工核实详细
export function getSuspiciouscheck(id) {
  return request({
    url: '/manager/suspiciouscheck/' + id,
    method: 'get'
  })
}

// 新增可疑车辆人工核实
export function addSuspiciouscheck(data) {
  return request({
    url: '/manager/suspiciouscheck',
    method: 'post',
    data: data
  })
}

// 修改可疑车辆人工核实
export function updateSuspiciouscheck(data) {
  return request({
    url: '/manager/suspiciouscheck',
    method: 'put',
    data: data
  })
}

// 删除可疑车辆人工核实
export function delSuspiciouscheck(id) {
  return request({
    url: '/manager/suspiciouscheck/' + id,
    method: 'delete'
  })
}

// 导出可疑车辆人工核实
export function exportSuspiciouscheck(query) {
  return request({
    url: '/manager/suspiciouscheck/export',
    method: 'get',
    params: query
  })
}