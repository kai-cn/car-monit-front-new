<template>
  <div class="box-title">
    <div class="title">{{ title }}</div>
  </div>
</template>

<script>
export default {
  props: {
    title: {
      type: String,
      default: 'title'
    }
  }
}
</script>

<style lang="scss" scoped>
.box-title {
  width: 100%;
  height: 39px;
  background: url("~@/assets/images/bigScreen/screen-title__bg.png") no-repeat;
  background-size: 100% 100%;
  display: flex;
  align-items: center;
  padding-left: 30px;
  position: relative;
  left: -16px;

  .title {
    font-size: 16px;
    color: #fff;
    font-weight: 600;
    background: linear-gradient(90deg, #FFFFFF 0%);
    border-image: linear-gradient(0deg, #FFFFFF) 10 10;
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  }
}
</style>