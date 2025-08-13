<template>
  <div class="template3-right">
     <t3 :title="'销售数据'" style="width:150px;position:absolute;top:30px;left:1%"  />
     <div id="chartDomT3Right" style="width: 100%;height: 285px;padding-top:20px;"></div>
  </div>
</template>

<script>
import t3 from './template3-title.vue'
import * as echarts from 'echarts';
let chartDomT3Right = null
let myChartT3Right = null
let optionT3Right = {
 
  xAxis: {
    type: 'category',
    axisLine: {
      show:true,
      lineStyle:{
        color:'#eeeeee'
      }
    },
    axisLabel:{
      textStyle:{
        color:'#333'
      }
    },
    axisTick:{
      show:false
    },
    data: []
  },
  grid:{
    show:false,
    containLabel:true,
    left:'1%',
    right:'1%',
    bottom:'10%',
    top:'30%'
  },
  yAxis: {
    type: 'value',
    name:"万元",
    nameTextStyle:{
      align:'right',
      fontSize:14,
      color:'#333',
      padding:[0,5,0,0]
    },
    splitLine:{
      show:false
    },
   axisLabel:{
      color:'#333',
      fontSize:14,
      
   },
    axisLine: {
      show: false,
    },
    axisTick:{
      show:false
    }
  },
  series: [
    {
      barWidth:'20%',
      data: [120, 200, 150, 80, 70, 110, 130],
      type: 'bar',
      itemStyle:{
       
        normal:{
           barBorderRadius:20,
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
           { offset: 0, color: '#1162E6' }, // 起始颜色及位置
           { offset: 1, color: '#1B38C8' }  // 结束颜色及位置
         ])
        
        }
      }
    }
  ]
};
let mArr = []
let seriesArr = []
for(let i=0;i<12;i++) {
  mArr.push(i+1+'月')
  seriesArr.push(Math.floor(Math.random() * 1000) + 1)
}
optionT3Right.xAxis.data = mArr
optionT3Right.series[0].data = seriesArr
export default {
  name: 'template3-right',
  components: {
    t3
  },
  data() {
    return {
    }
  },
  mounted(){
      this.init();
  },
  created() {

  },
  methods: {
    init(){
       chartDomT3Right = document.getElementById('chartDomT3Right');
        myChartT3Right = echarts.init(chartDomT3Right);
        myChartT3Right.setOption(optionT3Right)
    }
  },
}
</script>

<style lang="scss" scoped>
  .template3-right {
    position: relative;
    flex: 1;
    width: calc(100% - 320px);
    padding-left: 20px;
  }
</style>