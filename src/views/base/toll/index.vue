<template>
  <div class="app-container">
    <el-form :model="queryParams" ref="queryForm" :inline="true" label-width="auto" class="app-form" @submit.native.prevent>
      <RowLayout>

        <ColLayout isDefaultSearchLayout>
          <el-form-item label="所属路段" prop="sectionName">
            <el-input class="searchWidthFixed" v-model="queryParams.sectionName" placeholder="请输入所属路段" clearable size="small" @keyup.enter.native="getList" />
          </el-form-item>
        </ColLayout>

        <ColLayout isDefaultSearchLayout>
          <el-form-item label="收费站名称" prop="tollName">
            <el-input class="searchWidthFixed" v-model="queryParams.tollName" placeholder="请输入收费站名称" clearable size="small" @keyup.enter.native="getList" />
          </el-form-item>
        </ColLayout>
        <ColLayout isDefaultSearchLayout>
          <el-form-item>
            <el-button type="primary" icon="el-icon-search" size="mini" @click="doQuery">搜索</el-button>
            <el-button icon="el-icon-refresh" size="mini" @click="resetQuery">重置</el-button>
          </el-form-item>
        </ColLayout>
      </RowLayout>
    </el-form>

    <xTable v-bind="fetchList" v-loading="loading" @handleCurrentChange="handleCurrentChange" @handleSizeChange="handleSizeChange" @handleSelectionChange="handleSelectionChange" />
    <!-- 添加或修改收费站基础信息对话框 -->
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

import { listToll, delToll, exportToll } from "@/api/base/toll";
import dialogForm from './index-form'
import { resetForm } from "@/utils/srx.js";
import xTable from "@/components/table/xTable";
import RowLayout from "@/layout/components/Cell/Row.vue";
import ColLayout from "@/layout/components/Cell/Col.vue";

export default {
  name: "TollIndex",
  components: {
    xTable, dialogForm, RowLayout, ColLayout
  },
  data() {
    return {
      isAccessList: [],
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
        roadCode: null,
        idCard: null,
        tollCode: null,
        tollName: null,
        pileNo: null,
        orgName: null,
        hexCode: null,
        stateCode: null,
        orgCode: null,
        longitude: null,
        latitude: null,
        openDate: null,
        tollAliasName: null,
        inMonitorResource: null,
        laneMonitorResource: null,
        squareMonitorResource: null,
        dynamicMonitorResource: null,
        tollCodeMerge: null,
        stateCodeMerge: null,
        tollNameMerge: null,
        sectionCode: null,
        tollOrgCode: null,
        isAccess: null,
      },
      /** 表单参数 */
      fetchList: {
        rightTool: false,
        list: [],
        isMultiple: true,
        typeIndex: true,
        tableHeader: [
          { label: '路线编号', name: 'roadCode', show: true, overflowTool: true },
          { label: '所属路段', name: 'sectionName', show: true, overflowTool: true },
          { label: '收费站编号', name: 'tollCode', show: true, overflowTool: true },
          { label: '收费站名称', name: 'tollName', show: true, overflowTool: true },
          { label: '所属机构名称', name: 'orgName', show: true, overflowTool: true },
          { label: '桩号', name: 'pileNo', show: true, overflowTool: true },
          { label: '经度', name: 'longitude', show: true, overflowTool: true },
          { label: '纬度', name: 'latitude', show: true, overflowTool: true },
          { label: '开通日期', name: 'openDate', show: true, overflowTool: true },
          /*  {
             label: '流水是否接入', name: 'isAccess', show: true, overflowTool: true,
             formatter: (row, col) => {
               return this.getTableDic(this.isAccessList, row.isAccess);
             }
           }, */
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
              hasPermi: ['base:toll:query'],
              method: (index, row) => {
                this.handleView(row)
              }
            },
          ]
        },
        title: {
          show: true,
          list: [
            // {
            //   show: true,
            //   label: "新增",
            //   type: "primary",
            //   icon: "el-icon-plus",
            //   size: "mini",
            //   hasPermi: ['base:toll:add'],
            //   method: () => {
            //     this.handleAdd();
            //   }
            // },
            // {
            //     show: true,
            //     label: "导出",
            //     type: "warning",
            //     icon: "el-icon-download",
            //     size: "mini",
            //     hasPermi: ['base:toll:export'],
            //     method: () => {
            //         this.handleExport();
            //     }
            // },
          ]
        }
      },
    };
  },
  created() {
    this.getDictMore("is_access").then((response) => {
      this.isAccessList = response.data.is_access
    });
    this.getList();
  },
  methods: {
    /** 查询收费站基础信息列表 */
    getList() {
      this.loading = true;
      let query = { ...this.queryParams }
      query.pageNum = this.fetchList.listQuery.page
      query.pageSize = this.fetchList.listQuery.pageSize
      listToll(query).then(response => {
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
      this.title = "添加收费站基础信息";
      this.$nextTick(() => {
        this.$refs.dialogForm.init({ "flag": 'add', "id": '' })
      })
    },
    /** 修改按钮操作 */
    handleUpdate(row) {
      this.open = true;
      this.datFromDisabled = false
      this.title = "修改收费站基础信息"
      const id = row.id
      this.$nextTick(() => {
        this.$refs.dialogForm.init({ "flag": 'edit', "id": id })
      })
    },
    /** 查看按钮操作 */
    handleView(row) {
      this.open = true;
      this.datFromDisabled = true
      this.title = "查看收费站基础信息"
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
      delToll(id).then(() => {
        this.doQuery();
        this.msgSuccess("删除成功");
      });
    },
    /** 导出按钮操作 */
    handleExport() {
      const queryParams = this.queryParams;
      this.$confirm('是否确认导出所有收费站基础信息数据项?', "警告", {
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
      exportToll(this.queryParams).then((response) => {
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
