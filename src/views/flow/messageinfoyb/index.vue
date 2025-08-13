<template>
  <div class="app-container">
    <el-form @submit.native.prevent :model="queryParams" ref="queryForm" :inline="true" label-width="auto" class="app-form">
      <RowLayout>
        <ColLayout isDefaultSearchLayout>
          <el-form-item label="申请人" prop="applyName">
            <el-input v-model="queryParams.applyName" placeholder="请输入申请人" clearable size="small" @keyup.enter.native="getList" />
          </el-form-item>
        </ColLayout>
        <ColLayout isDefaultSearchLayout>
          <el-form-item label="业务名称" prop="msgTitle">
            <el-input v-model="queryParams.msgTitle" placeholder="请输入任务名称" clearable size="small" @keyup.enter.native="getList" />
          </el-form-item>
        </ColLayout>
        <ColLayout isDefaultSearchLayout noFlexJustifyCenter>
          <div class="search flex-items-center">
            <el-button type="primary" icon="el-icon-search" size="mini" @click="getList">搜索</el-button>
            <el-button icon="el-icon-refresh" size="mini" @click="resetQuery">重置</el-button>
          </div>
        </ColLayout>
      </RowLayout>
    </el-form>
    <el-row :gutter="10" class="mb8">

    </el-row>

    <xTable v-bind="fetchList" v-loading="loading" @handleCurrentChange="handleCurrentChange" @handleSizeChange="handleSizeChange" @handleSelectionChange="handleSelectionChange" />

    <checkForm v-if="checkVisible" ref="checkView" @closeDialog="checkVisible = false" @checkOver="checkOver"></checkForm>
    <!-- 获取当前流程弹窗并展示 lc-dialog start -->
    <el-dialog v-if="open&&componentKey" :title="title" :visible.sync="open" width="91%" append-to-body :close-on-click-modal="false">
      <component :is="componentKey" ref="dialogform" @resSuccess="resSuccess" @resClose="resClose" />
    </el-dialog>
    <!-- lc-dialog end -->
  </div>
</template>

<script>
import { doExport } from '@/utils/index'
import { listMessageinfoyb } from "@/api/flow/messageinfo";
import checkForm from '@/views/system/check/check-form-yb'
import xTable from "@/components/table/xTable"
import fn from "./fn.js";

import RowLayout from "@/layout/components/Cell/Row.vue";
import ColLayout from "@/layout/components/Cell/Col.vue";

export default {
  name: "MessageinfoIndex",
  components: {
    checkForm, xTable,
    RowLayout,
    ColLayout
  },
  data() {
    return {
      dataListLoading: false,
      checkVisible: false,
      // 遮罩层
      loading: true,
      flowStatusList: [],
      // 选中数组
      ids: [],
      // 非单个禁用
      single: false,
      // 非多个禁用
      multiple: false,
      // 弹出层标题
      title: "",
      componentKey: '',
      // 是否显示弹出层
      open: false,
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        applyName: null,
        msgTitle: null
      },
      // 表单参数
      fetchList: {
        rightTool: false,
        list: [],
        isMultiple: true,
        typeIndex: true,
        tableHeader: [
          { label: '申请人', name: 'applyName', show: true, width: 120 },
          { label: '业务上报时间', name: 'createTime', show: true, width: 200 },
          { label: '业务名称', name: 'msgTitle', show: true, width: 500, overflowTool: true },
          {
            label: '流程状态', name: 'flowStatus', show: true, formatter: (row, col) => {
              return this.getTableDic(this.flowStatusList, row.flowStatus)
            }
          },
          { label: '当前审批', name: 'curEmpNames', show: true, width: 160 },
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
              icon: 'el-icon-edit',
              size: 'mini',
              method: (index, row) => {
                this.process(row)
              }
            },
            /*  {
               label: '导出审核记录',
               type: 'text',
               icon: 'el-icon-edit',
               size: 'mini',
               method: (index, row) => {
                 this.exportSh(row)
               }
             } */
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
    this.getDicts("flow_status").then(response => {
      this.flowStatusList = response.data;
    });
    this.getList();
  },
  methods: {
    /** 查询系统内部消息列表 */
    getList() {
      this.loading = true;
      let query = { ...this.queryParams }
      query.pageNum = this.fetchList.listQuery.page
      query.pageSize = this.fetchList.listQuery.pageSize
      listMessageinfoyb(query).then(response => {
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
    // 接口请求成功回调
    resSuccess() {
      this.open = false
      // this.fetchList.listQuery.page = 1
      this.getList()
    },
    process(row) {
      if (!row.bussType) {
        return false;
      }
      fn(this, row);
    },
    // 审核
    check(row) {
      this.checkVisible = true
      // 设置显示计划生命周期信息
      row.planLifeCycleShow = true
      this.$nextTick(() => {
        this.$refs.checkView.init(row)
        this.$refs.checkView.getLifeCycleList(row.billOid)
      })
    },
    checkOver() {
      this.checkVisible = false
      this.getList()
    },
    exportSh(row) {
      let surl = "/flow/messageinfo/exportShrz";
      let fileName = "审核记录.xlsx";
      let paras = { "id": row.id, "billOid": row.billOid }
      doExport(surl, paras, fileName)
    },
    // 接口请求成功回调
    resClose() {
      this.open = false
    }
  }
};
</script>
