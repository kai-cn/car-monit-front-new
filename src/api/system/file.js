import request from '@/utils/request'

export function fetchList(query) {
  return request({
    url: '/system/file/list',
    method: 'get',
    params: query
  })
}

export function getFilesUrl(ids) {
  return request({
    url: '/system/file/' + ids,
    method: 'get'
  })
}


export function getFileUrl(id) {
    return request({
      url: '/system/file/getInfoById/' + id,
      method: 'get'
    })
  }

// 修改文件管理
export function updateFile(data) {
  return request({
    url: '/system/file',
    method: 'put',
    data: data
  })
}


// 软删除系统文件
export function delSysFile(id) {
  return request({
    url: '/system/file/del/' + id,
    method: 'delete'
  })
}

// 软删除系统文件
export function getNewCa(query) {
  return request({
    url: '/system/file/getNewCa',
    method: 'get',
    params: query
  })
}

// 更新CA文件的ID
export function updateCAFile(data) {
  return request({
    url: '/system/file/updateCAFile',
    method: 'post',
    data: data
  })
}
