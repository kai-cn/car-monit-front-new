import {getAction,delAction,exportAction} from "@/api/manage";

export const ListMixin = {
  data() {
    return {
      datFromDisabled: false, // 表单是否编辑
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
        pageSize: 10
      },
    }
  },
  created () {
    console.log(' -- mixin created -- ');
    this.getList();
    this.initMethod();
  },
  methods: {
    initMethod() {
      console.log(' -- initMethod created -- ');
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
    /** 重置按钮操作 */
    resetQuery() {
      this.queryParams={pageNum: 1, pageSize: 10};
      this.fetchList.listQuery.page = 1;
      this.getList();
    },
    // 多选框选中数据
    handleSelectionChange(selection) {
      this.ids = selection.map(item => item.id);
      this.single = selection.length !== 1;
      this.multiple = !selection.length;
    },
    /** 查询聊天记录列表 */
    getList(record) {
      let that = this;
      that.loading = true;
      if(!!record && !(typeof(record)=='object')){
        record = {};
      }
      let query = Object.assign({...that.queryParams},record);
      query.pageNum = that.fetchList.listQuery.page;
      query.pageSize = that.fetchList.listQuery.pageSize;
      getAction(that.url.list,query).then(response => {
        that.fetchList.list = response.rows;
        that.fetchList.total = response.total;
        that.loading = false;
      });
    },
    /** 新增按钮操作 */
    handleAdd() {
      this.open = true;
      this.datFromDisabled = false;
      this.title = "添加";
      this.$nextTick(() => {
        this.$refs.dialogform.init('add', '')
      })
    },
    /** 修改按钮操作 */
    handleUpdate(row) {
      this.open = true;
      this.datFromDisabled = false;
      this.title = "修改";
      const id = row.id || this.ids;
      this.$nextTick(() => {
        this.$refs.dialogform.init('edit', id)
      })
    },
    /** 查看按钮操作 */
    handleView(row) {
      this.open = true;
      this.datFromDisabled = true;
      this.title = "查看";
      const id = row.id || this.ids;
      this.$nextTick(() => {
        this.$refs.dialogform.init('view', id)
      })
    },
    /** 删除按钮操作 */
    handleDelete(row) {
      let ids = row.id || this.ids;
      if(!typeof(ids)=='string'){
        ids = ids.join(",");
      }
      let that = this;
      that.$confirm('是否确认删除该数据吗?', "警告", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning"
      }).then(function () {
        return delAction(that.url.delete,{ids:ids});
      }).then(() => {
        that.getList();
        that.msgSuccess("删除成功");
      })
    },
    /** 导出按钮操作 */
    handleExport() {
      const queryParams = this.queryParams;
      let that = this;
      that.$confirm('是否确认导出所有聊天记录数据项?', "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning"
      }).then(function () {
        return exportAction(that.url.export,queryParams);
      }).then(response => {
        that.download(response.msg);
      })
    },
    // 表单提交
    submitForm() {
      this.$refs.dialogform.submitForm();
    },
    // 接口请求成功回调
    resSuccess() {
      this.open = false;
      // this.fetchList.listQuery.page = 1;
      this.getList();
    }
  }
};
