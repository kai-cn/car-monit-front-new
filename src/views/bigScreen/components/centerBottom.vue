<template>
  <div class="container">
    <div class="container_title">
      <boxTitle title="重点关注车辆预警" />
      <div class="container_title_gengduo">更多>></div>
    </div>
    <div class="goods-type">
      <div class="list-header">
          <div>车牌号</div>
          <div>车型</div>
          <div>逃费类型</div>
          <div>逃费金额</div>
          <div>入口站</div>
          <div>入口时间</div>
          <div>最新经过门架</div>
          <div>经过时间</div>
          <div>预计下一位置</div>
          <div>预计经过时间</div>
          <div>操作</div>
        </div>
        <div class="enterprise-list">
          <div class="list-item" v-for="(item, index) in enterpriseList" :key="item.id">
            <div :class="indexClass(index)"><span v-if="index >= 3">{{ item.rank }}</span></div>
            <div>{{ item.carrierCompany }}</div>
            <div>{{ item.num }}</div>
          </div>
        </div>
    </div>
  </div>
</template>

<script>
import boxTitle from './boxTitle.vue';
import { carWarning } from '@/api/bigscreen/index.js'
export default {
  name: 'rightTop',
  components: { boxTitle },
  props: {},
  data () {
    return {
      chart: null,
      enterpriseList:[]
    }
  },
  computed: {},
  mounted () {
    carWarning().then(res=>{
      if(res.code==200){
        console.log(res.data,'carWarning')
      }
    })
  },
  beforeDestroy () {
   
  },
  methods: {
    

  }
}
</script>

<style scoped lang="scss">
.container {
  width: 100%;
  // height: 310px;
  height: 100%;
}
.container_title{
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-right: 20px;
  box-sizing: border-box;
}
.container_title_gengduo{
  width: 60px;
  font-size: 14px;
  color: #fff;
}
.goods-type {
  width: 100%;
  height: calc(100% - 39px);
}
.list-header {
  width: 100%;
  height: 36px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: #073654;
  font-family: Microsoft YaHei;
  font-weight: 400;
  font-size: 14px;
  padding: 0 10px;
  color: #21B9D6;
  line-height: 40px;
}

.list-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-family: Microsoft YaHei;
  font-weight: 400;
  font-size: 14px;
  color: #FFFFFF;
  padding: 0 10px;
  gap: 10px;
  width: 100%;
  height: 36px;
  background: rgba(26, 154, 236, 0.2);

  // 偶数列换个颜色
  &:nth-child(even) {
    background: rgba(26, 154, 236, 0.4);
  }
}
</style>