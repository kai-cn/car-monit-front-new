<template>
  <div class="app-container">
    <el-form @submit.native.prevent :model="queryParams" ref="queryForm" :inline="true" label-width="68px">
      <el-form-item label="消息外键" prop="mid">
        <el-input v-model="queryParams.mid" placeholder="请输入消息外键" clearable size="small" @keyup.enter.native="getList" />
      </el-form-item>
      <el-form-item label="处理对象ID" prop="bussId">
        <el-input v-model="queryParams.bussId" placeholder="请输入处理对象ID" clearable size="small" @keyup.enter.native="getList" />
      </el-form-item>
      <el-form-item label="处理对象名称" prop="bussName">
        <el-input v-model="queryParams.bussName" placeholder="请输入处理对象名称" clearable size="small" @keyup.enter.native="getList" />
      </el-form-item>
      <el-form-item label="消息状态" prop="msgStatus">
        <el-select v-model="queryParams.msgStatus" placeholder="请选择消息状态" clearable size="small">
          <el-option label="请选择字典生成" value="" />
        </el-select>
      </el-form-item>
      <el-form-item label="处理时间" prop="hangTime">
        <el-date-picker clearable size="small" v-model="queryParams.hangTime" type="date" value-format="yyyy-MM-dd" placeholder="选择处理时间">
        </el-date-picker>
      </el-form-item>
      <el-form-item label="其他" prop="disposeOther">
        <el-input v-model="queryParams.disposeOther" placeholder="请输入其他" clearable size="small" @keyup.enter.native="getList" />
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
        <el-button type="primary" plain icon="el-icon-plus" size="mini" @click="handleAdd" v-hasPermi="['flow:messagedispose:add']">新增</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button type="danger" plain icon="el-icon-delete" size="mini" :disabled="multiple" @click="handleDelete" v-hasPermi="['flow:messagedispose:remove']">批量删除</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button type="warning" plain icon="el-icon-download" size="mini" @click="handleExport" v-hasPermi="['flow:messagedispose:export']">导出</el-button>
      </el-col>
    </el-row>

    <xTable v-bind="fetchList" v-loading="loading" @handleCurrentChange="handleCurrentChange" @handleSizeChange="handleSizeChange" @handleSelectionChange="handleSelectionChange" />
    <!-- 添加或修改系统消息处理人对话框 -->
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
import { listMessagedispose, delMessagedispose, exportMessagedispose } from "@/api/flow/messagedispose";
import dialogform from './index-form'
import xTable from "@/components/table/xTable"

export default {
  name: "MessagedisposeIndex",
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
        mid: null,
        bussId: null,
        bussName: null,
        msgStatus: null,
        hangTime: null,
        disposeOther: null,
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
          { label: '消息外键', name: 'mid', show: true },
          { label: '处理对象ID', name: 'bussId', show: true },
          { label: '处理对象名称', name: 'bussName', show: true },
          { label: '消息状态（1：已办理，2：未办理）', name: 'msgStatus', show: true },
          { label: '处理时间', name: 'hangTime', show: true },
          { label: '其他', name: 'disposeOther', show: true },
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
              hasPermi: ['flow:messagedispose:edit'],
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
              hasPermi: ['flow:messagedispose:remove'],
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
    /** 查询系统消息处理人列表 */
    getList() {
      this.loading = true;
      let query = { ...this.queryParams }
      query.pageNum = this.fetchList.listQuery.page
      query.pageSize = this.fetchList.listQuery.pageSize
      listMessagedispose(query).then(response => {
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
      this.title = "添加系统消息处理人";
      this.$nextTick(() => {
        this.$refs.dialogform.init('add', '')
      })
    },
    /** 修改按钮操作 */
    handleUpdate(row) {
      this.open = true;
      this.title = "修改系统消息处理人"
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
        return delMessagedispose(ids);
      }).then(() => {
        this.getList();
        this.msgSuccess("删除成功");
      })
    },
    /** 导出按钮操作 */
    handleExport() {
      const queryParams = this.queryParams;
      this.$confirm('是否确认导出所有系统消息处理人数据项?', "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning"
      }).then(function () {
        return exportMessagedispose(queryParams);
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
