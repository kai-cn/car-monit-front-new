<template>
  <div class="home-parent-box">
    <div class="home_hander">
      <div class="search-label">路段</div>
      <el-select size="mini" v-model="queryParams.luduanType" clearable filterable @change="getLuduan" style="width: 120px;margin-right: 10px;" placeholder="请选择" class="date-select">
        <el-option v-for="item in luduanTypeList" :key="item.sectionCode" :label="item.sectionName" :value="item.sectionCode">
        </el-option>
      </el-select>
      <el-select size="mini" v-model="queryParams.mapValue" clearable filterable @change="getTollGantryFwqList" style="width: 90px;margin: 0 10px;" placeholder="请选择" class="date-select">
        <el-option v-for="item in mapTypeList" :key="item.id" :label="item.title" :value="item.id">
        </el-option>
      </el-select>
      <el-select size="mini" v-model="queryParams.mapItemValue" clearable filterable style="width: 240px;margin: 0 10px;margin-right: 20px;" placeholder="请选择" class="date-select">
        <el-option v-for="item in mapTypeItemList" :key="item.code" :label="item.name" :value="item.code">
        </el-option>
      </el-select>
      <div class="search-label">逃费类型</div>
      <el-select size="mini" v-model="queryParams.escapedType" clearable filterable style="width: 120px;margin-right: 20px;" placeholder="请选择" class="date-select">
        <el-option v-for="item in escapedTypeDictList" :key="item.dictValue" :label="item.dictLabel" :value="item.dictValue">
        </el-option>
      </el-select>
      <el-input size="mini" v-model="queryParams.carNoQuery" clearable filterable placeholder="请输入车辆" class="date-select" style="width: 140px;margin-right: 20px;" />
      <el-button size="mini" type="primary" icon="el-icon-search" @click="getCarLocation">搜索</el-button>
    </div>
    <div class="map_legend">
      <img class="map_legend_img" src="@/assets/images/bigScreen/zdcl.png" alt="" srcset="">
      <span>重点车辆</span>
    </div>
    <div class="city-map" style="width: 100%; height: 100%;" v-loading="loading">
      <mapBox :markers="olMapMarkers" :isWhite="isWhite" @onClickGif="getMapItem"></mapBox>
    </div>
    <div class="home_bottom">
      <homeBottom @zhuijiabox="getzhuijiabox" ref="homeBottom"></homeBottom>
    </div>
    <el-dialog :title="title" :visible.sync="open" width="90%"  append-to-body :close-on-click-modal="false">
      <dialogForm ref="dialogForm" @resSuccess="resSuccess" />
      <div slot="footer" class="dialog-footer">
        <el-button @click="open = false">取 消</el-button>
      </div>
    </el-dialog>
    <!-- <mapTan v-if="isMaxTan" @isMaxTanInfo="getisMaxTan" /> -->
  </div>
</template>

<script>
// import Updatenotify from "./update-Notify.vue";
import mapBox from '../bigScreen/components/mapBox.vue'
import boxTitle from '../bigScreen/components/boxTitle.vue';
import mapLegend from '../bigScreen/components/mapLegend.vue';
// import mapTan from '../bigScreen/components/maxTan.vue'
import searchBox from '../bigScreen/components/searchBox.vue';
import dialogForm from '../manager/carinfo/index-form.vue'
import homeBottom from './homeBottom.vue'
import { sectionList, carLocation, tollGantryFwqList } from '@/api/bigscreen'
export default {
  name: "index",
  components: {
    boxTitle, mapLegend, searchBox, mapBox, homeBottom, dialogForm
  },
  data() {
    return {
      markers: [],
      isWhite: true,
      olMapMarkers: [],
      lineData: {},
      centerList: [115.968750, 28.619791],
      isPoly: false,
      isFit: false,
      loading:false,
      isLineFit: false,
      lineNoClick: false,
      showTitle: false,
      notGif: false,
      isMarks: false,
      has3d: false,
      isScale: false,
      hasWay: false,
      hasDynamic: false,
      zoom: 7.4,
      mapPadding: [100, 100, 100, 100],
      visiblePopup: false,
      queryParams:{
        luduanType: '',
        mapValue:'',
        mapItemValue:'',
        escapedType: '',
        carNoQuery: '',
      },
      
      luduanTypeList: [],
      open: false,
      iszhuijiao:true,
      title: '',
      datFromDisabled: false,
      isMaxTan: false,

      mapTypeList: [

      ],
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
      intervalIndex: null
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

  },
  mounted() {
    this.getCarLocation()
  },
  beforeDestroy() {
    clearInterval(this.intervalIndex); // 清除间隔
  },
  methods: {
    resSuccess() {
      this.getCarLocation()
    },
    legendChange(row) {
      this.getCarLocation()
    },
    getisMaxTan(row) {
      this.isMaxTan = row
    },
    /** 表单提交 */
    submitForm() {
      this.$refs.dialogForm.submitFormValidate()
    },
    getzhuijiabox(id){
      this.open = true;
      this.datFromDisabled = false
      this.title = "车辆追缴"
      this.$nextTick(() => {
         this.$refs.dialogForm.init({ "flag": 'view', "id": id, "others": 'zj' })
      })
    },
    // 获取路段数据
    getLuduan() {
      this.queryParams.mapValue = ''
      this.queryParams.mapItemValue = ''
      this.mapTypeItemList = []
      this.mapTypeList = [
        { id: 1, title: '收费站' },
        { id: 2, title: '门架' },
        { id: 3, title: '服务区' },
      ]
    },

    // 获取图层传来信息
    getMapItem(row) {
      console.log(row, '获取图层传来信息')
      // this.isMaxTan = true
      this.open = true;
      this.datFromDisabled = true
      this.title = "查看重点车辆库"
      const id = row.id
      console.log(id, 'ididididid')
      this.$nextTick(() => {
        this.$refs.dialogForm.init({ "flag": 'view', "id": id })
      })
    },
    //获取收费站门架服务区列表
    getTollGantryFwqList() {
      this.queryParams.mapItemValue = ''
      tollGantryFwqList({ type: this.queryParams.mapValue,sectionCode: this.queryParams.luduanType }).then(res => {
        if (res.code == 200) {
          console.log(res.data, 'getTollGantryFwqList')
          this.mapTypeItemList = res.data
        }
      })
    },
    getListInfo() {
      let obj = {
        escapedType: this.queryParams.escapedType,
        sectionCode: this.queryParams.luduanType,
        carNoQuery: this.queryParams.carNoQuery,
        code: this.queryParams.mapItemValue,
        type: this.queryParams.mapValue,
      }
      this.loading = true
      carLocation(obj).then(res => {
        if (res.code == 200) {
          this.loading = false
          this.carLocationList = res.data
          let row = this.queryParams
          this.$refs.homeBottom.queryParams.luduanType = row.luduanType
          this.$refs.homeBottom.queryParams.mapValue = row.mapValue
          this.$refs.homeBottom.queryParams.mapItemValue = row.mapItemValue
          this.$refs.homeBottom.queryParams.escapedType = row.escapedType
          this.$refs.homeBottom.queryParams.carNoQuery = row.carNoQuery
          this.$refs.homeBottom.getcarWarning()
          var olMapMarkers = []
          // var list = [{lon:115.269722,lat:26.733379},{lon:115.135507,lat:27.229632}]
          this.carLocationList.map(item => {
            let obj = {
              latitude: item.lat,
              longitude: item.lon,
              id: item.id,
              iconStyle: {
                img: require("@/assets/images/bigScreen/zdcl.png"),
                size: [0, 1],//图片大小 default: 1
                opacity: [0, 1]//图片透明度 default: 1
              }
            }
            olMapMarkers.push(obj)
          })

          this.olMapMarkers = olMapMarkers
        }
      })
    },
    //获取车辆地图
    getCarLocation() {
      this.getListInfo()
      clearInterval(this.intervalIndex);
      this.intervalIndex = setInterval(this.getListInfo, 120000);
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

