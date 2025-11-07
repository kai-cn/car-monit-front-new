<template>
  <div>
    <el-button type="warning" icon="el-icon-download" size="mini" @click="open">导出</el-button>
    <el-dialog
      title="导出设置"
      :visible.sync="dialogVisible"
      width="30%"
      append-to-body
    >
      <div>
        <el-form :model="queryParams" ref="queryForm" :inline="true" label-width="auto" class="app-form">
            <el-form-item label="导入页数" prop="vehicleplate">
              <el-input-number class="searchWidthFixed" v-model="queryParams.pageNum" placeholder="请输入导出页数" clearable size="small" :precision="0" :step="1" :min="1"/>
            </el-form-item>
            <el-form-item label="导入条数" prop="vehicleplate">
              <el-input-number class="searchWidthFixed" v-model="queryParams.pageSize" placeholder="请输入导出条数" clearable size="small" :precision="0" :step="1" :min="10" :max="10000"/>
            </el-form-item>
        </el-form>
      </div>
      <span slot="footer" class="dialog-footer">
        <el-button @click="dialogVisible = false">取 消</el-button>
        <el-button type="primary" @click="sureSubmit" v-loading="loading"
          >确 定</el-button
        >
      </span>
    </el-dialog>
  </div>
</template>
<script>

export default {
  data() {
    return {
      dialogVisible: false,
      loading: false,
      queryParams: {
        pageNum: 1,
        pageSize: 100000,
      }
    };
  },
  methods: {
    open() {
      this.dialogVisible = true
    },
    sureSubmit() {
      if(!this.queryParams.pageNum) {
        this.$message.warning('请输入导出页数')
        if(this.queryParams.pageNum)
        return
      }
      if(!this.queryParams.pageSize) {
        this.$message.warning('请输入导出条数')
        return
      }
      this.loading = true
      this.$emit('sureSubmit', this.queryParams)
    },
    exportSuccess() {
      this.loading = false
      this.dialogVisible
    }
  },
};
</script>
<style scoped lang="scss"></style>
