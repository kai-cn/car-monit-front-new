<template>
  <div style="display:flex;width:100%;height:200px;padding:0 20px;align-items: center;">
    <div v-for="( item , index ) in flowtemplateList" :key="index" style="display:flex;align-items: center;">
      <div :class="item.nodeKey == nodeKey ? 'box current':'box'">
        {{ item.nodeName }}
      </div>
      <div class="line" v-if="index !== flowtemplateList.length - 1 "></div>
    </div>
  </div>
</template>
<script>
export default {
  props: {
    nodeKey: {
      type: String,
      default: ''
    },
    flowtemplateList: {
      type: Array,
      default: []
    },
  },
  data() {
    return {

    }
  }
}
</script>
<style lang="scss" scoped>
.box {
  width: 150px;
  height: 150px;
  border: 1px solid #333;
  border-radius: 20px;
  line-height: 150px;
  text-align: center;
}
.current {
  border: 2px solid red;
  color: red;
}
.line {
  border: 1px solid #333;
  width: 100px;
}
</style>