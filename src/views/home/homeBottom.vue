<template>
  <div class="container">
    <div class="container_title">
      <div class="container_title_hander">重点关注车辆预警</div>
      <div class="container_title_gengduo" @click="roterInfo">更多>></div>
    </div>
    <div class="goods-type">
      <div class="list-header">
        <div style="flex: 0.7;">车牌号</div>
        <div style="flex: 0.7;">车型</div>
        <div style="flex: 0.7;">逃费类型</div>
        <div style="flex: 0.7;">逃费金额</div>
        <div style="flex: 1;">入口站</div>
        <div style="flex: 1;">入口时间</div>
        <div style="flex: 1;">最新经过门架</div>
        <div style="flex: 1;">经过时间</div>
        <div style="flex: 1;color: red;">预计下一位置</div>
        <div style="flex: 1;color: red;">预计经过时间</div>
        <div style="width: 56px;">操作</div>
      </div>
      <div class="enterprise-list">
        <!-- <div class="enterprise_box"> -->
          <div class="list-item" v-for="(item, index) in enterpriseList" :key="item.id">
            <div style="flex: 0.7;">{{ item.carNo }}</div>
            <div style="flex: 0.7;">{{ getTableDic(carTypeDictList, item.carType) }}</div>
            <div style="flex: 0.7;">{{ getTableDicMore(escapedTypeDictList, item.escapedType ? item.escapedType.split(',') : []) }}</div>
            <div style="flex: 0.7;">￥{{ item.escapedAmount }}</div>
            <div style="flex: 1;">{{ item.inStation}}</div>
            <div style="flex: 1;">{{ item.inTime }}</div>
            <div style="flex: 1;">{{ item.gantrytStation }}</div>
            <div style="flex: 1;">{{ item.gantryTime }}</div>
            <div style="flex: 1;">{{ item.nextPassAddress }}</div>
            <div style="flex: 1;">{{ item.nextPassTime }}</div>
            <div style="width: 56px;"><img class="list_item_img" @click="addImgDetails(item)" src="@/assets/images/bigScreen/luxian.png" alt="" srcset=""></div>
          </div>
        <!-- </div> -->
          <div v-if="enterpriseList.length==0" class="enterprise_zw">暂无数据</div>
      </div>
     
    </div>
    <maxWarning v-if="isMaxTan" @isMaxTanInfo="getisMaxTan" :ids="detailsId" @zhuijiao="getZhuijiao" :carNo="carNo" />
  </div>
</template>

<script>
import { carWarning } from '@/api/bigscreen/index.js'
import maxWarning from '../bigScreen/components/maxWarning.vue';
export default {
  name: 'rightTop',
  components: {maxWarning},
  props: {
   
  },
  data () {
    return {
      chart: null,
      isMaxTan:false,
      detailsId:'',
      carNo:'',
      carId:'',
      queryParams:{
        luduanType: '',
        mapValue:'',
        mapItemValue:'',
        escapedType: '',
        carNoQuery: '',
      },
      enterpriseList:[],
      escapedTypeObj:{
        1:'少轴',
        2:'屏蔽',
        3:'货车客标',
        4:'有入无出',
        5:'绿通换挂',
      },
      carTypeDictList: [],
      carVehicleDictList: [],
      escapedTypeDictList: [],
      isSfDictList: [],
      carColorDictList: [],
      dataSourceDictList: [],
      cardirectionDictList: [],
      plateColorDictList: [],
      interbottom:null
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
    this.getcarWarning()
    this.interbottom = setInterval(this.getcarWarning, 120000);
  },
  beforeDestroy () {
   clearInterval(this.interbottom);
  },
  methods: {
    getZhuijiao(){
      this.$emit('zhuijiabox',this.carId)
      this.isMaxTan = false
    },
    getcarWarning(){
      let obj = {
        escapedType: this.queryParams.escapedType,
        sectionCode: this.queryParams.luduanType,
        carNoQuery: this.queryParams.carNoQuery,
        code: this.queryParams.mapItemValue,
        type: this.queryParams.mapValue,
      }
      carWarning(obj).then(res=>{
        if(res.code==200){
          console.log(res.data,'carWarning')
          this.enterpriseList = res.data
        }
      })
    },
    // 详情
    addImgDetails(item){
      this.isMaxTan = true
      this.detailsId = item.id
      this.carId = item.carId
      console.log(item.carId,'addImgDetails')
      this.carNo = item.carNo
    },
    getisMaxTan(row){
      console.log(row,'getisMaxTan')
      this.isMaxTan = row
    },
    roterInfo(){
      this.$router.push('/warning/carwarning')
    }

  }
}
</script>

<style scoped lang="scss">
.container {
  width: 100%;
  height: 100%;
}
.enterprise_zw{
  width: 100%;
  height: 210px;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: #fff;
}
.enterprise-list{
  width: 100%;
  height: 250px;
  overflow: auto;
  
  // background-color: red;
}
.enterprise_box{
  width: 100%;
  height: 5400px;
  position:relative;
    animation: moveUp 100s linear 1s infinite;
    -webkit-animation: moveUp 100s linear 1s infinite;
    &:hover{
        animation-play-state:paused;
        -webkit-animation-play-state:paused;
    }
    @keyframes moveUp{
        0% {top:0;}
        10% {top:-540px;}
        20% {top:-1080px;}
        30% {top:-1620px;}
        40% {top:-2160px;}
        50% {top:-2700px;}
        60% {top:-3240px;}
        70% {top:-3780px;}
        80% {top:-4320px;}
        90% {top:-4860px;}
        100% {top:-5400px;}
       
    }
  
}
.container_title_hander{
    font-size: 16px;
    font-weight: 600;
    color: #000;
}
.container_title{
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 40px;
  padding:0 20px;
  box-sizing: border-box;
}
.container_title_gengduo{
  width: 60px;
  font-size: 14px;
  color: #01A2A8;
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
  background: #01A2A8;
  font-family: Microsoft YaHei;
  font-weight: 400;
  font-size: 12px;
  padding: 0 10px;
  color: #fff;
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
  height: 54px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-family: Microsoft YaHei;
  font-weight: 400;
  font-size: 12px;
  padding: 0 10px;
  color: #000;
  border-bottom: 1px solid #ccc;
  // line-height: 40px;
  background-color: #fff;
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
    // background: rgba(255, 255, 255, 0.4);
    background-color: #fff;
  }
  .list_item_img{
    width: 20px;
    height: 20px;
    cursor: pointer;
  }
}
</style>