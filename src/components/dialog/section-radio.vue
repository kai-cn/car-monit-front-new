<template>
  <el-dialog title="选择路段" :visible.sync="show" width="800px" append-to-body :before-close="beforeClose">
    <el-form :model="queryParams" label-width="auto" @keyup.enter.native="getList" ref="queryForm">
      <el-row :gutter="20">
        <el-col :span="8">
          <el-form-item label="路段名称">
            <el-input v-model="queryParams.sectionName"></el-input>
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
        @handleRowClick="handleRowClick" />
    </div>
    <span slot="footer" class="dialog-footer">
      <el-button @click="beforeClose">取消</el-button>
      <el-button type="primary" @click="selectData">保 存</el-button>
    </span>
  </el-dialog>
</template>
<script>

import xTable from "@/components/table/xTable";
import { listSectionAll } from "@/api/base/section";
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
        sectionName: "",
      },
      dataListLoading: false,
      fetchList: {
        list: [],
        radio: 'id',
        isMultiple: false,
        typeIndex: true,
        rightTool: false,
        tableHeader: [
          { label: '路线编码', name: 'roadCode', show: true, overflowTool: true },
          { label: '路线名称', name: 'roadName', show: true, overflowTool: true },
          { label: '路段编码', name: 'sectionCode', show: true, overflowTool: true },
          { label: '路段名称', name: 'sectionName', show: true, overflowTool: true },
          { label: '机构名称', name: 'orgName', show: true, overflowTool: true },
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
      row: null,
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
      listSectionAll(query).then(response => {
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
    handleRowClick(row) {
      this.row = row;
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
      if (this.row && this.row.id) {
        this.$emit("getSectionData", this.row);
      } else {
        this.msgWarning('请选中一条数据')
      }
    },
  },
};
</script>
