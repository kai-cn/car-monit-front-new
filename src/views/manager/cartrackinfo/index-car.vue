<template>
  <div class="changxian" v-loading="loading">
    <el-form :model="queryParams" ref="queryForm" :inline="true" label-width="auto" class="app-form" @submit.native.prevent>
      <el-form-item label="通行时间">
        <el-date-picker :clearable="false" size="small" v-model="queryParams.applyTime1" type="datetime" value-format="yyyy-MM-dd HH:mm:ss" placeholder="开始日期" placement="bottom-start">
        </el-date-picker>
        -
        <el-date-picker :clearable="false" size="small" v-model="queryParams.applyTime2" type="datetime" value-format="yyyy-MM-dd HH:mm:ss" placeholder="结束日期" placement="bottom-start">
        </el-date-picker>
      </el-form-item>

      <el-form-item label="是否常用路线">
        <el-select v-model="queryParams.isCylx" placeholder="请选择" clearable size="small">
          <el-option v-for="(item, key) in isSfDictList" :key="key" :label="item.dictLabel" :value="item.dictValue" />
        </el-select>
      </el-form-item>

      <el-form-item>
        <el-button type="primary" icon="el-icon-search" size="mini" @click="doQuery">搜索</el-button>
        <el-button icon="el-icon-refresh" size="mini" @click="resetQuery">重置</el-button>
      </el-form-item>
    </el-form>
    <div class="changxian_map">
      <markers :historyList="historyList" :total="total" :pageNum="pageNum" @getCurrentInfo="getCurrent" />
      <!-- <mapText :markers="olMapMarkers" :lineData="lineData" :isWhite="isWhite" @onClickGif="getMapItem"></mapText>
      <div class="markers_pos" :class="isMarkers?'':'markers_pos_active'">
        <div class="markers_pos_hander" @click="addisMarkers">
          轨迹列表
          <i  :class="isMarkers?'el-icon-arrow-right':'el-icon-arrow-left'"></i>
        </div>
        <div class="markers_list_box" v-if="isMarkers">
          <div class="markers_hander">
            <div class="markers_hander_box"></div>
            <div class="markers_hander_pos">
              <div class="markers_hander_left" style="width: 60px;">序号</div>
              <div class="markers_hander_left">车牌号</div>
              <div class="markers_hander_right">进入时间</div>
              <div class="markers_hander_right">离开时间</div>
            </div>
          </div>
          <div class="markers_box">
            <div class="markers_list" v-for="(item,index) in historyList" @click="addHistory(item,index)" :key="index" :class="historyIndex==index?'markers_list_active':''">
              <div class="markers_list_left" style="width: 60px;">{{ queryParams.pageNum==1?index+1:(queryParams.pageNum-1)*10+index+1 }}</div>
              <div class="markers_list_left">{{ item.trailUuid }}</div>
              <div class="markers_list_right">{{ item.tracks.enterTime }}</div>
              <div class="markers_list_right">{{ item.tracks.exitTime }}</div>
            </div>
            <div class="markers_list_zw" v-if="historyList.length==0">暂无数据</div>
          </div>
        </div>
        <div class="markers_pos_bttom" v-if="isMarkers">
          <el-pagination
                  background
                  @current-change="getCurrent"
                  layout="prev, pager, next"
                  :total="total">
          </el-pagination>
        </div>
      </div>
      <div class="equipment_pos" style="height: 240px;" :class="isMarkers?'':'equipment_pos_active'">
        <el-checkbox-group v-model="checkedCities" @change="handleCheckedCitiesChange">
          <div class="equipment_pos_item" v-for="item in equipmentList" :key="item.id">
            <img :src="item.img" class="equipment_pos_item_img" alt="" srcset="">
            <el-checkbox  :label="item.stateType" :key="item.id">{{item.title}}</el-checkbox>
          </div>
        </el-checkbox-group>
        
      </div> -->
    </div>
    <!-- <div class="quey_pof" v-if="isMaxTan">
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
          <div class="pof_list_left">设备名称:</div>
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
    </div> -->
  </div>
</template>

<script>

import { listByCarId } from "@/api/manager/cartrackinfo";
// import mapText from '../../bigScreen/components/mapText.vue'
import { resetForm } from "@/utils/srx.js";
import markers from '@/views/manager/routeinfo/markers.vue'
import dayjs from "dayjs";
export default {
  name: "CartrackinfoIndex",
  components: {
    markers
  },
  data() {
    return {
      pageNum: 1,
      pickerOptionsStart: {
        disabledDate(time) {
          return time.getTime() > Date.now() - 8.64e7 || time.getTime() < Date.now() - 60 * 24 * 60 * 60 * 1000
        }
      },
      pickerOptionsEnd: {},
      checkedCities: [],
      isMarkers: true,
      isWhite: true,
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
        'FeeRecord': '门架流水',
        'FeeStationExit': '收费站出口流水',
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
      isImg: true,
      zsImg: require('@/assets/images/logo/zs.png'),
      sqImg: require('@/assets/images/logo/sq.png'),
      loading: true,
      /** 是否显示弹出层 */
      open: false,
      isSfDictList: [],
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
        isCylx: null,
      },

    };
  },
  created() {
    this.getDictMore("is_sf").then((response) => {
      this.isSfDictList = response.data.is_sf
    });
    this.queryParamsDefault()
  },
  methods: {
    /** 查询条件默认 */
    queryParamsDefault() {
      this.queryParams.applyTime1 = dayjs().add(-3, 'month').format('YYYY-MM-DD HH:mm:ss')
      this.queryParams.applyTime2 = dayjs().format('YYYY-MM-DD HH:mm:ss')
    },
    addImgs() {
      this.isImg = !this.isImg
    },
    addisMarkers() {
      this.isMarkers = !this.isMarkers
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
              this.olMapMarkers.push(item)
            }
          })
        })
        this.equipmentList.map(item => {
          this.olMapMarkers.map(kitm => {
            if (kitm.stateType == item.stateType) {
              item.num++
            }
          })
        })
      }
    },
    // 获取历史轨迹记录
    addHistory(row, index) {
      this.historyIndex = index
      this.lineData.lineList = []
      this.olMapMarkers = []
      row.raodTrailList.map(item => {
        this.lineData.lineList.push({
          color: '#01A2A8',
          points: item.pathsList
        })
      })
      this.checkedCities = ['BorderWeighingCapture', 'GantryCapture', 'ProvCapture', 'ServiceAreaCapture', 'StationCapture', 'FeeStationExit', 'FeeStationEnter', 'FeeRecord']
      if (row.points.length) {
        row.points.map(item => {
          this.olMapMarkers.push(item)
        })
      }
      // this.olMapMarkers = 
    },
    timeOptions() {
      this.queryParams.applyTime2 = ''
    },
    timeOptionsEnd() {
      // 若不填开始时间的值，先选择结束时间就提示用户填写开始时间
      if (this.queryParams.applyTime1 == '' || this.queryParams.applyTime1 == null) {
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
      this.stateFrom = {
        id: row.pointUuid || row.id,
        stateType: row.stateType,
        captureTime: row.captureTime,
        devCode: row.devCode,
        devName: row.devName,
        imagesArry: row.imagesArry ? row.imagesArry.split(',') : [],
      }
    },
    openTable(paraData) {
      this.paras = paraData;
      this.getList();
    },
    // 分页
    getCurrent(row) {
      this.pageNum = row
      this.getList()
    },
    /** 查询车辆行驶轨迹列表 */
    getList() {
      this.loading = true;
      this.queryParams.carNo = this.paras.carNo;
      let query = { ...this.queryParams }
      query.pageNum = this.pageNum
      query.pageSize = 10
      this.lineData.lineList = []
      this.olMapMarkers = []
      this.isMarkers = true
      listByCarId(query).then(response => {
        var list = response.rows
        this.total = response.total
        this.loading = false
        let lineList = []
        list.map((item, i) => {
          // if (item.trailList.length) {
          let arrObj = {
            points: [],
            raodTrailList: [],
            trailList: [],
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
          arrObj.raodTrailList = item.raodTrailList;

          arrObj.trailList = item.trailList;
          item.trailList.map(kitm => {
            // console.log(kitm.stateType)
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
                size: { StationCapture: .8, FeeRecord: 1.3, GantryCapture: .8 }[kitm.stateType] || 1, // isPoly==true 时，图标大小用size控制， 图片大小不一样，需格式化
                opacity: 1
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
        this.historyIndex = -1
        /*  if (lineList.length && lineList[0].points.length) {
           lineList[0].raodTrailList.map(item => {
             this.lineData.lineList.push({
               color: '#01A2A8',
               points: item.pathsList
             })
           })
           lineList[0].points.map(item => {
             this.olMapMarkers.push(item)
           })
           this.equipmentList.map(item => {
             this.olMapMarkers.map(kitm => {
               if (kitm.stateType == item.stateType) {
                 item.num++
               }
             })
           })
         } */
      });
    },
    /** 重置按钮操作 */
    resetQuery() {
      this.queryParams = resetForm(this.queryParams);
      this.pageNum = 1
      this.queryParamsDefault();
      this.doQuery();
    },
    /** 查询 */
    doQuery() {
      const day1 = dayjs(this.queryParams.applyTime1).unix()
      const day2 = dayjs(this.queryParams.applyTime2).unix()
      const bigDay = dayjs(this.queryParams.applyTime1).add(6, 'month').unix()
      if (bigDay < day2) {
        this.$message.warning('通行时间查询范围不能超过半年!');
        return
      }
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
.markers_pos {
  position: absolute;
  top: 0px;
  left: 0px;
  width: 400px;
  // height: 400px;
  padding: 0 10px;
  background-color: #fff;
  overflow-y: auto;
  .markers_list_box {
    border: 1px solid #ddd;
  }
  .markers_pos_hander {
    display: flex;
    justify-content: space-between;
    font-family: Microsoft YaHei;
    font-weight: bold;
    font-size: 16px;
    color: #333333;
    margin-bottom: 18px;
  }
  .markers_hander {
    width: 100%;
    height: 50px;
    position: relative;
    border-bottom: 1px solid #ccc;
    .markers_hander_box {
      width: 100%;
      height: 100%;
      background: #f8f8f8;
      opacity: 0.6;
    }
    .markers_hander_pos {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      display: flex;
      flex-direction: row;
      font-weight: 900;
    }
    .markers_hander_left {
      width: 80px;
      font-size: 14px;
      color: #333;
      display: flex;
      justify-content: center;
      align-items: center;
      // border-right: 1px solid #ccc;
    }
    .markers_hander_right {
      flex: 1;
      display: flex;
      color: #333;
      justify-content: center;
      align-items: center;
    }
  }
  .markers_box {
    width: 100%;
    // height: calc(100vh - 312px);
    height: 270px;
    overflow-y: auto;
  }
  .markers_pos_bttom {
    display: flex;
    justify-content: center;
    align-items: center;
    margin-top: 10px;
  }
  .markers_list_zw {
    width: 100%;
    height: 270px;
    display: flex;
    justify-content: center;
    align-items: center;
    font-size: 16px;
    color: #999;
  }
  .markers_list {
    display: flex;
    flex-direction: row;
    // height: 29px;
    cursor: pointer;
    color: #333;
    border-bottom: 1px solid #ddd;
    .markers_list_left {
      width: 80px;
      font-size: 14px;
      display: flex;
      justify-content: center;
      align-items: center;
    }
    .markers_list_right {
      flex: 1;
      // display: flex;
      // justify-content: center;
      // align-items: center;
      padding: 10px 3px;
      line-height: 18px;
      text-align: center;
    }
  }
  .markers_list_active {
    color: #01a2a8;
  }
}
.markers_pos_active {
  width: 200px;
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
      background: #ffffff;
      border-radius: 2px;
      border: 1px solid #dddddd;
    }
    .equipment_pos_item_img {
      width: 18px;
      // height: 16px;
      margin-right: 10px;
    }
  }
}
.equipment_pos_active {
  top: 45px;
  left: 10px;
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
    width: 1060px;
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
