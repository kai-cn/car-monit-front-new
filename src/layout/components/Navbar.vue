<template>
  <div class="navbar flex-items-center">
    <Logo style=" margin-left: 20px;" />
    <Top-nav v-if="topNav" />
    <RightMenu style="position:absolute;right:0;top:0;height:100%;" />
  </div>
</template>

<script>
import TopNav from '@/components/TopNav'
import RightMenu from './RightMenu'
import Logo from './Sidebar/Logo.vue'

export default {
  components: {
    Logo,
    RightMenu,
    TopNav
  },
  computed: {
    topNav: {
      get() {
        return this.$store.state.settings.topNav
      }
    }
  },
  methods: {
  }
}
</script>

