<template>
  <div>
    <X-table v-bind="fetchList" v-loading="loading" @handleCurrentChange="handleCurrentChange" @handleSizeChange="handleSizeChange" />
    <Check-form v-if="checkVisible" ref="checkView" @closeDialog="checkVisible = false" @checkOver="checkOver"></Check-form>

    <!-- 获取当前流程弹窗并展示 lc-dialog start -->
    <el-dialog v-if="open&&componentKey" :title="title" :visible.sync="open" width="91%" append-to-body :close-on-click-modal="false">
      <component :is="componentKey" ref="dialogform" @resSuccess="resSuccess" @resClose="resClose" @entrustToDo="entrustToDo" />
      <div slot="footer" class="dialog-footer" v-if="componentKey == 'ContractIndexForm'&&bussType!='contract-assign'">
        <el-button type="primary" @click="submitForm('add');">保 存</el-button>
        <el-button type="primary" @click="submitForm('apply');">确认并提交</el-button>
        <el-button @click="open = false">取 消</el-button>
      </div>
    </el-dialog>
    <!-- lc-dialog end -->
  </div>
</template>

<script>
import { postAction } from "@/api/manage";
import { listMessageinfo } from "@/api/flow/messageinfo";
import CheckForm from "@/views/system/check/check-form";
import XTable from "@/components/table/xTable";

import fn from "./fn.js";
export default {
  name: "MessageinfoIndex",
  components: {
    CheckForm,
    XTable,

  },
  data() {
    return {
      PlanIndexFormShow: false,
      PlanDbIndexFormShow: false,
      ContractIndexFormShow: false,
      TzsIndexShow: false,
      NoticeIndexShow: false,
      dataListLoading: false,
      checkVisible: false,
      selectQzrShow: false,
      // 遮罩层
      loading: true,
      // 弹出层标题
      title: "",
      // 是否显示弹出层
      open: false,
      bussType: '',
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        applyName: null,
        msgTitle: null,
      },
      // 表单参数
      fetchList: {
        tableType: 'search',
        rightTool: false,
        list: [],
        isMultiple: false,
        typeIndex: true,
        tableHeader: [
          { label: "申请人", name: "applyName", show: true, width: 120 },
          { label: "业务上报时间", name: "createTime", show: true, width: 200, overflowTool: true },
          { label: "业务名称", name: "msgTitle", show: true, overflowTool: true },
        ],
        listQuery: {
          page: 1,
          pageSize: 10,
        },
        total: 0,
        operates: {
          show: true,
          fixed: "right",
          width: "80px",
          list: [
            {
              label: "处理",
              type: "text",
              icon: "el-icon-edit",
              size: "mini",
              method: (index, row) => {
                this.process(row);
              },
            },
          ],
        },
        title: {
          show: false,
        },
      },
      componentKey: '',
      url: {
        sendSign: '',
      }
    };
  },
  created() {
    this.getList();
  },
  methods: {
    /** 查询系统内部消息列表
     * @param {object} option
     * @augments {object} option.params 搜索参数
     */
    getList(option) {
      this.loading = true;
      let obj = {};
      if (option?.params) {
        obj = option;
      } else {
        obj.params = this.queryParams;
      }
      let query = { ...obj.params };
      query.pageNum = this.fetchList.listQuery.page;
      query.pageSize = this.fetchList.listQuery.pageSize;
      listMessageinfo(query).then((response) => {
        this.fetchList.list = response.rows;
        this.fetchList.total = response.total;
        this.loading = false;
        this.$emit('getListSuccess', { total: response.total })
      });
    },
    // 每页数
    handleSizeChange(val) {
      this.fetchList.listQuery.pageSize = val;
      this.fetchList.listQuery.page = 1;
      this.getList();
    },
    // 当前页
    handleCurrentChange(val) {
      this.fetchList.listQuery.page = val;
      this.getList();
    },
    resetQuery(option) {
      this.fetchList.listQuery.pageSize = 10;
      this.fetchList.listQuery.page = 1;
      this.getList(option);
    },
    // 表单提交
    submitForm(saveType) {
      this.$refs.dialogform.submitForm(saveType);
    },
    // 接口请求成功回调
    resSuccess() {
      this.open = false;
      // this.fetchList.listQuery.page = 1
      this.getList();
    },
    process(row) {
      if (!row.bussType) {
        return false;
      }
      fn(this, row);
    },
    // 审核
    check(row) {
      this.checkVisible = true;
      // 设置显示计划生命周期信息
      row.planLifeCycleShow = true;
      this.$nextTick(() => {
        this.$refs.checkView.init(row);
      });
    },
    checkOver() {
      this.checkVisible = false;
      this.getList();
    },
    /**合同-待发布-签字 */
    //选择签字人
    selectQzr(row) {
      let _this = this;
      this.selectQzrShow = true;
      // 先获取合同详情
      getContract(row.billOid).then(res => {
        let childParams = { tenantId: res.data.tenantId, contractId: row.billOid };
        _this.$nextTick(() => {
          _this.$refs.selectQzrRef.init(childParams);
        });
      })

    },
    getQzrData(obj) {
      this.selectQzrShow = false;

      this.$confirm("是否确认提交盖章该数据吗?", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "info",
      })
        .then(() => {
          this.tjgzFn(obj);
        })
        .catch(() => {
          this.msgInfo("已取消操作");
        });
    },
    tjgzFn(obj) {
      let userId = "";
      let userName = "";
      let id = "";
      for (var i = 0; i < obj.length; i++) {
        id = obj[0].contractId;
        if (i != obj.length - 1) {
          userId += obj[i].userId + ",";
          userName += obj[i].userName + ",";
        } else {
          userId += obj[i].userId;
          userName += obj[i].userName;
        }
      }
      postAction(this.url.sendSign, {
        id,
        billStatus: "6",
        userId,
        userName,
        processKey: this.$store.state.process.contractProcessKey
      }).then((res) => {
        this.msgSuccess("提交成功！");
      });
    },
    /** */
    /**
     * 二次确认
     * @param {string} text [提交、发布 。。。]
     * @param {object} row
     * @param {string} confirmCallback 点击确定后将执行的方法名字
     */
    beforeConfirm(text, row, confirmCallback) {
      let fn = this[confirmCallback];
      this.$confirm(`是否确认${text}该数据吗?`, "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      })
        .then(() => {
          this.loading = true;
          fn(row);
        })
        .catch(() => {
          this.msgInfo("已取消操作");
        });
    },
    // 中标通知书-提交
    handleSubmit(row) {
      postAction('/purchase/tzs/submit', row)
        .then(res => {
          this.msgSuccess("提交成功！");
          this.getList();
        }).finally(() => {
          this.loading = false
        })
    },
    // 中标通知书-发布
    handleIssueFb(row) {
      let param = {
        id: row.billOid,
        fbStatus: 1,
        bdId: row.bdId,
        fcTitle: row.fcTitle,
        cgType: row.cgType,
      };
      postAction('/purchase/tzs/issueTzs', param)
        .then((res) => {
          this.msgSuccess("发布成功！");
          this.getList();
        })
        .finally(() => {
          this.loading = false;
        });
    },
    // 中标通知书-签章（盖章）
    handleSendQz(row) {
      //设置为已发送
      let param = { id: row.billOid, fsStatus: 1, processKey: this.$store.state.process.contractProcessKey };
      postAction('/purchase/tzs/sendStatus', param)
        .then(res => {
          this.msgSuccess("发送签章成功！")
          this.getFirstPageList();
        }).finally(() => {
          this.loading = false;
        });

    },
    // 委托计划分办回调
    entrustToDo() {
      this.open = false
      this.msgSuccess('委托分办成功 !')
    },
    // 接口请求成功回调
    resClose() {
      this.open = false
    },

  },
};
</script>
