<template>
  <div>

    <el-tabs v-model="activeName">
      <el-tab-pane label="重点车俩" name="1"></el-tab-pane>
      <el-tab-pane label="待关注车俩" name="2"></el-tab-pane>
    </el-tabs>

    <carTab1 v-if="activeName=='1'" />
    <carTab2 v-if="activeName=='2'" />

  </div>
</template>

<script>
import carTab1 from '@/views/manager/carinfo/index.vue'
import carTab2 from '@/views/manager/carinfo/indexgzcl.vue'


export default {
  name: 'carInfoIndexMain',
  components: {
    carTab1, carTab2
  },
  data() {
    return {
      activeName: '1'
    }
  },
  computed: {

  },
  created() {

  },
  methods: {

  },
}
</script>

<style lang="scss" scoped>
.homeIndex4 {
  ::v-deep .com_tabs {
    .el-tabs__header {
      margin-bottom: 0 !important;
      .el-tabs__nav-wrap::after {
        height: 0px !important;
      }
    }
  }
}
</style>