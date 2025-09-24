<template>
  <div class="container">
    <div class="container_title">
      <boxTitle title="异常数据" />
      <div class="container_title_gengduo" @click="roterInfo">更多>></div>
    </div>
    <div class="goods-type">
      <div class="list-header">
          <div style="flex: 1;">车牌号</div>
          <div style="flex: 1;">车型</div>
          <div style="flex: 1;">逃费类型</div>
          <!-- <div style="flex: 1;">路段</div> -->
        </div>
        <div class="enterprise-list">
          <div class="enterprise_box">
            <div class="list-item" v-for="(item, index) in exceptionCarList" :key="index">
              <div style="flex: 1;">{{ item.carNo }}</div>
              <div style="flex: 1;">{{ getTableDic(carTypeDictList, item.carType) }}</div>
              <div style="flex: 1;">{{ getTableDicMore(escapedTypeDictList, item.escapedType ? item.escapedType.split(',') : []) }}</div>
              <!-- <div style="flex: 1;">{{ item.sectionName }}</div> -->
            </div>
          </div>
        </div>
    </div>
  </div>
</template>

<script>
import boxTitle from './boxTitle.vue';
import { exceptionCar } from '@/api/bigscreen/index.js'
export default {
  name: 'rightTop',
  components: { boxTitle },
  props: {},
  data () {
    return {
      chart: null,
      exceptionCarList:[],
      carTypeDictList: [],
      carVehicleDictList: [],
      escapedTypeDictList: [],
      isSfDictList: [],
      carColorDictList: [],
      dataSourceDictList: [],
      cardirectionDictList: [],
      plateColorDictList: [],
    }
  },
  computed: {},
  mounted () {
    this.getDictMore("car_type,car_vehicle,escaped_type,is_sf,car_color,car_color,data_source,cardirection,plate_color").then((response) => {
        this.carTypeDictList = response.data.car_type
        this.carVehicleDictList = response.data.car_vehicle
        this.escapedTypeDictList = response.data.escaped_type
        this.isSfDictList = response.data.is_sf
        this.carColorDictList = response.data.car_color
        this.carColorDictList = response.data.car_color
        this.dataSourceDictList = response.data.data_source
        this.cardirectionDictList = response.data.cardirection
        this.plateColorDictList = response.data.plate_color
    });
    exceptionCar().then(res=>{
      if(res.code==200){
        console.log(res.data,'exceptionCar')
        this.exceptionCarList = res.data||[]
      }
    })
  },
  beforeDestroy () {
   
  },
  methods: {
    roterInfo(){
      this.$router.push('/check/suspicious')
    }

  }
}
</script>

<style scoped lang="scss">
.container {
  width: 100%;
  // height: 310px;
  height: 100%;
}
.enterprise-list{
  width: 100%;
  height: calc(100% - 36px);
  overflow: hidden;
}
.enterprise_box{
  width: 100%;
  height: 360px;
  // position:relative;
  //   animation: moveUp 10s linear 1s infinite;
  //   -webkit-animation: moveUp 10s linear 1s infinite;
  //   &:hover{
  //       animation-play-state:paused;
  //       -webkit-animation-play-state:paused;
  //   }
  //   @keyframes moveUp{
  //       0% {top:0;}
  //       10% {top:-36px;}
  //       20% {top:-72px;}
  //       30% {top:-108px;}
  //       40% {top:-144px;}
  //       50% {top:-180px;}
  //       60% {top:-216px;}
  //       70% {top:-252px;}
  //       80% {top:-288px;}
  //       90% {top:-324px;}
  //       100% {top:-360px;}
  //   }
}
.container_title{
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-right: 20px;
  box-sizing: border-box;
}
.container_title_gengduo{
  width: 60px;
  font-size: 14px;
  color: #fff;
  cursor: pointer;
}
.goods-type {
  width: 100%;
  height: calc(100% - 39px);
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
  font-size: 12px;
  padding: 0 10px;
  color: #21B9D6;
  line-height: 40px;
  div{
    display: flex;
    justify-content: center;
    align-items: center;
    font-size: 12px;
  }
}

.list-item {
  width: 100%;
  height: 36px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-family: Microsoft YaHei;
  font-weight: 400;
  font-size: 12px;
  padding: 0 10px;
  color: #fff;
  line-height: 40px;
  background-color: #073654;
  div{
    padding: 5px 0;
    box-sizing: border-box;
    display: flex;
    justify-content: center;
    align-items: center;
    text-align: center;
    font-size: 12px;
    line-height: 18px;
  }

  // 偶数列换个颜色
  &:nth-child(even) {
    background: rgba(26, 154, 236, 0.4);
  }
}
</style>