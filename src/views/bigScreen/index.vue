  <template>
    <div class="bigScreen">
      <div class="screen-lb">
        <Header :fullScreen="fullScreen" @fullFn="fullFn" @getTime="getTime" />
        <div class="bigScreenGrid">
          <div class="a pl-20 pr-10" style="position: relative;">
            
            <div class="left-top">
              <leftTop ref="leftTop"></leftTop>
            </div>
            <div class="left-top">
              <LeftCenter ref="leftCenter" />
            </div>
            <div class="left-top">
              <leftBottom ref="leftBottom"></leftBottom>
            </div>
          </div>
          <div class="b pl-10 pr-10 pb-16">
            <div class="relative map-bg">
              <Map @change="change" @getQueryParams="getQueryParams"></Map>
            </div>
            <div class="center_bottom">
                <centerBottom ref="centerBottom" :queryParams="queryParams"></centerBottom>
            </div>
          </div>
          <div class="c pl-10 pr-20 pb-16">
            <div class="">
              <rightTop ref="rightTop"></rightTop>
            </div>
            <div>
              <rightCenter ref="rightCenter"></rightCenter>
            </div>
            <div class="">
              <rightBottom ref="rightBottom"></rightBottom>
            </div>
          </div>
        </div>
        <div class="bottom"></div>
      </div>

    </div>
  </template>

<script>
import Map from './components/map'
import Header from './components/header'
import leftTop from './components/leftTop.vue'
import LeftCenter from './components/leftCenter.vue'
import leftBottom from './components/leftBottom.vue'
import rightTop from './components/rightTop.vue'
import rightCenter from './components/rightCenter.vue'
import rightBottom from './components/rightBottom.vue'
import centerBottom from './components/centerBottom.vue'
export default {
  components: {
    Map, Header, leftTop, LeftCenter, leftBottom, rightTop, rightCenter, rightBottom,centerBottom
  },
  data () {
    return {
      isZbCard: true,
      fullScreen: false,// 当前是否是全屏
      queryParams:{
        luduanType: '',
        mapValue:'',
        mapItemValue:'',
        escapedType: '',
        carNoQuery: '',
      },
    }
  },
  created () {
    // 进入大屏的时候默认F11全屏
    this.requestFullScreen()
  },
  methods: {
    getQueryParams(row){
      this.queryParams = row
      this.$refs.centerBottom.queryParams.luduanType = row.luduanType
      this.$refs.centerBottom.queryParams.mapValue = row.mapValue
      this.$refs.centerBottom.queryParams.mapItemValue = row.mapItemValue
      this.$refs.centerBottom.queryParams.escapedType = row.escapedType
      this.$refs.centerBottom.queryParams.carNoQuery = row.carNoQuery
      this.$refs.centerBottom.getcarWarning()
      console.log(row,'getQueryParams')
    },
    // 获取查询时间
    getTime(row){
      this.$refs.leftTop.applyTime1 = row.applyTime1
      this.$refs.leftTop.applyTime2 = row.applyTime2
      this.$refs.leftTop.getcarStatistics()
      this.$refs.leftCenter.applyTime1 = row.applyTime1
      this.$refs.leftCenter.applyTime2 = row.applyTime2
      this.$refs.leftCenter.getcarAudit()
      this.$refs.leftBottom.applyTime1 = row.applyTime1
      this.$refs.leftBottom.applyTime2 = row.applyTime2
      this.$refs.leftBottom.getincomeStatistic()

    },
    // 如果当前是全屏就退出全屏，否则进入全屏
    fullFn () {
      if (this.fullScreen) {
        // 退出全屏
        if (document.exitFullscreen) {
          document.exitFullscreen();
        } else if (document.mozCancelFullScreen) {
          document.mozCancelFullScreen();
        } else if (document.webkitCancelFullScreen) {
          document.webkitCancelFullScreen();
        } else if (document.msExitFullscreen) {
          document.msExitFullscreen();
        }
        this.fullScreen = false
      } else {
        this.requestFullScreen()
        this.fullScreen = true
      }
    },
    requestFullScreen () {
      const element = document.documentElement;
      try {
        if (element.requestFullscreen) {
          element.requestFullscreen();
        } else if (element.mozRequestFullScreen) { // Firefox
          element.mozRequestFullScreen();
        } else if (element.webkitRequestFullscreen) { // Chrome, Safari and Opera
          element.webkitRequestFullscreen();
        } else if (element.msRequestFullscreen) { // IE/Edge
          element.msRequestFullscreen();
        }
        this.fullScreen = true
      } catch (error) {
      }
    },
    handleBtnClick (bool) {
      console.log(bool)
      this.isZbCard = bool
    },
    change (v) {
      console.log(v, 'map params change');
      let params = {
        code: v.code,
        startTime: v.startTime,
        endTime: v.endTime
      }
      console.log('change params', params);
      this.$nextTick(() => {
        this.$refs.leftTop.initData(params);
        this.$refs.leftCenter.initData(params);
        this.$refs.leftBottom.initData(params);
        this.$refs.rightTop.initData(params);
        this.$refs.rightCenter.initData(params);
        this.$refs.rightBottom.initData(params);
      })
    },
    handleResize () {

    }
  }
}
</script>
<style lang="scss">
@import '~@/assets/styles/bigScreen.scss';
</style>
<style lang="scss" scoped>
.bigScreen {
  width: 100%;
  height: 100%;
  background: url('~@/assets/images/bigScreen/screen-bg.png') no-repeat;
  background-size: 100% 100%;
}

.screen-lb {
  width: 100%;
  height: 100%;
  background: url('~@/assets/images/bigScreen/screen-lb.png') no-repeat;
  background-size: 100% 100%;
  position: relative;
}

.bigScreenGrid {
  $bgw: 30px;
  display: grid;
  grid-template-columns: 300px 1fr 300px;
  grid-template-rows: 1fr;
  height: calc(100vh - 40px);
  width: 100vw;
  position: relative;
  box-sizing: border-box;
  padding: 0 $bgw;
  top: -39px;

  .a {
    display: grid;
    grid-template-columns: 1fr;
    grid-template-rows: 45% 25% 30%;
    height: 100%;
    overflow: hidden;

    .left-top {
      width: 100%;
    }

    /* 12分之3, 12分之3, 12分之6 */
  }

  .b {
    display: grid;
    grid-template-columns: 1fr;
    grid-template-rows:65% 35%;
    padding-top: 40px;
    padding-left: 20px;
    padding-right: 20px;
    box-sizing: border-box;
  }

  .c {
    display: grid;
    grid-template-columns: 1fr;
    grid-template-rows: 31.63% 36.73% 31.63%;
    height: 100%;
    padding-right: 5px;
    box-sizing: border-box;
    overflow: hidden;
  }

  .box-left-btn-group {
    position: absolute;
    top: 15px;
    left: 0px;
    z-index: 99999;
    width: 111px;
    height: 41px;
    line-height: 41px;
  }

  // &::after,
  // &::before {
  //   content: '';
  //   width: $bgw;
  //   height: 100%;
  //   position: absolute;
  //   top: 0;
  //   background-size: cover;
  // }

  // &::before {
  //   left: 0;
  //   background-image: url("~@/assets/images/bigScreen/left.png");
  // }

  // &::after {
  //   right: 0;
  //   background-image: url("~@/assets/images/bigScreen/right.png");
  // }
}

.bottom {
  width: 100%;
  height: 34.5px;
  background: url('~@/assets/images/bigScreen/screen-bottom.png') no-repeat;
  background-size: 100% 100%;
  position: absolute;
  bottom: 0;
  left: 0;
}
</style>
