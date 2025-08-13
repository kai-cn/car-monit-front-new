<template>
  <!-- 人员选择 弹窗 checkbox -->
  <el-dialog
    title="人员选择"
    :visible.sync="show"
    width="1000px"
    append-to-body
    :before-close="beforeClose"
    @opened="open"
  >
    <el-row :gutter="20">
      <!--部门数据-->
      <el-col :span="4" :xs="24">
        <div class="head-container">
          <el-input
            v-model="deptName"
            placeholder="请输入部门名称"
            clearable
            size="small"
            prefix-icon="el-icon-search"
            style="margin-bottom: 20px"
          />
        </div>
        <div class="head-container">
          <el-tree
            :data="deptOptions"
            :props="defaultProps"
            :expand-on-click-node="false"
            :filter-node-method="filterNode"
            ref="tree"
            default-expand-all
            @node-click="handleNodeClick"
          />
        </div>
      </el-col>
      <!--用户数据-->
      <el-col :span="20" :xs="24">
        <el-form
          @submit.native.prevent
          :model="queryParams"
          ref="queryForm"
          :inline="true"
          label-width="78px"
        >
          <el-form-item label="用户名称" prop="userName">
            <el-input
              v-model="queryParams.userName"
              placeholder="请输入用户名称"
              clearable
              size="small"
              style="width: 180px"
              @keyup.enter.native="handleQuery"
            />
          </el-form-item>
          <el-form-item label="手机号码" prop="phonenumber">
            <el-input
              v-model="queryParams.phonenumber"
              placeholder="请输入手机号码"
              clearable
              size="small"
              style="width: 180px"
              @keyup.enter.native="handleQuery"
            />
          </el-form-item>

          <el-form-item>
            <el-button
              type="primary"
              icon="el-icon-search"
              size="mini"
              @click="handleQuery"
              >搜索</el-button
            >
            <el-button icon="el-icon-refresh" size="mini" @click="resetQuery"
              >重置</el-button
            >
          </el-form-item>
        </el-form>
        <xTable
          ref="pesonnelTable"
          v-bind="fetchList"
          v-loading="loading"
          @handleCurrentChange="handleCurrentChange"
          @handleSizeChange="handleSizeChange"
          @handleSelectionChange="handleSelectionChange"
        />
      </el-col>
    </el-row>
    <div slot="footer" class="dialog-footer">
      <el-button type="primary" @click="submitForm">确 定</el-button>
      <el-button @click="beforeClose">取 消</el-button>
    </div>
  </el-dialog>
</template>

<script>
import { listUserUtil } from "@/api/system/user";
import { treeselectNew } from "@/api/system/dept";
import Treeselect from "@riophae/vue-treeselect";
import "@riophae/vue-treeselect/dist/vue-treeselect.css";
import xTable from "@/components/table/xTable"
import {
  getConfigKey
} from "@/api/system/config";
export default {
  name: "pesonnelCheckbox",
  components: { Treeselect, xTable },
  props: {
    show: {
      type: Boolean,
      default: false
    },
    userList: {
      type: Array,
      default: []
    },
    hasDisabled: {
      type: Boolean,
      default: false
    },
  },
  data() {
    return {
      // 遮罩层
      loading: true,
      // 选中对象
      selection: [],
      // 弹出层标题
      title: "",
      // 部门树选项
      deptOptions: undefined,
      // 部门名称
      deptName: undefined,
      // 默认密码
      initPassword: undefined,
      // 日期范围
      dateRange: [],
      // 状态数据字典
      statusOptions: [],
      // 性别状态字典
      sexOptions: [],
      // 岗位选项
      postOptions: [],
      // 角色选项
      roleOptions: [],
      defaultProps: {
        children: "children",
        label: "label"
      },
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        userName: undefined,
        phonenumber: undefined,
        status: undefined,
        deptId: undefined,
        flag: 'myDept'
      },
      fetchList: {
        rightTool: false,
        list: [],
        isMultiple: true,
        radio: 'userId',
        typeIndex: true,
        tableHeader: [
          {
            label: '部门名称', name: 'dept.deptName', show: true, formatter: (row) => {
              return row.dept.deptName
            }
          },
          { label: '用户编号', name: 'userId', show: false },
          { label: '用户名称', name: 'userName', show: true },
          { label: '用户昵称', name: 'nickName', show: true },
          { label: '手机号码', name: 'phonenumber', show: true },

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
  watch: {
    // 根据名称筛选部门树
    deptName(val) {
      this.$refs.tree.filter(val);
    },
    userList(val) {
      console.log("cal------", val)
      if (val.length > 0) {
        this.selection = val;
      }
    },
  },
  created() {

  },
  methods: {
    open() {
      this.getList();
      this.getTreeselect();
      this.getDicts("sys_normal_disable").then(response => {
        this.statusOptions = response.data;
      });
      this.getDicts("sys_user_sex").then(response => {
        this.sexOptions = response.data;
      });
      getConfigKey("sys.user.initPassword").then(response => {
        this.initPassword = response.msg;
      });
    },
    /** 查询用户列表 */
    getList() {
      this.loading = true;
      this.queryParams.pageNum = this.fetchList.listQuery.page;
      this.queryParams.pageSize = this.fetchList.listQuery.pageSize;
      listUserUtil(this.addDateRange(this.queryParams, this.dateRange)).then(response => {
        this.fetchList.list = this.hasDisabled? this.setDisabled(response.rows) : response.rows;
        // 加载完成数据后进行回填
        setTimeout(() => {
          this.setRowSelection(this.userList, this.fetchList.list)
        }, 300);
        this.fetchList.total = response.total;
        this.loading = false;
      }
      );
    },
    /** 查询部门下拉树结构 */
    getTreeselect() {
      treeselectNew({ flag: this.queryParams.flag }).then(response => {
        this.deptOptions = response.data;
      });
    },
    /* 新增禁用选项 hyt */
    setDisabled(data){
      let arr = [];
      if(data&&data.length){
        arr = data.map(v => {
          let obj = this.userList.find(t => t.userId == v.userId);
          if(obj&&obj.disabled){
            v.disabled = true;
          }
          return v
        })
      }
      // console.log(arr);
      return arr
    },
    /* 增加回填功能 */
    setRowSelection(data, list){
      list.forEach((r,i) => {
        if (data.findIndex((v) => v.userId == r.userId) >= 0&&this.$refs.pesonnelTable) {
          let tableData = this.$refs.pesonnelTable.$refs.xTable.data;
          if(tableData[i]){
            this.$refs.pesonnelTable.$refs.xTable.toggleRowSelection(tableData[i], true);
          }
         }
      })
    },
    // 筛选节点
    filterNode(value, data) {
      if (!value) return true;
      return data.label.indexOf(value) !== -1;
    },
    // 节点单击事件
    handleNodeClick(data) {
      this.queryParams.deptId = data.id;
      this.getList();
    },
    /** 搜索按钮操作 */
    handleQuery() {
      this.queryParams.page = 1;
      this.getList();
    },
    /** 重置按钮操作 */
    resetQuery() {
      this.dateRange = [];
      this.resetForm("queryForm");
      this.handleQuery();
    },
    // 多选框选中数据
    handleSelectionChange(selection) {
      this.selection = selection
    },
    // 每页数
    handleSizeChange(val) {
      this.fetchList.listQuery.pageSize = val;
      this.fetchList.listQuery.page = 1;
      this.getList()
    },
    // 当前页
    handleCurrentChange(val) {
      this.fetchList.listQuery.page = val;
      this.getList()
    },
    /** 提交按钮 */
    submitForm() {
      if (this.selection.length > 0) {
        this.$emit('getSelectionData', this.selection)
      } else {
        this.msgWarning('请至少选择一条')
      }
    },
    beforeClose() {
      this.$emit('beforClose')
    }
  }
};
</script>
