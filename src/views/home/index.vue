<template>
  <div class="home-parent-box" v-if="isGq">
    <div class="home flex-box">
      <div class="home-card-box-left">
        <div class="home-top-left-box">
          <template1 />
        </div>
        <div class="home-bottom-left-box">
          <template3 />
        </div>
      </div>
      <div class="home-card-box-right">
        <div class="home-top-right-box">
          <template2 />
        </div>
        <div class="home-bottom-right-box">
          <template4 />
        </div>
      </div>
    </div>
    <Updatenotify
      @show="isShowUpDataNotify"
      ref="updateNotifyRef"
      :show="UpdatenotifyShow"
      @close="UpdatenotifyShow = false"
    />
  </div>
</template>

<script>
import Updatenotify from "./update-Notify.vue";
import template1 from "./template1.vue";
import template2 from "./template2.vue";
import template3 from "./template3.vue";
import template4 from "./template4.vue";
export default {
  name: "index",
  components: {
    template1,
    template2,
    template3,
    template4,
    Updatenotify,
  },
  data() {
    return {
      UpdatenotifyShow: false,
    };
  },
  computed: {
    isGq() {
      if (this.$store.state.user.overdue !== undefined) {
        return !this.$store.state.user.overdue;
      }
      return true;
    },
    deliveryTimeAbnormal() {
      if (this.$store.state.user.deliveryTimeAbnormal) {
        return this.$store.state.user.deliveryTimeAbnormal;
      }
      return {};
    },
  },
  mounted() {
    let _this = this;
    this.$nextTick(function () {
      _this.$refs.updateNotifyRef.init();
      // this.isShowUpDataNotify()
      // XXX项目，XXX清单预计到货时间XXX号，到货时间已过半请尽快立项
    });
    if (this.deliveryTimeAbnormal.noticeId) {
      this.openMessage(this.deliveryTimeAbnormal);
    }
    this.$store.dispatch("setDelivery", {});
  },
  methods: {
    /**
     * 判断是否有更新要提示
     */
    isShowUpDataNotify(isShow) {
      if (isShow) {
        this.UpdatenotifyShow = true;
      }
    },
    openMessage(data) {
      // data.noticeId
      this.$alert(
        `<div style="color:#3F71E4;">${data.content}</div>`,
        data.title,
        {
          dangerouslyUseHTMLString: true,
          confirmButtonText: "查看更多",
          callback: (action) => {
            if (action == "confirm") {
              this.$router.push({
                path: "/cggl/system/noticequery", //招标公告
                query: { noticeId: data.noticeId },
              });
            }
          },
        }
      );
    },
    toLink(id) {
      console.log(id);
    },
    clickMsg() {
      console.log("dianji");
    },
  },
};
</script>

<style lang="scss" scoped>
.home-parent-box {
  width: 100%;
  height: 100%;
}
.home {
  padding: 10px;
  height: 100%;

  .home-card-box {
    &-left {
      width: calc(100% - 460px - 10px);
      margin-right: 10px;
      height: 100%;
      .home-top-left-box {
        height: calc(100% - 330px - 14px);
        background: #fff;
        margin-bottom: 14px;
      }
      .home-bottom-left-box {
        height: 330px;
        background: #fff;
      }
    }
    &-right {
      width: 460px;
      height: 100%;
      .home-top-right-box {
        height: 360px;
        background: #fff;
      }
      .home-bottom-right-box {
        height: calc(100% - 360px - 10px);
        margin-top: 10px;
        background: #fff;
      }
    }
  }
}
</style>
