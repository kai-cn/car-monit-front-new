<template>
  <div>
    <el-dialog :title="title" :visible.sync="open" width="40%" append-to-body>
      <el-form @submit.native.prevent :model="queryParams" ref="queryForm" :inline="true" label-width="88px">
        <el-form-item label="用户名称" prop="queryNickName">
          <el-input v-model="queryParams.queryNickName" placeholder="请输入用户名称" clearable size="small" @keyup.enter.native.prevent="getList" />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" icon="el-icon-search" size="mini" @click="getList">搜索</el-button>
          <el-button icon="el-icon-refresh" size="mini" @click="resetQuery">重置</el-button>
        </el-form-item>
      </el-form>

      <xTable v-bind="fetchList" v-loading="loading" @handleCurrentChange="handleCurrentChange" @handleSizeChange="handleSizeChange" @handleSelectionChange="handleSelectionChange" />
    </el-dialog>
  </div>
</template>

<script>
import { listUserByDept } from '@/api/system/user'
import xTable from "@/components/table/xTable"

export default {
  name: 'SelectDeptUser',
  components: {
    xTable
  },
  data() {
    return {
      datFromDisabled: false, // 表单是否编辑
      // 遮罩层
      loading: true,
      // 选中数组
      ids: [],
      // 非单个禁用
      single: true,
      // 非多个禁用
      multiple: false,
      // 弹出层标题
      title: '',
      // 是否显示弹出层
      open: false,
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        queryNickName: null
      },
      // 表单参数
      fetchList: {
        rightTool: false,
        list: [],
        isMultiple: true,
        typeIndex: true,
        tableHeader: [
          { label: '用户名称', name: 'nickName', show: true },
          { label: '部门名称', name: 'deptName', show: true },
        ],
        listQuery: {
          page: 1,
          pageSize: 10
        },
        total: 0,
        operates: {
          show: true,
          fixed: 'right',
          width: '220px',
          list: [
            {
              label: '选择',
              type: 'text',
              icon: 'el-icon-zoom-in',
              size: 'mini',
              filter: (row) => {
                return true
              },
              method: (index, row) => {
                this.select(row)
              }
            }
          ]
        },
        title: {
          show: false,
          list: []
        }
      }
    }
  },
  created() {

  },
  methods: {
    init() {
      // 展示
      this.open = true

      this.getList()
    },
    getList() {
      this.loading = true
      let query = { ...this.queryParams }
      query.pageNum = this.fetchList.listQuery.page
      query.pageSize = this.fetchList.listQuery.pageSize

      // 排除自己
      query.excludeSelf = true
      listUserByDept(query).then(response => {
        this.fetchList.list = response.rows
        this.fetchList.total = response.total
        this.loading = false
      })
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
      this.resetForm('queryForm')
      this.fetchList.listQuery.page = 1
      this.getList()
    },
    // 多选框选中数据
    handleSelectionChange(selection) {
      this.ids = selection.map(item => item.id)
      this.single = selection.length !== 1
      this.multiple = !selection.length
    },
    // 表单提交
    submitForm() {
      this.$refs.dialogform.submitForm()
    },
    // 选择
    select(row) {
      this.$emit('handleSelect', row)
      this.open = false
    },
    // 接口请求成功回调
    resSuccess() {
      this.open = false
      // this.fetchList.listQuery.page = 1
      this.getList()
    }
  }
}
</script>

<style>
</style>
