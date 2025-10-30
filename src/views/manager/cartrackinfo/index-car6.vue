<template>
  <div class="changxian">

    <div class="changxian_map">
      <!-- <markers :historyList="historyList" :total="total" :pageNum="1" @getCurrentInfo="getCurrent" /> -->
      <mapText :markers="markers" :lineData="lineData" :isWhite="isWhite" @onClickGif="getMapItem" isLineFit
        @onMapClick="polyMarkerList = []" :isPoly="mapIsPoly" @onPolyMarkerClick="onPolyMarkerClick"
        @onClickLine="polyMarkerList = []">
        <div class="polyMarkerListBox" v-if="polyMarkerList && polyMarkerList.length">
          <div class="close el-icon-close" @click="polyMarkerList = []"></div>
          <div class="item" v-for="(v, i) in polyMarkerList" :key="i" @click="getMapItem(v)">
            {{ v.devName }}
          </div>
        </div>
      </mapText>
      <div class="equipment_pos equipment_pos_active" style="height: 240px;">
        <el-checkbox-group v-model="checkedCities" @change="handleCheckedCitiesChange">
          <div class="equipment_pos_item" v-for="item in equipmentList" :key="item.id">
            <img :src="item.img" class="equipment_pos_item_img" alt="" srcset="">
            <el-checkbox :label="item.stateType" :key="item.id">{{ item.title + ' ' + item.num }}</el-checkbox>
          </div>
        </el-checkbox-group>
      </div>
      <!-- 轨迹收起展开 组件 -->
      <carLocus mode="2" :deviceData="curData.trailDevCountBO" :timeList="carLocusTimeList" @onNodeView="getMapItem">
      </carLocus>
      <!-- <div class="markers_right_logo" :class="isImg ? '' : 'isImg_active'" @click="addImgs"><span>{{ isImg ? '轨迹展开' : '轨迹收起'
          }}</span> <img style="width: 12px;margin-left: 10px;" :src="isImg ? zsImg : sqImg" alt="" srcset=""></div>
      <div class="markers_right" v-if="isImg">
        <el-timeline style="padding: 0;">
          <el-timeline-item v-for="(activity, index) in olMapMarkers" :key="index" :color="'#01A2A8'" :size="'normal'"
            :timestamp="activity.devName">
            {{ activity.captureTime }}
          </el-timeline-item>
        </el-timeline>
      </div> -->
    </div>
    <div class="quey_pof" v-if="isMaxTan">
      <div class="quey_pof_center">
        <div class="pof_hander">
          <span class="pof_hander_size">{{ stateNameObj[stateFrom.stateType] }}</span>
          <img class="pof_hander_img" @click="isMaxTan = false" src="../../../assets/images/bigScreen/gbx.png" alt=""
            srcset="">
        </div>
        <!-- <div class="pof_list">
          <div class="pof_list_left">设备编号:</div>
          <div class="pof_list_right">{{ stateFrom.devCode }}</div>
        </div> -->
        <div class="pof_list">
          <div class="pof_list_left">设备名称:</div>
          <div class="pof_list_right">{{ stateFrom.devName }}</div>
        </div>
        <div class="pof_list">
          <div class="pof_list_left">抓拍时间:</div>
          <div class="pof_list_right">{{ stateFrom.captureTime }}</div>
        </div>
        <div class="pof_list">
          <!-- 经过图片 -->
          <div class="pof_list_left">图片:</div>
          <div class="pof_list_right">
              <passImg :query="{ stateType:stateFrom.stateType, pointUuid: stateFrom.id, captureTime: stateFrom.captureTime}"></passImg>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>

import { listCartrackinfo, delCartrackinfo, exportCartrackinfo, listByCarId } from "@/api/manager/cartrackinfo";
import mapText from '../../bigScreen/components/mapText.vue'
import { resetForm } from "@/utils/srx.js";
// import markers from '@/views/manager/routeinfo/markers.vue'
import carLocus from "@/components/carLocus"
import passImg from "@/views/manager/passImg.vue";
export default {
  name: "CartrackinfoIndex",
  components: {
    mapText, carLocus, passImg
  },
  data() {
    return {
      isWhite: true,
      isImg: true,
      mapIsPoly: true,//地图是否聚合
      zsImg: require('@/assets/images/logo/zs.png'),
      sqImg: require('@/assets/images/logo/sq.png'),
      polyMarkerList: [],
      paras: {
        optFlag: null,
        carId: null,
        carNo: null,
        plateColor: null,
        carType: null,
        carVehicle: null,
        carNum: null,
      },
      olMapMarkers: [],
      isWhite: true,
      isMaxTan: false,
      lineData: {
        lineList: [{
          points: [
            // {latitude:26.874154,longitude:114.777625},
            // {latitude:26.705154,longitude:114.977625},
            // {latitude:27.074154,longitude:115.777625}
          ],
          color: '#01A2A8'
        }],
      },
      checkedCities: [],
      isMarkers: true,
      historyList: [],
      historyIndex: 0,
      stateTypeObj: {
        'BorderWeighingCapture': require('@/assets/images/logo/sjcz1.png'),
        'GantryCapture': require('@/assets/images/logo/mjsxt1.png'),
        'ProvCapture': require('@/assets/images/logo/sjzp1.png'),
        'ServiceAreaCapture': require('@/assets/images/logo/fwq1.png'),
        'StationCapture': require('@/assets/images/logo/sfz1.png'),
        'FeeStationEnter': require('@/assets/images/logo/gsrk1.png'),
        'FeeStationExit': require('@/assets/images/logo/gsck1.png'),
        'FeeRecord': require('@/assets/images/logo/kk1.png'),
      },
      stateNameObj: {
        'BorderWeighingCapture': '省界称重',
        'GantryCapture': '门架牌识',
        'ProvCapture': '省界抓拍',
        'ServiceAreaCapture': '服务区抓拍',
        'StationCapture': '收费站抓拍',
        'FeeStationEnter': '收费站入口流水',
        'FeeStationExit': '收费站出口流水',
        'FeeRecord': '门架流水',
      },
      colorObj: {
        0: '#01A2A8',
        1: 'yellow',
        2: 'pink',
        3: 'blue',
        4: '#999',
        5: 'red',
        6: '#000',
      },
      stateFrom: {
        stateType: null,
        captureTime: null,
        devCode: null,
        devName: null,
        imagesArry: [],
      },
      equipmentList: [
        { id: 1, title: '门架牌识', img: require('@/assets/images/logo/mjsxt.png'), check: true, stateType: 'GantryCapture', num: 0 },
        { id: 2, title: '省界抓拍', img: require('@/assets/images/logo/sjzp.png'), check: true, stateType: 'ProvCapture', num: 0 },
        { id: 3, title: '省界称重', img: require('@/assets/images/logo/sjcz.png'), check: true, stateType: 'BorderWeighingCapture', num: 0 },
        { id: 4, title: '服务区抓拍', img: require('@/assets/images/logo/fwq.png'), check: true, stateType: 'ServiceAreaCapture', num: 0 },
        { id: 5, title: '收费站抓拍', img: require('@/assets/images/logo/sfz.png'), check: true, stateType: 'StationCapture', num: 0 },
        { id: 6, title: '收费站入口流水', img: require('@/assets/images/logo/gsrk.png'), check: true, stateType: 'FeeStationEnter', num: 0 },
        { id: 7, title: '收费站出口流水', img: require('@/assets/images/logo/gsck.png'), check: true, stateType: 'FeeStationExit', num: 0 },
        { id: 8, title: '门架流水', img: require('@/assets/images/logo/kk.png'), check: true, stateType: 'FeeRecord', num: 0 },
      ],
      total: 0,
      datFromDisabled: false,
      /** 遮罩层 */
      loading: true,
      /** 弹出层标题 */
      title: "",
      /** 是否显示弹出层 */
      open: false,
      /** 查询参数 */
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        carId: null,
        carNo: null,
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
  created() {

  },
  computed: {
    carLocusTimeList() {
      return this.olMapMarkers.filter(v => !v.type)
    },
    curData() {
      let defaultObj = {
        trailDevCountBO: {}
      }
      try {
        return this.historyList[this.historyIndex] || defaultObj
      } catch (error) {
        return defaultObj
      }
    },
    markers() {
      let markerList = this.olMapMarkers
      let d = this.historyList[this.historyIndex]?.tracks || null
      if (d) {
        console.log(d,'起点',[d.startLonDec,d.stratLatDec],'终点',[d.endLonDec,d.endLatDec])
        markerList.push({
          type: 'start_point',
          longitude: d.startLonDec,
          latitude: d.stratLatDec,
          devName: '起点',
          iconStyle: {
            img: require('@/assets/images/logo/start_point.png'),
            size: .9
          }
        }, {
          type: 'end_point',
          devName: '终点',
          longitude: d.endLonDec,
          latitude: d.endLatDec,
          iconStyle: {
            img: require('@/assets/images/logo/end_point.png'),
            size: .9
          }
        })
      }
      return markerList
    }
  },
  methods: {
    addImgs() {
      this.isImg = !this.isImg
    },
    getMarkers() {

    },
    onPolyMarkerClick(e) {
      console.log('聚合列表：', e)
      this.polyMarkerList = e
    },
    handleCheckedCitiesChange(value) {
      this.olMapMarkers = []
      this.equipmentList.map(item => {
        item.num = 0
      })

      if (value.length) {
        this.historyList[this.historyIndex].points.map(item => {
          value.map(kitm => {
            if (kitm == item.stateType) {
              if (item.longitude && item.latitude) {
                this.olMapMarkers.push(item)
              }
            }
          })
        })
        console.log(this.olMapMarkers, '清olMapMarkers')
        this.equipmentList.map(item => {
          this.olMapMarkers.map(kitm => {
            if (kitm.stateType == item.stateType) {
              item.num++
            }
          })
        })
      }
      this.$forceUpdate()
    },
    getCurrent(row) {

    },
    // 地图显示隐藏
    getMapItem(row) {
      this.polyMarkerList = []
      if (['start_point', 'end_point'].includes(row.type)) return
      this.isMaxTan = true
      this.stateFrom = {
        stateType: row.stateType,
        id: row.pointUuid || row.id,
        captureTime: row.captureTime,
        devCode: row.devCode,
        devName: row.devName,
        imagesArry: row.imagesArry ? row.imagesArry.split(',') : [],
      }
      console.log(this.stateFrom)

    },
    openTable(paraData) {
      this.paras = paraData;
      if (this.paras.status == 1) {
        console.log(this.paras.trailList, 'openTable')
        let lineList = []
        this.paras.trailList.map((item, i) => {
          let arrObj = {
            points: [],
            raodTrailList: [],
            color: '#01A2A8',
            tracks: item.tracks,
            trailUuid: item.trailUuid,
            trailDevCountBO: item.trailDevCountBO
          }
          item.raodTrailList.map(jitm => {
            let paths = JSON.parse(jitm.paths)
            jitm.pathsList = []
            paths.map(sitm => {
              let objs = {
                latitude: sitm[1],
                longitude: sitm[0]
              }
              jitm.pathsList.push(objs)
            })
          })
          arrObj.raodTrailList = item.raodTrailList
          item.trailList.map(kitm => {
            let obj = {
              latitude: kitm.lat,
              longitude: kitm.lon,
              id: kitm.pointUuid,
              stateType: kitm.stateType,
              captureTime: kitm.captureTime,
              devCode: kitm.devCode,
              devName: kitm.devName,
              imagesArry: kitm.imagesArry,
              iconStyle: {
                img: this.stateTypeObj[kitm.stateType],
                // size: [0, 1],//图片大小 default: 1
                opacity: 1,//图片透明度 default: 1
                size: {
                  StationCapture: .8,
                  FeeRecord: 1.3,
                  GantryCapture: .8
                }[kitm.stateType] || 1
              }
            }
            arrObj.points.push(obj)
          })
          if (arrObj.points.length) {
            lineList.push(arrObj)
          }
        })
        this.historyList = lineList
        this.checkedCities = ['BorderWeighingCapture', 'GantryCapture', 'ProvCapture', 'ServiceAreaCapture', 'StationCapture', 'FeeStationExit', 'FeeStationEnter', 'FeeRecord']
        this.historyIndex = 0
        if (lineList.length && lineList[0].points.length) {
          lineList[0].raodTrailList.map(item => {
            this.lineData.lineList.push({
              color: '#01A2A8',
              points: item.pathsList
            })
          })
          lineList[0].points.map(item => {
            if (item.longitude && item.latitude) {
              this.olMapMarkers.push(item)
            }

          })
          this.equipmentList.map(item => {
            this.olMapMarkers.map(kitm => {
              if (kitm.stateType == item.stateType) {
                item.num++
              }
            })
          })
        }
      }


    },

    /** 查询 */
    doQuery() {
      this.fetchList.listQuery.page = 1;
      this.getList();
    },
  }
};
</script>
<style scoped lang="scss">
.changxian_map {
  width: 100%;
  height: 400px;
  position: relative;
}

.markers_right {
  position: absolute;
  top: 5%;
  right: 20px;
  width: 240px;
  height: 80%;
  padding: 20px;
  background-color: #fff;
  overflow: auto;
}

.markers_right_logo {
  position: absolute;
  top: 5%;
  right: 270px;
  width: 100px;
  height: 30px;
  display: flex;
  cursor: pointer;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  background-color: #fff;
  border-radius: 5px;
}

.isImg_active {
  right: 30px;
}

.equipment_pos {
  position: absolute;
  top: 10px;
  left: 410px;
  width: 190px;
  height: 240px;
  background-color: #fff;
  border-radius: 5px;

  .equipment_pos_item {
    display: flex;
    width: 100%;
    height: 30px;
    flex-direction: row;
    align-items: center;
    padding-left: 10px;

    .equipment_pos_item_dx {
      width: 18px;
      height: 18px;
      background: #FFFFFF;
      border-radius: 2px;
      border: 1px solid #DDDDDD;
    }

    .equipment_pos_item_img {
      width: 18px;
      // height: 16px;
      margin-right: 10px;
    }
  }
}

.equipment_pos_active {
  top: 50px;
  left: 0px;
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

.polyMarkerListBox {
  // height: 220px;
  padding: 10px 0;
  box-sizing: border-box;
  width: 180px;
  position: relative;
  background-color: #fff;

  .close {
    position: absolute;
    right: -30px;
    top: -20px;
    cursor: pointer;
    font-size: 26px;
  }

  .item {
    height: 30px;
    border-bottom: 1px solid #ddd;
    text-align: center;
    line-height: 30px;
    margin-bottom: 10px;
    cursor: pointer;
  }
}
.imgViewBtn {
  border-radius: 2px;
  border: 1px solid #01A2A8;
  width: 60px;
  height: 24px;
  font-weight: 400;
  font-size: 14px;
  color: #01A2A8;
  cursor: pointer;
}
</style>
