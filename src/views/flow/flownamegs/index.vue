<template>
  <div class="app-container">
    <el-form @submit.native.prevent :model="queryParams" ref="queryForm" :inline="true" label-width="auto" class="app-form">
      <RowLayout>
        <ColLayout isDefaultSearchLayout>
          <el-form-item label="流程KEY" prop="flowKey">
            <el-input v-model="queryParams.flowKey" placeholder="请输入流程KEY" clearable size="small" @keyup.enter.native="getList" />
          </el-form-item>
        </ColLayout>

        <ColLayout isDefaultSearchLayout>
          <el-form-item label="流程名称" prop="flowTitle">
            <el-input v-model="queryParams.flowTitle" placeholder="请输入流程名称" clearable size="small" @keyup.enter.native="getList" />
          </el-form-item>
        </ColLayout>

        <!-- <ColLayout isDefaultSearchLayout>
          <el-form-item label="单位名称" prop="tenantName">
            <el-input v-model="queryParams.tenantName" placeholder="请输入单位名称" clearable size="small" @keyup.enter.native="getList" />
          </el-form-item>
        </ColLayout> -->

        <ColLayout isDefaultSearchLayout noFlexJustifyCenter>
          <div class="search flex-items-center">
            <el-button size="mini" type="primary" @click="getList">查询</el-button>
            <el-button size="mini" @click="resetQuery">重置</el-button>
          </div>
        </ColLayout>
      </RowLayout>
    </el-form>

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
    <el-dialog :title="nodeindexTitle" :visible.sync="nodeindexShow" width="1200px" append-to-body :close-on-click-modal="false">
      <nodeindex v-if="nodeindexShow" ref="nodeindexRef" @nodeindexClick="getList"></nodeindex>
      <div slot="footer" class="dialog-footer">
        <!--  <el-button type="primary" @click="submitForm">确 定</el-button> -->
        <el-button @click="nodeindexShow = false">取 消</el-button>
      </div>
    </el-dialog>

  </div>
</template>

<script>
import { listFlownameQuery, exportFlowname } from '@/api/flow/flowname'

import dialogform from './index-form'
import nodeindex from '@/views/flow/flowtemplate/index'
import xTable from '@/components/table/xTable'

import RowLayout from '@/layout/components/Cell/Row.vue'
import ColLayout from '@/layout/components/Cell/Col.vue'

export default {
  name: 'FlownameIndex',
  components: {
    dialogform, nodeindex, xTable, RowLayout, ColLayout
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
      title: '',
      // 是否显示弹出层
      open: false,
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        flowKey: null,
        flowTitle: null,
        flowContext: null,
        tenantName: null
      },
      // 表单参数
      fetchList: {
        tableType: 'search',
        rightTool: false,
        list: [],
        isMultiple: true,
        typeIndex: true,
        tableHeader: [
          { label: '流程KEY', name: 'flowKey', show: true },
          { label: '流程名称', name: 'flowTitle', show: true },
          { label: '内容', name: 'flowContext', show: true },
          /*  { label: '单位名称', name: 'tenantName', show: true } */
        ],
        listQuery: {
          page: 1,
          pageSize: 10
        },
        total: 0,
        operates: {
          show: true,
          fixed: 'right',
          width: '290px',
          list: [

            {
              label: '设置节点',
              type: 'text',
              icon: 'el-icon-setting',
              size: 'mini',
              method: (index, row) => {
                this.handleSzjd(row)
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
    this.getList()
  },
  methods: {
    /** 查询流程名称列表 */
    getList() {
      this.loading = true
      let query = { ...this.queryParams }
      query.pageNum = this.fetchList.listQuery.page
      query.pageSize = this.fetchList.listQuery.pageSize
      listFlownameQuery(query).then(response => {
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

    /** 导出按钮操作 */
    handleExport() {
      const queryParams = this.queryParams
      this.$confirm('是否确认导出所有流程名称数据项?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(function () {
        return exportFlowname(queryParams)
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
    },
    // 设置节点
    handleSzjd(row) {
      this.nodeindexShow = true
      this.nodeindexTitle = '设置节点'
      this.$nextTick(() => {
        this.$refs.nodeindexRef.init(row.id)
      })
    }
  }
}
</script>
