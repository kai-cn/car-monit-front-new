import request from '@/utils/request'

// 查询门架抓拍流水列表
export function listSnapshotflow(query) {
  return request({
    url: '/base/snapshotflow/list',
    method: 'get',
    params: query
  })
}

// 查询门架抓拍流水详细
export function getSnapshotflow(bigId) {
  return request({
    url: '/base/snapshotflow/' + bigId,
    method: 'get'
  })
}

// 新增门架抓拍流水
export function addSnapshotflow(data) {
  return request({
    url: '/base/snapshotflow',
    method: 'post',
    data: data
  })
}

// 修改门架抓拍流水
export function updateSnapshotflow(data) {
  return request({
    url: '/base/snapshotflow',
    method: 'put',
    data: data
  })
}

// 删除门架抓拍流水
export function delSnapshotflow(bigId) {
  return request({
    url: '/base/snapshotflow/' + bigId,
    method: 'delete'
  })
}

// 导出门架抓拍流水
export function exportSnapshotflow(query) {
  return request({
    url: '/base/snapshotflow/export',
    method: 'get',
    params: query
  })
}
