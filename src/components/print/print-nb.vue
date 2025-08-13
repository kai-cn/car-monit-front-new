<template>
  <div v-show="printbtnshow">
    <el-button v-if="printTtext !== ''" v-text="printTtext" :icon="printIcon" v-print="printObj"> </el-button>
    <i class="print-icon" v-else :class="printIcon" v-print="printObj"> 打印/保存</i>
  </div>
</template>

<script>
import print from 'vue-print-nb'
export default {
  directives: {
    print
  },
  props: {
    printTtext: {
      type: String,
      default: ''
    },
    printIcon: {
      type: String,
      default: 'el-icon-printer'
    },
    id: {
      type: String,
      default: ''
    }
  },
  created() {
    // window.addEventListener('afterprint', (event) => this.afterprint(event));
    this.printObj.id = '#' + this.id
  },
  data() {
    return {
      printbtnshow: true,
      printObj: {
        id: '',
        beforeOpenCallback(vue) {
          vue.clickprint()
        },
        openCallback(vue) {
          // console.log('执行了打印')

        },
        closeCallback(vue) {
          // console.log('关闭了打印工具')
          vue.afterprint()
        }
      }
    }
  },
  methods: {
    /**
   * 关闭了打印对话款触发
   */
    afterprint() {
      this.$emit('printchange', false)
      this.printbtnshow = true
    },
    /**
     * 点击了打印后 会先触发自定义事件 
     * 有些地方有滚动条 需要在这个方法里面设置样式
     * 接着再 使用默认的 打印方法
     */
    clickprint() {
      this.printbtnshow = false
      this.$emit('printchange', true)
    }

  }

}
</script>

<style scoped>
.print-icon {
  font-size: 20px;
  color: #3379fb;
  cursor: pointer;
}
</style>
<style lang="scss">
.parentScrollHiddenClass {
  overflow: hidden !important;
}
.childrenScrollBox {
  padding-right: 17px;
  overflow-y: scroll;
  overflow-x: hidden;
  height: 100%;
  width: calc(100% + 17px);
}
@media print {
  html,
  body {
    display: block !important;
    /*上右下左 页面边距*/
    // margin: 0 0.5cm 1cm;
  }
  #print-box {
    padding: 20px;
      box-sizing: border-box;
    .el-icon-printer {
      display: none;
    }
    .left-content {
      width: 95%;
      
    }
    .el-col-24{
        padding-left: 0 !important;
        padding-right: 0 !important;
      }
    .me {
      width: 100%;
      padding: 0 15px;
      color: #3379fb;
      font-size: 14px;
      height: 40px;
      display: flex;
      justify-content: space-between;
      border-bottom: 2px solid #f0f3f8;
      align-items: center;
      background: #fff;
      .title {
        height: 42px;
        line-height: 42px;
        border-bottom: 2px solid #3379fb;
        font-weight: 600;
      }
    }
  }
}

@page {
  size: A3;
  margin: 0;
}

@media print {
  .print-hide {
    display: none;
  }
  .print-content {
    .el-form-item {
      margin-bottom: 0 !important;
    }
  }
  .el-dialog__header {
    display: none !important;
  }
  .el-dialog__body {
    height: 100vh !important;
  }
}
</style>