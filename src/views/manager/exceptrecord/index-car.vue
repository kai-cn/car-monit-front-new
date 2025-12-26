<template>
  <div>
    <el-form :model="queryParams" ref="queryForm" :inline="true" label-width="auto" class="app-form" @submit.native.prevent>

      <el-form-item label="通行时间" prop="inTime">
        <el-date-picker clearable size="small" v-model="queryParams.applyTime1" type="datetime" value-format="yyyy-MM-dd HH:mm:ss" placeholder="开始日期" placement="bottom-start">
        </el-date-picker>
        至
        <el-date-picker clearable size="small" v-model="queryParams.applyTime2" type="datetime" value-format="yyyy-MM-dd HH:mm:ss" placeholder="结束日期" placement="bottom-start">
        </el-date-picker>
      </el-form-item>

      <!--  <el-form-item label="出口时间" prop="outTime">
        <el-date-picker clearable size="small" v-model="queryParams.applyTime3" type="datetime" value-format="yyyy-MM-dd HH:mm:ss" placeholder="开始日期" placement="bottom-start">
        </el-date-picker>
        至
        <el-date-picker clearable size="small" v-model="queryParams.applyTime4" type="datetime" value-format="yyyy-MM-dd HH:mm:ss" placeholder="结束日期" placement="bottom-start">
        </el-date-picker>
      </el-form-item> -->

      <el-form-item label="入口站" prop="inStation">
        <el-input class="searchWidthFixed" v-model="queryParams.inStation" placeholder="请输入入口站" clearable size="small" @keyup.enter.native="getList" />
      </el-form-item>

      <el-form-item label="出口站" prop="outStation">
        <el-input class="searchWidthFixed" v-model="queryParams.outStation" placeholder="请输入出口站" clearable size="small" @keyup.enter.native="getList" />
      </el-form-item>

      <el-form-item label="逃费类型" prop="escapedType">
        <el-select class="searchWidthFixed" v-model="queryParams.escapedType" placeholder="请选择逃费类型" clearable size="small">
          <el-option v-for="(item, key) in escapedTypeDictList" :key="key" :label="item.dictLabel" :value="item.dictValue" />
        </el-select>
      </el-form-item>

      <el-form-item label="状态" prop="status">
        <el-select class="searchWidthFixed" v-model="queryParams.status" placeholder="请选择状态" clearable size="small">
          <el-option v-for="(item, key) in supplementaryStatusList" :key="key" :label="item.dictLabel" :value="item.dictValue" />
        </el-select>
      </el-form-item>

      <el-form-item>
        <el-button type="primary" icon="el-icon-search" style="margin-right: 10px;" size="mini" @click="doQuery">搜索</el-button>
        <el-button icon="el-icon-refresh" size="mini" style="margin-right: 10px;" @click="resetQuery">重置</el-button>
        <el-button size="mini" type="warning" plain icon="el-icon-download" @click="handleExport()">导出</el-button>
      </el-form-item>

      <!-- <el-form-item style="width: 100%;"> -->
      <div class="annie_box">
        <div></div>
        <div>
          <el-button size="mini" type="warning" style="margin-right: 10px;" @click="handleAdd" v-if="this.paras.optFlag === 'opt'">新增流水</el-button>
          <el-button size="mini" type="danger" style="margin-right: 10px;" @click="confirmZjWeibu()" v-if="this.paras.optFlag === 'opt'">外单位已追缴</el-button>
          <el-button size="mini" type="danger" style="margin-right: 10px;" @click="confirmZj()" v-if="this.paras.optFlag === 'opt'">确认追缴</el-button>

        </div>
      </div>

      <!-- </el-form-item> -->
    </el-form>
    <div class="abnormal_hander">
      <div class="abnormal_hander_bj"></div>
      <div class="abnormal_hander_pos">
        <div>
          <span>通行异常次数：</span>
          <span style="color: #FF3C1B; font-size: 20px;margin-left: 10px;">{{ exceptNum }}</span>
        </div>
        <!--  <div>
          <span>应缴金额：</span>
          <span style="color: #FF3C1B; font-size: 20px;margin-left: 10px;">￥{{ totalAmount }}</span>
        </div>
        <div>
          <span>收费金额：</span>
          <span style="color: #FF3C1B; font-size: 20px;margin-left: 10px;">￥{{ chargeAmount }}</span>
        </div> -->
        <div>
          <span>待补缴金额：</span>
          <span style="color: #FF3C1B; font-size: 20px;margin-left: 10px;">￥{{ exceptAmount }}</span>
        </div>
      </div>
    </div>
    <xTable v-bind="fetchList" v-loading="loading" @handleCurrentChange="handleCurrentChange" @handleSizeChange="handleSizeChange" @handleSelectionChange="handleSelectionChange" />
    <!-- 添加或修改异常车辆流水对话框 -->
    <el-dialog :title="title" :visible.sync="open" width="1000px" append-to-body :close-on-click-modal="false">
      <dialogForm v-if="open" ref="dialogForm" @resSuccess="resSuccess" />
      <div slot="footer" class="dialog-footer">
        <el-button type="primary" @click="submitForm" v-if="!datFromDisabled">确 定</el-button>
        <el-button @click="open = false">取 消</el-button>
      </div>
    </el-dialog>

    <!-- 确认补缴 -->
    <el-dialog :title="zjTitle" :visible.sync="zjOpen" width="88%" append-to-body :close-on-click-modal="false">
      <dialogformZj v-if="zjOpen" ref="dialogformZjRef" @zjResSuccess="zjResSuccess" />
      <div slot="footer" class="dialog-footer">
        <el-button type="primary" @click="zjSubmitForm" v-if="!zjDatFromDisabled">确 定</el-button>
        <el-button @click="zjOpen = false">取 消</el-button>
      </div>
    </el-dialog>

    <!-- 确认补缴外部 -->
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

import { listExceptrecordCarNo, delExceptrecord, exportExceptrecord, exceptRecordCount } from "@/api/manager/exceptrecord";
import dialogForm from './index-form'
import { resetForm } from "@/utils/srx.js";
import xTable from "@/components/table/xTable";
import RowLayout from "@/layout/components/Cell/Row.vue";
import ColLayout from "@/layout/components/Cell/Col.vue";
import { doExport } from '@/utils/ruoyi.js'
import dialogformZj from '@/views/manager/confimfree/index-form.vue';
import dialogformZjWaibu from '@/views/manager/confimfree/index-form-waibu.vue';
import { getConfimfreeEceptId } from "@/api/manager/confimfree";


export default {
  name: "ExceptrecordIndex",
  components: {
    xTable, dialogForm, RowLayout, ColLayout, dialogformZj, dialogformZjWaibu
  },
  data() {
    return {
      exceptNum: 0,
      exceptAmount: 0.0,
      totalAmount: 0.0,
      chargeAmount: 0.0,
      paras: {
        optFlag: null,
        carId: null,
        carNo: null,
        plateColor: null,
        carType: null,
        carVehicle: null,
        carNum: null,
      },
      // 弹出层标题
      zjTitle: "",
      // 是否显示弹出层
      zjOpen: false,
      zjDatFromDisabled: false,

      // 弹出层标题
      zjTitleWaibu: "",
      // 是否显示弹出层
      zjOpenWaibu: false,
      zjDatFromDisabledWaibu: false,

      // 选中数组
      selection: [],
      carTypeDictList: [],
      carVehicleDictList: [],
      runTypeDictList: [],
      escapedTypeDictList: [],
      supplementaryStatusList: [],
      /** 表单是否编辑 */
      datFromDisabled: false,
      /** 遮罩层 */
      loading: true,
      /** 弹出层标题 */
      title: "",
      /** 是否显示弹出层 */
      open: false,
      /** 查询参数 */
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        carId: null,
        carNo: null,
        carType: null,
        carVehicle: null,
        carNum: null,
        passType: null,
        inStationId: null,
        inStation: null,
        inTime: null,
        outStationId: null,
        outStation: null,
        outTime: null,
        totalAmount: null,
        chargeAmount: null,
        difAmount: null,
        escapedType: null,
        backCol1: null,
        backCol2: null,
        status: null,
        sort: null,
        epsId: null,
        tenantId: null,
        applyTime1: null,
        applyTime2: null,
        applyTime3: null,
        applyTime4: null,
        carNoQuery: null,
      },
      /** 表单参数 */
      fetchList: {
        rightTool: false,
        list: [],
        isMultiple: true,
        typeIndex: true,
        tableHeader: [
          { label: '车牌号', name: 'carNo', show: true, overflowTool: true, width: 100 },
          {
            label: '车型', name: 'carType', show: true, formatter: (row, col) => {
              return this.getTableDic(this.carTypeDictList, row.carType);
            }
          },
          /*  {
             label: '车种', name: 'carVehicle', show: true, formatter: (row, col) => {
               return this.getTableDic(this.carVehicleDictList, row.carVehicle);
             }
           }, 
          { label: '轴数', name: 'carNum', show: true, overflowTool: true },*/
          { label: '通行标识', name: 'passType', show: true, overflowTool: true },
          // {
          //   label: '通行标识', name: 'passType', show: true, formatter: (row, col) => {
          //     return this.getTableDic(this.runTypeDictList, row.passType);
          //   }
          // },
          { label: '入口站', name: 'inStation', show: true, overflowTool: true, width: 100 },
          { label: '入口时间', name: 'inTime', show: true, overflowTool: true, width: 160 },
          { label: '出口站', name: 'outStation', show: true, overflowTool: true, width: 100 },
          { label: '出口时间', name: 'outTime', show: true, overflowTool: true, width: 160 },
          { label: '应缴金额（元）', name: 'totalAmount', show: true, overflowTool: true, width: 120 },
          { label: '收费金额（元）', name: 'chargeAmount', show: true, overflowTool: true, width: 120 },
          { label: '差额（元）', name: 'difAmount', show: true, overflowTool: true, width: 100 },
          {
            label: '逃费类型', name: 'escapedType', show: true, width: 150, overflowTool: true, formatter: (row, col) => {
              return this.getTableDic(this.escapedTypeDictList, row.escapedType);
            }
          },
          {
            label: '状态', name: 'status', show: true, width: 120, formatter: (row, col) => {
              return this.getTableDic(this.supplementaryStatusList, row.status);
            }
          },
          { label: '录入单位以及用户', name: 'createInfo', show: true, overflowTool: true, width: 180 },
          { label: '录入时间', name: 'createTime', show: true, overflowTool: true, width: 170 },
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
                this.handleView(row)
              }
            },
            {
              label: '修改',
              type: 'text',
              icon: 'el-icon-edit',
              size: 'mini',
              filter: (row) => {
                return this.paras.optFlag === 'opt' && row.status === '0'
              },
              method: (index, row) => {
                this.handleUpdate(row)
              }
            },
            {
              label: '删除',
              type: 'text',
              icon: 'el-icon-delete',
              size: 'mini',
              filter: (row) => {
                return this.paras.optFlag === 'opt' && row.status === '0'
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
    this.getDictMore("car_type,car_vehicle,run_type,escaped_type,supplementary_status").then((response) => {
      this.carTypeDictList = response.data.car_type
      this.carVehicleDictList = response.data.car_vehicle
      this.runTypeDictList = response.data.run_type
      this.escapedTypeDictList = response.data.escaped_type
      this.supplementaryStatusList = response.data.supplementary_status
    });
    this.queryParams.status = '0'

  },
  methods: {
    openTable(paraData) {
      this.paras = paraData;
      this.getList();
    },
    /** 查询异常车辆流水列表 */
    getList() {
      this.loading = true;
      this.queryParams.carNo = this.paras.carNo;
      let query = { ...this.queryParams }
      query.pageNum = this.fetchList.listQuery.page
      query.pageSize = this.fetchList.listQuery.pageSize
      listExceptrecordCarNo(query).then(response => {
        this.fetchList.list = response.rows;
        this.fetchList.total = response.total;
        this.loading = false;
        this.getListCount();
      });
    },
    getListCount() {
      exceptRecordCount({ 'carNo': this.paras.carNo, 'status': this.queryParams.status }).then(response => {
        let countData = response.data;
        if (countData) {
          this.exceptNum = countData.exceptNum;
          this.exceptAmount = countData.exceptAmount;
          this.totalAmount = countData.totalAmount;
          this.chargeAmount = countData.chargeAmount;
        } else {
          this.exceptNum = 0;
          this.exceptAmount = 0;
          this.totalAmount = 0;
          this.chargeAmount = 0;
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
      this.queryParams.status = '0';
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
      this.title = "添加异常车辆流水";
      this.$nextTick(() => {
        this.$refs.dialogForm.init({ "flag": 'addNew', "id": '', "paras": this.paras })
      })
    },
    /** 修改按钮操作 */
    handleUpdate(row) {
      this.open = true;
      this.datFromDisabled = false
      this.title = "修改异常车辆流水"
      const id = row.id
      this.$nextTick(() => {
        this.$refs.dialogForm.init({ "flag": 'edit', "id": id })
      })
    },
    /** 查看按钮操作 */
    handleView(row) {
      this.open = true;
      this.datFromDisabled = true
      this.title = "查看异常车辆流水"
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
      delExceptrecord(id).then(() => {
        this.doQuery();
        this.msgSuccess("删除成功");
      });
    },
    /** 导出按钮操作 */
    handleExport() {
      const queryParams = this.queryParams;
      this.$confirm('是否确认导出所有异常车辆流水数据项?', "警告", {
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
      let surl = "/manager/exceptrecord/export";
      let fileName = "追缴清单.xlsx";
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
    // 确认补缴
    confirmZj() {
      if (this.selection.length > 0) {
        let exceptIds = '';
        for (let i = 0; i < this.selection.length; i++) {
          exceptIds += this.selection[i].id + ",";
        }
        getConfimfreeEceptId(exceptIds).then(response => {
          if (response.code === 200) {
            // 弹出界面填写
            this.zjOpen = true;
            this.zjDatFromDisabled = false;
            this.zjTitle = "确认追缴";
            this.$nextTick(() => {
              this.$refs.dialogformZjRef.init({ "flag": 'confimBj', "id": response.data })
            })
          }
        })
      } else {
        this.msgWarning('请至少选择一条异常流水！');
      }
    },
    // 表单提交
    zjSubmitForm() {
      this.$refs.dialogformZjRef.submitFormValidate()
    },
    zjResSuccess() {
      this.zjOpen = false;
      this.getList();
    },
    // 外部追缴
    confirmZjWeibu() {
      if (this.selection.length > 0) {
        let exceptIds = '';
        for (let i = 0; i < this.selection.length; i++) {
          exceptIds += this.selection[i].id + ",";
        }
        getConfimfreeEceptId(exceptIds).then(response => {
          if (response.code === 200) {
            // 弹出界面填写
            this.zjOpenWaibu = true;
            this.zjDatFromDisabledWaibu = false;
            this.zjTitleWaibu = "确认外单位已追缴";
            this.$nextTick(() => {
              this.$refs.dialogformZjRefWaibu.init({ "flag": 'confimBj', "id": response.data })
            })
          }
        })
      } else {
        this.msgWarning('请至少选择一条异常流水！');
      }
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
.annie_box {
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.abnormal_hander {
  height: 44px;
  border-radius: 2px;
  margin-bottom: 20px;
  position: relative;
  .abnormal_hander_bj {
    width: 100%;
    height: 100%;
    background: #ff3c1b;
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