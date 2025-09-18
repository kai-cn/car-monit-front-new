<template>
  <div class="changxian">
    <el-form :model="queryParams" ref="queryForm" :inline="true" label-width="auto" class="app-form" @submit.native.prevent>
      <el-form-item label="通行时间">
        <el-date-picker clearable size="small" v-model="queryParams.applyTime1" type="datetime" value-format="yyyy-MM-dd HH:mm:ss" placeholder="开始日期" placement="bottom-start">
        </el-date-picker>
        -
        <el-date-picker clearable size="small" v-model="queryParams.applyTime2" type="datetime" value-format="yyyy-MM-dd HH:mm:ss" placeholder="结束日期" placement="bottom-start">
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

    <!-- <xTable v-bind="fetchList" v-loading="loading" @handleCurrentChange="handleCurrentChange" @handleSizeChange="handleSizeChange" @handleSelectionChange="handleSelectionChange" /> -->
    <!-- 添加或修改车辆行驶轨迹对话框 -->
    <el-dialog :title="title" :visible.sync="open" width="1000px" append-to-body :close-on-click-modal="false">
      <div slot="footer" class="dialog-footer">
        <el-button type="primary" @click="submitForm" v-if="!datFromDisabled">确 定</el-button>
        <el-button @click="open = false">取 消</el-button>
      </div>
    </el-dialog>
    <div class="quey_pof" v-if="isMaxTan">
      <div class="quey_pof_center">
        <div class="pof_hander">
          <span class="pof_hander_size">南昌南收费门架001</span>
          <img class="pof_hander_img" @click="isMaxTan=false" src="../../../assets/images/bigScreen/gbx.png" alt="" srcset="">
        </div>
        <div class="pof_list">
          <div class="pof_list_left">设备编号:</div>
          <div class="pof_list_right">Hik56984532684</div>
        </div>
        <div class="pof_list">
          <div class="pof_list_left">管理中心:</div>
          <div class="pof_list_right">南昌南管理中心</div>
        </div>
        <div class="pof_list">
          <div class="pof_list_left">车道编号:</div>
          <div class="pof_list_right">Mj698564</div>
        </div>
        <div class="pof_list">
          <div class="pof_list_left">经过时间:</div>
          <div class="pof_list_right">2024-05-10 10:30:24</div>
        </div>
        <div class="pof_list">
          <div class="pof_list_left">接收时间:</div>
          <div class="pof_list_right">2024-05-10 10:30:24</div>
        </div>
        <div class="pof_list">
          <div class="pof_list_left">经过图片:</div>
          <div class="pof_list_right">
            <img class="pof_list_right_img" src="../../../assets/images/bigScreen/zj.png" alt="" srcset="">
            <img class="pof_list_right_img" src="../../../assets/images/bigScreen/zj.png" alt="" srcset="">
            <img class="pof_list_right_img" src="../../../assets/images/bigScreen/zj.png" alt="" srcset="">
            <img class="pof_list_right_img" src="../../../assets/images/bigScreen/zj.png" alt="" srcset="">
            <img class="pof_list_right_img" src="../../../assets/images/bigScreen/zj.png" alt="" srcset="">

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
export default {
  name: "CartrackinfoIndex",
  components: {
    mapText
  },
  data() {
    return {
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
            {latitude:26.874154,longitude:114.777625},
            {latitude:26.705154,longitude:114.977625},
            {latitude:27.074154,longitude:115.777625}
          ],
          color:'#000000'
        }],
      },
      dataSourceDictList: [],                /** 表单是否编辑 */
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
      /** 表单参数 */
      fetchList: {
        rightTool: false,
        list: [],
        isMultiple: false,
        typeIndex: true,
        tableHeader: [
          { label: '车牌号', name: 'carNo', show: true, overflowTool: true },
          { label: '经度', name: 'longitudeDec', show: true, overflowTool: true },
          { label: '维度', name: 'latitudeDec', show: true, overflowTool: true },
          {
            label: '设备类型', name: 'deviceType', show: true, formatter: (row, col) => {
              return this.getTableDic(this.dataSourceDictList, row.deviceType);
            }
          },
          { label: '设备编号', name: 'deviceNo', show: true, overflowTool: true },
          { label: '车道编号', name: 'laneNo', show: true, overflowTool: true },
          { label: '抓拍时间', name: 'snapTime', show: true, overflowTool: true },
          { label: '接收时间', name: 'receiveTime', show: true, overflowTool: true },
          { label: '抓拍图片', name: 'snapPic', show: true, overflowTool: true }
        ],
        listQuery: {
          page: 1,
          pageSize: 10
        },
        total: 0,
        operates: {
          show: false,
          fixed: "right",
          width: '220px',
          list: [

          ]
        },
        title: {
          show: false,
          list: [
            {
              show: true,
              label: "导出",
              type: "warning",
              icon: "el-icon-download",
              size: "mini",
              hasPermi: ['manager:cartrackinfo:export'],
              method: () => {
                this.handleExport();
              }
            },
          ]
        }
      },
    };
  },
  created() {
    this.getDictMore("data_source").then((response) => {
      this.dataSourceDictList = response.data.data_source
    });
  },
  methods: {
    // 地图显示隐藏
    getMapItem(row) {
      console.log(row, '获取图层传来信息')
      this.isMaxTan = true
    },
    openTable(paraData) {
      this.paras = paraData;
      this.getList();
    },
    /** 查询车辆行驶轨迹列表 */
    getList() {
      this.loading = true;
      this.queryParams.carNo = this.paras.carNo;
      let query = { ...this.queryParams }
      listByCarId(query).then(response => {
        this.fetchList.list = response.data;
        var list = response.data
        var olMapMarkers = []
        list.map(item => {
          let obj = {
            latitude: item.latitudeDec,
            longitude: item.longitudeDec,
            id: item.carId,
            iconStyle: {
              img: require("@/assets/images/bigScreen/zdcl.png"),
              size: [0, 1],//图片大小 default: 1
              opacity: [0, 1]//图片透明度 default: 1
            }
          }
          olMapMarkers.push(obj)
        })
        this.olMapMarkers = olMapMarkers
        this.loading = false;
      });
    },
    /** 每页数 */
    handleSizeChange(val) {
      this.fetchList.listQuery.pageSize = val
      this.doQuery()
    },
    /** 当前页 */
    handleCurrentChange(val) {
      this.fetchList.listQuery.page = val
      this.getList()
    },
    /** 重置按钮操作 */
    resetQuery() {
      this.queryParams = resetForm(this.queryParams);
      this.doQuery();
    },
    /** 多选框选中数据 */
    handleSelectionChange(selection) {
      this.selection = selection;
    },
    /** 新增按钮操作 */
    handleAdd() {
      this.open = true;
      this.datFromDisabled = false
      this.title = "添加车辆行驶轨迹";
      this.$nextTick(() => {
        this.$refs.dialogForm.init({ "flag": 'add', "id": '' })
      })
    },
    /** 修改按钮操作 */
    handleUpdate(row) {
      this.open = true;
      this.datFromDisabled = false
      this.title = "修改车辆行驶轨迹"
      const id = row.id
      this.$nextTick(() => {
        this.$refs.dialogForm.init({ "flag": 'edit', "id": id })
      })
    },
    /** 查看按钮操作 */
    handleView(row) {
      this.open = true;
      this.datFromDisabled = true
      this.title = "查看车辆行驶轨迹"
      const id = row.id
      this.$nextTick(() => {
        this.$refs.dialogForm.init({ "flag": 'view', "id": id })
      })
    },
    /** 删除按钮操作 */
    handleDelete(row) {
      const ids = row.id || this.ids;
      this.$confirm('是否确认删除该数据吗?', "警告", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning"
      }).then(() => {
        this.delFn(row.id);
      }).catch(() => {
        this.msgInfo("已取消删除");
      });
    },
    delFn(id) {
      delCartrackinfo(id).then(() => {
        this.doQuery();
        this.msgSuccess("删除成功");
      });
    },
    /** 导出按钮操作 */
    handleExport() {
      const queryParams = this.queryParams;
      this.$confirm('是否确认导出所有车辆行驶轨迹数据项?', "警告", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning"
      }).then(() => {
        this.exportFn();
      }).catch(() => {
        this.msgInfo("已取消导出操作");
      });
    },
    exportFn() {
      this.queryParams.carNo = this.paras.carNo;
      exportCartrackinfo(this.queryParams).then((response) => {
        this.download(response.msg);
      });
    },
    /** 表单提交 */
    submitForm() {
      this.$refs.dialogForm.submitFormValidate()
    },
    /** 接口请求成功回调 */
    resSuccess() {
      this.open = false
      this.fetchList.listQuery.page = 1
      this.getList()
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
    width: 860px;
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
