<template>
  <div class="sidebar-logo-container" @click="routerToHome">
    <img src="@/assets/images/logo/logo_b.png" style="margin-right:20px;">
    <img src="@/assets/images/logo/logo_zi.png">
    <!-- <span style="font-size:20px;color:#fff;font-weight:700;">吉安东管理中心重点车辆监测平台</span> -->
  </div>
</template>

<script>


export default {
  name: 'SidebarLogo',

  computed: {

  },
  data() {
    return {

    }
  },
  methods: {
    routerToHome() {
      if (!this.$store.state.user.overdue) {
        this.$router.push({ path: '/index' })
      }
    }
  }
}
</script>

<style lang="scss" scoped>
@import '~@/assets/styles/variables.scss';
.sidebar-logo-container {
  display: flex;
  img {
    height: 100%;
  }
  // &::before{
  //   content:"";
  //   // width:48px;
  //   height: 48px;
  //   background: url(~@/assets/images/logo/logo.png) no-repeat;
  //   background-size: contain;
  //   margin: -5px 20px 0 0;
  // }
  // &::after{
  //   content:"";
  //   width: $logoBgWidth;
  //   height: 42px;
  //   background: url(~@/assets/images/logo/header-logo-title-text.png) no-repeat;
  //   background-size: contain;
  // }
}
</style>
