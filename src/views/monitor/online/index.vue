<template>
  <div class="app-container">
    <el-form @submit.native.prevent :model="queryParams" ref="queryForm" :inline="true" label-width="75px">
      <el-form-item label="登录地址" prop="ipaddr">
        <el-input v-model="queryParams.ipaddr" placeholder="请输入登录地址" clearable size="small" @keyup.enter.native="handleQuery" />
      </el-form-item>
      <el-form-item label="用户名称" prop="userName">
        <el-input v-model="queryParams.userName" placeholder="请输入用户名称" clearable size="small" @keyup.enter.native="handleQuery" />
      </el-form-item>
      <el-form-item>
        <el-button type="primary" icon="el-icon-search" size="mini" @click="handleQuery">搜索</el-button>
        <el-button icon="el-icon-refresh" size="mini" @click="resetQuery">重置</el-button>
      </el-form-item>

    </el-form>

    <xTable v-bind="fetchList" v-loading="loading" @handleCurrentChange="handleCurrentChange" @handleSizeChange="handleSizeChange" />
  </div>
</template>

<script>
import { list, forceLogout } from "@/api/monitor/online";
import xTable from "@/components/table/xTable"
import { parseTime } from "@/utils/ruoyi";
export default {
  name: "Online",
  components: {
    xTable
  },
  data() {
    return {
      // 遮罩层
      loading: true,
      // 查询参数
      queryParams: {
        ipaddr: undefined,
        userName: undefined
      },
      fetchList: {
        rightTool: false,
        list: [],
        isMultiple: false,
        typeIndex: true,
        tableHeader: [


          { label: '会话编号', name: 'tokenId', show: true, overflowTool: true },
          { label: '登录名称', name: 'userName', show: true, overflowTool: true },
          { label: '部门名称', name: 'deptName', show: true },
          { label: '主机', name: 'ipaddr', show: true, overflowTool: true },
          { label: '登录地点', name: 'loginLocation', show: true, overflowTool: true },
          { label: '浏览器', name: 'browser', show: true },
          { label: '操作系统', name: 'os', show: true },
          {
            label: '登录时间', name: 'loginTime', show: true, width: 180, formatter: (row, col) => {
              return parseTime(row.loginTime)
            }
          },
        ],
        listQuery: {
          page: 1,
          pageSize: 10
        },
        total: 0,
        operates: {
          show: true,
          fixed: "right",
          list: [
            {
              label: '强退',
              type: 'text',
              icon: 'el-icon-delete',
              size: 'mini',
              filter: (row) => {
                return true
              },
              hasPermi: ['monitor:online:forceLogout'],
              method: (index, row) => {
                this.handleForceLogout(row)
              }
            }
          ]
        },
        title: {
          show: true,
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
    /** 查询登录日志列表 */
    getList() {
      this.loading = true;
      let params = Object.assign({}, this.queryParams, this.fetchList.listQuery)
      list(params).then(response => {
        this.fetchList.list = response.rows;
        this.total = response.total;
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
    /** 搜索按钮操作 */
    handleQuery() {
      this.getList();
    },
    /** 重置按钮操作 */
    resetQuery() {
      this.resetForm("queryForm");
      this.handleQuery();
    },
    /** 强退按钮操作 */
    handleForceLogout(row) {
      this.$confirm('是否确认强退名称为"' + row.userName + '"的数据项?', "警告", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning"
      }).then(function () {
        return forceLogout(row.tokenId);
      }).then(() => {
        this.getList();
        this.msgSuccess("强退成功");
      })
    }
  }
};
</script>

