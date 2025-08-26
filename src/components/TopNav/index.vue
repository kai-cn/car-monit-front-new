<template>
  <div class="top-menu">
    <!-- <hamburger :is-active="sidebar.opened" class="top-menu-hamburger-container" @toggleClick="toggleSideBar" /> -->
    <el-menu :default-active="activeMenu" mode="horizontal" @select="handleSelect">
      <template v-for="(item, index) in topMenus">
        <el-menu-item :style="{'--theme': theme}" :index="item.path" :key="index" v-if="index < visibleNumber">
          <svg-icon :icon-class="item.meta.icon" />
          <span class="menu-item-text">{{ item.meta.title }}</span>
        </el-menu-item>
      </template>

      <!-- 顶部菜单超出数量折叠 -->
      <el-submenu index="more" v-if="topMenus.length > visibleNumber">
        <template slot="title">
          <span class="menu-item-text">更多菜单</span>
        </template>
        <template v-for="(item, index) in topMenus">
          <el-menu-item :index="item.path" :key="index" v-if="index >= visibleNumber">
            <svg-icon :icon-class="item.meta.icon" />
            {{ item.meta.title }}
          </el-menu-item>
        </template>
      </el-submenu>
    </el-menu>
  </div>
</template>

<script>
import { mapGetters, mapState } from "vuex";
import Hamburger from '@/components/Hamburger'
import { constantRoutes } from "@/router";

export default {
  components: {
    Hamburger
  },
  data() {
    return {
      // 顶部栏初始数
      visibleNumber: 5,
      // 是否为首次加载
      isFrist: false,
      // 当前激活菜单的 index
      currentIndex: undefined
    };
  },
  computed: {
    ...mapGetters(["sidebar"]),
    theme() {
      return this.$store.state.settings.theme;
    },
    // 顶部显示菜单
    topMenus() {
      if (this.routers.length > 0) {
        console.log(this.routers,'导航数据routers')
        let a = this.routers.map((menu) => {
          if (!menu.hidden) {
            // 兼容顶部栏一级菜单内部跳转
            if (menu.path === "/") {
              return menu.children[0]
            }
            return menu
          }
        });
        
        return a
      }
      return []

    },
    // 所有的路由信息
    routers() {
      return this.$store.state.permission.topbarRouters
    },
    // 设置子路由
    childrenMenus() {
      var childrenMenus = [];
      this.routers.map((router) => {
        for (var item in router.children) {
          if (router.children[item].parentPath === undefined) {
            if (router.path === "/") {
              router.children[item].path = "/redirect/" + router.children[item].path;
            } else {
              if (!this.ishttp(router.children[item].path)) {
                router.children[item].path = router.path + "/" + router.children[item].path;
              }
            }
            router.children[item].parentPath = router.path;
          }
          childrenMenus.push(router.children[item]);
        }
      });
      return constantRoutes.concat(childrenMenus);
    },
    // 默认激活的菜单
    activeMenu() {
      if (this.routers.length > 0) {
        const path = this.$route.path;
        let activePath = this.routers[0].path;
        if (path.lastIndexOf("/") > 0) {
          const tmpPath = path.substring(1, path.length);
          activePath = "/" + tmpPath.substring(0, tmpPath.indexOf("/"));
        } else if ("/index" == path || "" == path) {
          if (!this.isFrist) {
            this.isFrist = true;
          } else {
            activePath = "index";
          }
        }
        var routes = this.activeRoutes(activePath);
        if (routes.length === 0) {
          activePath = this.currentIndex || this.routers[0].path
          this.activeRoutes(activePath);
        }
        return activePath;
      }
      return ''

    },
  },
  beforeMount() {
    window.addEventListener('resize', this.setVisibleNumber)
  },
  beforeDestroy() {
    window.removeEventListener('resize', this.setVisibleNumber)
  },
  mounted() {
    this.setVisibleNumber();
  },
  methods: {
    // 根据宽度计算设置显示栏数
    setVisibleNumber() {
      const width = document.body.getBoundingClientRect().width / 3;
      this.visibleNumber = parseInt(width / 85);
    },
    // 菜单选择事件
    handleSelect(key, keyPath) {
      console.log(key, keyPath)
      this.currentIndex = key;
      if (this.ishttp(key)) {
        // http(s):// 路径新窗口打开
        window.open(key, "_blank");
      } else if (key.indexOf("/redirect") !== -1) {
        // /redirect 路径内部打开
        this.$router.push({ path: key.replace("/redirect", "") });
      } else if (key === "//shop") {
        //   如果是商城 需要打开新弹窗

        window.open(window.location.origin + '/shop');
      } else {
        // 显示左侧联动菜单
        this.activeRoutes(key);
      }
    },
    // 当前激活的路由
    activeRoutes(key) {
      var routes = [];
      if (this.childrenMenus && this.childrenMenus.length > 0) {
        this.childrenMenus.map((item) => {
          if (key == item.parentPath || (key == "index" && "" == item.path)) {
            routes.push(item);
          }
        });
      }
      if (routes.length > 0) {
        this.$store.commit("SET_SIDEBAR_ROUTERS", routes);
      }
      return routes;
    },
    ishttp(url) {
      return url.indexOf('http://') !== -1 || url.indexOf('https://') !== -1
    },
    toggleSideBar() {
      this.$store.dispatch('app/toggleSideBar')
    },
  },
};
</script>

<style lang="scss">
@import '~@/assets/styles/variables.scss';
.top-menu-hamburger-container {
  cursor: pointer;
}
.top-menu {
  position: absolute;
  //   15px : logo背景的左边距
  // 100 右边距
  left: calc(15px + 100px + #{$logoBgWidth});
  top: 0;
  display: flex;
  align-items: center;

  .el-menu--horizontal {
    background-color: transparent;
    & > .el-menu-item {
      height: $topMenuHeight;
      color: #fff;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      .menu-item-text {
        display: inline-block;
        line-height: 1;
        padding-top: 10px;
      }
      .svg-icon {
        line-height: 1;
        display: inline-block;
        color: #fff;
      }
      &:not(.is-disabled):hover {
        color: #fff;
        background-color: rgba(255, 255, 255, 0.2);
      }
      &.is-active {
        background-color: rgba(255, 255, 255, 0.2);
       
        color: #fff;
        // text-shadow: 0 0 5px #fff,
        //        0 0 10px #fff;
              
      }
    }
    & > .el-submenu {
      &.is-active {
        background-color: rgba(255, 255, 255, 0.2);
      }
      .el-submenu__title {
        height: $topMenuHeight !important;
        position: relative;
        color: #fff;
        width: 100px;
        display: flex;
        flex-direction: column-reverse;
        justify-content: center;
        align-items: center;
        .menu-item-text {
          display: inline-block;
          line-height: 1;
          padding-top: 10px;
        }
        i {
          font-size: 14px;
          line-height: normal;
          color: #fff;
        }
        &:hover {
          background-color: #337dfc;
          // background-color: rgba(255, 255, 255, 0.2);
        }

        .el-submenu__icon-arrow {
          position: static;
          margin-left: 0;
          margin-top: 0;
        }
      }
    }
  }
}
</style>
