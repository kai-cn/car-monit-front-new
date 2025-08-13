<template>
  <div id="app">
    <router-view />
  </div>
</template>

<script>
import { setRem } from "@/utils/rem.js";
export default {
  name: "App",
  mounted() {
    window.onresize = () => {
      setRem();
    };
  },
};
</script>
<style lang="scss">
/* 设置滚动条样式 */
/* 设置scrollbar-thumb之前要设置scrollbar的width和height */
::-webkit-scrollbar-track {
  border-radius: 5px;
  background-color: #f2f3f8;
}
::-webkit-scrollbar-thumb {
  border-radius: 5px;
  // background-image: -webkit-linear-gradient(0deg, #3ca5f6 0, #a86af9 100%);
  -webkit-transition: all 0.2s;
  transition: all 0.2s;
}
::-webkit-scrollbar-corner {
  background-color: #f2f3f8;
}
::-webkit-scrollbar {
  width: 8px;
  height: 8px;
  border-radius: 5px;
}
</style>
