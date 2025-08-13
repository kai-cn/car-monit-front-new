<template>
  <div>
    <el-dialog title="更新日志" custom-class="update-log-dialog" :visible.sync="show" width="80%" append-to-body :before-close="handleClose">
      <el-card shadow="never">
        <div slot="header">
          <h3 class="slot-header">
            <span class="srx-version">{{upgradeInfo.ver}}</span>
            <span class="srx-date">{{upgradeInfo.updateTime}}</span>
          </h3>
        </div>
        <div v-html="upgradeInfo.info" class="update-log-main"></div>
      </el-card>
    </el-dialog>
  </div>
</template>

<script>
import { getUpgradeInfoNewest } from '@/api/system/upgradeInfo.js'
import { isType } from '@/utils/ruoyi.js'
export default {
  components: {

  },
  props: ['show'],
  data() {
    return {
      upgradeInfo: {
        id: null,
        ver: null,
        info: '<ul><li>修复 Input 的 prepend 或 append slot 中 Select 的边框颜色错误，#9089</li></ul>',
        updateTime: null
      },
    }
  },
  mounted() {

  },
  methods: {
    isArray(arr) {
      let isArray = Array.isArray || isType("Array")
      return isArray(arr)
    },
    /**
     * 获取更新日志数据
     */
    init() {
      // getUpgradeInfoNewest().then(response => {
      //   if (response.data){
      //     let rtn = this.upgradeInfo = response.data
      //     if (rtn) {
      //       let isExists = this.getUpgradeInfoIds()
      //       if (!isExists) {
      //         this.$emit('show', !!rtn)
      //       }
      //     }
      //   }
      // }).catch(err => {
   
      // }).finally(() => {
  
      // });
    },
    /**
     * 关闭前的回调：可以给提示之类的
     */
    handleClose() {
      let userId = this.$store.state.user.loginUser.userId
      let info = window.localStorage.getItem('UpgradeInfoIds')
      if (info != null) {
        info = JSON.parse(info)
      } else {
        info = {}
      }

      if (!this.isArray(info['obj'])) {
        info['obj'] = []
      }

      let objList = info['obj'];
      for (let i in  objList){
        let obj = objList[i]
        // 如果查询到有数据
        if (obj["userId"] == userId && obj["id"] == this.upgradeInfo.id){
          this.close()
          return
        }else{
          continue
        }
      }
      info['obj'].push({"userId":userId,"id":this.upgradeInfo.id})
      window.localStorage.setItem('UpgradeInfoIds', JSON.stringify(info))

      this.close()
    },
    getUpgradeInfoIds() {
      let info = window.localStorage.getItem('UpgradeInfoIds')
      if (info != null) {
        info = JSON.parse(info)
        if (this.isArray(info['obj'])) {
          return this.isUpgradeInfoObj(info['obj'])
        }
      }
      return false
    },
    isUpgradeInfoObj(objList){
      let userId = this.$store.state.user.loginUser.userId
      for (let i in  objList){
        let obj = objList[i]
        // 如果查询到有数据
        if (obj["userId"] == userId && obj["id"] == this.upgradeInfo.id){
          return true
        }else{
          continue
        }
      }
      return false
    },

    /**
     * 关闭弹窗的方法
     */
    close() {
      this.$emit('close')
    }
  }
}
</script>

<style lang='scss'>
.update-log-dialog {
  .el-dialog__header {
    .el-dialog__headerbtn {
      font-size: 25px !important;
    }
  }
  .el-card__header {
    padding: 0;
  }
  .slot-header {
    display: flex;
    -webkit-box-pack: justify;
    -ms-flex-pack: justify;
    justify-content: space-between;
    margin: 0;
    padding: 15px 30px;
    font-size: 20px;
    color: #333;
    font-weight: 700;
    .srx-version {
      font-size: 20px;
      margin-left: 0;
      color: #333;
    }
    .srx-date {
      font-style: normal;
      font-size: 16px;
      color: #666;
    }
  }
  .update-log-main {
    li {
      font-size: 16px;
      list-style: none;
      padding-left: 20px;
      padding-bottom: 5px;
      color: #333;
      word-break: break-all;
      list-style: none !important;
      &:before {
        content: '';
        width: 6px;
        height: 6px;
        border-radius: 50%;
        background-color: #333;
        -ms-transform: translateX(-20px);
        transform: translateX(-20px);
        display: inline-block;
        vertical-align: middle;
      }
    }
  }
}
</style>
