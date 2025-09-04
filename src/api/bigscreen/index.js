import request from '@/utils/request'

// 获取交易金额统计数据
export function getTransAmountData (params) {
    return request({
        url: '/screen/bigScreen/amountStatistics',
        method: 'get',
        params
    })
}

// 获取今日订单统计数据
export function getTodayOrderData (params) {
    return request({
        url: '/screen/bigScreen/todayOrder',
        method: 'get',
        params
    })
}

// 获取货源企业排名数据
export function getSupplierRankData (params) {
    return request({
        url: '/screen/bigScreen/enterprisesRank',
        method: 'get',
        params
    })
}

// 获取货物类型统计
export function getGoodsTypeData (params) {
    return request({
        url: '/screen/bigScreen/goodsTypeStatistics',
        method: 'get',
        params
    })
}

// 获取运力统计数据
export function getCapacityData (params) {
    return request({
        url: '/screen/bigScreen/transportCapacityStatistics',
        method: 'get',
        params
    })
}

// 获取热力航线数据
export function getHotlineData (params) {
    return request({
        url: '/screen/bigScreen/popularRoutes',
        method: 'get',
        params
    })
}

export function orderAndEnterprise(query) {
  return request({
    url: '/screen/bigScreen/orderAndEnterprise',
    method: 'get',
    params: query
  })
}

export function orderAndEnterpriseDetail(query) {
  return request({
    url: '/screen/bigScreen/orderAndEnterpriseDetail',
    method: 'get',
    params: query
  })
}

export function orderAndEnterpriseInfo(query) {
  return request({
    url: '/screen/bigScreen/orderAndEnterpriseInfo',
    method: 'get',
    params: query
  })
}

export function getCapacityPos(mmsi) {
	return request({
		url: '/h5/capacity/position/' + mmsi,
		method: 'get',
	})
}

export function getTracePos(params) {
	return request({
		url: '/h5/trace/position',
		method: 'get',
		params
	})
}

export function centerStatistics(query) {
  return request({
    url: '/screen/bigScreen/centerStatistics',
    method: 'get',
    params: query
  })
}
// 追缴统计
export function carAudit(query) {
  return request({
    url: '/manager/bigScreen/carAudit',
    method: 'get',
    params: query
  })
}
// 车辆地图
export function carLocation(query) {
  return request({
    url: '/manager/bigScreen/carLocation',
    method: 'get',
    params: query
  })
}
// 重点关注车辆统计
export function carStatistics(query) {
  return request({
    url: '/manager/bigScreen/carStatistics',
    method: 'get',
    params: query
  })
}
// 重点车辆库统计
export function carVoList(query) {
  return request({
    url: '/manager/bigScreen/carVoList',
    method: 'get',
    params: query
  })
}

// 路段列表
export function sectionList(query) {
  return request({
    url: '/manager/bigScreen/sectionList',
    method: 'get',
    params: query
  })
}
// 收费站列表
export function tollList(query) {
  return request({
    url: '/manager/bigScreen/tollList',
    method: 'get',
    params: query
  })
}

// 收费站门架服务区列表
export function tollGantryFwqList(query) {
  return request({
    url: '/manager/bigScreen/tollGantryFwqList',
    method: 'get',
    params: query
  })
}

// 车辆预警
export function carWarning(query) {
  return request({
    url: '/manager/bigScreen/carWarning',
    method: 'get',
    params: query
  })
}

// 堵漏增收统计
export function incomeStatistic(query) {
  return request({
    url: '/manager/bigScreen/incomeStatistic',
    method: 'get',
    params: query
  })
}

// 机构列表
export function orgList(query) {
  return request({
    url: '/manager/bigScreen/orgList',
    method: 'get',
    params: query
  })
}

// 重点车辆通行前10
export function topTen(query) {
  return request({
    url: '/manager/bigScreen/topTen',
    method: 'get',
    params: query
  })
}

// 异常数据
export function exceptionCar(query) {
  return request({
    url: '/manager/bigScreen/exceptionCar',
    method: 'get',
    params: query
  })
}