import request from '@/utils/request'

// 查询路段信息列表
export function listSectioninfo(query) {
  return request({
    url: '/base/sectioninfo/list',
    method: 'get',
    params: query
  })
}

// 查询路段信息详细
export function getSectioninfo(id) {
  return request({
    url: '/base/sectioninfo/' + id,
    method: 'get'
  })
}

// 新增路段信息
export function addSectioninfo(data) {
  return request({
    url: '/base/sectioninfo',
    method: 'post',
    data: data
  })
}

// 修改路段信息
export function updateSectioninfo(data) {
  return request({
    url: '/base/sectioninfo',
    method: 'put',
    data: data
  })
}

// 删除路段信息
export function delSectioninfo(id) {
  return request({
    url: '/base/sectioninfo/' + id,
    method: 'delete'
  })
}

// 导出路段信息
export function exportSectioninfo(query) {
  return request({
    url: '/base/sectioninfo/export',
    method: 'get',
    params: query
  })
}