import request from '@/utils/request'

// 查询图片信息
export function carSnapShot(query) {
  return request({
    url: '/manager/cartrackinfo/carSnapShot',
    method: 'get',
    params: query
  })
}