<template>
  <div>
    <el-dialog fullscreen :class="isDialogClass" :title="dataFormTitle" :close-on-click-modal="false" custom-class="custom-check-yb-dialog" append-to-body :visible.sync="visible" width="85%"
      :before-close="beforClose">

      <div class="left-content" :class="isshowauto" id="print-box">
        <div :class="isshowbox">
          <div class="header-box">
            <div class="me">
              <div class="title">{{billTitle}}</div>
              <printNb @printchange="printchange" :id="'print-box'" />
            </div>
            <div style="height: 15px;"></div>
            <component :is="which_to_show" ref="comRef" @tabsChange="tabsChange" @jiedianInfoChange="jiedianInfoChange" />
          </div>

          <div class="footer-box" v-if="jiediaShow">
            <div class="me">
              <div class="title">节点信息</div>
            </div>
            <xTable v-bind="fetchList" style="margin:21px 0 0" v-loading="dataListLoading" />
          </div>

          <div class="footer-box" v-if="jiediaShow">
            <div class="me">
              <div class="title">流程图</div>
            </div>
            <Flowlist v-bind="flow" />
          </div>

        </div>
      </div>

    </el-dialog>

  </div>
</template>

<script>
import printNb from '@/components/print/print-nb.vue';
import { fetchFlowList } from '@/api/flow/flowlist'
import { fetchFlowtemplatelist } from '@/api/flow/flowtemplate'
import { getInfoByBillId } from "@/api/flow/currentnode";
import xTable from "@/components/table/xTable"
import Flowlist from './floewList'
import busstest from "@/views/manager/busstest/index-form.vue"


export default {
  components: {
    xTable, printNb, Flowlist, busstest
  },
  data() {
    return {
      flow: {
        nodeKey: '', // 当前节点key
        flowtemplateList: [], // 流程图节点
      },
      planId: '',
      bussType: '',
      showlifeList: true,
      isPrint: false, // 判断是否正在打印的标识
      row: {},
      jiediaShow: true,
      rightClose: false, // 右边是否关闭 true 隐藏 否则反之
      btnDis: false,
      billTitle: '单据信息',
      which_to_show: '',
      uploadData: {
        accept: '.xlsx,.xls,.pdf,.doc,.docx,.png,.jpg,.jpeg',
        multiple: true
      },
      activeName: 'first',
      datFromDisabled: false,
      dataFormTitle: '审核',
      visible: false,
      dataForm: {
        result: '1',
        message: '',
        uploadTender: ''
      },
      dataRules: {
        result: [
          { required: true, message: '审核结果不能为空', trigger: 'change' }
        ],
        message: [
          { required: true, message: '请填写审核意见', trigger: 'blur' }
        ]
      },
      imgUrl: '',
      dataListLoading: false,
      fetchList: {
        list: [],
        isMultiple: false,
        typeIndex: true,
        tableHeader: [
          { label: '操作时间', name: 'createTime', show: true },
          { label: '操作人', name: 'shUser', show: true, width: 150 },
          { label: '审核结论', name: 'shValue', show: true, width: 100 },
          { label: '审核内容', name: 'shContext', show: true },
        ],
        listQuery: {
          page: 1,
          pageSize: 10
        },
        total: 0,
        operates: {
          show: false,
          width: 220,
          fixed: "right",
          list: []
        },
        title: {
          show: false,

        }
      },
      checkResultArr: [
        { label: "同意", value: '1' },
        { label: "拒绝", value: '2' },
        { label: "退回", value: '3' }
      ],
      // 当前弹窗种类
      dialogType: {
        'projectFlow': 'projectFlow', //计划
      }
    }
  },
  computed: {
    // 打印操作时 计算 class
    isshowauto(t) {
      return t.isPrint ? 'parentScrollHiddenClass isPrintClass' : ''
    },
    // 打印操作时  计算 class
    isshowbox(t) {
      return t.isPrint ? 'childrenScrollBox' : ''
    },
    // 打印操作时  计算 class
    isDialogClass(t) {
      return t.isPrint ? 'isPrintClass' : ''
    },
    bussTypeCShow() {

    }
  },
  methods: {
    init(row, flag) {
      this.visible = true;
      this.row = row;
      this.jiediaShow = true
      this.bussType = row.bussType


      /**
       * 获取审核节点信息
       */
      this.getLcNodeList(row.billOid);

      /**
       * 获取当前节点信息
      */
      this.getCurrentNode(row.billOid);

      /**
       * 获取流程图
       */
      if (row.flowRuid) {
        this.getFlowView(row.flowRuid)
      }

      let actype = row.bussType;
      // 审核-默认
      this.which_to_show = ""
      setTimeout(() => {
        if (actype === "expert_apply_key") {
          this.billTitle = '测试'
          this.which_to_show = "busstest"
        }

        this.$nextTick(() => {
          this.$refs.comRef.init({ id: row.billOid, flag: "view" });
        });
      }, 1);
    },
    hookMounted(ref) {
      let row = this.row;
      this.$refs[ref].init('view', row.billOid)
    },
    closeOpenToogle() {
      if (!this.rightClose) {
        // 关闭逻辑
        this.rightClose = true
      } else {
        // 打开逻辑
        this.rightClose = false
      }
    },
    // 获取批注 （流程节点）
    getLcNodeList(billOid) {
      fetchFlowList({ billOid }).then(res => {
        this.fetchList.list = res.data
      }).catch(err => {
      })
    },
    // 获取当前节点信息
    getCurrentNode(billOid) {
      getInfoByBillId(billOid)
        .then((res) => {
          this.flow.nodeKey = res.data.nodeKey
        })
        .catch((err) => { });
    },
    // 获取流程图
    getFlowView(flowRuid) {
      if (flowRuid) {
        fetchFlowtemplatelist({ "flowOid": flowRuid }).then(res => {
          this.flow.flowtemplateList = res.data
        }).catch(err => {
        })
      }
    },
    uploadSuccess(obj) {
    },
    beforClose(done) {
      done()
      this.$emit('closeDialog')
    },
    closeDialog() {
      this.visible = false;
      this.$emit('closeDialog')
    },
    checkOver() {
      this.visible = false;
      this.$emit('checkOver')
    },
    /**
     * @/components/dialog/preview+step/previewCheck
     * 只有第一个tab页才显示节点信息
     */
    jiedianInfoChange(bool) {
      this.jiediaShow = bool
    },
    tabsChange(obj) {
      let name = obj.tab.name;
      if (name == 'first') {
        this.moreShow = true
      } else {
        this.moreShow = false
      }
    },
    printchange(isopen) {
      this.isPrint = isopen
    },
  }
}
</script>

<style lang="scss">
.custom-check-yb-dialog {
  background-color: #868686 !important;
  .djmarginComponent {
    margin: 21px;
  }
  .el-dialog__header {
    width: 100%;
    height: 48px;
    background: #3379fb;
    position: relative;
    line-height: 48px;
    padding: 0 18px;
    border: none;
    .el-dialog__title {
      font-size: 16px;
      font-weight: 600;
      color: #ffffff;
    }
    .el-dialog__headerbtn {
      top: 12px;
      right: 20px;
      i {
        font-size: 16px;
        color: #fff;
      }
    }
  }
  .el-dialog__body {
    position: relative;
    min-height: 800px;
    height: 100vh;
    max-height: calc(100% - 48px) !important;
    padding: 0 !important;
    display: flex;
    justify-content: center;
    align-items: center;
    .left-content {
      width: 1145px;
      // width: 95%;
      height: 95%;
      overflow-y: auto;
      padding: 20px;
      background-color: #fff;
      .header-box {
        background: #fff;
      }
      .medium-box {
        background: #fff;
        margin: 20px 0;
        img {
          width: calc(100% - 142px);
          height: auto;
          margin: 40px 74px 40px 68px;
        }
      }
      .footer-box {
        background: #fff;
        padding-bottom: 53px;
      }
    }
  }

  // 公共部分
  .me {
    width: 100%;
    padding: 0 15px;
    color: #3379fb;
    font-size: 14px;
    height: 40px;
    display: flex;
    justify-content: space-between;
    border-bottom: 2px solid #f0f3f8;
    align-items: center;
    background: #fff;
    .title {
      height: 42px;
      line-height: 42px;
      border-bottom: 2px solid #3379fb;
      font-weight: 600;
      font-size: 18px;
    }
  }
  .el-col-24 {
    padding-left: 0 !important;
    padding-right: 0 !important;
  }
}
</style>
