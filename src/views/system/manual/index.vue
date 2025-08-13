<template>
  <div class="app-container">
    <el-form @submit.native.prevent :model="queryParams" ref="queryForm" :inline="true" label-width="88px" class="app-form">
      <RowLayout>

        <ColLayout isDefaultSearchLayout>
          <el-form-item label="标题" >
            <el-input v-model="queryParams.title"  placeholder="请输入标题" clearable size="small"
                      @keyup.enter.native="getList"
            />
          </el-form-item>
        </ColLayout>

        <ColLayout isDefaultSearchLayout noFlexJustifyCenter>
          <div class="search flex-items-center">
            <el-button size="mini" type="primary" @click="getList">查询</el-button>
            <el-button size="mini" @click="resetQuery">重置</el-button>
          </div>
        </ColLayout>

      </RowLayout>
    </el-form>


    <xTable v-bind="fetchList" v-loading="loading" @handleCurrentChange="handleCurrentChange"
            @handleSizeChange="handleSizeChange" @handleSelectionChange="handleSelectionChange"
    />
    <!-- 添加或修改操作手册对话框 -->
    <el-dialog :title="title" :visible.sync="open" width="800px" append-to-body :close-on-click-modal="false">
      <dialogform v-if="open" ref="dialogform" @resSuccess="resSuccess"/>
      <div slot="footer" class="dialog-footer">
        <el-button type="primary" @click="submitForm" v-if="!datFromDisabled">确 定</el-button>
        <el-button @click="open = false">取 消</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import { listManual, delManual, exportManual } from '@/api/system/manual'
import dialogform from './index-form'
import xTable from '@/components/table/xTable'

import RowLayout from '@/layout/components/Cell/Row.vue'
import ColLayout from '@/layout/components/Cell/Col.vue'

export default {
  name: 'ManualIndex',
  components: {
    dialogform, xTable, RowLayout, ColLayout
  },
  data() {
    return {
      datFromDisabled: false, // 表单是否编辑
      // 遮罩层
      loading: true,
      // 选中数组
      ids: [],
      // 非单个禁用
      single: false,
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
        title: null,
        fileId: null,
        sort: null,
        epsId: null,
        delFlag: null,
        createBy: null,
        createTime: null,
        updateBy: null,
        updateTime: null,
        tenantId: null
      },
      // 表单参数
      fetchList: {
        tableType: 'search',
        rightTool: false,
        list: [],
        isMultiple: true,
        typeIndex: true,
        tableHeader: [
          { label: '标题', name: 'title', show: true }
          // { label: '附件ID', name: 'fileId', show: true },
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
              label: '查看',
              type: 'text',
              icon: 'el-icon-view',
              size: 'mini',
              filter: (row) => {
                return true
              },
              hasPermi: ['system:manual:query'],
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
              hasPermi: ['system:manual:edit'],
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
              hasPermi: ['system:manual:remove'],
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
              show:true,
              label: "新增",
              icon: "el-icon-plus",
              size: "mini",
              method: () => {
                this.handleAdd();
              },
              hasPermi: ['system:manual:add'],
            },
            {
              show:true,
              label: "批量删除",
              icon: "el-icon-delete",
              size: "mini",
              method: () => {
                this.handleDelete();
              },
              hasPermi: ['system:manual:remove'],
            }
          ]
        }
      }
    }
  },
  created() {
    this.getList()
  },
  methods: {
    /** 查询操作手册列表 */
    getList() {
      this.loading = true
      let query = { ...this.queryParams }
      query.pageNum = this.fetchList.listQuery.page
      query.pageSize = this.fetchList.listQuery.pageSize
      listManual(query).then(response => {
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
    /** 新增按钮操作 */
    handleAdd() {
      this.open = true
      this.datFromDisabled = false
      this.title = '添加操作手册'
      this.$nextTick(() => {
        this.$refs.dialogform.init('add', '')
      })
    },
    /** 修改按钮操作 */
    handleUpdate(row) {
      this.open = true
      this.datFromDisabled = false
      this.title = '修改操作手册'
      const id = row.id || this.ids
      this.$nextTick(() => {
        this.$refs.dialogform.init('edit', id)
      })
    },
    /** 查看按钮操作 */
    handleView(row) {
      this.open = true
      this.datFromDisabled = true
      this.title = '查看操作手册'
      const id = row.id || this.ids
      this.$nextTick(() => {
        this.$refs.dialogform.init('view', id)
      })
    },
    /** 删除按钮操作 */
    handleDelete(row) {
      const ids = row.id || this.ids
      this.$confirm('是否确认删除该数据吗?', '警告', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(function() {
        return delManual(ids)
      }).then(() => {
        this.getList()
        this.msgSuccess('删除成功')
      })
    },
    /** 导出按钮操作 */
    handleExport() {
      const queryParams = this.queryParams
      this.$confirm('是否确认导出所有操作手册数据项?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(function() {
        return exportManual(queryParams)
      }).then(response => {
        this.download(response.msg)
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
}
</script>
