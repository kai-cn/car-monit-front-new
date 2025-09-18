import request from '@/utils/request'

// 查询确认补缴列表
export function listConfimfree(query) {
  return request({
    url: '/manager/confimfree/list',
    method: 'get',
    params: query
  })
}

// 待关注列表
export function concernedListConfimfree(query) {
  return request({
    url: '/manager/confimfree/concernedList',
    method: 'get',
    params: query
  })
}

// 查询确认补缴列表
export function listConfimfreeCarNo(query) {
  return request({
    url: '/manager/confimfree/listCarNo',
    method: 'get',
    params: query
  })
}

// 查询确认补缴列表
export function listCount(query) {
  return request({
    url: '/manager/confimfree/listCount',
    method: 'get',
    params: query
  })
}

// 查询确认补缴详细
export function getConfimfree(id) {
  return request({
    url: '/manager/confimfree/' + id,
    method: 'get'
  })
}

// 新增确认补缴
export function addConfimfree(data) {
  return request({
    url: '/manager/confimfree',
    method: 'post',
    data: data
  })
}

// 修改确认补缴
export function updateConfimfree(data) {
  return request({
    url: '/manager/confimfree',
    method: 'put',
    data: data
  })
}

// 删除确认补缴
export function delConfimfree(id) {
  return request({
    url: '/manager/confimfree/' + id,
    method: 'delete'
  })
}

// 导出确认补缴
export function exportConfimfree(query) {
  return request({
    url: '/manager/confimfree/export',
    method: 'get',
    params: query
  })
}


// 查询确认补缴详细
export function getConfimfreeEceptId(id) {
  return request({
    url: '/manager/confimfree/except/' + id,
    method: 'get'
  })
}
