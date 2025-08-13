import request from '@/utils/request'

// 查询更新日志列表
export function listUpgradeInfo(query) {
  return request({
    url: '/system/upgradeInfo/list',
    method: 'get',
    params: query
  })
}

// 查询更新日志，最新的一条，用于首页展示
export function getUpgradeInfoNewest(query) {
  return request({
    url: '/system/upgradeInfo/newest',
    method: 'get',
    params: query
  })
}

// 查询更新日志详细
export function getUpgradeInfo(id) {
  return request({
    url: '/system/upgradeInfo/' + id,
    method: 'get'
  })
}

// 新增更新日志
export function addUpgradeInfo(data) {
  return request({
    url: '/system/upgradeInfo',
    method: 'post',
    data: data
  })
}

// 修改更新日志
export function updateUpgradeInfo(data) {
  return request({
    url: '/system/upgradeInfo',
    method: 'put',
    data: data
  })
}

// 删除更新日志
export function delUpgradeInfo(id) {
  return request({
    url: '/system/upgradeInfo/' + id,
    method: 'delete'
  })
}

// 导出更新日志
export function exportUpgradeInfo(query) {
  return request({
    url: '/system/upgradeInfo/export',
    method: 'get',
    params: query
  })
}
