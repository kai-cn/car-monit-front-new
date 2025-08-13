<template>
  <el-dialog append-to-body title="上行合同" :visible.sync="open" width="1000px" :close-on-click-modal="false">
    <!-- 选择上行合同 -->
    <el-form @submit.native.prevent :model="queryParams" ref="queryForm" :inline="true" label-width="120px">

      <el-form-item label="上行合同编号">
        <el-input v-model="queryParams.contractCode" placeholder="" clearable size="small" @keyup.enter.native="getList" />
      </el-form-item>
      <el-form-item label="上行合同名称">
        <el-input v-model="queryParams.contractName" placeholder="" clearable size="small" @keyup.enter.native="getList" />
      </el-form-item>
      <el-form-item>
        <el-button type="primary" icon="el-icon-search" size="mini" @click="handleQuery">搜索</el-button>
        <el-button icon="el-icon-refresh" size="mini" @click="resetQuery">重置</el-button>
      </el-form-item>
    </el-form>
    <xTable v-bind="fetchList" v-loading="loading" @handleCurrentChange="handleCurrentChange" @handleSizeChange="handleSizeChange" @handleRowClick="handleRowClick" />
    <div slot="footer" class="dialog-footer">
      <el-button type="primary" @click="confirm">确 定</el-button>
      <el-button @click="cancel">取 消</el-button>
    </div>
  </el-dialog>
</template>

<script>
import { getSelectSxContractList } from '@/api/statistics/charts.js'
import xTable from "@/components/table/xTable"

export default {
  name: "Role",
  components:{
    xTable
  },
  data() {
    return {
      // 选中的当前行
      selectionObj: {},
      // 遮罩层
      loading: true,
      // 选中数组
      ids: [],
      // 非单个禁用
      single: true,
      // 非多个禁用
      multiple: true,
      // 是否显示弹出层
      open: false,
      // 查询参数
      queryParams: {
        contractCode: undefined,
        contractName: undefined,
      },
      fetchList: {
        rightTool: false,
        list: [],
        isMultiple: false,
        typeIndex: true,
        tableHeader: [
          { label: '上行合同编号', name: 'contractCode', show: true },
          { label: '上行合同名称', name: 'contractName', show: true }
        ],
        listQuery: {
          page: 1,
          pageSize: 10
        },
        total: 0,
        operates: {
          show: false
        },
        title: {
          show: false
        }
      },
    };
  },
  created() {

    this.open = true

    this.getList();
  },
  methods: {
    /** 查询列表 */
    getList() {

      this.loading = true;
      let query = { ...this.queryParams }
      query.pageNum = this.fetchList.listQuery.page
      query.pageSize = this.fetchList.listQuery.pageSize
      getSelectSxContractList(query).then(response => {
        this.fetchList.list = response.rows;
        this.fetchList.total = response.total;
        this.loading = false;
      }).catch(err => {

      }).finally(() => {
        this.loading = false;
      })
    },
    // 取消按钮
    cancel() {
      this.$emit('cancel')
    },
    confirm() {

      if (this.selectionObj.contractCode) {
        this.$emit('gettopcontractdata', this.selectionObj)
      } else {
        this.msgWarning('请选中一条数据')
      }

    },
    /** 搜索按钮操作 */
    handleQuery() {
      this.queryParams.pageNum = 1;
      this.getList();
    },
    /** 重置按钮操作 */
    resetQuery() {

      this.resetForm("queryForm");
      this.handleQuery();
    },
    // 单选框选中数据
    handleRowClick(obj) {

      this.selectionObj = obj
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

  }
};
</script>