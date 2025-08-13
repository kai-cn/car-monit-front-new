<template>
  <div class="message-info-search">
    <el-form @submit.native.prevent :model="queryParams" ref="queryForm" :inline="true" label-width="auto" class="app-form">
      <RowLayout>
        <ColLayout isDefaultSearchLayout>
          <el-form-item label="申请人" prop="applyName">
            <el-input v-model="queryParams.applyName" placeholder="请输入申请人" clearable size="small" @keyup.enter.native="getList" />
          </el-form-item>
        </ColLayout>
        <ColLayout isDefaultSearchLayout>
          <el-form-item label="业务名称" prop="msgTitle">
            <el-input v-model="queryParams.msgTitle" placeholder="请输入任务名称" clearable size="small" @keyup.enter.native="getList" />
          </el-form-item>
        </ColLayout>
        <ColLayout isDefaultSearchLayout noFlexJustifyCenter>
          <div class="search flex-items-center">
            <el-button type="primary" icon="el-icon-search" size="mini" @click="doQuery">搜索</el-button>
            <el-button icon="el-icon-refresh" size="mini" @click="resetQuery">重置</el-button>
          </div>
        </ColLayout>
      </RowLayout>
    </el-form>
  </div>
</template>

<script>
import RowLayout from "@/layout/components/Cell/Row.vue";
import ColLayout from "@/layout/components/Cell/Col.vue";
export default {
  name: 'message-info-search',
  components: {
    RowLayout,
    ColLayout
  },
  data() {
    return {
       queryParams: {
        pageNum: 1,
        pageSize: 10,
        applyName: null,
        msgTitle: null
      },
    }
  },
  computed: {

  },
  mounted() {

  },
  methods: {
    doQuery(){
      this.$emit('doQuery',{params:this.queryParams})
    },
     /** 重置按钮操作 */
    resetQuery() {
      this.resetForm("queryForm");
      this.$emit('doQuery',{params:this.queryParams,isReset:true})
    },
  },
}
</script>

<style lang="scss" scoped>
  .message-info-search {

  }
</style>
