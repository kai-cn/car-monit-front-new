<template>
  <div>
    <xTable v-bind="fetchList" v-loading="loading" />
  </div>
</template>

<script>
import xTable from "@/components/table/xTable"
export default {
  components: {
    xTable
  },
  data() {
    return {
      // 表格加载时的动画
      loading: false,
      // xtable绑定的数据 带*必选
      fetchList: {
        list: [], // * 获取的数据往这里面丢
        isMultiple: Boolean, // 是否开启checkBox多选 默认不开启
        fixedMultiple: String | Boolean, // 多选列是否固定在左侧或者右侧 true | false | 'left' | 'right'
        typeIndex: Boolean, // 是否开启索引
        radio: 'id' | String, // 是否开启单选该值对应name字段,需要唯一值，一般用id

        /**
         * 表头
         * @param {String} label * 表头对应显示的中文
         * @param {String} name * 对应的字段
         * @param {Boolean} show * 是否显示该列
         * @param {Boolean} overflowTool 是否开启溢出隐藏 开启后字段内容过长将不换行，超出部分以省略号显示，移入显示全部
         * @param {String | Number} width 如果是String 记得带上px
         * @param {String | Number} minWidth 如果是String 记得带上px 与width不同的是 一个是固定值，minWidth会把剩余宽度按比例分配给设置了该值的列
         * @param {Function} formatter:(row:object,col:object)=> {return 'HTML内容'}
         * @param {Function} method:(row)=> {} 如果加上此属性那么此列都会有click事件，点击之后就会触发method里面的方法
         * @param {{filter:Function;type:Sting;size:String;label:String;method:Function}[]}btnList 如果该列需要多个按钮需要此属性，当然 前面formatter method 不能出现
         */
        tableHeader: [
          {
            label: '全部内容', name: 'projectName', show: true, overflowTool: true, minWidth: 200, width: 200, formatter: (row, col) => {
              return '<div>自定义内容会覆盖字段原本的值<div/>'
            }, method: (row) => {
              alert('click了')
            }, btnList: [
              {
                filter: (row, index, key) => {
                  // * 返回Boolear 决定是否显示
                },
                type: String, // primary:蓝色(在这里面可能是红色);success:成功绿;info:普通灰;warning:警告深黄;danger:危险红; 默认text文字按钮
                size: String, //  medium:中等按钮;small:小型按钮;mini:超小按钮 默认mini
                label: String, // * 按钮名字
                method: Function // * 点击按钮后触发的方法 ()=>{row,index,key}
              }
            ]
          },

        ],
        listQuery: {
          page: 1, // * 分页当前页
          pageSize: 10 // * 一页显示多少条
        },
        total: Number, // * 分页总页数，每次获取数据记得给这里赋值 如果给0 那么分页不显示
        operates: { // 按钮操作列
          show: Boolean,// * 是否显示
          width: Number, // * 列的宽度
          fixed: String | Boolean, // * 是否固定以及固定方向 true | 'left' | false | 'right'
          // 按钮配置
          list: [
            {
              label: String, // * 按钮名称
              type: String, // 按钮类型
              size: String, // 大小 默认text 可以不写
              /**
               * 根据返回值决定是否显示
               * @param {object} row 当前行
               * @returns Boolean 
               */
              filter: (row) => { },
              svg: String, // 按钮svg图标，如果配置了可以用
              disabled: Boolean, // 是否禁用
              plain: Boolean, // 是否使用朴素按钮 样式
              class: String, // 按钮的class名字 当有样式修改需求 可能用的到
              icon: String, // 使得按钮带上图标 element-ui icon
              /**
               * 点击按钮触发下面方法
               * @param {Number} index 行下标
               * @param {Object} row 当前行
               * @returns void
               */
              method: (index, row) => {

              }
            }
          ]
        },
        // 表头上面的按钮
        title: {
          show: Boolean, // 是否显示 
          list: [
            {
              show: Boolean,  // 是否显示
              render: Function, // 优先级最高  但准备弃用
              formatter: Function, // 根据返回值决定是否显示
              svg: String, // 如果配置了svg图片
              type: String, // 按钮颜色 参考el-button (success,info,warning,danger) 默认 primary 
              icon: String, // 使用el-icon 
              disabled: Boolean, // 是否禁用
              method: Function // 按钮点击触发的方法
            }
          ]
        },
        // 是否开启底部合计
        showSummary: {
          show: Boolean, // 是否弃用底部合计
          text: String, // 默认文字叫合计 当然你也可设置为其他文字
          /**
           * 实现合计的逻辑 返回数据 下面是采用element自带的逻辑，当然你可以写自己的逻辑
           * @parma {string} param 合计行的数据
           * @returns result
           */
          method: (param) => {
            const { columns, data } = param;
            const sums = [];
            columns.forEach((column, index) => {
              if (index === 0) {
                sums[index] = '元';
                return;
              }
              const values = data.map(item => Number(item[column.property]));
              if (!values.every(value => isNaN(value))) {
                sums[index] = values.reduce((prev, curr) => {
                  const value = Number(curr);
                  if (!isNaN(value)) {
                    return prev + curr;
                  } else {
                    return prev;
                  }
                }, 0);
                sums[index] += ' 元';
              } else {
                sums[index] = '-';
              }
            });
            return sums;

          }
        }
      },
    }
  }
}
</script>

<style lang='scss'>
</style>
