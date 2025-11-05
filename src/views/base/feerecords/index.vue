<template>
  <div class="app-container">
    <el-form :model="queryParams" ref="queryForm" :inline="true" label-width="auto" class="app-form" @submit.native.prevent>
      <RowLayout>
        <ColLayout :span="6">
          <el-form-item label="车牌号" prop="vehicleplate">
            <el-input class="searchWidthFixed" v-model="queryParams.vehicleplate" placeholder="请输入车牌号" clearable size="small" @keyup.enter.native="getList" />
          </el-form-item>
        </ColLayout>
        <ColLayout :span="12">
          <el-form-item label="抓拍时间">
            <el-date-picker :clearable="false" size="small" v-model="queryParams.inApplyTime1" type="datetime" value-format="yyyy-MM-dd HH:mm:ss" placeholder="开始日期" placement="bottom-start">
            </el-date-picker>
            -
            <el-date-picker :clearable="false" size="small" v-model="queryParams.inApplyTime2" type="datetime" value-format="yyyy-MM-dd HH:mm:ss" placeholder="结束日期" placement="bottom-start">
            </el-date-picker>
          </el-form-item>
        </ColLayout>
        <ColLayout :span="6">
          <el-form-item>
            <el-button type="primary" icon="el-icon-search" size="mini" @click="doQuery">搜索</el-button>
            <el-button icon="el-icon-refresh" size="mini" @click="resetQuery">重置</el-button>
          </el-form-item>
        </ColLayout>

      </RowLayout>
    </el-form>
    <div class="tips-carno">
      温馨提示：请输入车牌号和抓拍时间查询
    </div>
    <xTable v-bind="fetchList" v-loading="loading" @handleCurrentChange="handleCurrentChange" @handleSizeChange="handleSizeChange" @handleSelectionChange="handleSelectionChange" />
    <!-- 添加或修改基础-收费流水对话框 -->
    <el-dialog :title="title" :visible.sync="open" width="1000px" append-to-body :close-on-click-modal="false">
      <dialogForm v-if="open" ref="dialogForm" @resSuccess="resSuccess" />
      <div slot="footer" class="dialog-footer">
        <el-button type="primary" @click="submitForm" v-if="!datFromDisabled">确 定</el-button>
        <el-button @click="open = false">取 消</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>

import { listFeerecords, delFeerecords, exportFeerecords } from "@/api/base/feerecords";
import dialogForm from './index-form'
import { resetForm } from "@/utils/srx.js";
import xTable from "@/components/table/xTable";
import RowLayout from "@/layout/components/Cell/Row.vue";
import ColLayout from "@/layout/components/Cell/Col.vue";
import dayjs from 'dayjs'
import { doExport } from '@/utils/ruoyi.js'

export default {
  name: "FeerecordsIndex",
  components: {
    xTable, dialogForm, RowLayout, ColLayout
  },
  data() {
    return {
      plateColorDictList: [],
      carTypeDictList: [],
      carVehicleDictList: [],
      /** 表单是否编辑 */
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
        algorithmidentifier: null,
        antennaid: null,
        axlecount: null,
        balanceafter: null,
        balancebefore: null,
        cardfeesumafter: null,
        cardfeesumbefore: null,
        computerorder: null,
        consumetime: null,
        cpucardid: null,
        cpucardtype: null,
        cpuenddate: null,
        cpuissueid: null,
        cpunetid: null,
        cpustartdate: null,
        cpuvehicleplate: null,
        cpuvehicletype: null,
        cpuversion: null,
        dealstatus: null,
        discountfee: null,
        discountfeegroup: null,
        enlanetype: null,
        entime: null,
        entolllaneid: null,
        entollstationhex: null,
        fee: null,
        feecalcresult: null,
        feecalcspecial: null,
        feecalcspecials: null,
        feegroup: null,
        feeinfo1: null,
        feeinfo2: null,
        feeinfo3: null,
        feemileage: null,
        feeprovbeginhex: null,
        feespare1: null,
        feespare2: null,
        feevehicletype: null,
        gantryhex: null,
        gantryhexopposite: null,
        gantryid: null,
        gantryordernum: null,
        gantrytype: null,
        holidaystate: null,
        hourbatchno: null,
        keyversion: null,
        lastgantryhex: null,
        lastgantrytime: null,
        matchstatus: null,
        mediatype: null,
        nocardtimesafter: null,
        nocardtimesbefore: null,
        obuelectrical: null,
        obuenddate: null,
        obufeesumafter: null,
        obufeesumbefore: null,
        obuinfotyperead: null,
        obuinfotypewrite: null,
        obuissueid: null,
        obulastgantryhex: null,
        obulastgantrytime: null,
        obumac: null,
        obumileageafter: null,
        obumileagebefore: null,
        obupassstate: null,
        obupayfeesumafter: null,
        obupayfeesumbefore: null,
        obuprovfeesumafter: null,
        obuprovfeesumbefore: null,
        obuprovpayfeesumafter: null,
        obuprovpayfeesumbefore: null,
        obuprovtradesuccnumafter: null,
        obuprovtradesuccnumbefore: null,
        obusign: null,
        obusn: null,
        obustartdate: null,
        obustate: null,
        obutotaltradesuccnumafter: null,
        obutotaltradesuccnumbefore: null,
        obutraderesult: null,
        obuvehicleplate: null,
        obuvehicletype: null,
        obuversion: null,
        params: null,
        passid: null,
        passstate: null,
        pathfitflag: null,
        payfee: null,
        payfeegroup: null,
        pcrsuversion: null,
        provminfee: null,
        provincenumafter: null,
        provincenumbefore: null,
        ratecompute: null,
        ratefitcount: null,
        rateversion: null,
        readciphertextverify: null,
        receivetime: null,
        servicetype: null,
        stationdbtime: null,
        stationdealtime: null,
        stationmatchtime: null,
        stationvalidtime: null,
        tac: null,
        terminalno: null,
        terminaltransno: null,
        tollintervalid: null,
        tollintervalsign: null,
        totalweight: null,
        tradeid: null,
        tradereadciphertext: null,
        traderesult: null,
        tradetype: null,
        tradewriteciphertext: null,
        transfee: null,
        transno: null,
        transtime: null,
        transtype: null,
        validstatus: null,
        vehicleclass: null,
        vehiclehight: null,
        vehiclelength: null,
        vehicleplate: null,
        vehicleseat: null,
        vehiclesign: null,
        vehicletype: null,
        vehicleusertype: null,
        vehiclewidth: null,
        verifycode: null,
        loadTime: null,
        gradeLevel: null,
        inApplyTime1: null,
        inApplyTime2: null,
      },
      /** 表单参数 */
      fetchList: {
        rightTool: false,
        list: [],
        isMultiple: true,
        typeIndex: true,
        tableHeader: [

          /* {
            label: '车牌颜色', name: 'plateColor', show: true, formatter: (row, col) => {
              return this.getTableDic(this.plateColorDictList, row.plateColor);
            }
          }, */
          { label: '车牌号', name: 'vehicleplate', show: true, overflowTool: true },
          /*   {
              label: '车辆类型', name: 'vehicletype', show: true, formatter: (row, col) => {
                return this.getTableDic(this.carTypeDictList, row.vehicletype);
              }
            }, */
          /*  {
             label: '车种', name: 'carVehicle', show: true, formatter: (row, col) => {
               return this.getTableDic(this.carVehicleDictList, row.carVehicle);
             }
           }, */
          { label: '车轴数', name: 'axlecount', show: true, overflowTool: true },
          { label: '车高', name: 'vehiclehight', show: true, overflowTool: true },
          { label: '车长', name: 'vehiclelength', show: true, overflowTool: true },
          /*   { label: '门架', name: 'gantryid', show: true, overflowTool: true }, */
          { label: '门架', name: 'gantryName', show: true, overflowTool: true },
          { label: '抓拍时间', name: 'receivetime', show: true, overflowTool: true, width: 160 },

          { label: '通过上一个门架的时间', name: 'lastgantrytime', show: true, overflowTool: true, width: 200 },


          /*  { label: '通行介质类型', name: 'mediatype', show: true, overflowTool: true }, */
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
          show: true,
          list: [
            {
              show: true,
              label: "导出",
              type: "warning",
              icon: "el-icon-download",
              size: "mini",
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
    this.getDictMore("car_type_old,car_vehicle,plate_color").then((response) => {
      this.carTypeDictList = response.data.car_type_old
      this.carVehicleDictList = response.data.car_vehicle
      this.plateColorDictList = response.data.plate_color
    });
    this.queryParamsDefault();
    this.getList();
  },
  methods: {
    /** 查询条件默认 */
    queryParamsDefault() {
      // this.queryParams.inApplyTime1 = dayjs().add(-1, 'month').format('YYYY-MM-DD HH:mm:ss')
      this.queryParams.inApplyTime1 = dayjs().date(1).format('YYYY-MM-DD 00:00:00')
      this.queryParams.inApplyTime2 = dayjs().format('YYYY-MM-DD HH:mm:ss')
    },
    /** 查询基础-收费流水列表 */
    getList() {
      this.loading = true;
      let query = { ...this.queryParams }
      query.pageNum = this.fetchList.listQuery.page
      query.pageSize = this.fetchList.listQuery.pageSize
      listFeerecords(query).then(response => {
        this.fetchList.list = response.rows;
        this.fetchList.total = response.total;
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
      this.queryParamsDefault();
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
      this.title = "添加基础-收费流水";
      this.$nextTick(() => {
        this.$refs.dialogForm.init({ "flag": 'add', "id": '' })
      })
    },
    /** 修改按钮操作 */
    handleUpdate(row) {
      this.open = true;
      this.datFromDisabled = false
      this.title = "修改基础-收费流水"
      const id = row.id
      this.$nextTick(() => {
        this.$refs.dialogForm.init({ "flag": 'edit', "id": id })
      })
    },
    /** 查看按钮操作 */
    handleView(row) {
      this.open = true;
      this.datFromDisabled = true
      this.title = "查看基础-收费流水"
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
      delFeerecords(id).then(() => {
        this.doQuery();
        this.msgSuccess("删除成功");
      });
    },
    /** 导出按钮操作 */
    handleExport() {
      const queryParams = this.queryParams;
      this.$confirm('是否确认导出所有基础-收费流水数据项?', "警告", {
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
      const queryParams = this.queryParams;
      let surl = "/base/feerecords/export";
      let fileName = "门架交易查询.xlsx";
      doExport(surl, queryParams, fileName)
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
      const day1 = dayjs(this.queryParams.inApplyTime1).unix()
      const day2 = dayjs(this.queryParams.inApplyTime2).unix()
      const bigDay = dayjs(this.queryParams.inApplyTime1).add(6, 'month').unix()
      if (bigDay < day2) {
        this.$message.warning('抓拍时间查询范围不能超过半年!');
        return
      }
      this.getList();
    },
  }
};
</script>
<style scoped>
.tips-carno {
  margin-bottom: 10px;
  text-align: right;
  color: red;
}
</style>

