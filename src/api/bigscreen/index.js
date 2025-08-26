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

