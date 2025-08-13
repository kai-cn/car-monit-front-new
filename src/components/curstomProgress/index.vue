<template>
  <div>
    <div class="curstom-progress">
      <div class="progress-bar">
        <div class="progress-bar__outer" :style="{height:heights}">
          <div class="progress-bar__inner" :style="{backgroundColor:colors,width:widths}"></div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  props: {
    heights: {
      type: String,
      default: '8px'
    },
    colors: {
      type: String,
      default: '#2B6A14'
    },
    num: {
      type: [Number, String],
      default: 0
    },
    sum: {
      type: [Number, String],
      default: 100
    }
  },
  computed: {
    widths() {
      if(Number(this.num) == 0 && Number(this.sum) == 0){
        return '0%'
      }
      return (Number(this.num) / Number(this.sum) * 100) + '%'
    }
  },
  created() {

  },
  mounted() {

  },
  data() {
    return {

    }
  },
  methods: {

  },
}
</script>

<style lang='scss'>
.curstom-progress {
  position: relative;
  width: 100%;
  line-height: 1;
  .progress-bar {
    width: 100%;
    .progress-bar__outer {
      border-radius: 100px;
      background-color: #ebeef5;
      overflow: hidden;
      position: relative;
      vertical-align: middle;
      .progress-bar__inner {
        position: absolute;
        width: 1%;
        left: 0;
        top: 0;
        height: 100%;
        border-radius: 100px;
        line-height: 1;
        white-space: nowrap;
        -webkit-transition: width 0.6s ease;
        transition: width 0.6s ease;
      }
    }
  }
}
</style>

