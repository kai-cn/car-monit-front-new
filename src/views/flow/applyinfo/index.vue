<template>
  <div class="app-container">
    <el-form @submit.native.prevent :model="queryParams" ref="queryForm" :inline="true" label-width="auto" class="app-form">
      <RowLayout>
        <ColLayout isDefaultSearchLayout>
          <el-form-item label="上报业务" prop="msgTitle">
            <el-input v-model="queryParams.msgTitle" placeholder="请输入上报业务" clearable size="small" @keyup.enter.native="getList" />
          </el-form-item>
        </ColLayout>
        <ColLayout isDefaultSearchLayout>
          <el-form-item label="单据状态" prop="flowStatus">
            <el-select v-model="queryParams.flowStatus" placeholder="请选择单据状态" clearable size="small">
              <el-option v-for="(item,index) in flowStatusList" :label="item.dictLabel" :value="item.dictValue" :key="index" />
            </el-select>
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

    <xTable v-bind="fetchList" v-loading="loading" @handleCurrentChange="handleCurrentChange" @handleSizeChange="handleSizeChange" />

    <checkForm v-if="checkVisible" ref="checkView" @closeDialog="checkVisible = false"></checkForm>
  </div>
</template>

<script>
import { listApplyinfo, submitReturn } from "@/api/flow/applyinfo";
import checkForm from '@/views/system/check/check-form-yb'
import xTable from "@/components/table/xTable"
import RowLayout from "@/layout/components/Cell/Row.vue";
import ColLayout from "@/layout/components/Cell/Col.vue";

export default {
  name: "ApplyinfoIndex",
  components: {
    checkForm, xTable, RowLayout, ColLayout
  },
  data() {
    return {
      dataListLoading: false,
      checkVisible: false,
      datFromDisabled: false, // 表单是否编辑
      flowStatusList: [],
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
        msgTitle: null,
        flowStatus: null
      },
      // 表单参数
      fetchList: {
        tableType: 'search',
        rightTool: false,
        list: [],
        isMultiple: false,
        typeIndex: true,
        tableHeader: [
          { label: '业务上报时间', name: 'createTime', show: true, width: 240 },
          {
            label: '单据状态', name: 'flowStatus', show: true, width: 150, formatter: (row, col) => {
              return this.getTableDic(this.flowStatusList, row.flowStatus)
            }
          },
          { label: '当前审批', name: 'auitEmpName', show: true, width: 200 },
          {
            label: '业务名称', name: 'msgTitle', show: true, formatter: (row, col) => {
              let str = '<div style="color:#66b1ff;cursor:pointer;" >' + row.msgTitle + '</div>';
              return str
            },
            method: (row) => {
              this.handleView(row)
            }
          }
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
              hasPermi: ['flow:applyinfo:query'],
              method: (index, row) => {
                this.handleView(row)
              }
            },
            {
              label: '撤销',
              type: 'text',
              icon: 'el-icon-edit',
              size: 'mini',
              filter: (row) => {
                return row.flowStatus == '2'
              },
              method: (index, row) => {
                this.handleSubmitReturn(row)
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
    this.getDicts("flow_status").then(response => {
      this.flowStatusList = response.data;
    });
    this.getList();
  },
  methods: {
    /** 查询我的申请列表 */
    getList() {
      this.loading = true;
      let query = { ...this.queryParams }
      query.pageNum = this.fetchList.listQuery.page
      query.pageSize = this.fetchList.listQuery.pageSize
      listApplyinfo(query).then(response => {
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

    /** 查看按钮操作 */
    handleView(row) {
      this.checkVisible = true
      // 设置显示计划生命周期信息
      row.planLifeCycleShow = true
      this.$nextTick(() => {
        this.$refs.checkView.init(row)
      })
    },
    /** 提交按钮操作 */
    handleSubmitReturn(row) {
      this.$confirm('是否确认撤销该数据吗?', "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "info"
      }).then(function () {
        return submitReturn(row);
      }).then(() => {
        this.getList();
        this.msgSuccess("撤销成功");
      })
    },
  }
};
</script>
