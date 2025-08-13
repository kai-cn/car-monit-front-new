<template>
  <section class="app-main" :class="isTopMenuClass">
    <transition name="fade-transform" mode="out-in">
      <keep-alive :include="cachedViews">
        <router-view :key="key" />
      </keep-alive>
    </transition>
  </section>
</template>

<script>
export default {
  name: 'AppMain',
  computed: {
    isTopMenuClass: {
      get() {
        return this.$store.state.settings.topNav ? 'top-menu-show' : ''
      }
    },
    cachedViews() {
      return this.$store.state.tagsView.cachedViews
    },
    key() {
      // return this.$route?.name || this.$route.path
      // 这里获取到的key要保证唯一，这可能是导航组路由的识别标识。
      // 用路由名字有可能会导致重复key出现。
      return this.$route.path
    }
  }
}
</script>

<style lang="scss" scoped>
</style>

<style lang="scss">
</style>
