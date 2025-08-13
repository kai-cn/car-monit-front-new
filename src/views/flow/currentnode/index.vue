<template>
  <div class="app-container">
    <el-form @submit.native.prevent :model="queryParams" ref="queryForm" :inline="true" label-width="68px">
      <el-form-item label="流程OID" prop="flowOid">
        <el-input v-model="queryParams.flowOid" placeholder="请输入流程OID" clearable size="small" @keyup.enter.native="getList" />
      </el-form-item>
      <el-form-item label="当前节点OID(流程节点OID)" prop="currentOid">
        <el-input v-model="queryParams.currentOid" placeholder="请输入当前节点OID(流程节点OID)" clearable size="small" @keyup.enter.native="getList" />
      </el-form-item>
      <el-form-item label="节点顺序" prop="nodeOrder">
        <el-input v-model="queryParams.nodeOrder" placeholder="请输入节点顺序" clearable size="small" @keyup.enter.native="getList" />
      </el-form-item>
      <el-form-item label="节点KEY" prop="nodeKey">
        <el-input v-model="queryParams.nodeKey" placeholder="请输入节点KEY" clearable size="small" @keyup.enter.native="getList" />
      </el-form-item>
      <el-form-item label="节点名称" prop="nodeName">
        <el-input v-model="queryParams.nodeName" placeholder="请输入节点名称" clearable size="small" @keyup.enter.native="getList" />
      </el-form-item>
      <el-form-item label="当前流程类型(字典：1人员2角色3其他)" prop="configType">
        <el-select v-model="queryParams.configType" placeholder="请选择当前流程类型(字典：1人员2角色3其他)" clearable size="small">
          <el-option label="请选择字典生成" value="" />
        </el-select>
      </el-form-item>
      <el-form-item label="节点配置id" prop="configId">
        <el-input v-model="queryParams.configId" placeholder="请输入节点配置id" clearable size="small" @keyup.enter.native="getList" />
      </el-form-item>
      <el-form-item label="节点配置名称" prop="configName">
        <el-input v-model="queryParams.configName" placeholder="请输入节点配置名称" clearable size="small" @keyup.enter.native="getList" />
      </el-form-item>
      <el-form-item label="单据OID" prop="billOid">
        <el-input v-model="queryParams.billOid" placeholder="请输入单据OID" clearable size="small" @keyup.enter.native="getList" />
      </el-form-item>
      <el-form-item label="处理人ID" prop="auitEmpOid">
        <el-input v-model="queryParams.auitEmpOid" placeholder="请输入处理人ID" clearable size="small" @keyup.enter.native="getList" />
      </el-form-item>
      <el-form-item label="处理人名称" prop="auitEmpName">
        <el-input v-model="queryParams.auitEmpName" placeholder="请输入处理人名称" clearable size="small" @keyup.enter.native="getList" />
      </el-form-item>
      <el-form-item label="备用字段1" prop="backCol1">
        <el-input v-model="queryParams.backCol1" placeholder="请输入备用字段1" clearable size="small" @keyup.enter.native="getList" />
      </el-form-item>
      <el-form-item label="备用字段2" prop="backCol2">
        <el-input v-model="queryParams.backCol2" placeholder="请输入备用字段2" clearable size="small" @keyup.enter.native="getList" />
      </el-form-item>
      <el-form-item label="备用字段3" prop="backCol3">
        <el-input v-model="queryParams.backCol3" placeholder="请输入备用字段3" clearable size="small" @keyup.enter.native="getList" />
      </el-form-item>
      <el-form-item label="排序" prop="sort">
        <el-input v-model="queryParams.sort" placeholder="请输入排序" clearable size="small" @keyup.enter.native="getList" />
      </el-form-item>
      <el-form-item label="创建人所在科室" prop="epsId">
        <el-input v-model="queryParams.epsId" placeholder="请输入创建人所在科室" clearable size="small" @keyup.enter.native="getList" />
      </el-form-item>
      <el-form-item>
        <el-button type="primary" icon="el-icon-search" size="mini" @click="getList">搜索</el-button>
        <el-button icon="el-icon-refresh" size="mini" @click="resetQuery">重置</el-button>
      </el-form-item>
    </el-form>
    <el-row :gutter="10" class="mb8">
      <el-col :span="1.5">
        <el-button type="primary" plain icon="el-icon-plus" size="mini" @click="handleAdd" v-hasPermi="['flow:currentnode:add']">新增</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button type="danger" plain icon="el-icon-delete" size="mini" :disabled="multiple" @click="handleDelete" v-hasPermi="['flow:currentnode:remove']">批量删除</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button type="warning" plain icon="el-icon-download" size="mini" @click="handleExport" v-hasPermi="['flow:currentnode:export']">导出</el-button>
      </el-col>
    </el-row>

    <xTable v-bind="fetchList" v-loading="loading" @handleCurrentChange="handleCurrentChange" @handleSizeChange="handleSizeChange" @handleSelectionChange="handleSelectionChange" />
    <!-- 添加或修改流程_当前节点对话框 -->
    <el-dialog :title="title" :visible.sync="open" width="800px" append-to-body :close-on-click-modal="false">
      <dialogform v-if="open" ref="dialogform" @resSuccess="resSuccess" />
      <div slot="footer" class="dialog-footer">
        <el-button type="primary" @click="submitForm">确 定</el-button>
        <el-button @click="open = false">取 消</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import { listCurrentnode, delCurrentnode, exportCurrentnode } from "@/api/flow/currentnode";
import dialogform from './index-form'
import xTable from "@/components/table/xTable"

export default {
  name: "CurrentnodeIndex",
  components: {
    dialogform,xTable
  },
  data() {
    return {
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
        flowOid: null,
        currentOid: null,
        nodeOrder: null,
        nodeKey: null,
        nodeName: null,
        configType: null,
        configId: null,
        configName: null,
        billOid: null,
        auitEmpOid: null,
        auitEmpName: null,
        backCol1: null,
        backCol2: null,
        backCol3: null,
        sort: null,
        epsId: null,
      },
      // 表单参数
      fetchList: {
        rightTool: false,
        list: [],
        isMultiple: true,
        typeIndex: true,
        tableHeader: [
          { label: '流程OID', name: 'flowOid', show: true },
          { label: '当前节点OID(流程节点OID)', name: 'currentOid', show: true },
          { label: '节点顺序', name: 'nodeOrder', show: true },
          { label: '节点KEY', name: 'nodeKey', show: true },
          { label: '节点名称', name: 'nodeName', show: true },
          { label: '当前流程类型(字典：1人员2角色3其他)', name: 'configType', show: true },
          { label: '节点配置id', name: 'configId', show: true },
          { label: '节点配置名称', name: 'configName', show: true },
          { label: '单据OID', name: 'billOid', show: true },
          { label: '处理人ID', name: 'auitEmpOid', show: true },
          { label: '处理人名称', name: 'auitEmpName', show: true },
          { label: '备用字段1', name: 'backCol1', show: true },
          { label: '备用字段2', name: 'backCol2', show: true },
          { label: '备用字段3', name: 'backCol3', show: true },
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
              label: '修改',
              type: 'text',
              icon: 'el-icon-edit',
              size: 'mini',
              filter: (row) => {
                return true
              },
              hasPermi: ['flow:currentnode:edit'],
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
              hasPermi: ['flow:currentnode:remove'],
              method: (index, row) => {
                this.handleDelete(row)
              }
            }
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
    this.getList();
  },
  methods: {
    /** 查询流程_当前节点列表 */
    getList() {
      this.loading = true;
      let query = { ...this.queryParams }
      query.pageNum = this.fetchList.listQuery.page
      query.pageSize = this.fetchList.listQuery.pageSize
      listCurrentnode(query).then(response => {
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
      this.title = "添加流程_当前节点";
      this.$nextTick(() => {
        this.$refs.dialogform.init('add', '')
      })
    },
    /** 修改按钮操作 */
    handleUpdate(row) {
      this.open = true;
      this.title = "修改流程_当前节点"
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
        return delCurrentnode(ids);
      }).then(() => {
        this.getList();
        this.msgSuccess("删除成功");
      })
    },
    /** 导出按钮操作 */
    handleExport() {
      const queryParams = this.queryParams;
      this.$confirm('是否确认导出所有流程_当前节点数据项?', "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning"
      }).then(function () {
        return exportCurrentnode(queryParams);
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
    }
  }
};
</script>
