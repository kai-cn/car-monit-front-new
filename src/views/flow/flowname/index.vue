<template>
  <div class="app-container">
    <el-form @submit.native.prevent :model="queryParams" ref="queryForm" :inline="true" label-width="auto" class="app-form">
      <el-form-item label="流程KEY" prop="flowKey">
        <el-input v-model="queryParams.flowKey" placeholder="请输入流程KEY" clearable size="small" @keyup.enter.native="getList" />
      </el-form-item>
      <el-form-item label="流程名称" prop="flowTitle">
        <el-input v-model="queryParams.flowTitle" placeholder="请输入流程名称" clearable size="small" @keyup.enter.native="getList" />
      </el-form-item>

      <!--   <el-form-item label="单位名称" prop="tenantName">
        <el-input v-model="queryParams.tenantName" placeholder="请输入单位名称" clearable size="small" @keyup.enter.native="getList" />
      </el-form-item> -->
      <el-form-item>
        <el-button type="primary" icon="el-icon-search" size="mini" @click="getList">搜索</el-button>
        <el-button icon="el-icon-refresh" size="mini" @click="resetQuery">重置</el-button>
      </el-form-item>
    </el-form>
    <el-row :gutter="10" class="mb8 button-right">
      <el-col :span="1.5">
        <el-button type="primary" plain icon="el-icon-plus" size="mini" @click="handleAdd" v-hasPermi="['flow:flowname:add']">新增</el-button>
      </el-col>
    </el-row>

    <xTable v-bind="fetchList" v-loading="loading" @handleCurrentChange="handleCurrentChange" @handleSizeChange="handleSizeChange" @handleSelectionChange="handleSelectionChange" />
    <!-- 添加或修改流程名称对话框 -->
    <el-dialog :title="title" :visible.sync="open" width="800px" append-to-body :close-on-click-modal="false">
      <dialogform v-if="open" ref="dialogform" @resSuccess="resSuccess" />
      <div slot="footer" class="dialog-footer">
        <el-button type="primary" @click="submitForm">确 定</el-button>
        <el-button @click="open = false">取 消</el-button>
      </div>
    </el-dialog>

    <!-- 设置节点 -->
    <el-dialog :title="nodeindexTitle" :visible.sync="nodeindexShow" width="1300px" append-to-body :close-on-click-modal="false">
      <nodeindex v-if="nodeindexShow" ref="nodeindexRef" @nodeindexClick="getList"></nodeindex>
      <div slot="footer" class="dialog-footer">
        <!--  <el-button type="primary" @click="submitForm">确 定</el-button> -->
        <el-button @click="nodeindexShow = false">取 消</el-button>
      </div>
    </el-dialog>

  </div>
</template>

<script>
import { listFlowname, delFlowname, exportFlowname, tbFlow } from "@/api/flow/flowname";

import dialogform from './index-form'
import nodeindex from '@/views/flow/flowtemplate/index'
import xTable from "@/components/table/xTable"

export default {
  name: "FlownameIndex",
  components: {
    dialogform, nodeindex, xTable
  },
  data() {
    return {
      nodeindexTitle: '',
      nodeindexShow: false,
      // 遮罩层
      loading: true,
      // 选中数组
      ids: [],
      // 非单个禁用
      single: false,
      // 非多个禁用
      multiple: false,
      // 弹出层标题
      title: "",
      // 是否显示弹出层
      open: false,
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        flowKey: null,
        flowTitle: null,
        flowContext: null,
        tenantName: null,
      },
      // 表单参数
      fetchList: {
        rightTool: false,
        list: [],
        isMultiple: true,
        typeIndex: true,
        tableHeader: [
          { label: '流程KEY', name: 'flowKey', show: true },
          { label: '流程名称', name: 'flowTitle', show: true },
          { label: '内容', name: 'flowContext', show: true },
          /*  { label: '单位名称', name: 'tenantName', show: true }, */
        ],
        listQuery: {
          page: 1,
          pageSize: 10
        },
        total: 0,
        operates: {
          show: true,
          fixed: "right",
          width: '290px',
          list: [
            {
              label: '修改',
              type: 'text',
              icon: 'el-icon-edit',
              size: 'mini',
              filter: (row) => {
                return true
              },
              hasPermi: ['flow:flowname:edit'],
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
              hasPermi: ['flow:flowname:remove'],
              method: (index, row) => {
                this.handleDelete(row)
              }
            },
            {
              label: '设置节点',
              type: 'text',
              icon: 'el-icon-setting',
              size: 'mini',
              method: (index, row) => {
                this.handleSzjd(row)
              }
            },

          ]
        },
        title: {
          show: false,
          list: [
          ]
        }
      },
      flowBusinessType: [],//流程类型
    };
  },
  created() {
    this.getList();
    this.getDictMore('flow_business_type').then(res => {
      if (res.code === 200) {
        // 业务类型
        this.flowBusinessType = res.data.flow_business_type
      }
    })
  },
  methods: {
    /** 查询流程名称列表 */
    getList() {
      this.loading = true;
      let query = { ...this.queryParams }
      query.pageNum = this.fetchList.listQuery.page
      query.pageSize = this.fetchList.listQuery.pageSize
      listFlowname(query).then(response => {
        this.fetchList.list = response.rows;
        this.fetchList.total = response.total;
        this.loading = false;
      });
    },
    // 每页数
    handleSizeChange(val) {
      this.fetchList.listQuery.pageSize = val
      this.fetchList.listQuery.page = 1
      this.getList()
    },
    // 当前页
    handleCurrentChange(val) {
      this.fetchList.listQuery.page = val
      this.getList()
    },
    /** 重置按钮操作 */
    resetQuery() {
      this.resetForm("queryForm");
      this.fetchList.listQuery.page = 1;
      this.getList();
    },
    // 多选框选中数据
    handleSelectionChange(selection) {
      this.ids = selection.map(item => item.id)
      this.single = selection.length !== 1
      this.multiple = !selection.length
    },
    /** 新增按钮操作 */
    handleAdd() {

      this.open = true;
      this.title = "添加流程名称";
      this.$nextTick(() => {
        this.$refs.dialogform.init('add', '')
      })
    },
    // handleTb() {
    //   this.$confirm('确认同步流程吗?', "提示", {
    //     confirmButtonText: "确定",
    //     cancelButtonText: "取消",
    //     type: "info"
    //   }).then(() => {
    //     this.loading = true;
    //     return tbFlow({});
    //   }).then(() => {
    //     this.getList()
    //     this.msgSuccess("同步成功");
    //   })
    // },
    /** 修改按钮操作 */
    handleUpdate(row) {
      this.open = true;
      this.title = "修改流程名称"
      const id = row.id || this.ids
      this.$nextTick(() => {
        this.$refs.dialogform.init('edit', id)
      })

    },

    /** 删除按钮操作 */
    handleDelete(row) {
      const ids = row.id || this.ids;
      this.$confirm('是否确认删除该数据吗?', "警告", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning"
      }).then(function () {
        return delFlowname(ids);
      }).then(() => {
        this.getList();
        this.msgSuccess("删除成功");
      })
    },
    /** 导出按钮操作 */
    handleExport() {
      const queryParams = this.queryParams;
      this.$confirm('是否确认导出所有流程名称数据项?', "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning"
      }).then(function () {
        return exportFlowname(queryParams);
      }).then(response => {
        this.download(response.msg);
      })
    },
    // 表单提交
    submitForm() {
      this.$refs.dialogform.submitForm()
    },
    // 接口请求成功回调
    resSuccess() {
      this.open = false
      // this.fetchList.listQuery.page = 1
      this.getList()
    },
    // 设置节点
    handleSzjd(row) {
      this.nodeindexShow = true;
      this.nodeindexTitle = "设置节点"
      this.$nextTick(() => {
        this.$refs.nodeindexRef.init(row.id)
      })
    },
  }
};
</script>
