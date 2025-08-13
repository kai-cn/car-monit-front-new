<template>
  <div class="app-container">
    <el-row :gutter="10" class="mb8">
      <el-col :span="1.5">
        <el-button type="primary" plain icon="el-icon-plus" size="mini" @click="handleAdd">新增</el-button>
      </el-col>
    </el-row>

    <xTable v-bind="fetchList" v-loading="loading" @handleCurrentChange="handleCurrentChange" @handleSizeChange="handleSizeChange" @handleSelectionChange="handleSelectionChange" />
    <!-- 添加或修改流程节点对话框 -->
    <el-dialog :title="title" :visible.sync="open" width="900px" append-to-body :close-on-click-modal="false">
      <dialogform v-if="open" ref="dialogform" @resSuccess="resSuccess" />
      <div slot="footer" class="dialog-footer">
        <el-button type="primary" @click="submitForm">确 定</el-button>
        <el-button @click="open = false">取 消</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import { listFlowtemplate, delFlowtemplate, exportFlowtemplate } from "@/api/flow/flowtemplate";
import dialogform from './index-form'
import xTable from "@/components/table/xTable"

export default {
  name: "FlowtemplateIndex",
  components: {
    dialogform, xTable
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
        pageSize: 20,
        flowOid: null,
      },
      // 表单参数
      fetchList: {
        rightTool: false,
        list: [],
        isMultiple: true,
        typeIndex: true,
        tableHeader: [
          { label: '节点顺序', name: 'nodeOrder', show: true, width: 100 },
          { label: '节点KEY', name: 'nodeKey', show: true },
          { label: '节点名称', name: 'nodeName', show: true },
          { label: '驳回到第几步', name: 'returnNum', show: true, width: 120 },
          {
            label: '流程类型', name: 'configType', show: true, width: 100, formatter: (row) => {
              if (row.configType === '1') {
                return "人员";
              } else if (row.configType === '2') {
                return "角色";
              } else {
                return "";
              }

            }
          },
          { label: '节点配置名称', name: 'configName', show: true, width: 110 }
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
              hasPermi: ['flow:flowtemplate:edit'],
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
              hasPermi: ['flow:flowtemplate:remove'],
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

  },
  methods: {
    init(flowOid) {
      this.queryParams.flowOid = flowOid
      this.getList();
    },
    /** 查询流程节点列表 */
    getList() {
      this.loading = true;
      let query = { ...this.queryParams }
      query.pageNum = this.fetchList.listQuery.page
      query.pageSize = this.fetchList.listQuery.pageSize
      listFlowtemplate(query).then(response => {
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
      this.title = "添加流程节点";
      this.$nextTick(() => {
        this.$refs.dialogform.init('add', '', this.queryParams.flowOid)
      })
    },
    /** 修改按钮操作 */
    handleUpdate(row) {
      this.open = true;
      this.title = "修改流程节点"
      const id = row.id || this.ids
      this.$nextTick(() => {
        this.$refs.dialogform.init('edit', id, this.queryParams.flowOid)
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
        return delFlowtemplate(ids);
      }).then(() => {
        this.getList();
        this.msgSuccess("删除成功");
      })
    },
    /** 导出按钮操作 */
    handleExport() {
      const queryParams = this.queryParams;
      this.$confirm('是否确认导出所有流程节点数据项?', "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning"
      }).then(function () {
        return exportFlowtemplate(queryParams);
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
