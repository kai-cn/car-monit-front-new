<template>
  <div class="bigScreenHeader">
    <div class="center-title">
      吉安东管理中心重点车辆监测平台
    </div>
    <div class="bigScreenGrid_time">
      <el-date-picker
         
         size="small"
          type="date"
          v-model="applyTime1"
          value-format="yyyy-MM-dd"
          placeholder="开始年月日"
          popper-class="select-popper"
          >
      </el-date-picker>
      <span style="color: #fff;margin-right: 10px;">-</span>
      <el-date-picker
           size="small"
          type="date"
          v-model="applyTime2"
          value-format="yyyy-MM-dd"
          placeholder="结束年月日"
          popper-class="select-popper"
          >
      </el-date-picker>
      <el-button type="primary" size="mini" @click="searchTime">查询</el-button>
    </div>
    <div class="right-box items-center" style="margin-bottom: 30px;">
      <div class="bigScreenHeader_fanhui" @click="goBack()">
        <img class="bigScreenHeader_fanhui_img" src="@/assets/images/bigScreen/fhlogo.png" alt="" srcset="">
        <span>回到系统</span>
      </div>
      <!-- <el-dropdown class="avatar-container right-menu-item hover-effec select-popper"  trigger="click">
        <div class="items-center pr-10 pointer dropdown_boxs">
          <i class="el-icon-user-solid fS-18 cFFF"></i>
          <div class="ml-10 mr-5 cFFF">{{ nickName }}</div>
          <i class="el-icon-arrow-down cFFF " />
        </div>
        <el-dropdown-menu slot="dropdown" >
          <el-dropdown-item> <span @click="goBack()">返回首页</span> </el-dropdown-item>
          <el-dropdown-item> <span @click="fullFn()">{{ fullScreen ? '退出全屏' : '进入全屏' }}</span> </el-dropdown-item>
        </el-dropdown-menu>
      </el-dropdown> -->
    </div>
  </div>
</template>
<script>
import { mapGetters } from 'vuex'
export default {
  props: {
    fullScreen: {
      type: Boolean,
      default: false
    }
  },
  data () {
    return {
      applyTime1:'',
      applyTime2:'',
    }
  },
  computed: {
    ...mapGetters(['nickName'])
  },
  methods:{
    fullFn() {
      this.$emit('fullFn')
    },
    searchTime(){
      let obj = {
        applyTime1:this.applyTime1,
        applyTime2:this.applyTime2
      }
      this.$emit('getTime',obj)
    },
    goBack() {
      this.$router.push('/')
    },
  }
}
</script>
<style lang="scss">

.select-popper {
    .el-month-table td.disabled .cell {
        background-color: #083856;
        color: #666
    }

    .el-month-table td .cell {
        color: #fff;
    }

    &.el-picker-panel {
        background-color: #083856;
        color: #fff;
        border-color: #1a8ea9;
    }

    &.el-popper .popper__arrow::after {
        border-bottom-color: #1a8ea9;
    }

    &.el-cascader__dropdown {
        border-color: #1a8ea9;
    }

    .el-cascader-node:not(.is-disabled):focus,
    .el-cascader-node:not(.is-disabled):hover {
        background: #1a8ea9
    }

    .el-cascader-node__label {
        color: #fff;
    }

    .el-date-picker__header {
        span {
            color: #fff;
        }

        button {
            color: #fff;
        }
    }

    .el-date-table th {
        color: #fff;
    }

    .el-date-table td.next-month,
    .el-date-table td.prev-month {
        color: #999;
    }

    &.el-select-dropdown {
        border-color: #1a8ea9;
    }

    .el-scrollbar__wrap {
        background-color: #083856;
        color: #fff;
        border-color: #1a8ea9;
    }

    .el-select-dropdown__item {
        color: #fff;

        &.selected {}

        &.hover {
            background-color: #235f85;
        }
    }

    .el-cascader-node {
        &:hover {
            background-color: #235f85;
        }
    }
}

</style>
<style>
    .bigScreenGrid_time .el-input__inner{
        width: 100px;
        height: 24px;
        line-height: 24px;
        padding: 0 5px;
        background-color: rgba(33,185,214,0.2);
        color: #fff;
        font-size: 12px;

    }
    .bigScreenGrid_time .el-button--mini{
      padding: 6px 15px;
    }
    .bigScreenGrid_time .el-input__inner{
        padding-left: 32px;
    }
    .bigScreenGrid_time .el-scrollbar .el-select-dropdown__list{
        background-color:  rgba(33,185,214,0.2);
    }
    .bigScreenGrid_time .el-select .el-input .el-select__caret{
        display: flex;
        justify-content: center;
        align-items: center;
    }
    .bigScreenGrid_time .el-date-editor.el-input{
        width: 120px;
        color: #fff;
    }
    .bigScreenGrid_time .el-input__icon{
        line-height: 24px;
    }
    
</style>
<style scoped lang="scss">
.bigScreenGrid_time{
  position: absolute;
  left: 36px;
  bottom: 30px;
  height: 30px;
  width: 286px;
  z-index: 999;
  display: flex;
  flex-direction: row;
  align-items: center;
}

.bigScreenHeader_fanhui{
  width: 110px;
  height: 30px;
  background: url("~@/assets/images/bigScreen/fanhui.png") no-repeat center center/cover;
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  font-family: Microsoft YaHei;
  font-weight: 400;
  font-size: 12px;
  color: #FFFFFF;
  cursor: pointer;
}
.bigScreenHeader_fanhui_img{
  width: 14px;
  height: 14px;
  margin-right: 5px;
}
.bigScreenHeader {
  height: 72px;
  background: url("~@/assets/images/bigScreenBox/hender_bj.png") no-repeat center center/cover;
  box-sizing: border-box;
  position: relative;
}
.dropdown_boxs{
  display: flex;
  justify-content: space-between;
  align-items: center;
  color: #fff;
  width: 80px;
}
.center-title {
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  font-family: "YouSheBiaoTiHei";
  font-weight: 400;
  font-size: 26px;
  color: #FFFFFF;
  text-shadow: 0px 2px 0px rgba(51, 51, 51, 0.2);
  background: linear-gradient(0deg, #FFFFFF 0%, #B7D3E9 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}
.right-box{
  position: absolute;
  right: 5px;
  top: 10px;
  z-index: 66;
  color: #fff;
}
</style>
