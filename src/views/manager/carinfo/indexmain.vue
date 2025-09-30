<template>
  <div>

    <!-- <el-tabs v-model="activeName">
      <el-tab-pane label="重点车辆" name="1"></el-tab-pane>
      <el-tab-pane label="待关注车辆" name="2"></el-tab-pane>
    </el-tabs> -->
    <div class="carInfoIndexMain">
      <div class="carInfoIndexMain_box">
        <div class="carInfoIndexMain_item" v-for="item in activeList" @click="activeItem(item.id)" :key="item.id" :class="item.id==activeName?'carInfoIndexMain_item_active':''">{{ item.title }}</div>
      </div>

    </div>

    <carTab1 v-if="activeName==1" />
    <carTab2 v-else-if="activeName==2" />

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
      activeName: 1,
      activeList: [
        { id: 1, title: '重点车辆' },
        { id: 2, title: '待关注车辆' },
      ]
    }
  },
  computed: {

  },
  created() {

  },
  methods: {
    activeItem(id) {
      this.activeName = id
    }
  },
}
</script>

<style lang="scss" scoped>
.carInfoIndexMain {
  // height: 40px;
  padding: 20px;
  box-sizing: border-box;
  margin: 0 20px;
  background-color: #fff;
  .carInfoIndexMain_box {
    display: flex;
    height: 40px;
    flex-direction: row;
    align-items: center;
    border-bottom: 1px solid #ddd;
  }
  .carInfoIndexMain_item {
    line-height: 40px;
    font-family: Microsoft YaHei;
    font-weight: 400;
    font-size: 16px;
    color: #333333;
    margin-right: 40px;
    cursor: pointer;
  }
  .carInfoIndexMain_item_active {
    font-weight: bold;
    color: #01a2a8;
    border-bottom: 2px solid #01a2a8;
  }
}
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