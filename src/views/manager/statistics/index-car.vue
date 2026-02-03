<template>
  <div>
    <el-form :model="queryParams" ref="queryForm" :inline="true" label-width="auto" class="app-form" @submit.native.prevent>
      <el-form-item label="车牌号" prop="carNo">
        <el-input class="searchWidthFixed" v-model="queryParams.carNo" placeholder="请输入车牌号" clearable size="small" @keyup.enter.native="getList" />
      </el-form-item>
      <el-form-item label="录入单位" prop="orgName">
        <el-input class="searchWidthFixed" v-model="queryParams.orgName" placeholder="请输入录入单位" clearable size="small" @keyup.enter.native="getList" />
      </el-form-item>
      <!--      <el-form-item label="录入时间" prop="inTime">-->
      <!--        <el-date-picker clearable size="small" v-model="queryParams.applyTime1" type="datetime" value-format="yyyy-MM-dd HH:mm:ss" placeholder="开始日期" placement="bottom-start">-->
      <!--        </el-date-picker>-->
      <!--        至-->
      <!--        <el-date-picker clearable size="small" v-model="queryParams.applyTime2" type="datetime" value-format="yyyy-MM-dd HH:mm:ss" placeholder="结束日期" placement="bottom-start">-->
      <!--        </el-date-picker>-->
      <!--      </el-form-item>-->
      <el-form-item>
        <el-button type="primary" icon="el-icon-search" style="margin-right: 10px;" size="mini" @click="doQuery">搜索</el-button>
        <el-button icon="el-icon-refresh" size="mini" style="margin-right: 10px;" @click="resetQuery">重置</el-button>
        <el-button size="mini" type="warning" plain icon="el-icon-download" @click="handleExport()">导出</el-button>
      </el-form-item>
    </el-form>
    <!--    <div class="abnormal_hander">-->
    <!--      <div class="abnormal_hander_bj"></div>-->
    <!--      <div class="abnormal_hander_pos">-->
    <!--        <div>-->
    <!--          <span>追缴次数：</span>-->
    <!--          <span style="color: #01A2A8; font-size: 20px;margin-left: 10px;">{{ confimFreeNum }}</span>-->
    <!--        </div>-->
    <!--        <div>-->
    <!--          <span>累计收费金额：</span>-->
    <!--          <span style="color: #01A2A8; font-size: 20px;margin-left: 10px;">￥{{ confimFreeAmount }}</span>-->
    <!--        </div>-->
    <!--      </div>-->
    <!--    </div>-->
    <xTable v-bind="fetchList" v-loading="loading" @handleCurrentChange="handleCurrentChange" @handleSizeChange="handleSizeChange" @handleSelectionChange="handleSelectionChange" />
    <!-- 添加或修改确认追缴对话框 -->
    <el-dialog :title="title" :visible.sync="open" width="88%" append-to-body :close-on-click-modal="false">
      <dialogForm v-if="open" ref="dialogForm" @zjResSuccess="resSuccess" />
      <div slot="footer" class="dialog-footer">
        <el-button type="primary" @click="submitForm" v-if="!datFromDisabled">确 定</el-button>
        <el-button @click="open = false">取 消</el-button>
      </div>
    </el-dialog>

    <!-- 确认追缴外部 -->
    <el-dialog :title="zjTitleWaibu" :visible.sync="zjOpenWaibu" width="88%" append-to-body :close-on-click-modal="false">
      <dialogformZjWaibu v-if="zjOpenWaibu" ref="dialogformZjRefWaibu" @zjResSuccessWaibu="zjResSuccessWaibu" />
      <div slot="footer" class="dialog-footer">
        <el-button type="primary" @click="zjSubmitFormWaibu" v-if="!zjDatFromDisabledWaibu">确 定</el-button>
        <el-button @click="zjOpenWaibu = false">取 消</el-button>
      </div>
    </el-dialog>

  </div>
</template>

<script>

import { listConfimfreeCarNo, delConfimfree, exportConfimfree, listCount } from "@/api/manager/confimfree";
import dialogForm from '@/views/manager/confimfree/index-form.vue'
import dialogformZjWaibu from '@/views/manager/confimfree/index-form-waibu.vue';
import { resetForm } from "@/utils/srx.js";
import xTable from "@/components/table/xTable.vue";
import RowLayout from "@/layout/components/Cell/Row.vue";
import ColLayout from "@/layout/components/Cell/Col.vue";
import { doExport } from '@/utils/ruoyi.js'
import { incomeDetailList } from "@/api/manager/aduitfree";

export default {
  name: "ConfimfreeIndex",
  components: {
    xTable, dialogForm, RowLayout, ColLayout, dialogformZjWaibu
  },
  data() {
    return {
      confimFreeNum: 0,
      confimFreeAmount: 0.0,
      paras: {
        optFlag: null,
        carId: null,
        carNo: null,
        plateColor: null,
        carType: null,
        carVehicle: null,
        carNum: null,
      },
      carTypeDictList: [],
      carVehicleDictList: [],
      runTypeDictList: [],
      comfirmFreeStatusDictList: [],

      // 弹出层标题
      zjTitleWaibu: "",
      // 是否显示弹出层
      zjOpenWaibu: false,
      zjDatFromDisabledWaibu: false,

      /** 表单是否编辑 */
      datFromDisabled: false,
      /** 遮罩层 */
      loading: true,
      /** 弹出层标题 */
      title: "",
      /** 是否显示弹出层 */
      open: false,
      applyTime1: null,
      applyTime2: null,
      /** 查询参数 */
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        carId: null,
        carNo: null,
        carType: null,
        carVehicle: null,
        linkName: null,
        linkPhone: null,
        orgId: null,
        orgName: null,
        userIds: null,
        userNames: null,
        amount: null,
        exceptIds: null,
        backCol1: null,
        backCol2: null,
        status: null,
        sort: null,
        epsId: null,
        tenantId: null,
        applyTime1: null,
        applyTime2: null,
      },
      /** 表单参数 */
      fetchList: {
        rightTool: false,
        list: [],
        isMultiple: true,
        typeIndex: true,
        tableHeader: [
          { label: '车牌号', name: 'carNo', show: true, overflowTool: true, width: 100 },

          /*  {
             label: '车型', name: 'carType', show: true, formatter: (row, col) => {
               return this.getTableDic(this.carTypeDictList, row.carType);
             }
           },
           {
             label: '车种', name: 'carVehicle', show: true, formatter: (row, col) => {
               return this.getTableDic(this.carVehicleDictList, row.carVehicle);
             }
           }, */
          { label: '司机名称', name: 'linkName', show: true, overflowTool: true },
          { label: '联系方式', name: 'linkPhone', show: true, overflowTool: true },
          { label: '录入单位', name: 'orgName', show: true, overflowTool: true },
          { label: '拆分金额（元）', name: 'amount', show: true, overflowTool: true },
          { label: '处理金额（元）', name: 'aduitAmount', show: true, overflowTool: true },
          {
            label: '状态', name: 'status', show: true, width: 120, formatter: (row, col) => {
              return this.getTableDic(this.comfirmFreeStatusDictList, row.status);
            }
          },
          { label: '录入时间', name: 'createTime', show: true, overflowTool: true, width: 170 },
          { label: '备注', name: 'remark', show: true, overflowTool: true, width: 150 },
        ],
        listQuery: {
          page: 1,
          pageSize: 10
        },
        total: 0,
        operates: {
          show: true,
          fixed: "right",
          width: '220px',
          list: [
            {
              label: '查看',
              type: 'text',
              icon: 'el-icon-view',
              size: 'mini',
              filter: (row) => {
                return true
              },
              method: (index, row) => {
                if (row.status === '1') {
                  this.confirmZjWeibuView(row)
                } else {
                  this.handleView(row)
                }
              }
            },
            {
              label: '修改',
              type: 'text',
              icon: 'el-icon-edit',
              size: 'mini',
              filter: (row) => {
                return this.paras.optFlag === 'opt'
              },
              method: (index, row) => {
                if (row.status === '1') {
                  this.confirmZjWeibu(row)
                } else {
                  this.handleUpdate(row)
                }
              }
            },
            {
              label: '删除',
              type: 'text',
              icon: 'el-icon-delete',
              size: 'mini',
              filter: (row) => {
                return this.paras.optFlag === 'opt'
              },
              method: (index, row) => {
                this.handleDelete(row)
              }
            }
          ]
        },
        title: {
          show: false,
          list: [
          ]
        }
      },
    };
  },
  created() {
    this.getDictMore("car_type,car_vehicle,comfirm_free_status").then((response) => {
      this.carTypeDictList = response.data.car_type
      this.carVehicleDictList = response.data.car_vehicle
      this.comfirmFreeStatusDictList = response.data.comfirm_free_status
    });
  },
  methods: {
    init({ orgId, applyTime1, applyTime2 }) {
      this.orgId = orgId
      this.applyTime1 = applyTime1
      this.applyTime2 = applyTime2
      this.getList();
    },
    openTable(paraData) {
      this.paras = paraData;
      this.getList();
    },
    /** 查询确认追缴列表 */
    getList() {
      this.loading = true;
      let query = { ...this.queryParams }
      query.pageNum = this.fetchList.listQuery.page
      query.pageSize = this.fetchList.listQuery.pageSize
      query.orgId = this.orgId
      query.applyTime1 = this.applyTime1
      query.applyTime2 = this.applyTime2
      incomeDetailList(query).then(response => {
        this.fetchList.list = response.rows;
        this.fetchList.total = response.total;
        this.loading = false;
        this.getListCount();
      });
    },
    getListCount() {
      listCount({ 'carNo': this.paras.carNo }).then(response => {
        let countData = response.data;
        if (countData) {
          this.confimFreeNum = countData.confimFreeNum;
          this.confimFreeAmount = countData.confimFreeAmount
        }
      });
    },
    /** 每页数 */
    handleSizeChange(val) {
      this.fetchList.listQuery.pageSize = val
      this.doQuery()
    },
    /** 当前页 */
    handleCurrentChange(val) {
      this.fetchList.listQuery.page = val
      this.getList()
    },
    /** 重置按钮操作 */
    resetQuery() {
      this.queryParams = resetForm(this.queryParams);
      this.doQuery();
    },
    /** 多选框选中数据 */
    handleSelectionChange(selection) {
      this.selection = selection;
    },
    /** 新增按钮操作 */
    handleAdd() {
      this.open = true;
      this.datFromDisabled = false
      this.title = "添加确认追缴";
      this.$nextTick(() => {
        this.$refs.dialogForm.init({ "flag": 'add', "id": '' })
      })
    },
    /** 修改按钮操作 */
    handleUpdate(row) {
      this.open = true;
      this.datFromDisabled = false
      this.title = "修改确认追缴"
      const id = row.id
      this.$nextTick(() => {
        this.$refs.dialogForm.init({ "flag": 'edit', "id": id })
      })
    },
    /** 查看按钮操作 */
    handleView(row) {
      this.open = true;
      this.datFromDisabled = true
      this.title = "查看确认追缴"
      const id = row.id
      this.$nextTick(() => {
        this.$refs.dialogForm.init({ "flag": 'view', "id": id })
      })
    },
    /** 删除按钮操作 */
    handleDelete(row) {
      const ids = row.id || this.ids;
      this.$confirm('是否确认删除该数据吗?', "警告", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning"
      }).then(() => {
        this.delFn(row.id);
      }).catch(() => {
        this.msgInfo("已取消删除");
      });
    },
    delFn(id) {
      delConfimfree(id).then(() => {
        this.doQuery();
        this.msgSuccess("删除成功");
      });
    },
    /** 导出按钮操作 */
    handleExport() {
      const queryParams = this.queryParams;
      this.$confirm('是否确认导出所有确认追缴数据项?', "警告", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning"
      }).then(() => {
        this.exportFn();
      }).catch(() => {
        this.msgInfo("已取消导出操作");
      });
    },
    exportFn() {
      this.queryParams.carNo = this.paras.carNo;
      const queryParams = this.queryParams;
      let surl = "/manager/confimfree/export";
      let fileName = "确认追缴.xlsx";
      doExport(surl, queryParams, fileName)
    },
    /** 表单提交 */
    submitForm() {
      this.$refs.dialogForm.submitFormValidate()
    },
    /** 接口请求成功回调 */
    resSuccess() {
      this.open = false
      this.fetchList.listQuery.page = 1
      this.getList();
    },
    /** 查询 */
    doQuery() {
      this.fetchList.listQuery.page = 1;
      this.getList();
    },
    // 外部追缴
    confirmZjWeibuView(row) {
      // 弹出界面填写
      this.zjOpenWaibu = true;
      this.zjDatFromDisabledWaibu = true
      this.zjTitleWaibu = "修改确认追缴"
      const id = row.id
      this.$nextTick(() => {
        this.$refs.dialogformZjRefWaibu.init({ "flag": 'view', "id": id })
      })
    },
    // 外部追缴
    confirmZjWeibu(row) {
      // 弹出界面填写
      this.zjOpenWaibu = true;
      this.zjDatFromDisabledWaibu = false
      this.zjTitleWaibu = "修改确认追缴"
      const id = row.id
      this.$nextTick(() => {
        this.$refs.dialogformZjRefWaibu.init({ "flag": 'edit', "id": id })
      })
    },
    // 表单提交
    zjSubmitFormWaibu() {
      this.$refs.dialogformZjRefWaibu.submitFormValidate()
    },
    zjResSuccessWaibu() {
      this.zjOpenWaibu = false;
      this.getList();
    },
  }
};
</script>
<style lang="scss" scoped>
.app-form {
  padding: 10px;
  box-sizing: border-box;
}
.app-form .el-form-item {
  margin-right: 20px;
  margin-bottom: 10px;
}
.abnormal_hander {
  height: 44px;
  border-radius: 2px;
  margin-bottom: 20px;
  position: relative;
  .abnormal_hander_bj {
    width: 100%;
    height: 100%;
    background: #01a2a8;
    opacity: 0.06;
  }
  .abnormal_hander_pos {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    display: flex;
    padding-left: 20px;
    box-sizing: border-box;
    flex-direction: row;
    align-items: center;
    div {
      display: flex;
      flex-direction: row;
      align-items: center;
      margin-right: 50px;
      font-family: Microsoft YaHei;
      font-weight: 400;
      font-size: 14px;
      font-weight: 800;
      color: #333333;
    }
  }
}
</style>
