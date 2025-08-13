<template>
  <div>
    <el-dialog fullscreen :class="isDialogClass" :title="dataFormTitle" :close-on-click-modal="false" custom-class="custom-check-dialog" append-to-body :visible.sync="visible" width="1440px">
      <div class="left-content" :class="isshowauto" id="print-box">
        <div :class="isshowbox">
          <div class="header-box">
            <div class="me">
              <div class="title">{{ billTitle }}</div>
              <printNb @printchange="printchange" :id="'print-box'" />
            </div>
            <div style="height: 15px"></div>
            <component :is="which_to_show" ref="comRef" @tabsChange="tabsChange" @jiedianInfoChange="jiedianInfoChange" />
          </div>

          <div class="footer-box" v-if="jiediaShow">
            <div class="me">
              <div class="title">节点信息</div>
            </div>
            <xTable v-bind="fetchList" style="margin-top: 21px" v-loading="dataListLoading" />
          </div>
        </div>
      </div>
      <div class="right-content" v-show="!isPrint">
        <div class="right-content-parent" style="overflow: hidden">
          <div class="shenhe-box">
            <div class="title">审核信息</div>
          </div>
          <el-form @submit.native.prevent label-width="120px" ref="dataForm" label-position="top" :model="dataForm" :rules="dataRules" class="app-form" style="margin-top: 60px">
            <el-row :gutter="20">
              <el-col :span="24">
                <el-form-item label="审核结果" prop="result">
                  <el-radio-group v-model="dataForm.result" class="check-radio-group">
                    <el-radio v-for="(item, index) in checkResultArr" :key="index" :label="item.value">{{ item.label }}
                    </el-radio>
                  </el-radio-group>
                </el-form-item>
                <!-- <hr /> -->
              </el-col>

              <el-col :span="24">
                <el-form-item label="审核意见" v-if="dataForm.result === '1'">
                  <el-input type="textarea" v-model="dataForm.message" :autosize="{ minRows: 4 }"></el-input>
                </el-form-item>
                <el-form-item label="审核意见" prop="message" v-else>
                  <el-input type="textarea" v-model="dataForm.message" :autosize="{ minRows: 4 }"></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="24">
                <div style="display: flex; justify-content: flex-end;margin-top:22px;">
                  <!--  <el-button @click="handleEntrust">委 托</el-button> -->
                  <el-button @click="closeDialog">取 消</el-button>
                  <el-button type="primary" @click="clickCheck" :disabled="btnDis">提 交</el-button>
                  <!-- <el-button @click="prints">打印</el-button> -->
                </div>
              </el-col>
            </el-row>
          </el-form>
        </div>
      </div>
    </el-dialog>

    <!-- 选择部门用户 -->
    <SelectDeptUser ref="selectDeptUser" @handleSelect="handleSelectDeptUser" />
  </div>
</template>

<script>

import printNb from "@/components/print/print-nb.vue";
import { fetchFlowList } from "@/api/flow/flowlist";
import { saveFlowAuit, getInfoByBillId, submitEntrustFlow } from "@/api/flow/currentnode";
import xTable from "@/components/table/xTable";
import SelectDeptUser from '@/views/system/user/select-dept_user'
import busstest from "@/views/manager/busstest/index-form.vue"

export default {
  components: {
    xTable, printNb, SelectDeptUser, busstest
  },
  data() {
    return {
      bussType: "",
      bdId: "", // 包段id
      isPrint: false, // 判断是否正在打印的标识
      row: {},
      jiediaShow: true,
      nodeKey: "", // 当前节点key
      rightClose: false, // 右边是否关闭 true 隐藏 否则反之
      btnDis: false,
      billTitle: "单据信息",
      which_to_show: "",
      uploadData: {
        accept: ".xlsx,.xls,.pdf,.doc,.docx,.png,.jpg,.jpeg",
        multiple: true,
      },
      activeName: "first",
      datFromDisabled: false,
      dataFormTitle: "审核",
      visible: false,
      dataForm: {
        result: "1",
        message: "",
        uploadTender: "",
      },
      dataRules: {
        result: [
          { required: true, message: "审核结果不能为空", trigger: "change" },
        ],
        message: [
          { required: true, message: "请填写审核意见", trigger: "blur" },
        ],
      },
      imgUrl: "",
      dataListLoading: false,
      fetchList: {
        list: [],
        isMultiple: false,
        typeIndex: true,
        tableHeader: [
          { label: "操作时间", name: "createTime", show: true },
          { label: "操作人", name: "shUser", show: true, width: 150 },
          { label: "审核结论", name: "shValue", show: true, width: 100 },
          { label: "审核内容", name: "shContext", show: true },
        ],
        listQuery: {
          page: 1,
          pageSize: 10,
        },
        total: 0,
        operates: {
          show: false,
          width: 220,
          fixed: "right",
          list: [],
        },
        title: {
          show: false,
        },
      },

      checkResultArr: [
        { label: "同意", value: "1" },
        /*        { label: "拒绝", value: '2' }, */
        { label: "退回", value: "3" },
      ],
      // 当前弹窗种类
      dialogType: {
        'projectFlow': 'projectFlow', //计划

      }
    };
  },
  computed: {
    // 打印操作时 计算 class
    isshowauto(t) {
      return t.isPrint ? "parentScrollHiddenClass isPrintClass" : "";
    },
    // 打印操作时  计算 class
    isshowbox(t) {
      return t.isPrint ? "childrenScrollBox" : "";
    },
    // 打印操作时  计算 class
    isDialogClass(t) {
      return t.isPrint ? "isPrintClass" : "";
    },
    bussTypeCShow() {
      // 是下面几种类型 才能通过包段查询生命周期
      const list = ['configZb', 'noticeApply', 'noticeBackApply', 'notificationApply', 'contractApply', 'contractCancel']
      return list.includes(this.bussType)
    }
  },
  methods: {
    prints() {
      window.print();
    },
    init(row, flag) {
      this.visible = true;
      this.showlifeList = true
      this.row = row;
      this.jiediaShow = true
      this.bussType = row.bussType;

      /**
       * 获取当前节点信息
       */
      this.getCurrentNode(row.billOid);

      /**
       * 获取审核节点信息
       */
      this.getLcNodeList(row.billOid);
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
    closeOpenToogle() {
      if (!this.rightClose) {
        // 关闭逻辑
        this.rightClose = true;
      } else {
        // 打开逻辑
        this.rightClose = false;
      }
    },
    // 获取当前节点信息
    getCurrentNode(billOid) {
      getInfoByBillId(billOid)
        .then((res) => {
          this.nodeKey = res.data.nodeKey;
        })
        .catch((err) => { });
    },
    // 获取批注 （流程节点）
    getLcNodeList(billOid) {
      fetchFlowList({ billOid })
        .then((res) => {
          this.fetchList.list = res.data;
        })
        .catch((err) => { });
    },
    clickCheck() {
      this.$refs.dataForm.validate((valid) => {
        if (valid) {
          if (this.dataForm.result !== "1") {
            if (this.dataForm.message === "") {
              this.msgWarning("请填写审核意见");
              return false;
            }
          }
          // 提交流程
          this.$confirm("是否确认提交吗?", "警告", {
            confirmButtonText: "确定",
            cancelButtonText: "取消",
            type: "warning",
          })
            .then(() => {
              this.subLoading();
            })
            .catch(() => { });
        }
      });
    },
    subLoading() {
      let type = this.dataForm.result;
      let dialogElm = document.getElementsByClassName("el-dialog__body")[0];
      this.loading = this.$loading({
        text: "数据提交中,请稍候。。。",
        spinner: "el-icon-loading",
        target: dialogElm,
      });
      this.btnDis = true;
      let params = {
        billOid: this.row.billOid,
        shValue: this.dataForm.result,
        shContext: this.dataForm.message,
      };
      saveFlowAuit(params)
        .then((res) => {
          if (res.code === 200) {
            this.msgSuccess({
              message: res.msg,
            });
            this.loading.close();
            this.btnDis = false;
            this.checkOver();
          }
        })
        .catch((err) => {
          this.btnDis = false;
          this.loading.close();
        });
    },
    uploadSuccess(obj) { },
    closeDialog() {
      this.visible = false;
      this.$emit("closeDialog");
    },
    checkOver() {
      this.visible = false;
      this.$emit("checkOver");
    },
    /**
     * @/components/dialog/preview+step/previewCheck
     * 只有第一个tab页才显示节点信息
     */
    jiedianInfoChange(bool) {
      this.jiediaShow = bool;
    },
    tabsChange(obj) {
      let name = obj.tab.name;
      if (name == "first") {
        this.moreShow = true;
      } else {
        this.moreShow = false;
      }
    },
    // 处理委托
    handleEntrust() {
      if (this.row) {
        this.$refs.selectDeptUser.init();
      } else {
        this.msgError("缺少数据!");
      }
    },
    // 选择委托人员回调函数
    handleSelectDeptUser(row) {
      if (row.userId && row.nickName) {
        let params = {
          billOid: this.row.billOid,
          shValue: this.dataForm.result,
          shContext: this.dataForm.message,
          entrustUserId: row.userId,
          entrustUserName: row.nickName,
        };

        submitEntrustFlow(params)
          .then((response) => {
            this.msgSuccess("委托成功!");

            this.btnDis = false;
            this.checkOver();
          })
          .catch((error) => this.msgError(error));
      } else {
        this.msgError("选择委托人出错!");
      }
    },
    printchange(isopen) {
      this.isPrint = isopen;
    },


  },
};
</script>

<style lang="scss">
.custom-check-dialog {
  .app-form {
    padding: 10px 15px;
    box-shadow: 0 0 10px rgba(0, 0, 0, 0.18);
  }
  background-color: #868686 !important;
  .el-dialog__header {
    width: 100%;
    height: 48px;
    background: #3379fb;
    position: relative;
    line-height: 48px;

    padding: 0 18px;
    .el-dialog__title {
      font-size: 16px;
      font-weight: 600;
      color: #ffffff;
    }
    .el-dialog__headerbtn {
      top: 12px;
      right: 20px;
      i {
        font-size: 14px;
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

    .left-content {
      // width: 1145px;
      width: calc(95% - 370px - 38px);
      height: 90%;
      overflow-y: auto;
      padding: 20px;
      background-color: #fff;
      margin: 2% 2.5%;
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
    .right-content {
      display: inline-block;
      width: 370px;
      background: #f4f5f9;
      margin-left: 38px;
      z-index: 66;
      position: absolute;
      top: 0;
      bottom: 0;
      right: 0;
      .right-content-parent {
        position: relative;
        padding: 0 21px;
        // background: #fafbff;
        .shenhe-box {
          width: 100%;
          height: 44px;
          background: #d7dae1;
          // padding-left: 15px;
          position: absolute;
          left: 0;
          top: 0;
          .title {
            height: 44px;
            line-height: 44px;
            // background: #f4f5f9;
            // border-radius: 4px 4px 0px 0px;
            padding: 0px 12px;
            font-size: 16px;
            font-family: PingFang SC;
            font-weight: 600;
            color: #333333;
            display: inline-block;
            // margin-top: 13px;
          }
        }
        .close-open-btn {
          position: absolute;
          border: 1px solid;
          left: -11px;
          top: 50%;
          transform: translateY(-50%);

          width: 0;
          height: 40px;
          border-width: 4px 11px 4px 0;
          border-style: solid solid solid none;
          border-color: transparent #fff transparent transparent;
          cursor: pointer;
          .triangle {
            width: 11px;
            height: 31px;
            display: flex;
            justify-content: center;
            align-items: center;
            i {
              color: #666;
              font-size: 9px;
            }
          }
        }
        .check-radio-group {
          display: inline-flex;
          flex-direction: column;
          label[role='radio'] {
            margin: 8px 0;
          }
        }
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
