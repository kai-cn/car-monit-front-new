<template>
  <el-dialog title="选择人员" :close-on-click-modal="false" append-to-body :visible.sync="show" width="1100px" :before-close="closeDialog">
      <el-form :model="dataForm" label-width="auto" @keyup.enter.native="getDataList">
        <el-row :gutter="20">
          <el-col :span="6">
            <el-form-item label="用户名">
              <el-input v-model="dataForm.user_name"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-button type="primary" @click="doQuery">查询</el-button>
            <el-button @click="resetDataList">重置</el-button>
          </el-col>
        </el-row>
      </el-form>
      <div>
        <xTable v-bind="fetchList" v-loading="dataListLoading" @handleCurrentChange="handleCurrentChange" @handleSizeChange="handleSizeChange" @handleRefresh="getDataList"
          @handleRowClick="handleRowClick" />
      </div>
    <span slot="footer" class="dialog-footer">
      <el-button @click="closeDialog">取消</el-button>
      <el-button type="primary" @click="selectUserData">保 存</el-button>
    </span>
  </el-dialog>
</template>
<script>
import { listUser } from "@/api/system/user";
import xTable from "@/components/table/xTable";
export default {
  props: {
    show: {
      type: Boolean,
      default: false
    },
    // selectType: {
    //   type: String,
    //   default: ''
    // }
  },
  data() {
    return {
      dataForm: {
        orderByCol: "", // 要排序的字段
        orderByRule: "", // @params{desc}:降序 or @params{asc}:升序
        id: "",
        // 用户名
        userName: "",
      },
      dataListLoading: false,
      fetchList: {
        list: [],
        radio: 'userId',
        // radioSelection: null,
        isMultiple: false,
        typeIndex: false,
        rightTool: false,
        height: "600px",
        tableHeader: [
          {
            label: "用户名",
            name: "userName",
            show: true,
            minWidth: 100,
            overflowTool: true,
          },
          {
            label: "用户昵称",
            name: "nickName",
            show: true,
            minWidth: 100,
            overflowTool: true,
          },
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
    this.getDict();
    this.getDataList();
  },
  methods: {
    getDict() {
      let dicTypes = "";
      dicTypes += "";
      if (dicTypes) {
        this.RemoteMore(dicTypes).then((res) => {

        });
      }
    },
    // 重置
    resetDataList() {
      for (let key in this.dataForm) {
        this.dataForm[key] = "";
      }
      this.fetchList.listQuery.page = 1;
      this.getDataList();
    },
    // 页面查询
    doQuery() {
      this.fetchList.listQuery.page = 1;
      this.getDataList();
    },
    // 获取数据列表
    getDataList() {
      this.dataListLoading = true;
      listUser(
        Object.assign(
          {
            current: this.fetchList.listQuery.page,
            size: this.fetchList.listQuery.pageSize,
          },
          this.dataForm
        )
      )
      .then((response) => {
        console.log(response)
        this.fetchList.list = response.rows
        this.fetchList.total = response.total
      })
      .finally(() => {
        this.dataListLoading = false;
      })
    },
    // 每页数
    handleSizeChange(val) {
      this.fetchList.listQuery.pageSize = val;
      this.fetchList.listQuery.page = 1;
      this.getDataList();
    },
    // 当前页
    handleCurrentChange(val) {
      this.fetchList.listQuery.page = val;
      this.getDataList();
    },
    handleRowClick(row) {
      this.row = row;
    },
    closeDialog() {
      this.$emit("closeDialog");
    },
    selectUserData() {
      this.$emit("selectUserCallback", this.row);
    },
  },
};
</script>
