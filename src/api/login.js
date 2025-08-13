import request from '@/utils/request'

// 登录方法
export function login(username, password, code, uuid) {
  const data = {
    username,
    password,
    code,
    uuid
  }
  return request({
    url: '/login',
    method: 'post',
    data: data
  })
}

// 获取用户详细信息
export function getInfo() {
  return request({
    url: '/getInfo',
    method: 'get'
  })
}

// 退出方法
export function logout() {
  return request({
    url: '/logout',
    method: 'post'
  })
}

// 获取验证码
export function getCodeImg() {
  return request({
    url: '/captchaImage',
    method: 'get'
  })
}

// 获取证书登录数据
export function getSignData() {
  return request({
    url: '/getSignData',
    method: 'get'
  })
}
// 证书登录
export function caLogin(data) {
  return request({
    url: '/caLogin',
    method: 'post',
    data
  })
}
export function getCertEntityID(query) {
  return request({
    url: '/getCertEntityID',
    method: 'get',
    params: query
  })
}

// 获取当前登陆客户到货时间异常提醒
export function selectDeliveryTimeAbnormal(query) {
  return request({
    url: '/purchase/planlist/selectDeliveryTimeAbnormal',
    method: 'get',
    params: query
  })
}


