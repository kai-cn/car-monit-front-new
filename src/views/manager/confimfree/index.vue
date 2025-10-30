<template>
  <div class="app-container">
    <el-form :model="queryParams" ref="queryForm" :inline="true" label-width="auto" class="app-form" @submit.native.prevent>
      <RowLayout>

        <ColLayout :span="6">
          <el-form-item label="车牌号" prop="carNoQuery">
            <el-input class="searchWidthFixed" v-model="queryParams.carNoQuery" placeholder="请输入车牌号" clearable size="small" @keyup.enter.native="getList" />
          </el-form-item>
        </ColLayout>

        <ColLayout :span="6">
          <el-form-item label="录入单位" prop="orgName">
            <el-input class="searchWidthFixed" v-model="queryParams.orgName" placeholder="请输入录入单位" clearable size="small" @keyup.enter.native="getList" />
          </el-form-item>
        </ColLayout>

        <!-- <ColLayout :span="12">
          <el-form-item label="录入时间" prop="inTime">
            <el-date-picker clearable size="small" v-model="queryParams.applyTime1" type="datetime" value-format="yyyy-MM-dd HH:mm:ss" placeholder="开始日期" placement="bottom-start">
            </el-date-picker>
            -
            <el-date-picker clearable size="small" v-model="queryParams.applyTime2" type="datetime" value-format="yyyy-MM-dd HH:mm:ss" placeholder="结束日期" placement="bottom-start">
            </el-date-picker>
          </el-form-item>
        </ColLayout> -->

        <ColLayout :span="6">
          <el-form-item label="车型" prop="carType">
            <el-select class="searchWidthFixed" v-model="queryParams.carType" placeholder="请选择车型" clearable size="small">
              <el-option v-for="(item, key) in carTypeDictList" :key="key" :label="item.dictLabel" :value="item.dictValue" />
            </el-select>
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

    <xTable v-bind="fetchList" v-loading="loading" @handleCurrentChange="handleCurrentChange" @handleSizeChange="handleSizeChange" @handleSelectionChange="handleSelectionChange">
      <template #rightTool>
        <el-button type="warning" icon="el-icon-download" size="mini" @click="handleExport()">导出</el-button>
      </template>
    </xTable>
    <!-- 添加或修改确认补缴对话框 -->
    <el-dialog :title="title" :visible.sync="open" width="88%" append-to-body :close-on-click-modal="false">
      <dialogForm v-if="open" ref="dialogForm" @zjResSuccess="resSuccess" />
      <div slot="footer" class="dialog-footer">
        <el-button type="primary" @click="submitForm" v-if="!datFromDisabled">确 定</el-button>
        <el-button @click="open = false">取 消</el-button>
      </div>
    </el-dialog>

    <!-- 确认补缴 -->
    <el-dialog :title="zjTitle" :visible.sync="zjOpen" width="90%" append-to-body :close-on-click-modal="false">
      <dialogformZj v-if="zjOpen" ref="dialogformZjRef" />
      <div slot="footer" class="dialog-footer">
        <el-button @click="zjOpen = false">取 消</el-button>
      </div>
    </el-dialog>

  </div>
</template>

<script>

import { listConfimfree, delConfimfree, exportConfimfree, concernedListConfimfree } from "@/api/manager/confimfree";
import dialogForm from '@/views/manager/exceptrecord/index-detail.vue'
import { resetForm } from "@/utils/srx.js";
import xTable from "@/components/table/xTable.vue";
import RowLayout from "@/layout/components/Cell/Row.vue";
import ColLayout from "@/layout/components/Cell/Col.vue";
import { doExport } from '@/utils/ruoyi.js'
import dialogformZj from "@/views/manager/carinfo/index-form.vue";

export default {
  name: "ConfimfreeIndex",
  components: {
    xTable, dialogForm, RowLayout, ColLayout, dialogformZj
  },
  data() {
    return {
      // 是否显示弹出层
      zjTitle: "",
      zjOpen: false,
      zjDatFromDisabled: false,

      carTypeDictList: [],
      carVehicleDictList: [],
      runTypeDictList: [],                /** 表单是否编辑 */
      escapedTypeDictList: [],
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
        carId: null,
        carNo: null,
        carType: null,
        carVehicle: null,
        linkName: null,
        linkPhone: null,
        orgId: null,
        orgName: null,
        userIds: null,
        userNames: null,
        amount: null,
        exceptIds: null,
        backCol1: null,
        backCol2: null,
        status: null,
        sort: null,
        epsId: null,
        tenantId: null,
        carNoQuery: null,
      },
      /** 表单参数 */
      fetchList: {
        rightTool: true,
        list: [],
        isMultiple: true,
        typeIndex: true,
        tableHeader: [
          { label: '车牌号', name: 'carNo', show: true, overflowTool: true, width: 100 },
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
          {
            label: '逃费类型', name: 'escapedType', show: true, width: 130, overflowTool: true, formatter: (row, col) => {
              return this.getTableDicMore(this.escapedTypeDictList, row.escapedType ? row.escapedType.split(',') : []);
            }
          },
          // { label: '司机名称', name: 'linkName', show: true, overflowTool: true },
          // { label: '联系方式', name: 'linkPhone', show: true, overflowTool: true },
          { label: '录入单位', name: 'orgName', show: true, overflowTool: true },
          { label: '应缴金额（元）', name: 'totalAmount', show: true, overflowTool: true, width: 120 },
          { label: '收费金额（元）', name: 'chargeAmount', show: true, overflowTool: true, width: 120 },
          { label: '差额（元）', name: 'difAmount', show: true, overflowTool: true, width: 120 },
          // { label: '备注', name: 'remark', show: true, overflowTool: true, width: 150 },
          // { label: '录入时间', name: 'createTime', show: true, overflowTool: true, width: 170 },
        ],
        listQuery: {
          page: 1,
          pageSize: 10
        },
        total: 0,
        operates: {
          show: true,
          fixed: "right",
          width: '180px',
          list: [
            {
              label: '追缴清单',
              type: 'text',
              icon: 'el-icon-view',
              size: 'mini',
              filter: (row) => {
                return true
              },
              method: (index, row) => {
                this.handleView(row)
              }
            },
            {
              label: "追缴",
              type: "text",
              icon: "el-icon-edit",
              size: "mini",
              filter: (row) => {
                return true;
              },
              method: (index, row) => {
                this.confirmZj(row);
              },
            },

          ]
        },
        title: {
          show: false,
          list: [
            /* {
              show: true,
              label: "新增",
              type: "primary",
              icon: "el-icon-plus",
              size: "mini",
              hasPermi: ['manager:confimfree:add'],
              method: () => {
                this.handleAdd();
              }
            }, */
            /* {
              show: true,
              label: "导出",
              type: "warning",
              icon: "el-icon-download",
              size: "mini",
              method: () => {
                this.handleExport();
              }
            }, */
          ]
        }
      },
    };
  },
  created() {
    this.getDictMore("car_type,car_vehicle,escaped_type").then((response) => {
      this.carTypeDictList = response.data.car_type
      this.carVehicleDictList = response.data.car_vehicle
      this.escapedTypeDictList = response.data.escaped_type
    });
    this.getList();
  },
  methods: {
    /** 查询确认补缴列表 */
    getList() {
      this.loading = true;
      let query = { ...this.queryParams }
      query.pageNum = this.fetchList.listQuery.page
      query.pageSize = this.fetchList.listQuery.pageSize
      concernedListConfimfree(query).then(response => {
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
      this.title = "添加确认补缴";
      this.$nextTick(() => {
        this.$refs.dialogForm.init({ "flag": 'add', "id": '' })
      })
    },
    /** 修改按钮操作 */
    handleUpdate(row) {
      this.open = true;
      this.datFromDisabled = false
      this.title = "修改确认补缴"
      const id = row.id
      this.$nextTick(() => {
        this.$refs.dialogForm.init({ "flag": 'edit', "id": id })
      })
    },
    /** 查看按钮操作 */
    handleView(row) {
      this.open = true;
      this.datFromDisabled = true
      this.title = "查看追缴清单"
      const id = row.id
      this.$nextTick(() => {
        this.$refs.dialogForm.init(row.exceptIds)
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
      delConfimfree(id).then(() => {
        this.doQuery();
        this.msgSuccess("删除成功");
      });
    },
    /** 导出按钮操作 */
    handleExport() {
      const queryParams = this.queryParams;
      this.$confirm('是否确认导出所有确认补缴数据项?', "警告", {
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
      let surl = "/manager/confimfree/exportConcernedList";
      let fileName = "待关注车辆.xlsx";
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
    // 确认追缴
    confirmZj(row) {
      this.zjOpen = true;
      this.zjDatFromDisabled = false;
      this.zjTitle = "车辆追缴";
      const id = row.id;
      this.$nextTick(() => {
        this.$refs.dialogformZjRef.init({ flag: "view", id: id, others: "zj" });
      });
    },
  }
};
</script>
