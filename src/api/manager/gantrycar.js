import request from '@/utils/request'

// 查询门架拍识查询列表
export function listGantrycar(query) {
  return request({
    url: '/manager/gantrycar/list',
    method: 'get',
    params: query
  })
}

// 查询门架拍识查询详细
export function getGantrycar(id) {
  return request({
    url: '/manager/gantrycar/' + id,
    method: 'get'
  })
}

// 新增门架拍识查询
export function addGantrycar(data) {
  return request({
    url: '/manager/gantrycar',
    method: 'post',
    data: data
  })
}

// 修改门架拍识查询
export function updateGantrycar(data) {
  return request({
    url: '/manager/gantrycar',
    method: 'put',
    data: data
  })
}

// 删除门架拍识查询
export function delGantrycar(id) {
  return request({
    url: '/manager/gantrycar/' + id,
    method: 'delete'
  })
}

// 导出门架拍识查询
export function exportGantrycar(query) {
  return request({
    url: '/manager/gantrycar/export',
    method: 'get',
    params: query
  })
}