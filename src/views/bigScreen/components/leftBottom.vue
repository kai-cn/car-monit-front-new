  <!--
    @file leftBottom
    @author wx
    @date 2025-07-30 15:40
  -->
  <template>
    <div class="container">
      <div class="bigScreen_bjTitle_box">
         <boxTitle title="堵漏增收统计" />
        
        
        <div class="bigScreen_bjTitle_from">
            <!-- <el-select v-model="Boothval" popper-class="select-popper" placeholder="请选择">
                <el-option
                v-for="item in BoothList"
                :key="item.id"
                :label="item.title"
                :value="item.id">
                </el-option>
            </el-select> -->
            <div id="monthbox">
                <div class="bigScreen_list" v-for="item in BoothList" @click="bootBtn(item)" :class="queryDateType==item.id?'bigScreen_list_active':''">{{ item.title }}</div>
            </div>
            
        </div>
      </div>
      
      <div class="enterprise-list__container" id="block_bar">
        
      </div>
    </div>
  </template>

<script>
import boxTitle from './boxTitle.vue';
import * as echarts from 'echarts';
import { incomeStatistic,orgList } from '@/api/bigscreen/index.js'
export default {
  name: 'leftBottom',
  components: { boxTitle },
  props: {},
  data () {
    return {
      enterpriseList: [],
      // 收费所表
      Boothval:'',
      applyTime1:'',
      applyTime2:'',
      queryDateType:'suo',
      BoothTime:'',//选择年月
      BoothList:[
          {id:'suo',title:'所',check:true},
          {id:'zhan',title:'站',check:false},

      ],
    }
  },
  computed: {

  },
  mounted(){
     
     this.getincomeStatistic()
  },
  methods: {
    bootBtn(row){
      this.queryDateType = row.id
      this.getincomeStatistic()
    },
    indexClass (index) {
      if (index === 0) {
        return 'first rank'
      } else if (index === 1) {
        return 'second rank'
      } else if (index === 2) {
        return 'third rank'
      } else {
        return 'normal rank'
      }
    },
    getincomeStatistic(){
      let obj = {
          applyTime1:this.applyTime1,
          applyTime2:this.applyTime2,
          queryDateType:this.queryDateType
      }
      incomeStatistic(obj).then(res=>{
        if(res.code==200){
          console.log(res.data,'incomeStatistic')
          this.getBlockBar(res.data)
        }
      })
    },
    initData (params) {
      // getSupplierRankData(params).then(response => {
      //   let data = response.data
      //   this.enterpriseList = data
      // })
    },
    //通过数据实现柱状图
    getBlockBar(list){ 
        var chartDom = document.getElementById('block_bar');
        var myChart = echarts.init(chartDom);
        var option;
        option = {
            tooltip: {
                trigger: 'axis',
                axisPointer: {
                type: 'shadow'
                }
            },
            legend: {
                textStyle:{
                    color:'#fff'
                }
            },
            grid: {
                left: '1%',
                top:'15%',
                right: '4%',
                bottom: '3%',
                containLabel: true
            },
            xAxis: [
                {
                    type: 'category',
                    splitLine: {
                        show: false
                    },
                    data: [],
                    axisTick: {
                        alignWithLabel: true
                    },
                    axisLine:{
                        lineStyle:{
                            color:'#fff'
                        }
                    }
                }
            ],
            yAxis: [
                {
                    type: 'value',
                    splitLine: {
                        show: false
                    },
                    axisLine:{
                        lineStyle:{
                            color:'#fff'
                        }
                    }
                }
            ],
            series: [
                {
                name: '车辆数',
                type: 'bar',
                barWidth: '30%',
                itemStyle: {
                    color: '#21B9D6'
                },
                data: []
                },
                {
                name: '金额',
                type: 'bar',
                barWidth: '30%',
                itemStyle: {
                    color: '#FF9915'
                },
                data: []
                }
            ]
        };
        list.map(item=>{
            option.xAxis[0].data.push(item.orgName)
            option.series[0].data.push(item.carNum)
            option.series[1].data.push(item.amount)
        })
        option && myChart.setOption(option);
    }
  }
}
</script>
<style>
    .bigScreen_bjTitle_from .el-input__inner{
        width: 100px;
        height: 24px;
        line-height: 24px;
        padding: 0 5px;
        background-color: rgba(33,185,214,0.2);
        color: #fff;
        font-size: 12px;

    }
    
    #monthbox .el-input__inner{
        padding-left: 32px;
    }
    .bigScreen_bjTitle_from .el-scrollbar .el-select-dropdown__list{
        background-color:  rgba(33,185,214,0.2);
    }
    .bigScreen_bjTitle_from .el-select .el-input .el-select__caret{
        display: flex;
        justify-content: center;
        align-items: center;
    }
    .bigScreen_bjTitle_from .el-date-editor.el-input{
        width: 120px;
        color: #fff;
    }
    .bigScreen_bjTitle_from .el-input__icon{
        line-height: 24px;
    }
    
</style>
<style lang="scss">
.select-popper {
    .el-month-table td.disabled .cell {
        background-color: #083856;
        color: #666
    }

    .el-month-table td .cell {
        color: #fff;
    }

    &.el-picker-panel {
        background-color: #083856;
        color: #fff;
        border-color: #1a8ea9;
    }

    &.el-popper .popper__arrow::after {
        border-bottom-color: #1a8ea9;
    }

    &.el-cascader__dropdown {
        border-color: #1a8ea9;
    }

    .el-cascader-node:not(.is-disabled):focus,
    .el-cascader-node:not(.is-disabled):hover {
        background: #1a8ea9
    }

    .el-cascader-node__label {
        color: #fff;
    }

    .el-date-picker__header {
        span {
            color: #fff;
        }

        button {
            color: #fff;
        }
    }

    .el-date-table th {
        color: #fff;
    }

    .el-date-table td.next-month,
    .el-date-table td.prev-month {
        color: #999;
    }

    &.el-select-dropdown {
        border-color: #1a8ea9;
    }

    .el-scrollbar__wrap {
        background-color: #083856;
        color: #fff;
        border-color: #1a8ea9;
    }

    .el-select-dropdown__item {
        color: #fff;

        &.selected {}

        &.hover {
            background-color: #235f85;
        }
    }

    .el-cascader-node {
        &:hover {
            background-color: #235f85;
        }
    }
}
</style>
<style scoped lang="scss">
#monthbox{
  display: flex;
  flex-direction: row;
  align-items: center;
  margin-left: 50px;
}
.bigScreen_list{
  width: 28px;
  height: 28px;
  background: rgba(153,153,153,0.2);
  border-radius: 2px;
  display: flex;
  justify-content: center;
  align-items: center;
  border: 1px solid #999999;
  font-family: Microsoft YaHei;
  font-weight: 400;
  font-size: 14px;
  cursor: pointer;
  color: #FFFFFF;
  margin-right: 10px;
}
.bigScreen_list_active{
  background: rgba(55,208,241,0.3);
  border-radius: 2px;
  border: 1px solid #37D0F1;
}
.container {
  width: 100%;
  height: 100%;
}
.bigScreen_bjTitle_box{
  width: 100%;
  display: flex;
  flex-direction: row;
  position: relative;
}
.bigScreen_bjTitle_from{
    /* 修改 date-picker 输入框背景为透明 */
    ::v-deep .el-input__prefix {
        color: #fff
    }

    /* 修改 date-picker 下拉面板背景为透明 */
    ::v-deep .el-input__inner {
        background-color: transparent;
        border: 1px solid transparent;
        color: #fff;
        font-weight: 400;
        font-size: 14px;
    }

    /* 修改日期表格背景 */
    ::v-deep .el-picker-panel__body {
        background-color: rgba(255, 255, 255, 0.7) !important;
    }

    /* 修改日期单元格背景 */
    ::v-deep .el-date-table td {
        background-color: rgba(255, 255, 255, 0.5) !important;
    }

    /* 修改当前日期样式 */
    ::v-deep .el-date-table td.current:not(.disabled) span {
        background-color: rgba(64, 158, 255, 0.7) !important;
    }
    
  }
.bigScreen_bjTitle_from{
  position: absolute;
  top: 0;
  right: 0;
  display: flex;
  flex-direction: row;
  height: 30px;
  padding-top: 5px;
  width: 190px;
  box-sizing: border-box;
  align-items: center;
}
.enterprise-list__container {
  width: 100%;
  height: calc(100% - 39px);
  padding: 10px 0 0 0;
}

.enterprise-list {
  width: 100%;
  height: 100%;
  overflow-y: scroll;
}

.list-header {
  width: 100%;
  height: 36px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: #073654;
  font-family: Microsoft YaHei;
  font-weight: 400;
  font-size: 14px;
  padding: 0 10px;
  color: #21B9D6;
  line-height: 40px;
}

.list-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-family: Microsoft YaHei;
  font-weight: 400;
  font-size: 14px;
  color: #FFFFFF;
  padding: 0 10px;
  gap: 10px;
  width: 100%;
  height: 36px;
  background: rgba(26, 154, 236, 0.2);

  // 偶数列换个颜色
  &:nth-child(even) {
    background: rgba(26, 154, 236, 0.4);
  }
}

// 表头样式
::v-deep .el-table__header th {
  background: #073654;
  color: #21B9D6;
  border: none;
  padding: 8px 0;
}


::v-deep .el-table .el-table__row td {
  padding: 8px 0;
  /* 上下 padding 增大，行看起来更高 */
}

// 表格样式
::v-deep .el-table__body td {
  background: #0f487b;
  /* 默认行背景色 */
  color: #fff;
}

::v-deep .el-table th.el-table__cell.is-leaf,
.el-table td.el-table__cell {
  border-bottom: none;
}

::v-deep .el-table td.el-table__cell {
  height: 36px !important;
  border: none;
}

::v-deep .el-table::before {
  height: 0;
}

/* 鼠标悬停时行的背景色 */
::v-deep .el-table__body tr:hover>td {
  background-color: #125c99 !important;
}

/* 奇数行背景色（可选） */
::v-deep .el-table__body tr:nth-child(odd)>td {
  background-color: #0f487b;
}

/* 偶数行背景色（可选） */
::v-deep .el-table__body tr:nth-child(even)>td {
  background-color: #125c99;
}

/* 滚动条整体样式 */
::-webkit-scrollbar {
  width: 0;
  height: 6px;
  /* 滚动条宽度 */
}

.rank {
  display: flex;
  justify-content: center;
  align-items: center;

}

.first {
  width: 22px;
  height: 17px;
  background: url('~@/assets/images/bigScreen/rank1.png') no-repeat;
  background-size: 100% 100%;
}

.second {
  width: 22px;
  height: 17px;
  background: url('~@/assets/images/bigScreen/rank2.png') no-repeat;
  background-size: 100% 100%;
}

.third {
  width: 22px;
  height: 17px;
  background: url('~@/assets/images/bigScreen/rank3.png') no-repeat;
  background-size: 100% 100%;
}

.normal {
  display: flex;
  justify-content: flex-start;
  position: relative;
  top: 0;
  left: 4px;
}
</style>