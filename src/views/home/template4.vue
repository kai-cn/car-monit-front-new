<template>
  <div class="template4">
    <header>
      <div class="headerbox" style="width: 85px">
        <nav>通知消息</nav>
      </div>
      <div class="right-more" @click="getMore()">
        <div>更多</div>
        <i class="el-icon-d-arrow-right"></i>
      </div>
    </header>
    <ul class="box">
      <li v-for="(item, index) in noticeList" :key="index" class="cur" @click="handlview(item)">
        <div class="noticeType" :class="'type'+item.noticeType">
          {{item.noticeTitle}}
        </div>
        <div class="createTime">
          {{item.createTime}}
        </div>
      </li>
    </ul>

    <views ref="views" />
  </div>
</template>

<script>
import dashed from "@/components/dashed/index.vue";
import views from "@/views/system/notice/index-form-view";
import { listNoticeQuery } from "@/api/system/notice";
export default {
  components: {
    views,
    dashed,
  },

  data() {
    return {
      ops: { background: '#ee4f41' },
      noticeList: [],
      typeOptions: []
    };
  },
  created() {
    this.getDicts("sys_notice_type").then((response) => {
      this.typeOptions = response.data;
    });
    this.getList();
  },
  mounted() { },
  methods: {
    getList() {
      let params = {
        pageNum: 1,
        pageSize: 5
      }
      listNoticeQuery(params).then(response => {
        this.noticeList = response.rows;
      });
    },
    handlview(row) {
      this.$refs.views.init(row)
    },
    getMore() {
      this.$router.push({
        path: '/flow/noticeView',//招标公告
        query: ''
      })
    },
  },
};
</script>

<style lang='scss' scoped>
.template4 {
  height: 100%;
  header {
    padding: 0 15px 0 16px;
    background: #fff;
    height: 60px;
    border-bottom: 1px solid #e5e5e5;
    position: relative;
    .headerbox {
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-size: 14px;
      height: 100%;
      border-bottom: 3px solid #3379fb;
      position: absolute;
      width: 100%;
      bottom: 0;
      left: 22px;

      nav {
        padding-left: 5px;
        white-space: nowrap;
        color: #3f71e4;
        font-weight: bold;
        font-size: 20px;
      }
    }
    .right-more {
      position: absolute;
      right: 19px;
      top: 0;
      height: 100%;
      color: #666;
      font-size: 16px;
      font-weight: 400;
      display: flex;
      white-space: nowrap;
      cursor: pointer;
      align-items: center;
      i {
        width: 12px;
        height: 12px;
        font-size: 12px;
        margin-left: 6px;
      }
    }
  }
  $homeT4contentBoxHeight: 60px; //.yuan-box__content的高度
  $homeT4liMargin: 10px; // li 标签上下的间距
  $circularDia: 31px; // 公告边框的宽高
  // 计算虚线的长度
  // 虚线的高度计算公式： li1的下半高度 + li2的上半高度 + 两个li之间的间距 - 圆的直径
  @function compDashed() {
    @return ($homeT4contentBoxHeight + $homeT4liMargin - $circularDia);
  }
  .box {
    height: calc(100% - 60px);
    overflow-y: auto;
    padding-left: 10px;
    padding: 16px 0 15px 26px;
    margin: 0;
    li {
      list-style: none;
      margin: $homeT4liMargin 0;
      padding-left: 57px;
      &.cur {
        cursor: pointer;
        margin-top: 25px;
        &:first-child {
          margin-top: 0;
        }
      }
      .noticeType {
        color: #333;
        font-weight: 400;
        font-size: 16px;
        display: flex;
        &::before {
          padding-left: 6px;
          display: block;
          width: 47px;
          height: 24px;
          font-size: 14px;
          font-weight: 400;
          line-height: 24px;
          -webkit-clip-path: polygon(0 0, 80% 0, 100% 50%, 80% 100%, 0 100%);
          clip-path: polygon(0 0, 80% 0, 100% 50%, 80% 100%, 0 100%);
          margin-left: -57px;
          margin-right: 10px;
        }
        &.type1::before {
          background: rgba(17, 98, 230, 0.1);
          content: '通知';
          color: rgba(17, 98, 230, 1);
        }
        &.type2::before {
          background: rgba(230, 137, 17, 0.1);
          content: '公告';
          color: rgba(230, 137, 17, 1);
        }
      }
      .createTime {
        font-size: 14px;
        font-weight: 400;
        color: #666;
      }
    }
  }
}
</style>
