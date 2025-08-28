<template>
  <div class="app-container">
    <el-form :model="queryParams" ref="queryForm" :inline="true" label-width="auto" class="app-form" @submit.native.prevent>
      <RowLayout>
        <!-- <ColLayout isDefaultSearchLayout>
          <el-form-item label="车辆id" prop="carId">
            <el-input class="searchWidthFixed" v-model="queryParams.carId" placeholder="请输入车辆id" clearable size="small" @keyup.enter.native="getList" />
          </el-form-item>
        </ColLayout> -->
        <ColLayout isDefaultSearchLayout>
          <el-form-item label="车牌号" prop="carNo">
            <el-input class="searchWidthFixed" v-model="queryParams.carNo" placeholder="请输入车牌号" clearable size="small" @keyup.enter.native="getList" />
          </el-form-item>
        </ColLayout>
        <ColLayout isDefaultSearchLayout>
          <el-form-item label="车型" prop="carType">
            <el-select class="searchWidthFixed" v-model="queryParams.carType" placeholder="请选择车型" clearable size="small">
              <el-option v-for="(item, key) in carTypeDictList" :key="key" :label="item.dictLabel" :value="item.dictValue" />
            </el-select>
          </el-form-item>
        </ColLayout>
        <ColLayout isDefaultSearchLayout>
          <el-form-item label="车种" prop="carVehicle">
            <el-select class="searchWidthFixed" v-model="queryParams.carVehicle" placeholder="请选择车种" clearable size="small">
              <el-option v-for="(item, key) in carVehicleDictList" :key="key" :label="item.dictLabel" :value="item.dictValue" />
            </el-select>
          </el-form-item>
        </ColLayout>
        <ColLayout isDefaultSearchLayout>
          <el-form-item label="轴数" prop="carNum">
            <el-input class="searchWidthFixed" v-model="queryParams.carNum" placeholder="请输入轴数" clearable size="small" @keyup.enter.native="getList" />
          </el-form-item>
        </ColLayout>
        <ColLayout isDefaultSearchLayout>
          <el-form-item label="通行标识" prop="passType">
            <el-select class="searchWidthFixed" v-model="queryParams.passType" placeholder="请选择通行标识" clearable size="small">
              <el-option v-for="(item, key) in runTypeDictList" :key="key" :label="item.dictLabel" :value="item.dictValue" />
            </el-select>
          </el-form-item>
        </ColLayout>
        <!-- <ColLayout isDefaultSearchLayout>
          <el-form-item label="入口站id" prop="inStationId">
            <el-input class="searchWidthFixed" v-model="queryParams.inStationId" placeholder="请输入入口站id" clearable size="small" @keyup.enter.native="getList" />
          </el-form-item>
        </ColLayout> -->
        <ColLayout isDefaultSearchLayout>
          <el-form-item label="入口站" prop="inStation">
            <el-input class="searchWidthFixed" v-model="queryParams.inStation" placeholder="请输入入口站" clearable size="small" @keyup.enter.native="getList" />
          </el-form-item>
        </ColLayout>
        <ColLayout isDefaultSearchLayout>
          <el-form-item label="入口时间" prop="inTime">
            <el-date-picker class="searchWidthFixed" clearable size="small" v-model="queryParams.inTime" type="date" value-format="yyyy-MM-dd" placeholder="选择入口时间" placement="bottom-start">
            </el-date-picker>
          </el-form-item>
        </ColLayout>
        <!-- <ColLayout isDefaultSearchLayout>
          <el-form-item label="出口站id" prop="outStationId">
            <el-input class="searchWidthFixed" v-model="queryParams.outStationId" placeholder="请输入出口站id" clearable size="small" @keyup.enter.native="getList" />
          </el-form-item>
        </ColLayout> -->
        <ColLayout isDefaultSearchLayout>
          <el-form-item label="出口站" prop="outStation">
            <el-input class="searchWidthFixed" v-model="queryParams.outStation" placeholder="请输入出口站" clearable size="small" @keyup.enter.native="getList" />
          </el-form-item>
        </ColLayout>
        <ColLayout isDefaultSearchLayout>
          <el-form-item label="出口时间" prop="outTime">
            <el-date-picker class="searchWidthFixed" clearable size="small" v-model="queryParams.outTime" type="date" value-format="yyyy-MM-dd" placeholder="选择出口时间" placement="bottom-start">
            </el-date-picker>
          </el-form-item>
        </ColLayout>
        <ColLayout isDefaultSearchLayout>
          <el-form-item label="应缴金额" prop="totalAmount">
            <el-input class="searchWidthFixed" v-model="queryParams.totalAmount" placeholder="请输入应缴金额" clearable size="small" @keyup.enter.native="getList" />
          </el-form-item>
        </ColLayout>
        <ColLayout isDefaultSearchLayout>
          <el-form-item label="收费金额" prop="chargeAmount">
            <el-input class="searchWidthFixed" v-model="queryParams.chargeAmount" placeholder="请输入收费金额" clearable size="small" @keyup.enter.native="getList" />
          </el-form-item>
        </ColLayout>
        <ColLayout isDefaultSearchLayout>
          <el-form-item label="差额" prop="difAmount">
            <el-input class="searchWidthFixed" v-model="queryParams.difAmount" placeholder="请输入差额" clearable size="small" @keyup.enter.native="getList" />
          </el-form-item>
        </ColLayout>
        <!-- <ColLayout isDefaultSearchLayout>
          <el-form-item label="备用字段1" prop="backCol1">
            <el-input class="searchWidthFixed" v-model="queryParams.backCol1" placeholder="请输入备用字段1" clearable size="small" @keyup.enter.native="getList" />
          </el-form-item>
        </ColLayout>
        <ColLayout isDefaultSearchLayout>
          <el-form-item label="备用字段2" prop="backCol2">
            <el-input class="searchWidthFixed" v-model="queryParams.backCol2" placeholder="请输入备用字段2" clearable size="small" @keyup.enter.native="getList" />
          </el-form-item>
        </ColLayout>
        <ColLayout isDefaultSearchLayout>
          <el-form-item label="排序" prop="sort">
            <el-input class="searchWidthFixed" v-model="queryParams.sort" placeholder="请输入排序" clearable size="small" @keyup.enter.native="getList" />
          </el-form-item>
        </ColLayout>
        <ColLayout isDefaultSearchLayout>
          <el-form-item label="创建人所在单位或科室" prop="epsId">
            <el-input class="searchWidthFixed" v-model="queryParams.epsId" placeholder="请输入创建人所在单位或科室" clearable size="small" @keyup.enter.native="getList" />
          </el-form-item>
        </ColLayout>
        <ColLayout isDefaultSearchLayout>
          <el-form-item label="租户单位ID" prop="tenantId">
            <el-input class="searchWidthFixed" v-model="queryParams.tenantId" placeholder="请输入租户单位ID" clearable size="small" @keyup.enter.native="getList" />
          </el-form-item>
        </ColLayout> -->
        <ColLayout isDefaultSearchLayout>
          <el-form-item>
            <el-button type="primary" icon="el-icon-search" size="mini" @click="doQuery">搜索</el-button>
            <el-button icon="el-icon-refresh" size="mini" @click="resetQuery">重置</el-button>
          </el-form-item>
        </ColLayout>
      </RowLayout>
    </el-form>

    <xTable v-bind="fetchList" v-loading="loading" @handleCurrentChange="handleCurrentChange" @handleSizeChange="handleSizeChange" @handleSelectionChange="handleSelectionChange" />
    <!-- 添加或修改异常车辆流水对话框 -->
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

import { listExceptrecord, delExceptrecord, exportExceptrecord } from "@/api/manager/exceptrecord";
import dialogForm from './index-form'
import { resetForm } from "@/utils/srx.js";
import xTable from "@/components/table/xTable";
import RowLayout from "@/layout/components/Cell/Row.vue";
import ColLayout from "@/layout/components/Cell/Col.vue";
import { doExport } from '@/utils/ruoyi.js'

export default {
  name: "ExceptrecordIndex",
  components: {
    xTable, dialogForm, RowLayout, ColLayout
  },
  data() {
    return {
      carTypeDictList: [], carVehicleDictList: [], runTypeDictList: [],                /** 表单是否编辑 */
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
        totalAmount: null,
        chargeAmount: null,
        difAmount: null,
        escapedType: null,
        backCol1: null,
        backCol2: null,
        status: null,
        sort: null,
        epsId: null,
        tenantId: null,
      },
      /** 表单参数 */
      fetchList: {
        rightTool: false,
        list: [],
        isMultiple: true,
        typeIndex: true,
        tableHeader: [
          // { label: '车辆id', name: 'carId', show: true, overflowTool: true },
          { label: '车牌号', name: 'carNo', show: true, overflowTool: true },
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
            label: '通行标识（1人工2ETC）', name: 'passType', show: true, formatter: (row, col) => {
              return this.getTableDic(this.runTypeDictList, row.passType);
            }
          },
          // { label: '入口站id', name: 'inStationId', show: true, overflowTool: true },
          { label: '入口站', name: 'inStation', show: true, overflowTool: true },
          { label: '入口时间', name: 'inTime', show: true, overflowTool: true },
          // { label: '出口站id', name: 'outStationId', show: true, overflowTool: true },
          { label: '出口站', name: 'outStation', show: true, overflowTool: true },
          { label: '出口时间', name: 'outTime', show: true, overflowTool: true },
          { label: '应缴金额', name: 'totalAmount', show: true, overflowTool: true },
          { label: '收费金额', name: 'chargeAmount', show: true, overflowTool: true },
          { label: '差额', name: 'difAmount', show: true, overflowTool: true },
          { label: '逃费类型（字典：1少轴2屏蔽3货车客标4有入无出5绿通换挂）', name: 'escapedType', show: true, overflowTool: true },
          // { label: '备用字段1', name: 'backCol1', show: true, overflowTool: true },
          // { label: '备用字段2', name: 'backCol2', show: true, overflowTool: true },
          // { label: '状态（0未补交1全部补交）', name: 'status', show: true, overflowTool: true },
          // { label: '租户单位ID', name: 'tenantId', show: true, overflowTool: true },
        ],
        listQuery: {
          page: 1,
          pageSize: 10
        },
        total: 0,
        operates: {
          show: true,
          fixed: "right",
          width: '220px',
          list: [
            {
              label: '查看',
              type: 'text',
              icon: 'el-icon-view',
              size: 'mini',
              filter: (row) => {
                return true
              },
              hasPermi: ['manager:exceptrecord:query'],
              method: (index, row) => {
                this.handleView(row)
              }
            },
            {
              label: '修改',
              type: 'text',
              icon: 'el-icon-edit',
              size: 'mini',
              filter: (row) => {
                return true
              },
              hasPermi: ['manager:exceptrecord:edit'],
              method: (index, row) => {
                this.handleUpdate(row)
              }
            },
            {
              label: '删除',
              type: 'text',
              icon: 'el-icon-delete',
              size: 'mini',
              filter: (row) => {
                return true
              },
              hasPermi: ['manager:exceptrecord:remove'],
              method: (index, row) => {
                this.handleDelete(row)
              }
            }
          ]
        },
        title: {
          show: true,
          list: [
            {
              show: true,
              label: "新增",
              type: "primary",
              icon: "el-icon-plus",
              size: "mini",
              hasPermi: ['manager:exceptrecord:add'],
              method: () => {
                this.handleAdd();
              }
            },
            {
              show: true,
              label: "导出",
              type: "warning",
              icon: "el-icon-download",
              size: "mini",
              hasPermi: ['manager:exceptrecord:export'],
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
    this.getDictMore("car_type,car_vehicle,run_type").then((response) => {
      this.carTypeDictList = response.data.car_type
      this.carVehicleDictList = response.data.car_vehicle
      this.runTypeDictList = response.data.run_type
    });
    this.getList();
  },
  methods: {
    /** 查询异常车辆流水列表 */
    getList() {
      this.loading = true;
      let query = { ...this.queryParams }
      query.pageNum = this.fetchList.listQuery.page
      query.pageSize = this.fetchList.listQuery.pageSize
      listExceptrecord(query).then(response => {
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
      this.title = "添加异常车辆流水";
      this.$nextTick(() => {
        this.$refs.dialogForm.init({ "flag": 'add', "id": '' })
      })
    },
    /** 修改按钮操作 */
    handleUpdate(row) {
      this.open = true;
      this.datFromDisabled = false
      this.title = "修改异常车辆流水"
      const id = row.id
      this.$nextTick(() => {
        this.$refs.dialogForm.init({ "flag": 'edit', "id": id })
      })
    },
    /** 查看按钮操作 */
    handleView(row) {
      this.open = true;
      this.datFromDisabled = true
      this.title = "查看异常车辆流水"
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
      delExceptrecord(id).then(() => {
        this.doQuery();
        this.msgSuccess("删除成功");
      });
    },
    /** 导出按钮操作 */
    handleExport() {
      const queryParams = this.queryParams;
      this.$confirm('是否确认导出所有异常车辆流水数据项?', "警告", {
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
      let surl = "/manager/exceptrecord/export";
      let fileName = "异常流水.xlsx";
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
  }
};
</script>
