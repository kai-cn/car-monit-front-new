<template>
  <div class="home-parent-box" v-loading="loading">
    <div class="home_hander">
      <div class="search-label">车牌号</div>
      <el-input size="mini" v-model="carNoQuery" clearable filterable placeholder="请输入车辆" class="date-select" style="width: 140px;margin-right: 20px;" />
      <div class="search-label">通行时间</div>
      <el-date-picker clearable size="small" v-model="applyTime1" @change="timeOptions" :picker-options="pickerOptionsStart" type="datetime" value-format="yyyy-MM-dd HH:mm:ss" placeholder="开始日期"
        placement="bottom-start">
      </el-date-picker>
      -
      <el-date-picker clearable size="small" @focus="timeOptionsEnd" :picker-options="pickerOptionsEnd" ref="lastDiscoveryEndTime" v-model="applyTime2" type="datetime"
        value-format="yyyy-MM-dd HH:mm:ss" style="margin-right: 20px;" placeholder="结束日期" placement="bottom-start">
      </el-date-picker>
      <el-button size="mini" type="primary" icon="el-icon-search" @click="getCarLocation">搜索</el-button>
      <el-button size="mini" style="margin-left: 10px;" @click="getChongzhi">重置</el-button>
    </div>
    <div class="city-map" style="width: 100%; height: 100%;">
      <mapBox :markers="olMapMarkers" :lineData="lineData" :isWhite="isWhite" @onClickGif="getMapItem"></mapBox>
    </div>
    <div class="markers_pos" :class="isMarkers?'':'markers_pos_active'">
      <div class="markers_pos_hander" @click="addisMarkers">
        轨迹列表
        <i @click="addisMarkers" :class="isMarkers?'el-icon-arrow-right':'el-icon-arrow-left'"></i>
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
            <div class="markers_list_left" style="width: 60px;">{{ pageNum==1?index+1:(pageNum-1)*10+index+1 }}</div>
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
      
    </div>
    <el-dialog :title="title" :visible.sync="open" width="90%" append-to-body :close-on-click-modal="false">
      <dialogForm ref="dialogForm" />
      <div slot="footer" class="dialog-footer">
        <el-button @click="open = false">取 消</el-button>
      </div>
    </el-dialog>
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
            <img class="pof_list_right_img" v-for="item in stateFrom.imagesArry" :src="item" alt="" srcset="">
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import mapBox from '../../bigScreen/components/mapBox.vue'
import dialogForm from '../carinfo/index-form.vue'
import { sectionList, carLocation, tollGantryFwqList } from '@/api/bigscreen'
import { listByCarByTime } from "@/api/manager/cartrackinfo";
export default {
  name: "index",
  components: {
    mapBox, dialogForm
  },
  data() {
    return {
      pickerOptionsStart: {
        disabledDate(time) {
          return time.getTime() > Date.now() - 8.64e7 || time.getTime() < Date.now() - 60 * 24 * 60 * 60 * 1000
        }
      },
      pickerOptionsEnd: {},
      checkedCities:[],
      isWhite: true,
      loading: false,
      applyTime1: '',
      applyTime2: '',
      olMapMarkers: [],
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
      stateTypeObj: {
        'BorderWeighingCapture': require('@/assets/images/logo/sjcz1.png'),
        'GantryCapture': require('@/assets/images/logo/mjsxt1.png'),
        'ProvCapture': require('@/assets/images/logo/sjzp1.png'),
        'ServiceAreaCapture': require('@/assets/images/logo/fwq1.png'),
        'StationCapture': require('@/assets/images/logo/sfz1.png'),
        'FeeStationEnter': require('@/assets/images/logo/gsrk1.png'),
        'FeeStationExit':require('@/assets/images/logo/gsck1.png'),
        'FeeRecord': require('@/assets/images/logo/kk1.png'),
      },
      stateNameObj: {
        'BorderWeighingCapture': '省界称重',
        'GantryCapture': '门架抓拍',
        'ProvCapture': '省界抓拍',
        'ServiceAreaCapture': '服务区抓拍',
        'StationCapture': '收费站抓拍',
        'FeeStationEnter': '收费站入口流水',
        'FeeStationExit': '收费站出口流水',
        'FeeRecord': '卡口流水',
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
      equipmentList:[
        {id:1,title:'门架抓拍',img:require('@/assets/images/logo/mjsxt.png'),check:true,stateType:'GantryCapture'},
        {id:2,title:'省界抓拍',img:require('@/assets/images/logo/sjzp.png'),check:true,stateType:'ProvCapture'},
        {id:3,title:'省界称重',img:require('@/assets/images/logo/sjcz.png'),check:true,stateType:'BorderWeighingCapture'},
        {id:4,title:'服务区抓拍',img:require('@/assets/images/logo/fwq.png'),check:true,stateType:'ServiceAreaCapture'},
        {id:5,title:'收费站抓拍',img:require('@/assets/images/logo/sfz.png'),check:true,stateType:'StationCapture'},
        {id:6,title:'收费站入口流水',img:require('@/assets/images/logo/gsrk.png'),check:true,stateType:'FeeStationEnter'},
        {id:7,title:'收费站出口流水',img:require('@/assets/images/logo/gsck.png'),check:true,stateType:'FeeStationExit'},
        {id:8,title:'卡口流水',img:require('@/assets/images/logo/kk.png'),check:true,stateType:'FeeRecord'},
      ],
      total:0,
      isMarkers:true,
      pageNum: 1,
      pageSize: 10,
      visiblePopup: false,
      luduanType: '',
      escapedType: '',
      carNoQuery: '',
      luduanTypeList: [],
      open: false,
      title: '',
      datFromDisabled: false,
      isMaxTan: false,
      mapTypeList: [],
      mapValue: '',
      mapItemValue: '',
      mapTypeItemList: [],
      legendType: 1,
      carLocationList: [],
      carTypeDictList: [],
      carVehicleDictList: [],
      escapedTypeDictList: [],
      isSfDictList: [],
      carColorDictList: [],
      dataSourceDictList: [],
      cardirectionDictList: [],
      plateColorDictList: [],
      historyList:[],
      historyIndex:0,
    };
  },
  computed: {

  },
  created() {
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
    sectionList({}).then(res => {
      console.log(res, 'sectionList')
      if (res.code == 200) {
        this.luduanTypeList = res.data
      }
    })
    this.getTollGantryFwqList()
    this.getCarLocation()
  },
  mounted() {

  },
  methods: {
    addisMarkers(){
      this.isMarkers = !this.isMarkers
    },
    handleCheckedCitiesChange(value) {
        this.olMapMarkers = []
        if(value.length){
          this.historyList[this.historyIndex].points.map(item=>{
            value.map(kitm=>{
              if(kitm==item.stateType){
                this.olMapMarkers.push(item)
              }
            })
          })
        }
    },
    // 获取历史轨迹记录
    addHistory(row,index){
      console.log(row,'addHistory')
      this.historyIndex = index
      this.lineData.lineList = []
      this.olMapMarkers = []
      row.raodTrailList.map(item=>{
          this.lineData.lineList.push({
            color:'#01A2A8',
            points:item.pathsList
          })
      })
      this.checkedCities = ['BorderWeighingCapture','GantryCapture','ProvCapture','ServiceAreaCapture','FeeStationExit','StationCapture','FeeStationEnter','FeeRecord']
      if(row.points.length){
        row.points.map(item=>{
          this.olMapMarkers.push(item)
        })
      }
      // this.olMapMarkers = 
    },
    timeOptions() {
      this.applyTime2 = ''
    },
    timeOptionsEnd() {
      // 若不填开始时间的值，先选择结束时间就提示用户填写开始时间
      if (this.applyTime1 == '' || this.applyTime1 == null) {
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
          let dataLast = new Date(that.applyTime1).getTime()
          return (
            // 不超过一个月且不能选当天且可以选和开始时间一样的日期
            time.getTime() > dataLast + 31 * 24 * 60 * 60 * 1000 || time.getTime() < dataLast - 8.64e7 || time.getTime() > Date.now() - 8.64e7
          )
        }
      }
    },
    getChongzhi() {
      this.carNoQuery = ''
      this.applyTime1 = ''
      this.applyTime2 = ''
      this.getCarLocation()
    },
    legendChange(row) {
      this.getCarLocation()
    },
    getisMaxTan(row) {
      this.isMaxTan = row
    },
    // 获取路段数据
    getLuduan() {
      this.mapValue = ''
      this.mapItemValue = ''
      this.mapTypeList = [
        { id: 1, title: '收费站' },
        { id: 2, title: '门架' },
        { id: 3, title: '服务区' },
      ]
    },

    // 获取图层传来信息
    getMapItem(row) {
      this.isMaxTan = true
      this.stateFrom = {
        stateType: row.stateType,
        captureTime: row.captureTime,
        devCode: row.devCode,
        devName: row.devName,
        imagesArry: row.imagesArry.split(','),
      }
    },
    //获取收费站门架服务区列表
    getTollGantryFwqList() {
      this.mapItemValue = ''
      tollGantryFwqList({ type: this.mapValue }).then(res => {
        if (res.code == 200) {
          console.log(res.data, 'getTollGantryFwqList')
          this.mapTypeItemList = res.data
        }
      })
    },
    // 分页
    getCurrent(row){
      this.pageNum = row
      this.getCarLocation()
    },
    //获取车辆地图
    getCarLocation() {
      let obj = {
        carNo: this.carNoQuery,
        applyTime1: this.applyTime1,
        applyTime2: this.applyTime2,
        pageNum: this.pageNum,
        pageSize: 10,
      }
      this.isMarkers = true
      this.loading = true
      this.lineData.lineList = []
      this.olMapMarkers = []
      this.historyList = []
      listByCarByTime(obj).then(response => {
        var list = response.rows
        this.total = response.total
        this.loading = false
        let lineList = []
        list.map((item, i) => {
          // if (item.trailList.length) {
            let arrObj = {
              points: [],
              raodTrailList:[],
              color: '#01A2A8',
              tracks:item.tracks,
              trailUuid:item.trailUuid

            }
            item.raodTrailList.map(jitm=>{
              let paths =JSON.parse(jitm.paths)
              jitm.pathsList = []
              paths.map(sitm=>{
                let objs = {
                  latitude:sitm[1],
                  longitude:sitm[0]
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
                    size: [0, 1],//图片大小 default: 1
                    opacity: [0, 1]//图片透明度 default: 1
                  }
                }
                arrObj.points.push(obj)
            })
            if (arrObj.points.length) {
              lineList.push(arrObj)
            }
        })
        this.historyList = lineList
        this.checkedCities = ['BorderWeighingCapture','GantryCapture','ProvCapture','ServiceAreaCapture','StationCapture','FeeStationExit','FeeStationEnter','FeeRecord']
        this.historyIndex = 0
        if(lineList.length&&lineList[0].points.length){
          lineList[0].raodTrailList.map(item=>{
            this.lineData.lineList.push({
              color:'#01A2A8',
              points:item.pathsList
            })
          })
          lineList[0].points.map(item=>{
              this.olMapMarkers.push(item)
          })
        }
        

      });
    },
  },
};
</script>
<style lang="scss" scoped>
.select-popper {
  .el-month-table td.disabled .cell {
    background-color: #083856;
    color: #666;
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
    background: #1a8ea9;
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

    &.selected {
    }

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

<style  lang="scss" scoped>
#boxMap .el-date-editor.el-input {
  width: 160px;
}
.markers_pos{
  position: absolute;
  top: 50px;
  left: 0px;
  width: 400px;
  // height: calc(100vh - 182px);
  padding:0 10px;
  background-color: #fff;
  overflow-y: auto;
  .markers_list_box{
    border: 1px solid #DDD;
  }
  .markers_pos_hander{
    display: flex;
    justify-content: space-between;
    font-family: Microsoft YaHei;
    font-weight: bold;
    font-size: 16px;
    color: #333333;
    margin-bottom: 18px;
  }
  .markers_hander{
    width: 100%;
    height: 50px;
    position: relative;
    border-bottom: 1px solid #ccc;
    .markers_hander_box{
      width: 100%;
      height: 100%;
      background: #F8F8F8;
      opacity: 0.6;
    }
    .markers_hander_pos{
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      display: flex;
      flex-direction: row;
      font-weight: 900;
      
    }
    .markers_hander_left{
      width: 80px;
      font-size: 14px;
      color: #333;
      display: flex;
      justify-content: center;
      align-items: center;
      // border-right: 1px solid #ccc;
    }
    .markers_hander_right{
      flex: 1;
      display: flex;
      color: #333;
      justify-content: center;
      align-items: center;
    }
  }
  .markers_box{
    width: 100%;
    height: calc(100vh - 312px);
    overflow-y: auto;
  }
  .markers_pos_bttom{
    display: flex;
    justify-content: center;
    align-items: center;
    margin-top: 10px;
  }
  .markers_list_zw{
    width: 100%;
    height: 270px;
    display: flex;
    justify-content: center;
    align-items: center;
    font-size: 16px;
    color: #999;
  }
  .markers_list{
    display: flex;
    flex-direction: row;
    // height: 29px;
    cursor: pointer;
    color: #333;
    border-bottom: 1px solid #DDD;
    .markers_list_left{
      width: 80px;
      font-size: 14px;
      display: flex;
      justify-content: center;
      align-items: center;
    }
    .markers_list_right{
      flex: 1;
      // display: flex;
      // justify-content: center;
      // align-items: center;
      padding: 10px 3px;
      line-height: 18px;
      text-align: center;
    }
  }
  .markers_list_active{
    color: #01A2A8;
  }
}
.markers_pos_active{
  width: 200px;
}
.equipment_pos{
  position: absolute;
  top: 60px;
  left: 410px;
  width: 190px;
  height: 240px;
  background-color: #fff;
  border-radius: 5px;
  .equipment_pos_item{
    display: flex;
    width: 100%;
    height: 30px;
    flex-direction: row;
    align-items: center;
    padding-left: 10px;
    .equipment_pos_item_dx{
      width: 18px;
      height: 18px;
      background: #FFFFFF;
      border-radius: 2px;
      border: 1px solid #DDDDDD;
    }
    .equipment_pos_item_img{
      width: 18px;
      // height: 16px;
      margin-right: 10px;
    }
  }
}
.equipment_pos_active{
  top: 105px;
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
.map_legend {
  position: absolute;
  right: 20px;
  top: 60px;
  z-index: 7;
  width: 120px;
  height: 60px;
  background-color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: row;
  border-radius: 10px;
  font-size: 14px;
  color: #000;
  .map_legend_img {
    width: 20px;
    height: 26px;
    margin-right: 10px;
  }
}
.home_hander {
  position: absolute;
  top: 0px;
  left: 0px;
  height: 50px;
  width: 100%;
  position: relative;
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  background-color: #ffffff;
  z-index: 333;
}
.home_bottom {
  position: absolute;
  left: 0;
  bottom: 0;
  width: 100%;
  height: 230px;
}
.home-parent-box {
  width: 100%;
  height: 90%;
  position: relative;
  // background: url('~@/assets/images/bigScreen/oracle.png') center center/100% no-repeat;
}

.city-select {
  cursor: pointer;

  ::v-deep .el-input__inner {
    background-color: transparent;
    border: 1px solid transparent;
    color: #fff;
    font-weight: 400;
    font-size: 14px;
  }

  ::v-deep .el-input.is-focus .el-input__inner {
    border-color: transparent;
  }

  /* 修改 el-select 下拉菜单背景为透明 */
  ::v-deep .el-select-dropdown {
    background-color: transparent !important;
    border: 1px solid #dcdfe6;
    /* 可选：保留边框 */
  }

  /* 修改下拉菜单选项背景 */
  ::v-deep .el-select-dropdown__item {
    background-color: rgba(255, 255, 255, 0.7) !important;
    /* 半透明白色背景 */
  }

  /* 鼠标悬停时选项背景 */
  ::v-deep .el-select-dropdown__item.hover {
    background-color: rgba(255, 255, 255, 0.9) !important;
  }
}

.date-select {
  cursor: pointer;

  /* 修改 date-picker 输入框背景为透明 */
  ::v-deep .el-input__prefix {
    color: #333;
  }

  /* 修改 date-picker 下拉面板背景为透明 */
  ::v-deep .el-input__inner {
    background-color: transparent;
    border: 1px solid #999;
    color: #000;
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

.search-label {
  padding: 0 10px;
  width: 80px;
  font-family: Microsoft YaHei;
  font-weight: 400;
  text-align: center;
  font-size: 14px;
  color: #000;
  line-height: 28px;
  // border-right: 1px solid #1e476c;
  margin-right: 10px;
}

.btn-back {
  position: absolute;
  top: 60px;
  right: 0;
  z-index: 99;
  width: 82px;
  height: 38px;
  color: #fff;
  font-size: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  background: url('~@/assets/images/bigScreen/legend_bg.png') center center /
    100% 100% no-repeat;

  img {
    width: 16px;
    margin-right: 10px;
  }
}

.select-dialog {
  position: fixed;
  width: 452px;
  height: 322px;
  background: url('~@/assets/images/bigScreen/popup1.png') center/ 100% 100%
    no-repeat;
  transform: translate(-50%, -50%);
  left: 50%;
  top: 50%;
  display: flex;
  flex-direction: column;
  padding: 20px 40px;

  .select-title {
    font-family: Microsoft YaHei;
    font-weight: 400;
    font-size: 16px;
    color: #ffffff;
    line-height: 40px;
    background: linear-gradient(90deg, #21b9d6, transparent);
    margin-left: -16px;
    padding-left: 16px;
    margin-bottom: 10px;
  }

  .dg-cnt {
    flex: 1;
    overflow: auto;
  }

  .dg-item {
    // background-color: #083856;
    border-bottom: 1px solid #1e476c;
    font-family: Microsoft YaHei;
    padding: 10px 20px;
    font-weight: 400;
    font-size: 16px;
    color: #ffffff;
    line-height: 24px;
    cursor: pointer;

    &:hover {
      background-color: #083856;
    }
  }

  .close-btn {
    width: 25px;
    height: 25px;
    cursor: pointer;
    transition: color 0.2s;
    position: absolute;
    right: 30px;
    top: 25px;
    background: url('~@/assets/images/bigScreen/close0.png') center/ 100% 100%
      no-repeat;
  }
}
</style>

