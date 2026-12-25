<template>
  <div>
    <div class="right-menu">
      <div @click="largeScreen" class="welcome_daping" v-hasPermi="['manager:bigScreennew']">进入大屏</div>
      <div class="welcome-text">

        <el-dropdown class="avatar-container right-menu-item hover-effect" trigger="click" :hide-on-click="false">
          <div class="avatar-wrapper">
            <!--  <img :src="avatar" class="user-avatar"> -->
            <img :src="imgName" class="img_name" alt="" srcset="" @error="handleAvatarError">
            <span class="user-name-color">{{ nickName }}</span>
            <i class="el-icon-caret-bottom" />
          </div>
          <el-dropdown-menu slot="dropdown">
            <el-dropdown-item> <span @click="linktomyselfCenter">个人中心</span> </el-dropdown-item>
            <!-- <el-dropdown-item> <span @click="largeScreen">进入大屏</span> </el-dropdown-item> -->
            <el-dropdown-item> <span @click="logout">退出系统</span> </el-dropdown-item>
            <el-dropdown-item> <span @click="handleDowload" v-loading="downloadLoading">操作手册</span>
            </el-dropdown-item>
          </el-dropdown-menu>
        </el-dropdown>
      </div>
      <!-- <div class="msgInfo">
        <el-badge :value="12" class="item">
          <i class="el-icon-message-solid"></i>
        </el-badge>
      </div> -->
      <!-- <div class="flex-items-center">
        <i class="el-icon-switch-button"></i>
        <div @click="logout" class="loginout">退出系统</div>
      </div> -->
    </div>
  </div>
</template>

<script>
import { mapGetters } from 'vuex'
import { handleDownUrl } from "@/utils/ruoyi";

export default {
  computed: {
    ...mapGetters(['nickName', 'avatar']),
    imgName() {
      return this.avatar || require('@/assets/images/profile.jpg')
    }
  },
  created() {

  },
  mounted() {
  },
  data() {
    return {
      defaultAvatar: require('@/assets/images/profile.jpg'),
      avatarFallback: false,
      downloadLoading: false
    }
  },
  methods: {
    handleAvatarError(e) {
      if (this.avatarFallback) {
        return
      }
      this.avatarFallback = true
      if (e && e.target) {
        e.target.src = this.defaultAvatar
      }
    },
    handleDowload() {
      if (this.downloadLoading) {
        this.$message.warning('操作手册正在下载中...')
        return
      }
      this.downloadLoading = true
      handleDownUrl(process.env.VUE_APP_BOOK_URL, '吉安东管理中心重点车辆监测平台操作手册.docx').finally(() => {
        this.downloadLoading = false
      })
    },
    linktomyselfCenter() {
      this.$router.push('/user/profile')
    },
    largeScreen() {
      this.$router.push('/bigScreen')
    },
    async logout() {
      this.$confirm('确定注销并退出系统吗？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        this.$store.dispatch('LogOut').then(() => {
          location.href = '/index';
        })
      })
    }
  },
}
</script>
<style lang='scss'>
@import '~@/assets/styles/variables.scss';

.img_name {
  height: 32px;
  width: 32px;
  border-radius: 50%;
  margin-right: 10px;
}

.welcome_daping {
  margin-right: 20px;
  color: #fff;
  cursor: pointer;
}

.right-menu {
  position: relative;
  height: 31px;
  display: flex;
  align-items: center;
  top: 20px;

  .welcome-text {
    white-space: nowrap;
    padding: 8px 15px;
    font-size: 14px;
    font-weight: 400;
    border-radius: 6px;
    margin-right: 20px;

    .user-name-color {
      margin-right: 10px;
      font-weight: 500;
    }

    .avatar-wrapper {
      display: flex;
      flex-direction: row;
      align-items: center;
      color: #ffffff;
      cursor: pointer;
    }
  }

  .msgInfo {
    width: 23px;
    margin: 0 32px 0 28px;

    i {
      font-size: 20px;
      color: #fff;
      cursor: pointer;
    }
  }

  .el-icon-switch-button {
    font-size: 20px;
    position: absolute;
    color: #fff;
  }

  .right-menu-item[class*='btn-'] {
    margin-right: 10px;
    font-size: 16px;
    cursor: pointer;
    padding: 0 10px;
    color: #fff;

    .el-icon-service,
    .el-icon-s-opportunity {
      font-size: 20px;
      margin-right: 5px;
    }
  }

  .downloadBtn {
    color: #fff;
    margin: 0 20px;
    cursor: pointer;

    i {
      font-size: 20px;
      margin-right: 4px;
    }
  }

  .loginout {
    color: #fff;
    font-size: 16px;
    line-height: 2;
    white-space: nowrap;
    height: 100%;
    // background: url(~@/assets/images/navBar/OFF.png) no-repeat scroll 0
    //   center;
    background-size: 18px 20px;
    cursor: pointer;
    margin-right: 16px;
    padding-left: 20px;
  }
}

.el-icon-caret-bottom {
  color: #fff;
}
</style>
