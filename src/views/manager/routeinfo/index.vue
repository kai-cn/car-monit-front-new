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
        <ColLayout :span="12">
          <el-form-item label="经过时间">
            <el-date-picker clearable size="small" v-model="queryParams.applyTime1" type="date" value-format="yyyy-MM-dd" placeholder="开始日期" placement="bottom-start">
            </el-date-picker>
            -
            <el-date-picker clearable size="small" v-model="queryParams.applyTime2" type="date" value-format="yyyy-MM-dd" placeholder="结束日期" placement="bottom-start">
            </el-date-picker>
          </el-form-item>
        </ColLayout>
        <!-- <ColLayout isDefaultSearchLayout>
          <el-form-item label="车种" prop="carVehicle">
            <el-input class="searchWidthFixed" v-model="queryParams.carVehicle" placeholder="请输入车种" clearable size="small" @keyup.enter.native="getList" />
          </el-form-item>
        </ColLayout>
        <ColLayout isDefaultSearchLayout>
          <el-form-item label="轴数" prop="carNum">
            <el-input class="searchWidthFixed" v-model="queryParams.carNum" placeholder="请输入轴数" clearable size="small" @keyup.enter.native="getList" />
          </el-form-item>
        </ColLayout>
        <ColLayout isDefaultSearchLayout>
          <el-form-item label="起点通行地址" prop="startAddress">
            <el-input class="searchWidthFixed" v-model="queryParams.startAddress" placeholder="请输入起点通行地址" clearable size="small" @keyup.enter.native="getList" />
          </el-form-item>
        </ColLayout>
        <ColLayout isDefaultSearchLayout>
          <el-form-item label="最后通行经度" prop="startLongitude">
            <el-input class="searchWidthFixed" v-model="queryParams.startLongitude" placeholder="请输入最后通行经度" clearable size="small" @keyup.enter.native="getList" />
          </el-form-item>
        </ColLayout>
        <ColLayout isDefaultSearchLayout>
          <el-form-item label="起点通行维度" prop="startLatitude">
            <el-input class="searchWidthFixed" v-model="queryParams.startLatitude" placeholder="请输入起点通行维度" clearable size="small" @keyup.enter.native="getList" />
          </el-form-item>
        </ColLayout>
        <ColLayout isDefaultSearchLayout>
          <el-form-item label="终点通行地址" prop="endAddress">
            <el-input class="searchWidthFixed" v-model="queryParams.endAddress" placeholder="请输入终点通行地址" clearable size="small" @keyup.enter.native="getList" />
          </el-form-item>
        </ColLayout>
        <ColLayout isDefaultSearchLayout>
          <el-form-item label="终点通行经度" prop="endLongitude">
            <el-input class="searchWidthFixed" v-model="queryParams.endLongitude" placeholder="请输入终点通行经度" clearable size="small" @keyup.enter.native="getList" />
          </el-form-item>
        </ColLayout>
        <ColLayout isDefaultSearchLayout>
          <el-form-item label="终点通行维度" prop="endLatitude">
            <el-input class="searchWidthFixed" v-model="queryParams.endLatitude" placeholder="请输入终点通行维度" clearable size="small" @keyup.enter.native="getList" />
          </el-form-item>
        </ColLayout> -->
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
    <!-- 添加或修改常用路线对话框 -->
    <el-dialog :title="title" :visible.sync="open" width="1000px" append-to-body :close-on-click-modal="false">
      <dialogForm v-if="open" ref="dialogForm" @resSuccess="resSuccess" />
      <div slot="footer" class="dialog-footer">
        <el-button type="primary" @click="submitForm" v-if="!datFromDisabled">确 定</el-button>
        <el-button @click="open = false">取 消</el-button>
      </div>
    </el-dialog>

    <el-dialog :title="fileFormTitle" append-to-body :close-on-click-modal="false" :visible.sync="fileFormVisible" width="80%">
      <!-- 弹窗, 新增 / 修改 -->
      <CustomUploadForm v-if="fileFormVisible" ref="fileFormRef"></CustomUploadForm>
      <span slot="footer" class="dialog-footer">
        <el-button @click="fileFormVisible = false">取消</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>

import { listRouteinfo, delRouteinfo, exportRouteinfo } from "@/api/manager/routeinfo";
import dialogForm from './index-form'
import { resetForm } from "@/utils/srx.js";
import xTable from "@/components/table/xTable";
import RowLayout from "@/layout/components/Cell/Row.vue";
import ColLayout from "@/layout/components/Cell/Col.vue";
import { doExport } from '@/utils/ruoyi.js'

export default {
  name: "RouteinfoIndex",
  components: {
    xTable, dialogForm, RowLayout, ColLayout
  },
  data() {
    return {
      fileFormTitle: '',
      fileFormVisible: false,
      carTypeDictList: [],                /** 表单是否编辑 */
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
        startAddress: null,
        startLongitude: null,
        startLatitude: null,
        endAddress: null,
        endLongitude: null,
        endLatitude: null,
        routeDetail: null,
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
          { label: '车种', name: 'carVehicle', show: true, overflowTool: true },
          { label: '轴数', name: 'carNum', show: true, overflowTool: true },
          { label: '起点通行地址', name: 'startAddress', show: true, overflowTool: true },
          { label: '最后通行经度', name: 'startLongitude', show: true, overflowTool: true },
          { label: '起点通行维度', name: 'startLatitude', show: true, overflowTool: true },
          { label: '终点通行地址', name: 'endAddress', show: true, overflowTool: true },
          { label: '终点通行经度', name: 'endLongitude', show: true, overflowTool: true },
          { label: '终点通行维度', name: 'endLatitude', show: true, overflowTool: true },
          { label: '路线明细JOSN', name: 'routeDetail', show: true, overflowTool: true },
          {
            label: '图片', name: 'fileIds', show: true, overflowTool: true,
            formatter: (row, col) => {
              if (row.fileIds) {
                return `<a class="el-tag el-tag--success" style="cursor:pointer;margin:5px 2px;">查看附件</a>`;
              } else {
                return `<a class="el-tag" style="cursor:default;margin:5px 2px;">暂无附件</a>`;
              }
            },
            method: (row, col) => {
              if (row.fileIds) {
                this.fileView(row, 'view')
              }
            },
          },
          // { label: '备用字段1', name: 'backCol1', show: true, overflowTool: true },
          // { label: '备用字段2', name: 'backCol2', show: true, overflowTool: true },
          // { label: '备注', name: 'remark', show: true, overflowTool: true },
          // { label: '状态（0正常1停用）', name: 'status', show: true, overflowTool: true },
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
              hasPermi: ['manager:routeinfo:query'],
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
              hasPermi: ['manager:routeinfo:edit'],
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
              hasPermi: ['manager:routeinfo:remove'],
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
              hasPermi: ['manager:routeinfo:add'],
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
              hasPermi: ['manager:routeinfo:export'],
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
    this.getDictMore("car_type").then((response) => {
      this.carTypeDictList = response.data.car_type
    });
    this.getList();
  },
  methods: {
    /** 查询常用路线列表 */
    getList() {
      this.loading = true;
      let query = { ...this.queryParams }
      query.pageNum = this.fetchList.listQuery.page
      query.pageSize = this.fetchList.listQuery.pageSize
      listRouteinfo(query).then(response => {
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
      this.title = "添加常用路线";
      this.$nextTick(() => {
        this.$refs.dialogForm.init({ "flag": 'add', "id": '' })
      })
    },
    /** 修改按钮操作 */
    handleUpdate(row) {
      this.open = true;
      this.datFromDisabled = false
      this.title = "修改常用路线"
      const id = row.id
      this.$nextTick(() => {
        this.$refs.dialogForm.init({ "flag": 'edit', "id": id })
      })
    },
    /** 查看按钮操作 */
    handleView(row) {
      this.open = true;
      this.datFromDisabled = true
      this.title = "查看常用路线"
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
      delRouteinfo(id).then(() => {
        this.doQuery();
        this.msgSuccess("删除成功");
      });
    },
    /** 导出按钮操作 */
    handleExport() {
      const queryParams = this.queryParams;
      this.$confirm('是否确认导出所有常用路线数据项?', "警告", {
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
      let surl = "/manager/routeinfo/export";
      let fileName = "车辆路径查询.xlsx";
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
  }
};
</script>
