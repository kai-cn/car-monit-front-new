<template>
  <div class="changePwd-tmp">
    <resetPwd />
  </div>
</template>

<script>
import resetPwd from './resetPwd.vue';
export default {
  components: {
    resetPwd
  },
  data() {
    return {

    }
  },
  mounted() {
    console.log()
    let pgflag = this.$store.state.user.pjFlag

    if (pgflag === 1) {
      this.msgWarning({
        message: '由于您是首次登录，请先修改密码',
        duration: 0,
        showClose: true
      })
    } else if (pgflag === 3) {
      this.msgWarning({
        message: '由于您密码超过三个月未修改，请先修改密码',
        duration: 0,
        showClose: true
      })

    }
  }

}
</script>

<style scoped lang="scss">
.changePwd-tmp {
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  width: 800px;
  margin: 0 auto;
}
</style>