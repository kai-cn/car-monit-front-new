<template>
  <div class="template3">
    <header>
      <div class="headerbox" style="width: 85px">
        <nav>数据统计</nav>
      </div>
     
    </header>

    <main>
      <div class="row-box flex-box">
        <templateLeft />
        <templateRight />
      </div>
    </main>
  </div>
</template>

<script>
import templateLeft from './template3Child/template3-left.vue'
import templateRight from './template3Child/template3-right.vue'
export default {
  components: {
    templateLeft,templateRight
  },
  created() {
    // this.init();
  },
  mounted() { },
  data() {
    return {
     
    };
  },
  methods: {
    init() {
     

    }
  },
};
</script>

<style lang='scss' scoped>
.template3 {
  height: 100%;
  header {
    padding: 0 15px 0 16px;
    background: #fff;
    height: 60px;
    border-bottom: 1px solid #e5e5e5;
    position: relative;
    .headerbox {
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-size: 14px;
      height: 100%;
      border-bottom: 3px solid #3379fb;
      position: absolute;
      width: 100%;
      bottom: 0;
      left: 22px;

      nav {
        padding-left: 5px;
        padding-right: 2px;
        white-space: nowrap;
        color: #3f71e4;
        font-weight: bold;
        font-size: 20px;
      }
    }
    .right-more {
      position: absolute;
      right: 26px;
      top: 0;
      height: 100%;
      color: #6b696c;
      font-size: 12px;
      font-weight: 400;
      display: flex;
      white-space: nowrap;
      cursor: pointer;
      align-items: center;
      i {
        width: 12px;
        height: 12px;
        font-size: 12px;
        margin-left: 6px;
      }
    }
  }
  main {
    height: calc(100% - 60px);
    overflow: hidden;

    .row-box {
      height: 100%;
      padding: 0 0 0 17px;
      overflow: hidden;
      display: flex;
    }
  }
}
</style>
