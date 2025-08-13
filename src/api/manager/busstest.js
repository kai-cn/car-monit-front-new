import request from '@/utils/request'

// 查询业务测试列表
export function listBusstest(query) {
  return request({
    url: '/manager/busstest/list',
    method: 'get',
    params: query
  })
}

// 查询业务测试详细
export function getBusstest(id) {
  return request({
    url: '/manager/busstest/' + id,
    method: 'get'
  })
}

// 新增业务测试
export function addBusstest(data) {
  return request({
    url: '/manager/busstest',
    method: 'post',
    data: data
  })
}

// 修改业务测试
export function updateBusstest(data) {
  return request({
    url: '/manager/busstest',
    method: 'put',
    data: data
  })
}

// 删除业务测试
export function delBusstest(id) {
  return request({
    url: '/manager/busstest/' + id,
    method: 'delete'
  })
}

// 导出业务测试
export function exportBusstest(query) {
  return request({
    url: '/manager/busstest/export',
    method: 'get',
    params: query
  })
}