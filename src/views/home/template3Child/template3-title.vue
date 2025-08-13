<template>
  <div class="teamplaate3-title flex-center">
    <nav class="t3-nav">{{title}}</nav>
  </div>
</template>

<script>
export default {
  name: 'teamplaate3-title',
  props: {
    title: {
      type: String,
      default: 'title'
    }
  },
  components: {

  },
  data() {
    return {

    }
  },
  computed: {

  },
  created() {

  },
  methods: {

  },
}
</script>

<style lang="scss" scoped>
  .teamplaate3-title {
    .t3-nav{
      padding:0 0.885417vw;
      font-size: 0.833vw;
      font-weight: bold;
      color: #333333;
    }
    &::before{
      content:"";
      display: block;
      width: 7px;
      height: 12px;
      background: #1162E6;
      -webkit-clip-path: polygon(0 0 , 80% 0 , 100% 50% , 80% 100% , 0 100%);
      clip-path: polygon(0 0 , 80% 0 , 100% 50% , 80% 100% , 0 100%);
      
    }
    &::after{
       content:"";
        display: block;
        width: 7px;
        height: 12px;
        background: #1162E6;
        -webkit-clip-path: polygon(20% 0 , 100% 0 , 100% 100% , 20% 100% , 0 50%);
        clip-path: polygon(20% 0 , 100% 0 , 100% 100% , 20% 100% , 0 50%);
    }

  }
</style>