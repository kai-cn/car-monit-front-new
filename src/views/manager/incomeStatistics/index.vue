<template>
  <div class="app-container">
    <el-form :model="queryParams" ref="queryForm" label-width="auto" class="app-form" @submit.native.prevent label-position="left">
      <RowLayout>

        <ColLayout :span="6">
          <!-- <el-form-item label="录入单位" prop="orgName">
            <el-input class="searchWidthFixed" v-model="queryParams.orgName" placeholder="请输入录入单位" clearable size="small" @keyup.enter.native="getList" />
          </el-form-item> -->

          <el-form-item label="录入单位:" prop="orgId">
            <Treeselect v-model="queryParams.orgId" style="width: 190px;height: 30px !important;line-height: 30px;" :options="deptOptions" placeholder="请输入录入单位"></Treeselect>
          </el-form-item>

        </ColLayout>

        <ColLayout :span="12">
          <el-form-item label="录入时间">
            <el-date-picker clearable size="small" v-model="queryParams.applyTime1" type="date" value-format="yyyy-MM-dd" placeholder="开始日期" placement="bottom-start">
            </el-date-picker>
            -
            <el-date-picker clearable size="small" v-model="queryParams.applyTime2" type="date" value-format="yyyy-MM-dd" placeholder="结束日期" placement="bottom-start">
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

    <xTable v-bind="fetchList" v-loading="loading" @handleCurrentChange="handleCurrentChange" @handleSizeChange="handleSizeChange" @handleSelectionChange="handleSelectionChange">
      <template #rightTool>
        <el-button type="warning" icon="el-icon-download" size="mini" @click="handleExport()">导出</el-button>
      </template>

    </xTable>

    <!-- 添加或修改重点车辆库对话框 -->
    <el-dialog :title="title" :visible.sync="open" width="90%" append-to-body :close-on-click-modal="false">
      <dialogForm v-if="open" ref="dialogForm" @resSuccess="resSuccess" />
      <div slot="footer" class="dialog-footer">
        <el-button type="primary" @click="submitForm" v-if="!datFromDisabled">确 定</el-button>
        <el-button @click="open = false">取 消</el-button>
      </div>
    </el-dialog>

    <!-- 附件查看 -->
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

import { incomeStatics } from "@/api/manager/aduitfree";
import dialogForm from './index-car.vue'
import { resetForm } from "@/utils/srx.js";
import xTable from "@/components/table/xTable";
import RowLayout from "@/layout/components/Cell/Row.vue";
import ColLayout from "@/layout/components/Cell/Col.vue";
import CustomUploadForm from '@/components/upload/customUploadForm.vue'
import { doExport } from '@/utils/ruoyi.js'
import templatUpload from '@/components/FileUpload/templateUpload'
import { treeselect } from "@/api/system/dept";
import Treeselect from "@riophae/vue-treeselect";


export default {
  name: "IncomeStatisticsIndex",
  components: {
    xTable, dialogForm, RowLayout, ColLayout, CustomUploadForm, templatUpload, Treeselect
  },
  data() {
    return {
      deptOptions: [],
      fileBtnloading: false,
      fileFormTitle: '',
      fileFormVisible: false,
      // 选中数组
      selection: [],
      datFromDisabled: false,
      /** 遮罩层 */
      loading: true,
      /** 弹出层标题 */
      title: "",
      /** 是否显示弹出层 */
      open: false,
      /** 查询参数 */
      queryParams: {
        orgId: null,
        orgName: null,
        applyTime1: '',
        applyTime2: '',
      },
      /** 表单参数 */
      fetchList: {
        rightTool: true,
        list: [],
        isMultiple: false,
        typeIndex: true,
        tableHeader: [
          { label: '录入单位', name: 'orgName', show: true, overflowTool: true },
          { label: '车辆数量', name: 'carNum', show: true, overflowTool: true }, ,
          { label: '追缴金额（元）', name: 'amount', show: true, overflowTool: true },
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
              label: '查看明细',
              type: 'text',
              icon: 'el-icon-view',
              size: 'mini',
              filter: (row) => {
                return true
              },
              // hasPermi: ['manager:carinfo:query'],
              method: (index, row) => {
                this.handleView(row)
              }
            }
          ]
        },
        title: {
          show: true,
          list: [
            /*   {
                show: true,
                label: "导出",
                type: "warning",
                icon: "el-icon-download",
                size: "mini",
                hasPermi: ['manager:carinfo:export'],
                method: () => {
                  this.handleExport();
                }
              } */
          ]
        }
      },
    };
  },
  created() {
    // 查询单位
    treeselect().then(response => {
      this.deptOptions = response.data;
    });
    this.getList();
  },
  methods: {
    /** 查询重点车辆库列表 */
    getList() {
      this.loading = true;
      let query = { ...this.queryParams }
      query.pageNum = this.fetchList.listQuery.page
      query.pageSize = this.fetchList.listQuery.pageSize
      incomeStatics(query).then(response => {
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
    /** 查看按钮操作 */
    handleView(row) {
      this.open = true;
      this.datFromDisabled = true
      this.title = "查看明细"
      const orgId = row.orgId
      this.$nextTick(() => {
        this.$refs.dialogForm.init({
          "orgId": orgId,
          "applyTime1": this.queryParams.applyTime1,
          "applyTime2": this.queryParams.applyTime2
        })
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
      delCarinfo(id).then(() => {
        this.doQuery();
        this.msgSuccess("删除成功");
      });
    },
    /** 导出按钮操作 */
    handleExport() {
      const queryParams = this.queryParams;
      this.$confirm('确认要导出吗?', "警告", {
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
      let surl = "/manager/aduitfree/exportIncomeStatics";
      // let surl = "/manager/confimfree/exportCarStatics";
      let fileName = "堵漏增收统计.xlsx";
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
    uploadSuccess(res) {
      this.msgSuccess("导入成功！");
      this.getList();
    },
  }
};
</script>

