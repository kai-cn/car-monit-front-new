<template>
  <el-dialog title="选择服务区" :visible.sync="show" width="800px" append-to-body :before-close="beforeClose">
    <el-form :model="queryParams" label-width="auto" @keyup.enter.native="getList" ref="queryForm">
      <el-row :gutter="20">
        <el-col :span="8">
          <el-form-item label="服务区名称">
            <el-input v-model="queryParams.fwqmc"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-button type="primary" @click="doQuery">查询</el-button>
          <el-button @click="resetDataList">重置</el-button>
        </el-col>
      </el-row>
    </el-form>
    <div>
      <xTable v-bind="fetchList" v-loading="dataListLoading" @handleCurrentChange="handleCurrentChange" @handleSizeChange="handleSizeChange" @handleRefresh="getList"
        @handleSelectionChange="handleSelectionChange" />
    </div>
    <span slot="footer" class="dialog-footer">
      <el-button @click="beforeClose">取消</el-button>
      <el-button type="primary" @click="selectData">保 存</el-button>
    </span>
  </el-dialog>
</template>
<script>
import { listFwqjcxx } from "@/api/base/fwqjcxx";
import xTable from "@/components/table/xTable";
export default {
  props: {
    show: {
      type: Boolean,
      default: false
    },
  },
  data() {
    return {
      queryParams: {
        orderByCol: "", // 要排序的字段
        orderByRule: "", // @params{desc}:降序 or @params{asc}:升序
        fwqmc: "",
      },
      dataListLoading: false,
      fetchList: {
        list: [],
        isMultiple: true,
        typeIndex: true,
        rightTool: false,
        tableHeader: [
          { label: '所属路线名称', name: 'sslxmc', show: true, overflowTool: true },
          { label: '所属路段名称', name: 'ssldmc', show: true, overflowTool: true },
          /*   { label: '服务区编码', name: 'fwqbm', show: true, overflowTool: true }, */
          { label: '服务区名称', name: 'fwqmc', show: true, overflowTool: true },
        ],
        listQuery: {
          page: 1,
          pageSize: 10,
        },
        total: 0,
        operates: {
          show: false,
          width: 220,
          fixed: "right",
          list: [
          ],
        },
        title: {
          show: false,
          list: [
          ],
        },
      },
      select: [],
    };
  },
  components: {
    xTable,
  },
  created() {

    this.getList();
  },
  methods: {
    // 获取数据列表
    getList() {
      this.dataListLoading = true;
      let query = { ...this.queryParams }
      query.pageNum = this.fetchList.listQuery.page
      query.pageSize = this.fetchList.listQuery.pageSize
      listFwqjcxx(query).then(response => {
        this.fetchList.list = response.rows
        this.fetchList.total = response.total
        this.dataListLoading = false;
      });
    },
    /** 每页数 */
    handleSizeChange(val) {
      this.fetchList.listQuery.pageSize = val
      this.doQuery()
    },
    /** 当前页 */
    handleCurrentChange(val) {
      this.fetchList.listQuery.page = val
      this.getList()
    },
    handleSelectionChange(select) {
      this.select = select;
    },
    /** 查询 */
    doQuery() {
      this.fetchList.listQuery.page = 1;
      this.getList();
    },
    // 重置
    resetDataList() {
      for (let key in this.queryParams) {
        this.queryParams[key] = "";
      }
      this.doQuery();
    },
    beforeClose() {
      this.$emit('beforClose')
    },
    selectData() {
      if (this.select.length > 0) {
        this.$emit("getFwqData", this.select);
      } else {
        this.msgWarning('请至少选中一条数据')
      }
    },
  },
};
</script>
