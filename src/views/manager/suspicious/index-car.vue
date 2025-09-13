<template>
  <div class="app-container">
    <el-form :model="queryParams" ref="queryForm" :inline="true" label-width="auto" class="app-form" @submit.native.prevent>
      <RowLayout>
        <ColLayout :span="6">
          <el-form-item label="所属路段" prop="sectionName">
            <el-input class="searchWidthFixed" v-model="queryParams.sectionName" placeholder="请输入车牌号" clearable size="small" @keyup.enter.native="getList" />
          </el-form-item>
        </ColLayout>

        <ColLayout :span="6">
          <el-form-item label="逃费类型" prop="escapedType">
            <el-select class="searchWidthFixed" v-model="queryParams.escapedType" placeholder="请选择逃费类型" clearable size="small">
              <el-option v-for="(item, key) in escapedTypeDictList" :key="key" :label="item.dictLabel" :value="item.dictValue" />
            </el-select>
          </el-form-item>
        </ColLayout>

        <ColLayout :span="12">
          <el-form-item label="通行时间">
            <el-date-picker clearable size="small" v-model="queryParams.applyTime1" type="datetime" value-format="yyyy-MM-dd HH:mm:ss" placeholder="开始日期" placement="bottom-start">
            </el-date-picker>
            -
            <el-date-picker clearable size="small" v-model="queryParams.applyTime2" type="datetime" value-format="yyyy-MM-dd HH:mm:ss" placeholder="结束日期" placement="bottom-start">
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

    <div>

      <el-button size="mini" type="primary" icon="el-icon-download" @click="handleExport()" v-if="this.paras.optFlag === 'opt'">导出</el-button>
    </div>

    <xTable v-bind="fetchList" v-loading="loading" @handleCurrentChange="handleCurrentChange" @handleSizeChange="handleSizeChange" @handleSelectionChange="handleSelectionChange" />
    <!-- 添加或修改可疑车辆对话框 -->
    <el-dialog :title="title" :visible.sync="open" width="90%" append-to-body :close-on-click-modal="false">
      <dialogForm v-if="open" ref="dialogForm" @resSuccess="resSuccess" />
      <div slot="footer" class="dialog-footer">
        <el-button type="primary" @click="submitForm" v-if="!datFromDisabled">确 定</el-button>
        <el-button @click="open = false">取 消</el-button>
      </div>
    </el-dialog>

  </div>
</template>

<script>

import { listSuspiciousFileCarNo, delSuspicious, exportSuspicious } from "@/api/manager/suspicious";
import dialogForm from './index-form'
import dialogformZj from './index-form-check'
import { resetForm } from "@/utils/srx.js";
import xTable from "@/components/table/xTable";
import RowLayout from "@/layout/components/Cell/Row.vue";
import ColLayout from "@/layout/components/Cell/Col.vue";
import { doExport } from '@/utils/ruoyi.js'
import CustomUploadForm from '@/components/upload/customUploadForm.vue'

export default {
  name: "SuspiciousIndex",
  components: {
    xTable, dialogForm, RowLayout, ColLayout, CustomUploadForm, dialogformZj
  },
  data() {
    return {
      paras: {
        "optFlag": null,
        "carId": null,
        "carNo": null,
        "plateColor": null,
        "carType": null,
        "carVehicle": null,
        "carNum": null
      },
      // 弹出层标题
      zjTitle: "",
      // 是否显示弹出层
      zjOpen: false,
      zjDatFromDisabled: false,
      fileBtnloading: false,
      fileFormTitle: '',
      fileFormVisible: false,
      carTypeDictList: [],
      carVehicleDictList: [],
      escapedTypeDictList: [],
      isSfDictList: [],
      carColorDictList: [],
      dataSourceDictList: [],
      cardirectionDictList: [],
      plateColorDictList: [],
      runTypeDictList: [],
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
        plateColor: null,
        carNo: null,
        carType: null,
        carVehicle: null,
        carNum: null,
        passType: null,
        inStationId: null,
        inStation: null,
        inTime: null,
        outStationId: null,
        outStation: null,
        outTime: null,
        gantryStationId: null,
        gantrytStation: null,
        gantryTime: null,
        fileIds: null,
        outGantryStationId: null,
        outGantrytStation: null,
        outGantryTime: null,
        outFileIds: null,
        escapedType: null,
        escapedTypeName: null,
        escapedNum: null,
        isExcept: null,
        checkStatus: null,
        orgId: null,
        orgName: null,
        isWhite: null,
        whiteRemark: null,
        roadCode: null,
        roadName: null,
        sectionCode: null,
        sectionName: null,
        trackJosn: null,
        backCol1: null,
        backCol2: null,
        status: null,
        sort: null,
        epsId: null,
        tenantId: null,
        applyTime1: '',
        applyTime2: '',
        carNoQuery: null
      },
      /** 表单参数 */
      fetchList: {
        rightTool: false,
        list: [],
        isMultiple: true,
        typeIndex: true,
        tableHeader: [
          { label: '所属路段', name: 'sectionName', show: true, width: 100, overflowTool: true },
          {
            label: '车牌颜色', name: 'plateColor', show: true, formatter: (row, col) => {
              return this.getTableDic(this.plateColorDictList, row.plateColor);
            }
          },
          { label: '车牌号', name: 'carNo', show: true, width: 100, overflowTool: true },
          {
            label: '车型', name: 'carType', show: true, formatter: (row, col) => {
              return this.getTableDic(this.carTypeDictList, row.carType);
            }
          },
          {
            label: '车种', name: 'carVehicle', show: true, formatter: (row, col) => {
              return this.getTableDic(this.carVehicleDictList, row.carVehicle);
            }
          },
          { label: '轴数', name: 'carNum', show: true, overflowTool: true },
          {
            label: '通行标识', name: 'passType', show: true, formatter: (row, col) => {
              return this.getTableDic(this.runTypeDictList, row.passType);
            }
          },
          {
            label: '起始门架及时间', name: 'gantrytStation', show: true, overflowTool: true, width: 140, formatter: (row, col) => {
              let str = '';
              if (row.gantrytStation) {
                str += row.gantrytStation + " "
              }
              if (row.gantryTime) {
                str += row.gantryTime + " "
              }
              return str;
            }
          },
          {
            label: '终止门架及时间', name: 'outGantrytStation', show: true, overflowTool: true, width: 140, formatter: (row, col) => {
              let str = '';
              if (row.outGantrytStation) {
                str += row.outGantrytStation + " "
              }
              if (row.outGantrytStation) {
                str += row.outGantrytStation + " "
              }
              return str;
            }
          },

          { label: '异常通行门架次数', name: 'escapedNum', show: true, overflowTool: true, width: 135 },
          {
            label: '逃费类型', name: 'escapedType', show: true, width: 130, overflowTool: true, formatter: (row, col) => {
              return this.getTableDicMore(this.escapedTypeDictList, row.escapedType ? row.escapedType.split(',') : []);
            }
          },
          {
            label: '是否可疑车俩', name: 'isExcept', show: true, width: 120, formatter: (row, col) => {
              return this.getTableDic(this.isSfDictList, row.isExcept);
            }
          },
          {
            label: '是否核实', name: 'checkStatus', show: true, formatter: (row, col) => {
              return this.getTableDic(this.isSfDictList, row.checkStatus);
            }
          },
          /*   {
              label: '是否追缴', name: 'isWhite', show: true, width: 120, formatter: (row, col) => {
                return this.getTableDic(this.isSfDictList, row.status);
              }
            }, */
          { label: '备注', name: 'remark', show: true, width: 120, overflowTool: true },
          { label: '录入时间', name: 'createTime', show: true, overflowTool: true, width: 170 },
        ],
        listQuery: {
          page: 1,
          pageSize: 10
        },
        total: 0,
        operates: {
          show: false,
          fixed: "right",
          width: '275px',
          list: [
          ]
        },
        title: {
          show: false,
          list: [
          ]
        }
      },
    };
  },
  created() {
    this.getDictMore("car_type,car_vehicle,escaped_type,is_sf,car_color,data_source,cardirection,plate_color,run_type").then((response) => {
      this.carTypeDictList = response.data.car_type
      this.carVehicleDictList = response.data.car_vehicle
      this.escapedTypeDictList = response.data.escaped_type
      this.isSfDictList = response.data.is_sf
      this.carColorDictList = response.data.car_color
      this.dataSourceDictList = response.data.data_source
      this.cardirectionDictList = response.data.cardirection
      this.plateColorDictList = response.data.plate_color
      this.runTypeDictList = response.data.run_type
    });
  },
  methods: {
    openTable(paraData) {
      this.paras = paraData;
      this.getList();
    },
    /** 查询可疑车辆列表 */
    getList() {
      this.loading = true;
      this.queryParams.carNo = this.paras.carNo;
      let query = { ...this.queryParams }
      query.pageNum = this.fetchList.listQuery.page
      query.pageSize = this.fetchList.listQuery.pageSize
      listSuspiciousFileCarNo(query).then(response => {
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
      this.title = "添加可疑车辆";
      this.$nextTick(() => {
        this.$refs.dialogForm.init({ "flag": 'add', "id": '' })
      })
    },
    /** 修改按钮操作 */
    handleUpdate(row) {
      this.open = true;
      this.datFromDisabled = false
      this.title = "修改可疑车辆"
      const id = row.id
      this.$nextTick(() => {
        this.$refs.dialogForm.init({ "flag": 'edit', "id": id })
      })
    },
    /** 查看按钮操作 */
    handleView(row) {
      this.open = true;
      this.datFromDisabled = true
      this.title = "查看可疑车辆"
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
      delSuspicious(id).then(() => {
        this.doQuery();
        this.msgSuccess("删除成功");
      });
    },
    /** 导出按钮操作 */
    handleExport() {
      this.queryParams.carNo = this.paras.carNo;
      const queryParams = this.queryParams;
      this.$confirm('是否确认导出所有可疑车辆数据项?', "警告", {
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
      let surl = "/manager/suspicious/export";
      let fileName = "可疑车辆.xlsx";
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
      this.getList();
    },
    fileView(row, flag) {
      if (row.fileIds) {
        this.fileFormVisible = true
        this.fileFormTitle = '查看附件'
        this.$nextTick(() => {
          this.$refs.fileFormRef.init(flag, row.fileIds)
        })
      }
    },
    /** 修改按钮操作 */
    handleCheck(row) {
      this.zjOpen = true;
      this.zjDatFromDisabled = false;
      this.zjTitle = "核实";
      const id = row.id
      this.$nextTick(() => {
        this.$refs.dialogformZjRef.init({ "flag": 'check', "id": id })
      })
    },
    // 表单提交
    zjSubmitForm() {
      this.$refs.dialogformZjRef.submitFormValidate()
    },
    zjResSuccess() {
      this.zjOpen = false;
      this.getList();
    }
  }
};
</script>
