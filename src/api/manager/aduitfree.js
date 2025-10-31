import request from '@/utils/request'

// 查询补缴处理列表
export function listAduitfree(query) {
  return request({
    url: '/manager/aduitfree/list',
    method: 'get',
    params: query
  })
}

export function incomeDetailList(query) {
  return request({
    url: '/manager/aduitfree/incomeDetailList',
    method: 'get',
    params: query
  })
}

// 堵漏增收
export function incomeStatics(query) {
  return request({
    url: '/manager/aduitfree/incomeStatics',
    method: 'get',
    params: query
  })
}

// 查询补缴处理详细
export function getAduitfree(id) {
  return request({
    url: '/manager/aduitfree/' + id,
    method: 'get'
  })
}

// 新增补缴处理
export function addAduitfree(data) {
  return request({
    url: '/manager/aduitfree',
    method: 'post',
    data: data
  })
}

// 修改补缴处理
export function updateAduitfree(data) {
  return request({
    url: '/manager/aduitfree',
    method: 'put',
    data: data
  })
}

// 删除补缴处理
export function delAduitfree(id) {
  return request({
    url: '/manager/aduitfree/' + id,
    method: 'delete'
  })
}

// 导出补缴处理
export function exportAduitfree(query) {
  return request({
    url: '/manager/aduitfree/export',
    method: 'get',
    params: query
  })
}
