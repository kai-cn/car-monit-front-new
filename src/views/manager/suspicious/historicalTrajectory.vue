<template>
  <div class="changxian">
    <el-form :model="queryParams" ref="queryForm" :inline="true" label-width="auto" class="app-form" @submit.native.prevent>
      <el-form-item label="通行时间">
        <el-date-picker clearable size="small" v-model="queryParams.applyTime1" @change="timeOptions" :picker-options="pickerOptionsStart" type="datetime" value-format="yyyy-MM-dd HH:mm:ss" placeholder="开始日期" placement="bottom-start">
        </el-date-picker>
        -
        <el-date-picker clearable size="small" @focus="timeOptionsEnd" :picker-options="pickerOptionsEnd" ref="lastDiscoveryEndTime" v-model="queryParams.applyTime2" type="datetime" value-format="yyyy-MM-dd HH:mm:ss" placeholder="结束日期" placement="bottom-start">
        </el-date-picker>
      </el-form-item>

      <el-form-item>
        <el-button type="primary" icon="el-icon-search" size="mini" @click="doQuery">搜索</el-button>
        <el-button icon="el-icon-refresh" size="mini" @click="resetQuery">重置</el-button>
      </el-form-item>
    </el-form>
    <div class="changxian_map">
      <mapText :markers="olMapMarkers" :lineData="lineData" :isWhite="isWhite" @onClickGif="getMapItem"></mapText>
    </div>
    <div class="quey_pof" v-if="isMaxTan">
      <div class="quey_pof_center">
        <div class="pof_hander">
          <span class="pof_hander_size">{{ stateNameObj[stateFrom.stateType] }}</span>
          <img class="pof_hander_img" @click="isMaxTan=false" src="../../../assets/images/bigScreen/gbx.png" alt="" srcset="">
        </div>
        <div class="pof_list">
          <div class="pof_list_left">设备编号:</div>
          <div class="pof_list_right">{{ stateFrom.devCode }}</div>
        </div>
        <div class="pof_list">
          <div class="pof_list_left">管理中心:</div>
          <div class="pof_list_right">{{ stateFrom.devName }}</div>
        </div>
        <div class="pof_list">
          <div class="pof_list_left">抓拍时间:</div>
          <div class="pof_list_right">{{ stateFrom.captureTime }}</div>
        </div>
        <div class="pof_list">
          <div class="pof_list_left">经过图片:</div>
          <div class="pof_list_right">
            <img class="pof_list_right_img" v-for="(item,index) in stateFrom.imagesArry" :key="index" :src="item" alt="" srcset="">
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>

import {listByCarId } from "@/api/manager/cartrackinfo";
import mapText from '../../bigScreen/components/mapText.vue'
import { resetForm } from "@/utils/srx.js";
export default {
  name: "CartrackinfoIndex",
  components: {
    mapText
  },
  props:{
    carNo:{
        type:String,
       
    }
  },
  data() {
    return {
      pickerOptionsStart: {
        disabledDate(time) {
          return time.getTime() > Date.now() - 8.64e7 || time.getTime() < Date.now() - 60 * 24 * 60 * 60 * 1000
        }
      },
      pickerOptionsEnd: {},
      isWhite:true,
      paras: {
        optFlag: null,
        carId: null,
        carNo: null,
        plateColor: null,
        carType: null,
        carVehicle: null,
        carNum: null,
      },
      olMapMarkers:[],
      isWhite: true,
      isMaxTan: false,
      lineData:{
        lineList:[{
          points:[
            // {latitude:26.874154,longitude:114.777625},
            // {latitude:26.705154,longitude:114.977625},
            // {latitude:27.074154,longitude:115.777625}
          ],
          color:'#01A2A8'
        }],
      }, 
      stateTypeObj:{
        'BorderWeighingCapture':require('@/assets/images/logo/sjcz1.png'),
        'GantryCapture':require('@/assets/images/logo/mjsxt1.png'),
        'ProvCapture':require('@/assets/images/logo/sjzp1.png'),
        'ServiceAreaCapture':require('@/assets/images/logo/fwq1.png'),
        'StationCapture':require('@/assets/images/logo/sfz1.png'),
      }, 
      stateNameObj:{
        'BorderWeighingCapture':'省界称重',
        'GantryCapture':'门架抓拍',
        'ProvCapture':'省界抓拍',
        'ServiceAreaCapture':'服务区抓拍',
        'StationCapture':'收费站抓拍',
      },
      colorObj:{
        0:'#01A2A8',
        1:'yellow',
        2:'pink',
        3:'blue',
        4:'#999',
        5:'red',
        6:'#000',
      },
      stateFrom:{
        stateType:null,
        captureTime:null,
        devCode:null,
        devName:null,
        imagesArry:[],
      },
      loading: true,
      /** 是否显示弹出层 */
      open: false,
      /** 查询参数 */
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        carId: null,
        carNo: this.carNo,
        longitude: null,
        latitude: null,
        deviceType: null,
        deviceNo: null,
        laneNo: null,
        snapTime: null,
        receiveTime: null,
        snapPic: null,
        roadSectionId: null,
        roadSectionName: null,
        backCol1: null,
        backCol2: null,
        status: null,
        sort: null,
        epsId: null,
        tenantId: null,
        applyTime1: '',
        applyTime2: '',
      },
      
    };
  },
  mounted(){
    console.log(this.carNo,'carNo')
    this.getList();
  },
  methods: {
    timeOptions() {
      this.queryParams.applyTime2 = ''
    },
    timeOptionsEnd() {
    // 若不填开始时间的值，先选择结束时间就提示用户填写开始时间
      if (this.queryParams.applyTime1 == '' || this.queryParams.applyTime1 == null ) {
    // 不让弹出结束时间框
        this.$refs.lastDiscoveryEndTime.pickerVisible = false
        return this.$message.warning('请填写开始时间')
      } else {
        // 若开始时间填写 结束时间的弹出选择时间框正常显示
        this.$refs.lastDiscoveryEndTime.pickerVisible = true
      }
      let that = this
        // 结束时间是在开始时间的基础上去建立可选范围
      this.pickerOptionsEnd = {
        disabledDate(time) {
          let dataLast = new Date(that.queryParams.applyTime1).getTime()
          return (
            // 不超过一个月且不能选当天且可以选和开始时间一样的日期
            time.getTime() > dataLast + 31 * 24 * 60 * 60 * 1000 || time.getTime() < dataLast - 8.64e7 || time.getTime() > Date.now() - 8.64e7
          )
        }
      }
    },
    // 地图显示隐藏
    getMapItem(row) {
      console.log(row, '获取图层传来信息')
      this.isMaxTan = true
      this.stateFrom={
        stateType:row.stateType,
        captureTime:row.captureTime,
        devCode:row.devCode,
        devName:row.devName,
        imagesArry:row.imagesArry.split(','),
      }
    },
    openTable(paraData) {
      this.paras = paraData;
      this.getList();
    },
    /** 查询车辆行驶轨迹列表 */
    getList() {
      this.loading = true;
    //   this.queryParams.carNo = this.carNo;
      let query = { ...this.queryParams }
      this.lineData.lineList = []
      this.olMapMarkers = []
      listByCarId(query).then(response => {
          var list = response.data
          let lineList = []
          list.map((item,i)=>{
              if(item.trailList.length){
                  let arrObj = {
                      points:[],
                      color:'#01A2A8'
                  }
                  item.trailList.map(kitm=>{
                  if(kitm.lat&&kitm.lon){
                      let obj = {
                          latitude:kitm.lat,
                          longitude:kitm.lon,
                          id: kitm.pointUuid,
                          stateType:kitm.stateType,
                          captureTime:kitm.captureTime,
                          devCode:kitm.devCode,
                          devName:kitm.devName,
                          imagesArry:kitm.imagesArry,
                          iconStyle: {
                          img: this.stateTypeObj[kitm.stateType],
                          size: [0, 1],//图片大小 default: 1
                          opacity: [0, 1]//图片透明度 default: 1
                          }
                      }
                      arrObj.points.push(obj)
                      this.olMapMarkers.push(obj)
                  }
                  })
                  if(arrObj.points.length){
                      lineList.push(arrObj)
                  }
                  
              }  
          })
          this.lineData.lineList = lineList
      });
    },
    /** 重置按钮操作 */
    resetQuery() {
      this.queryParams = resetForm(this.queryParams);
      this.doQuery();
    },
    
    /** 查询 */
    doQuery() {
      this.getList();
    },
  }
};
</script>
<style scoped lang="scss">
.changxian_map {
  width: 100%;
  height: 400px;
}
.quey_pof {
  position: fixed;
  top: 0;
  left: 0;
  height: 100%;
  width: 100%;
  background: rgba(33, 33, 33, 0.4);
  z-index: 99999;
  display: flex;
  justify-content: center;
  align-items: center;
  .quey_pof_center {
    // height: 500px;
    width: 560px;
    background-color: #fff;
    padding: 20px;
    box-sizing: border-box;
    border-radius: 10px;
    .pof_hander {
      padding-bottom: 10px;
      box-sizing: border-box;
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 20px;
      .pof_hander_size {
        font-family: Microsoft YaHei;
        font-weight: bold;
        font-size: 16px;
        color: #333333;
      }
      .pof_hander_img {
        height: 15px;
        width: 15px;
        cursor: pointer;
      }
    }
    .pof_list {
      display: flex;
      flex-direction: row;
      margin-bottom: 20px;
    }
    .pof_list_left {
      width: 100px;
      text-align: right;
      font-family: Microsoft YaHei;
      font-weight: 400;
      font-size: 14px;
      color: #444;
      margin-right: 10px;
    }
    .pof_list_right {
      flex: 1;
      text-align: left;
      font-family: Microsoft YaHei;
      font-weight: 400;
      font-size: 14px;
      color: #333333;
      display: flex;
      flex-wrap: wrap;
      .pof_list_right_img {
        width: 120px;
        height: 120px;
        margin-right: 20px;
        margin-bottom: 20px;
        border-radius: 10px;
      }
    }
  }
}
</style>
