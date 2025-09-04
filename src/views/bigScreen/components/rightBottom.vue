  <template>
    <div class="container">
      <div class="container_title">
        <boxTitle title="重点车辆通行分析(前10)" />
        <div class="container_title_gengduo" @click="roterInfo">更多>></div>
      </div>
      <div class="right-bottom">
        <div class="ship-list">
          <div class="list-item" v-for="(item,i) in shipData" :key="i">
            <div class="first-container">
              <div class="rank-label__box">
                <div class="rank-box" :class="rankObj[i+1]">TOP.{{ i+1 }}</div>
                <div class="ship-name">
                  <span class="start-port">{{ item.sectionName }}</span>
                  <!-- <span class="end-port">->{{ item.carNum }}</span> -->
                </div>
              </div>
              <div class="ship-count">
                {{ item.carNum }}次
              </div>
            </div>
            <el-progress :percentage="Number(item.rate)" text-inside
              :class="progressClass(item.rank)"></el-progress>
          </div>
        </div>
      </div>
    </div>
  </template>

<script>
import boxTitle from './boxTitle.vue'
import { topTen } from '@/api/bigscreen/index.js'
export default {
  name: 'rightBottom',
  components: { boxTitle },
  props: {},
  data () {
    return {
      shipData: [
      ],
      rankObj:{
        1:'rankItem1',
        2:'rankItem2',
        3:'rankItem3',
        4:'rankItem4',
      }

    }
  },
  computed: {

  },
  mounted () {
    topTen().then(res=>{
      if(res.code==200){
        this.shipData = res.data
      }
    })
  },
  methods: {
    initData (params) {
      getHotlineData(params).then(response => {
        let data = response.data
        this.shipData = data
      })
    },
    roterInfo(){
      this.$router.push('/report')
    },
    progressClass (index) {
      console.log(index,'index')
      if (index > 3) {
        return 'progress-normal'
      } else {
        return 'progress-' + index
      }

    }
  }
}
</script>

<style scoped lang="scss">
.container {
  width: 100%;
  height: 100%;

  .right-bottom {
    width: 100%;
    height: calc(100% - 39px);
    overflow: hidden;
    // padding: 12px 0 0 0;
  }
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
  cursor: pointer;
}
.first-container {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-family: Microsoft YaHei;
  font-weight: 400;
  font-size: 14px;
  color: #FFFFFF;
}

.ship-list {
  height: 100%;
  overflow-y: scroll;
  display: flex;
  flex-direction: column;
  gap: 14px;
  // width: 100%;
  // height: 360px;
  // position:relative;
  //   animation: moveUp 10s linear 1s infinite;
  //   -webkit-animation: moveUp 10s linear 1s infinite;
  //   &:hover{
  //       animation-play-state:paused;
  //       -webkit-animation-play-state:paused;
  //   }
  //   @keyframes moveUp{
  //       0% {top:0;}
  //       10% {top:-36px;}
  //       20% {top:-72px;}
  //       30% {top:-108px;}
  //       40% {top:-144px;}
  //       50% {top:-180px;}
  //       60% {top:-216px;}
  //       70% {top:-252px;}
  //       80% {top:-288px;}
  //       90% {top:-324px;}
  //       100% {top:-360px;}
  //   }
}

.rank-label__box {
  display: flex;
  align-items: center;
  gap: 10px;
}

.rank-box {
  width: 54px;
  height: 22px;
  line-height: 22px;
  text-align: center;
  // background: linear-gradient(-30deg, rgba(3, 0, 0, 0.34), rgba(255, 255, 255, 0.34));
  // border-radius: 2px;
  // border: 1px solid #FF5C2A;
  background: rgba(26, 154, 236, 0.4);
  border-radius: 2px;
  font-style: italic;
}
.rankItem1{
  background: linear-gradient(-30deg, rgba(3,0,0,0.34), rgba(255,255,255,0.34));
  border-radius: 2px;
  border: 1px solid #FF3C3B;
}
.rankItem2{
  background: linear-gradient(-30deg, rgba(3,0,0,0.34), rgba(255,255,255,0.34));
  border-radius: 2px;
  border: 1px solid #FF9915;
}
.rankItem3{
  background: linear-gradient(-30deg, rgba(3,0,0,0.34), rgba(255,255,255,0.34));
  border-radius: 2px;
  border: 1px solid #FFD33F;
}


::v-deep .progress-1 .el-progress-bar__inner {
  background: linear-gradient(90deg, rgba(255, 92, 42, 0.5), rgba(255, 255, 255, 0.5));
}

::v-deep .progress-2 .el-progress-bar__inner {
  background: linear-gradient(90deg, rgba(255, 153, 21, 0.5), rgba(255, 255, 255, 0.5));
}

::v-deep .progress-3 .el-progress-bar__inner {
  background: linear-gradient(90deg, rgba(255, 211, 63, 0.5), rgba(255, 255, 255, 0.5));
}

::v-deep .progress-normal .el-progress-bar__inner {
  background: linear-gradient(90deg, rgba(33, 185, 214, 0.5), rgba(255, 255, 255, 0.5));
}

::v-deep .el-progress-bar__outer {
  background: transparent !important;
}

::v-deep .el-progress-bar__innerText {
  display: none;
}

// 隐藏滚动条
::-webkit-scrollbar {
  display: none;
}
</style>