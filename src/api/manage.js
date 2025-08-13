import request from '@/utils/request'

// 查询信息
export function getAction(url,data) {
  return request({
    url: url,
    method: 'get',
    params: data
  })
}

export function httpAction(url,method,parameter) {
  return request({
    url: url,
    method:method ,
    data: parameter
  })
}

// 新增信息
export function postAction(url,data) {
  return request({
    url: url,
    method:'post' ,
    data: data
  })
}

// 修改信息
export function putAction(url,data) {
  return request({
    url: url,
    method:'put',
    data: data
  })
}

// 删除信息
export function delAction(url,data) {
  return request({
    url: url+'?'+'ids='+data.ids.join(','),
    method: 'delete'
  })
}

// 导出信息
export function exportAction(url,query) {
  return request({
    url: url,
    method: 'get',
    params: query
  })
}
