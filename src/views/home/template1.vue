<template>
  <div class="template1">
    <div class="right-more">
      <div @click="routeToMore">更多</div>
      <i class="el-icon-d-arrow-right"></i>
    </div>
    <el-tabs v-model="activeName" @tab-click="tabClick">
      <el-tab-pane name="1">
        <span slot="label">我的待办
          <el-badge class="mark" :value="db" />
        </span>
      </el-tab-pane>
      <el-tab-pane name="2">
        <span slot="label">我的申请
          <el-badge class="mark" :value="sq" />
        </span>
      </el-tab-pane>

    </el-tabs>
    <div class="home-template1-scroll-box">
      <xTable v-if="activeName === '2'" v-bind="fetchList2" v-loading="loading" style="margin: 0 12px;" @handleCurrentChange="handleCurrentChange2" @handleSizeChange="handleSizeChange2" />

      <xTable v-else v-bind="fetchList1" v-loading="loading" style="margin: 0 12px;" @handleCurrentChange="handleCurrentChange1" @handleSizeChange="handleSizeChange1" />
    </div>

    <checkForm v-if="checkVisible" ref="checkView" @checkOver="checkOver" @closeDialog="checkVisible = false"></checkForm>
    <CheckFormyb ref="checkViewyb"></CheckFormyb>

  </div>
</template>

<script>
import CheckForm from '@/views/system/check/check-form'
import CheckFormyb from '@/views/system/check/check-form-yb'
import { listApplyinfo, submitReturn } from "@/api/flow/applyinfo";
import { listMessageinfo } from "@/api/flow/messageinfo";
import xTable from "@/components/table/xTable"
export default {
  components: {
    xTable,
    CheckForm, CheckFormyb
  },
  data() {
    return {
      userType: '-1',
      db: null,
      sq: null,
      loading: false,
      checkVisible: true,
      flowStatusList: [],
      activeName: "1",
      fetchList1: {
        list: [

        ],
        pageSizes: [5, 10, 20, 50, 100],
        isMultiple: false,
        typeIndex: true,
        tableHeader: [
          { label: '内容', name: 'msgTitle', show: true, overflowTool: true },
          { label: '上报时间', name: 'createTime', show: true, width: 180 },
          { label: '申请人', name: 'applyName', show: true, width: 100 }
        ],
        listQuery: {
          page: 1,
          pageSize: 5
        },
        total: 0,
        operates: {
          show: true,
          width: 70,
          fixed: "right",
          list: [
            {
              label: '处理',
              type: 'text',
              class: 'homeTextBtn',
              //   icon: 'el-icon-success',
              method: (index, row) => {
                this.check(row)
              }
            }
          ]
        },
        title: {
          show: false,
        }
      },
      fetchList2: {
        list: [

        ],
        pageSizes: [5, 10, 20, 50, 100],
        isMultiple: false,
        typeIndex: true,
        tableHeader: [
          { label: '业务上报时间', name: 'createTime', show: true, width: 180 },
          {
            label: '单据状态', name: 'flowStatus', show: true, width: 100, formatter: (row, col) => {
              return this.getTableDic(this.flowStatusList, row.flowStatus)
            }
          },
          { label: '当前审批', name: 'auitEmpName', show: true, width: 150, overflowTool: true },
          {
            label: '业务名称', name: 'msgTitle', show: true, overflowTool: true
          }
        ],
        listQuery: {
          page: 1,
          pageSize: 5
        },
        total: 0,
        operates: {
          show: true,
          width: 120,
          fixed: "right",
          list: [
            {
              label: '查看',
              type: 'text',
              class: 'homeTextBtn',
              //   icon: 'el-icon-success',
              method: (index, row) => {
                this.handlView(row)
              }
            },
            {
              label: '撤销',
              type: 'text',
              class: 'homeTextBtn',
              filter: (row) => {
                return row.flowStatus == '2'
              },
              method: (index, row) => {
                this.handleSubmitReturn(row)
              }
            }
          ]
        },
        title: {
          show: false,
        }
      },
      planAgentSum: '',
      projectAgencySum: ''
    }
  },
  created() {
    this.getDicts("flow_status").then(response => {
      this.flowStatusList = response.data;
    });
    const userData = this.$store.state.user.loginUser
    // 1=机构用户2专家3供应商
    this.userType = userData.userType

    this.getList1()
    this.getList2()


  },
  mounted() {

  },
  methods: {
    getList1() {
      this.loading = true;
      let query = { pageNum: this.fetchList1.listQuery.page, pageSize: this.fetchList1.listQuery.pageSize }

      listMessageinfo(query).then(response => {
        this.fetchList1.list = response.rows;
        this.loading = false;
        this.fetchList1.total = this.db = response.total
      });
    },
    handleCurrentChange1(v) {
      this.fetchList1.listQuery.page = v
      this.getList1()
    },
    handleSizeChange1(v) {
      this.fetchList1.listQuery.page = 1
      this.fetchList1.listQuery.pageSize = v
      this.getList1()
    },
    getList2() {
      this.loading = true;
      let query = { pageNum: this.fetchList2.listQuery.page, pageSize: this.fetchList2.listQuery.pageSize }
      listApplyinfo(query).then(response => {
        this.fetchList2.list = response.rows;
        this.loading = false;
        this.fetchList2.total = this.sq = response.total
      });
    },
    handleCurrentChange2(v) {
      this.fetchList2.listQuery.page = v
      this.getList2()
    },
    handleSizeChange2(v) {
      this.fetchList2.listQuery.page = 1
      this.fetchList2.listQuery.pageSize = v
      this.getList2()
    },
    tabClick(tab, event) {
      if (tab.name === '1') {
        this.getList1()
      } else if (tab.name === '2') {
        this.getList2()
      }
    },
    check(row) {
      this.checkVisible = true
      this.$nextTick(a => {
        this.$refs.checkView.init(row)
      })
    },
    handlView(row) {
      this.$refs.checkViewyb.init(row)
    },
    /** 提交按钮操作 */
    handleSubmitReturn(row) {
      this.$confirm('是否确认撤销该数据吗?', "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "info"
      }).then(function () {
        return submitReturn(row);
      }).then(() => {
        this.getList2();
        this.msgSuccess("撤销成功");
      })
    },
    checkOver() {
      this.getList1()
      this.checkVisible = false
    },
    routeToMore() {
      let o = {
        '1': () => {
          this.$router.push({
            path: '/flow/messageinfo'
          })
        },
        '2': () => {
          this.$router.push({
            path: '/flow/applyinfo'
          })
        },
      }
      o[this.activeName]()
    },

  },
}
</script>

<style lang='scss' >
.template1 {
  position: relative;
  height: 100%;
  .home-template1-scroll-box {
    height: calc(100% - 54px);
    overflow: auto;
  }
  .right-more {
    position: absolute;
    right: 0;
    top: 0;
    display: flex;
    color: rgba(17, 98, 230, 0.6);
    font-size: 0.83vw;
    height: 37px;
    align-items: center;
    cursor: pointer;
    z-index: 500;
  }
  //   .el-tabs{
  //       height: 100%;
  //   }
  .el-tabs__content {
    width: calc(100% - 1px);
    margin-bottom: 10px;
    overflow: auto;
    &::-webkit-scrollbar {
      /*滚动条整体样式*/
      width: 8px; /*高宽分别对应横竖滚动条的尺寸*/
      height: 1px;
    }
    &::-webkit-scrollbar-thumb {
      /*滚动条里面小方块*/
      border-radius: 8px;
      background: rgba(193, 193, 193, 0.5);
    }
  }
  .el-tabs__nav-wrap {
    padding-left: 11px;
  }

  .home-template1-xtable {
    .el-table {
      &__fixed-header-wrapper,
      &__header-wrapper {
        th {
          background: linear-gradient(0deg, #f7dac7, #fce9dd) !important;
        }
      }
    }
  }
}
</style>
