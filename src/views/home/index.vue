<template>
  <div class="home-parent-box">
    <div class="home_hander">
      <div class="searchBox items-center">
        <div class="search-label">路段</div>
        <el-select size="mini" multiple collapse-tags v-model="queryParams.sectionCode" clearable filterable
          @change="getLuduan" style="width: 200px" placeholder="请选择" class="date-select">
          <el-option v-for="item in luduanTypeList" :key="item.sectionCode" :label="item.sectionName"
            :value="item.sectionCode">
          </el-option>
        </el-select>
        <div style="margin: 0 5px">-</div>
        <el-select size="mini" v-model="queryParams.type" clearable filterable @change="getTollGantryFwqList"
          style="width: 120px;" placeholder="请选择" class="date-select">
          <el-option v-for="item in mapTypeList" :key="item.id" :label="item.title" :value="item.id">
          </el-option>
        </el-select>
        <div style="margin: 0 5px">-</div>
        <el-select size="mini" v-model="queryParams.code" clearable filterable collapse-tags multiple
          style="width: 300px;" placeholder="请选择" class="date-select">
          <el-option v-for="item in mapTypeItemList" :key="item.code" :label="item.name" :value="item.code">
          </el-option>
        </el-select>
        <div class="search-label">逃费类型</div>
        <el-select size="mini" v-model="queryParams.escapedType" clearable filterable
          style="width: 120px; margin-right: 20px" placeholder="请选择" class="date-select">
          <el-option v-for="item in escapedTypeDictList" :key="item.dictValue" :label="item.dictLabel"
            :value="item.dictValue">
          </el-option>
        </el-select>
        <el-input size="mini" v-model="queryParams.carNoQuery" clearable filterable placeholder="请输入车辆"
          class="date-select" style="width: 140px; margin-right: 20px" />
        <el-button size="mini" type="primary" icon="el-icon-search" @click="getCarLocation">搜索</el-button>
        <el-button size="mini" type="" icon="el-icon-search" @click="resetFn">重置</el-button>
      </div>
      <div class="showCheckRoundTypeBox">
        <el-collapse v-model="activeNames" v-if="queryParams.sectionCode.length > 0">
          <el-collapse-item name="1">
            <template slot="title">
              <div class="flex-items-center" style="width: calc(100% - 50px)">
                <div class="ellipsisBox" :style="{
          width: queryParams.code.length > 0 ? '50%' : '100%',
        }">
                  已选路段:
                  {{ showLuDuanNames.map((item) => item.label).join(",") }}
                </div>
                <div v-if="queryParams.code.length > 0" class="ellipsisBox" style="width: 50%">
                  已选{{
          mapTypeList.find((item) => item.id === queryParams.type)
            .title
        }}: {{ mapTypeItemNames.map((item) => item.label).join(",") }}
                </div>
              </div>
            </template>
            <div class="flex-box tagBox">
              <el-tag closable v-for="(item, k) in showLuDuanNames" :key="k" @close="deleteTag(item)">{{ item.label
                }}</el-tag>
            </div>
            <div class="flex-box tagBox" style="margin-top: 5px">
              <el-tag type="warning" closable v-for="(item, k) in mapTypeItemNames" :key="k"
                @close="deleteTag2(item)">{{ item.label
                }}</el-tag>
            </div>
          </el-collapse-item>
        </el-collapse>
      </div>
    </div>

    <div class="map_legend">
      <div class="legend-item">
        <img class="map_legend_img" src="@/assets/car-popup.png" alt="" srcset="" />
         <span>重点车辆</span>
      </div>
      <div  class="legend-item top-20">
        <img class="map_legend_img" src="@/assets/car-server-popup.png" alt="" srcset="" />
         <span>服务区车辆</span>
      </div>
    </div>
    <div class="city-map" style="width: 100%; height: 100%" v-loading="loading">
      <mapBox :markers="olMapMarkers" :isWhite="isWhite" @onClickGif="getMapItem" :isPoly="true"
        @onPolyMarkerClick="onPolyMarkerClick">
        <div class="car-ju-popup" v-if="polyMarkerList && polyMarkerList.length > 0">
          <div class="title">车辆聚合点</div>
          <img src="@/assets/close-car-juhe.png" class="juhe-calose"  @click="polyMarkerList = []"/>
          <div class="car-for-div">
            <div class="car-item"  v-for="(v, i) in polyMarkerList" :key="i" @click="getMapItem(v)">
              <img v-if="v.lastPassType == 'ServiceAreaCapture'" src="@/assets/car-server-popup.png" class="img"/>
              <img v-else src="@/assets/car-popup.png" class="img"/>
              
              <span>{{ v.carNo }}</span> 
            </div>
          </div>
        </div>
      </mapBox>
    </div>
    <div class="home_bottom">
      <homeBottom @zhuijiabox="getzhuijiabox" ref="homeBottom" :parentParams="parentParams"></homeBottom>
    </div>
    <el-dialog :title="title" :visible.sync="open" width="90%" append-to-body :close-on-click-modal="false">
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
import mapBox from "../bigScreen/components/mapBox.vue";
import boxTitle from "../bigScreen/components/boxTitle.vue";
import mapLegend from "../bigScreen/components/mapLegend.vue";
// import mapTan from '../bigScreen/components/maxTan.vue'
import dialogForm from "../manager/carinfo/index-form.vue";
import homeBottom from "./homeBottom.vue";
import { sectionList, carLocation, tollGantryFwqList } from "@/api/bigscreen";
export default {
  name: "index",
  components: {
    boxTitle,
    mapLegend,
    mapBox,
    homeBottom,
    dialogForm,
  },
  data() {
    return {
      activeNames: [],
      markers: [],
      isWhite: true,
      olMapMarkers: [],
      lineData: {},
      centerList: [115.96875, 28.619791],
      isPoly: false,
      isFit: false,
      loading: false,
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
      queryParams: {
        sectionCode: [],
        type: "",
        code: [],
        escapedType: "",
        carNoQuery: "",
      },
      parentParams: {}, // 传给子集的
      luduanTypeList: [],
      open: false,
      iszhuijiao: true,
      title: "",
      datFromDisabled: false,
      isMaxTan: false,

      mapTypeList: [
        { id: 1, title: "收费站" },
        { id: 2, title: "门架" },
        { id: 3, title: "服务区" },
      ],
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
      intervalIndex: null,
      polyMarkerList: []
    };
  },
  computed: {
    showLuDuanNames() {
      if (this.queryParams.sectionCode) {
        return this.queryParams.sectionCode.map((item) => {
          return {
            label: this.luduanTypeDictList[item],
            id: item,
          };
        });
      }
      return [];
    },
    // 缓存对象
    luduanTypeDictList() {
      if (this.luduanTypeList.length > 0) {
        const obj = {};
        this.luduanTypeList.forEach((item) => {
          obj[item.sectionCode] = item.sectionName;
        });
        return obj;
      }
      return {};
    },
    mapTypeItemNames() {
      if (this.queryParams.code.length > 0) {
        return this.queryParams.code.map((item) => {
          return {
            label: this.mapTypeItemDictList[item],
            id: item,
          };
        });
      }
      return;
    },
    // 缓存对象
    mapTypeItemDictList() {
      if (this.mapTypeItemList.length > 0) {
        const obj = {};
        this.mapTypeItemList.forEach((item) => {
          obj[item.code] = item.name;
        });
        return obj;
      }
      return {};
    },
  },
  created() {
    this.getDictMore(
      "car_type,car_vehicle,escaped_type,is_sf,car_color,car_color,data_source,cardirection,plate_color"
    ).then((response) => {
      this.carTypeDictList = response.data.car_type;
      this.carVehicleDictList = response.data.car_vehicle;
      this.escapedTypeDictList = response.data.escaped_type;
      this.isSfDictList = response.data.is_sf;
      this.carColorDictList = response.data.car_color;
      this.carColorDictList = response.data.car_color;
      this.dataSourceDictList = response.data.data_source;
      this.cardirectionDictList = response.data.cardirection;
      this.plateColorDictList = response.data.plate_color;
    });
    sectionList({}).then((res) => {
      console.log(res, "sectionList");
      if (res.code == 200) {
        this.luduanTypeList = res.data;
      }
    });
    this.getTollGantryFwqList();
  },
  mounted() {
    this.getCarLocation();
  },
  beforeDestroy() {
    clearInterval(this.intervalIndex); // 清除间隔
  },
  methods: {
    resetFn() {
      this.queryParams = {
        sectionCode: [],
        type: "",
        code: [],
        escapedType: "",
        carNoQuery: "",
      }
      this.getCarLocation()
    },
    resSuccess() {
      this.getCarLocation();
    },
    legendChange(row) {
      this.getCarLocation();
    },
    getisMaxTan(row) {
      this.isMaxTan = row;
    },
    /** 表单提交 */
    submitForm() {
      this.$refs.dialogForm.submitFormValidate();
    },
    getzhuijiabox(id) {
      this.open = true;
      this.datFromDisabled = false;
      this.title = "车辆追缴";
      this.$nextTick(() => {
        this.$refs.dialogForm.init({ flag: "view", id: id, others: "zj" });
      });
    },
    // 获取路段数据
    getLuduan() {
      /*  this.queryParams.type = "";
       this.queryParams.code = [];
       this.mapTypeItemList = []; */

      this.getTollGantryFwqList();
    },
    //获取收费站门架服务区列表
    getTollGantryFwqList() {
      //  this.queryParams.mapItemValue = "";
      this.queryParams.code = [];
      tollGantryFwqList({
        type: this.queryParams.type,
        sectionCode: this.queryParams.sectionCode.join(","),
      }).then((res) => {
        if (res.code == 200) {
          this.mapTypeItemList = res.data;
        }
      });
    },
    onPolyMarkerClick(e) {
      this.polyMarkerList = e
    },
    // 获取图层传来信息
    getMapItem(row) {
      console.log(row, "获取图层传来信息");
      // this.isMaxTan = true
      this.open = true;
      this.datFromDisabled = true;
      this.title = "查看重点车辆库";
      const id = row.id;
      console.log(id, "ididididid");
      this.$nextTick(() => {
        this.$refs.dialogForm.init({ flag: "view", id: id });
      });
    },

    getListInfo() {
      let obj = {
        ...this.queryParams,
      };
      obj.sectionCode = this.queryParams.sectionCode.join(",");
      obj.code = this.queryParams.code.join(",");
      this.$set(this, "parentParams", obj);
      this.loading = true;
      carLocation(obj).then((res) => {
        if (res.code == 200) {
          this.loading = false;
          this.carLocationList = res.data;
          this.$refs.homeBottom.getcarWarning();
          var olMapMarkers = [];
          // var list = [{lon:115.269722,lat:26.733379},{lon:115.135507,lat:27.229632}]
          this.carLocationList.map((item) => {
            let obj = {
              latitude: item.lat,
              longitude: item.lon,
              id: item.id,
              carNo: item.carNo,
              lastPassType: item.lastPassType,
            };
            olMapMarkers.push(obj);
          });

          this.olMapMarkers = olMapMarkers;
        }
      });
    },
    //获取车辆地图
    getCarLocation() {
      this.getListInfo();
      clearInterval(this.intervalIndex);
      this.polyMarkerList = []
      this.intervalIndex = setInterval(this.getListInfo, 120000);
    },
    // 删除this.params.sectionCode中对应的id
    deleteTag({ id }) {
      const findIndex = this.queryParams.sectionCode.findIndex(
        (item) => item === id
      );
      if (findIndex !== -1) {
        this.queryParams.sectionCode.splice(findIndex, 1);
        if (
          this.queryParams.sectionCode.length === 0 &&
          this.queryParams.code.length === 0
        ) {
          this.activeNames = [];
        }
      }
    },
    deleteTag2({ id }) {
      const findIndex = this.queryParams.code.findIndex((item) => item === id);
      if (findIndex !== -1) {
        this.queryParams.code.splice(findIndex, 1);
        if (
          this.queryParams.sectionCode.length === 0 &&
          this.queryParams.code.length === 0
        ) {
          this.activeNames = [];
        }
      }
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

<style lang="scss" scoped>
#boxMap .el-date-editor.el-input {
  width: 160px;
}

.map_legend {
  position: absolute;
  right: 20px;
  top: 60px;
  z-index: 7;
  width: 160px;
  height: 98px;
  background: #FFFFFF;
  box-shadow: 0px 2px 10px 0px rgba(153,153,153,0.1);
  border-radius: 2px;
  font-size: 14px;
  color: #333;
  padding: 20px;
  box-sizing: border-box;
  .legend-item {
    display: flex;
    align-items: center;
  }
  .top-20 {
    margin-top: 20px;
  }
  .map_legend_img {
    width: 19px;
    height: 15px;
    margin-right: 4px;
  }
}

.home_hander {
  top: 0px;
  left: 0px;
  // height: 50px;
  width: 100%;
  position: relative;

  background-color: #ffffff;
  z-index: 333;

  .searchBox {
    padding: 10px 0;
    flex-wrap: wrap;
  }

  .ellipsisBox {
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
  }

  .tagBox {
    flex-wrap: wrap;
    gap: 5px;
  }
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
  height: 100%;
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
  background: url('~@/assets/images/bigScreen/legend_bg.png') center center / 100% 100% no-repeat;

  img {
    width: 16px;
    margin-right: 10px;
  }
}

.select-dialog {
  position: fixed;
  width: 452px;
  height: 322px;
  background: url('~@/assets/images/bigScreen/popup1.png') center/ 100% 100% no-repeat;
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
    background: url('~@/assets/images/bigScreen/close0.png') center/ 100% 100% no-repeat;
  }
}

.close {
  position: relative;
  right: -118px;
  top: 27px;
  cursor: pointer;
  font-size: 26px;
  z-index: 2;
}

.polyMarkerListBox {
  // height: 220px;
  padding: 10px 10px;
  box-sizing: border-box;
  width: 150px;
  position: relative;
  background-color: #fff;
  max-height: 200px;
  overflow: auto;



  .item {
    height: 30px;
    border-bottom: 1px solid #ddd;
    text-align: center;
    line-height: 30px;
    margin-bottom: 10px;
    cursor: pointer;
    display: flex;
    align-items: center;

    span {
      margin-left: 10px;
    }
  }
}

.car-ju-popup {
  position: relative;
  width: 176px;
  height: 196px;
  background: #FFFFFF;
  box-shadow: 0px 2px 10px 0px rgba(153,153,153,0.1);
  border-radius: 2px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  padding: 20px;

  .title {
    font-family: Microsoft YaHei;
    font-weight: bold;
    font-size: 16px;
    color: #333333
  }
  .juhe-calose {
    position: absolute;
    right:21px;
    top: 22px;
    width: 12px;
    height: 12px;
    cursor: pointer;
  }
  .car-for-div {
    margin-top: 19px;
    flex: 1;
    overflow: auto;
    .car-item + .car-item {
      margin-top: 20px;
    }
    .car-item {
      display: flex;
      align-items: center;
      cursor: pointer;
    }
    .img {
      width: 19px;
      height: 15px;

    }
    span {
      font-weight: 400;
      font-size: 14px;
      color: #333333;
      margin-left: 10px
    }
  }
}
</style>
