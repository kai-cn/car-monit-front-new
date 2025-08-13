import request from '@/utils/request'

// 查询用户常用菜单列表
export function listIndexmenu(query) {
  return request({
    url: '/system/indexmenu/list',
    method: 'get',
    params: query
  })
}
// 获取当前用户常用菜单
export function getMylist(params) {
  return request({
    url: '/system/indexmenu/mylist',
    method: 'get',
    params
  })
}
// 查询用户常用菜单详细
export function getIndexmenu(id) {
  return request({
    url: '/system/indexmenu/' + id,
    method: 'get'
  })
}

// 新增用户常用菜单
export function addIndexmenu(data) {
  return request({
    url: '/system/indexmenu',
    method: 'post',
    data: data
  })
}

// 修改用户常用菜单
export function updateIndexmenu(data) {
  return request({
    url: '/system/indexmenu',
    method: 'put',
    data: data
  })
}

// 删除用户常用菜单
export function delIndexmenu(id) {
  return request({
    url: '/system/indexmenu/' + id,
    method: 'delete'
  })
}

// 导出用户常用菜单
export function exportIndexmenu(query) {
  return request({
    url: '/system/indexmenu/export',
    method: 'get',
    params: query
  })
}
