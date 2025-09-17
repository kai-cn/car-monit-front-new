import request from '@/utils/request'

// 查询头部信息
export function carStatics(query) {
  return request({
    url: '/manager/confimfree/carStatics',
    method: 'get',
    params: query
    
  })
}


// 查询参数
// export function carStatics(query) {
//   return request({
//     url: ' /manager/confimfree/carStatics',
//     method: 'get',
//     params: query
//   })
// }
