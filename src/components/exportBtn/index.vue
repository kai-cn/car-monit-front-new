<template>
  <div>
    <el-button type="warning" icon="el-icon-download" size="mini" @click="open">导出</el-button>
    <el-dialog
      title="导出设置"
      :visible.sync="dialogVisible"
      width="30%"
      :before-close="handleClose"
      append-to-body
    >
      <div>
        <el-form :model="queryParams" ref="queryForm" :inline="true" label-width="auto" class="app-form">
          <ColLayout :span="24">
            <el-form-item label="导入页数" prop="vehicleplate">
              <el-input-number class="searchWidthFixed" v-model="queryParams.pageNum" placeholder="请输入导出页数" clearable size="small" :precision="0" :step="1" :min="1"/>
            </el-form-item>
          </ColLayout>
          <ColLayout :span="24">
            <el-form-item label="导入条数" prop="vehicleplate">
              <el-input-number class="searchWidthFixed" v-model="queryParams.pageSize" placeholder="请输入导出条数" clearable size="small" :precision="0" :step="1" :min="10" :max="10000"/>
            </el-form-item>
          </ColLayout>
        </el-form>
      </div>
      <span slot="footer" class="dialog-footer">
        <el-button @click="dialogVisible = false">取 消</el-button>
        <el-button type="primary" @click="exportFn()"
          >确 定</el-button
        >
      </span>
    </el-dialog>
  </div>
</template>
<script>
import { doExport } from '@/utils/ruoyi.js'

export default {
  props: {
    exportUrl:{
      type: String,
      require: true
    },
    pageParams: {
      type: Object,
      default: () => {}
    },
    fileName: {
      type: String,
      require: true
    }
  },
  data() {
    return {
      dialogVisible: false,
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
    exportFn() {
      if(!this.queryParams.pageNum) {
        this.$message.warning('请输入导出页数')
        if(this.queryParams.pageNum)
        return
      }
      if(!this.queryParams.pageSize) {
        this.$message.warning('请输入导出条数')
        return
      }
      const query = {
        ...this.pageParams,
        ...this.queryParams
      }
      doExport(this.exportUrl, query, this.fileName)
      setTimeout(()=> {
       this.dialogVisible = false
      }, 800)
    },
  },
};
</script>
<style scoped lang="scss"></style>
