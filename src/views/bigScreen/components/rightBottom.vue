  <template>
    <div class="container">
      <div class="container_title">
        <boxTitle title="重点车辆通行分析(前10)" />
        <div class="container_title_gengduo">更多>></div>
      </div>
      <div class="right-bottom">
        <div class="ship-list">
          <div class="list-item" v-for="(item) in shipData" :key="item.id">
            <div class="first-container">
              <div class="rank-label__box">
                <div class="rank-box">TOP.{{ item.rank }}</div>
                <div class="ship-name">
                  <span class="start-port">{{ item.statPort }}</span>
                  <span class="end-port">->{{ item.endPort }}</span>
                </div>
              </div>
              <div class="ship-count">
                {{ item.count }}次
              </div>
            </div>
            <el-progress :percentage="Number(item.rate.slice(0, -1))" text-inside
              :class="progressClass(item.rank)"></el-progress>
          </div>
        </div>
      </div>
    </div>
  </template>

<script>
import boxTitle from './boxTitle.vue'
import { getHotlineData } from '@/api/bigscreen/index.js'
export default {
  name: 'rightBottom',
  components: { boxTitle },
  props: {},
  data () {
    return {
      shipData: [
      ],

    }
  },
  computed: {

  },
  mounted () {

  },
  methods: {
    initData (params) {
      getHotlineData(params).then(response => {
        let data = response.data
        this.shipData = data
      })
    },
    progressClass (index) {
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
    padding: 12px 0 0 0;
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
  background: linear-gradient(-30deg, rgba(3, 0, 0, 0.34), rgba(255, 255, 255, 0.34));
  border-radius: 2px;
  border: 1px solid #FF5C2A;
  font-style: italic;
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