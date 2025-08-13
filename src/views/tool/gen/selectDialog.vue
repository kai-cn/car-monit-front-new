<template>
  <!-- 弹窗 -->
  <el-dialog append-to-body height="60%" title="选择字段" :visible.sync="dialogVisible">
    <el-form :inline="true">
      <el-form-item label="列名称">
        <el-input v-model="params.columnName"></el-input>
      </el-form-item>
      <el-form-item label="java字段名">
        <el-input v-model="params.javaField"></el-input>
      </el-form-item>
      <el-form-item>
        <el-button @click="doQuery">查询</el-button>
        <el-button @click="resetForm">重置</el-button>
      </el-form-item>
    </el-form>
    <xTable v-bind="fetchList"  v-loading="loading" @handleCurrentChange="handleCurrentChange" @handleSizeChange="handleSizeChange" @handleSelectionChange="handleSelectionChange" />

    <div slot="footer" class="dialog-footer">
      <el-button @click="closeDialog">取 消</el-button>
      <el-button type="primary" @click="submitFiled">确 定</el-button>
    </div>
  </el-dialog>
</template>

<script>
import { genGetColumnList } from "@/api/tool/gen";
import xTable from '@/components/table/xTable'

export default {
  name: "selectDialog",
  components: {
    xTable
  },
  data() {
    return {
      params: {
        // 表id
        tableId: 0,
        // 列名称
        columnName: null,
        // JAVA字段名
        javaField: null,

      },
      dialogVisible: false,
      loading: false,
  
      selections: [],
      // 表单参数
      fetchList: {
        rightTool: false,
        list: [],
        height: "400px",
        isMultiple: true,
        typeIndex: true,
        tableHeader: [
          {
            label: "字段列名",
            name: "columnName",
            show: true,
            overflowTool: true,
          },
          {
            label: "字段描述",
            name: "columnComment",
            show: true,

            overflowTool: true,
          },
          { label: "java属性", name: "javaField", show: true },

        ],
        listQuery: {
          page: 1,
          pageSize: 10,
        },
        total: 0,
        operates: {
          show: false,
        },
        title: {
          show: false
        },
      },
    };
  },
  methods: {
    showDialog(id) {
      this.selections = []
      if (id) {
        this.params.tableId = id;
        this.doQuery();
      }
      this.dialogVisible = true;
    },
    closeDialog() {
      this.dialogVisible = false;
    },
    doQuery() {
      this.fetchList.listQuery.page = 1
      this.getColumList()
    },
    resetForm() {
      this.params.columnName = null
      this.params.javaField = null
      this.doQuery()
    },
    // 获取数据
    getColumList() {
      this.loading = true
      let params = Object.assign({}, this.params, {
        pageNum: this.fetchList.listQuery.page,
        pageSize: this.fetchList.listQuery.pageSize
      })
      genGetColumnList(params).then((res) => {
        // this.fetchList.list = res.rows.filter(item => item.tableId !== this.params.tableId)
        this.fetchList.list = res.rows
        this.fetchList.total = res.total;

      }).finally(() => {
        this.loading = false
      })
    },
    // 每页数
    handleSizeChange(val) {
      this.fetchList.listQuery.pageSize = val;
      this.doQuery();
    },
    // 当前页
    handleCurrentChange(val) {
      this.fetchList.listQuery.page = val;
      this.getColumList();
    },
    // 获取选中数据
    handleSelectionChange(arr) {
      this.selections = arr
    },
    // 确定字段
    submitFiled() {
      this.$emit('confirm', this.selections)
      this.closeDialog()
    },
  },
};
</script>
