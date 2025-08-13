/**
 * @author srx
 * @param {number} num
 * @returns {string}
 */
export function formatMoney(num) {
  return num.toFixed(2).replace(/\B(?=(\d{3})+\b)/g, ",")
};

/**
 * 用来比对两个数值是否在可接受范围内
 * @param {data1} number
 * @param {data2} number
 * @param {range} 可接受的范围
 * @returns Boolean
 */
export function comparisonNumber(data1, data2, range) {
  return Math.abs(data1 - data2) < range || false
}


/**
 *
 * 重置表单
 * @param dataFrom
 */
export function resetForm(dataFrom) {
  let from = {...dataFrom}
  for (const key in from) {
    from[key] = undefined
  }
  return from
}
