import request from '@/utils/request'

// 查询门架抓拍流水列表
export function listGantrysnapshotflow(query) {
  return request({
    url: '/base/gantrysnapshotflow/list',
    method: 'get',
    params: query
  })
}

// 查询门架抓拍流水详细
export function getGantrysnapshotflow(bigId) {
  return request({
    url: '/base/gantrysnapshotflow/' + bigId,
    method: 'get'
  })
}

// 新增门架抓拍流水
export function addGantrysnapshotflow(data) {
  return request({
    url: '/base/gantrysnapshotflow',
    method: 'post',
    data: data
  })
}

// 修改门架抓拍流水
export function updateGantrysnapshotflow(data) {
  return request({
    url: '/base/gantrysnapshotflow',
    method: 'put',
    data: data
  })
}

// 删除门架抓拍流水
export function delGantrysnapshotflow(bigId) {
  return request({
    url: '/base/gantrysnapshotflow/' + bigId,
    method: 'delete'
  })
}

// 导出门架抓拍流水
export function exportGantrysnapshotflow(query) {
  return request({
    url: '/base/gantrysnapshotflow/export',
    method: 'get',
    params: query
  })
}