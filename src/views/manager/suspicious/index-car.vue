<template>
  <div>
    <el-form :model="queryParams" ref="queryForm" :inline="true" label-width="auto" class="app-form" @submit.native.prevent>
      <!-- <el-form-item label="所属路段" prop="sectionName">
        <el-input class="searchWidthFixed" v-model="queryParams.sectionName" placeholder="请输入车牌号" clearable size="small" @keyup.enter.native="getList" />
      </el-form-item>
      <el-form-item label="逃费类型" prop="escapedType">
        <el-select class="searchWidthFixed" v-model="queryParams.escapedType" placeholder="请选择逃费类型" clearable size="small">
          <el-option v-for="(item, key) in escapedTypeDictList" :key="key" :label="item.dictLabel" :value="item.dictValue" />
        </el-select>
      </el-form-item> -->
      <el-form-item label="通行时间">
        <el-date-picker clearable size="small" v-model="queryParams.applyTime1" type="datetime" value-format="yyyy-MM-dd HH:mm:ss" placeholder="开始日期" placement="bottom-start">
        </el-date-picker>
        至
        <el-date-picker clearable size="small" v-model="queryParams.applyTime2" type="datetime" value-format="yyyy-MM-dd HH:mm:ss" placeholder="结束日期" placement="bottom-start">
        </el-date-picker>
      </el-form-item>
      <el-form-item>
        <el-button type="primary" icon="el-icon-search" style="margin-right: 10px;" size="mini" @click="doQuery">搜索</el-button>
        <el-button icon="el-icon-refresh" size="mini" style="margin-right: 10px;" @click="resetQuery">重置</el-button>
        <el-button size="mini" type="warning" plain icon="el-icon-download" @click="handleExport()">导出</el-button>
      </el-form-item>
    </el-form>
    <div class="evidence_box" v-for="(form,index) in fetchList.list">
      <div class="evidence_hander">通行异常{{ index+1 }}</div>
      <!--  <div class="evidence_list">
        <div class="evidence_list_item">
          <div class="evidence_list_left">所属路段：</div>
          <div class="evidence_list_right">{{ form.sectionName}}</div>
        </div>
        <div class="evidence_list_item">
          <div class="evidence_list_left">通行标识：</div>
          <div class="evidence_list_right">{{ getTableDic(runTypeDictList, form.passType)}}</div>
        </div>
        <div class="evidence_list_item">
          <div class="evidence_list_left">异常通行门架次数：</div>
          <div class="evidence_list_right">{{ form.escapedNum }}</div>
        </div>
      </div> -->
      <div class="evidence_list">
        <div class="evidence_list_item">
          <div class="evidence_list_left">入口站：</div>
          <div class="evidence_list_right">{{ form.inStation }}</div>
        </div>
        <div class="evidence_list_item">
          <div class="evidence_list_left">入口时间：</div>
          <div class="evidence_list_right">{{ form.inTime }}</div>
        </div>
        <div class="evidence_list_item">
          <div class="evidence_list_left">出口站：</div>
          <div class="evidence_list_right">{{ form.outStation }}</div>
        </div>
        <div class="evidence_list_item">
          <div class="evidence_list_left">出口时间：</div>
          <div class="evidence_list_right">{{ form.outTime }}</div>
        </div>
      </div>
      <div class="evidence_list">
        <div class="evidence_list_item">
          <div class="evidence_list_left">起始门架：</div>
          <div class="evidence_list_right">{{ form.gantrytStation }}</div>
        </div>
        <div class="evidence_list_item">
          <div class="evidence_list_left">起始经过时间：</div>
          <div class="evidence_list_right">{{ form.gantryTime }}</div>
        </div>
        <div class="evidence_list_item">
          <div class="evidence_list_left">终止门架：</div>
          <div class="evidence_list_right">{{ form.outGantrytStation }}</div>
        </div>
        <div class="evidence_list_item">
          <div class="evidence_list_left">终止经过时间：</div>
          <div class="evidence_list_right">{{ form.outGantryTime }}</div>
        </div>
      </div>
      <div class="evidence_hander">核实信息</div>
      <div class="evidence_list">
        <div class="evidence_list_item" style="width: 100%;">
          <div class="evidence_list_left">核实结果：</div>
          <div class="evidence_list_right">
            {{ getTableDicCustom(checkResultArr, form.isExcept,'label','value')}}
          </div>
        </div>
      </div>
      <div class="evidence_list">
        <div class="evidence_list_item" style="width: 100%;">
          <div class="evidence_list_left">备注：</div>
          <div class="evidence_list_right">
            {{ form.exceptRemark}}
          </div>
        </div>
      </div>
      <div class="evidence_list">
        <div class="evidence_list_item" style="width: 100%;">
          <div class="evidence_list_left">图片：</div>
          <div class="evidence_list_right">
            <CustomUpload ref="uploadRef" v-bind="form.uploadData" />
          </div>
        </div>
      </div>
      <el-row :gutter="24" v-if="form.isExcept === '1'">
        <el-col :span="24">
          <editTable v-bind="form.fetchListInfo" />
        </el-col>
      </el-row>
    </div>
    <div class="evidence_box_wu" v-show="fetchList.list.length==0">暂无数据</div>
    <!-- <xTable v-bind="fetchList" v-loading="loading" @handleCurrentChange="handleCurrentChange" @handleSizeChange="handleSizeChange" @handleSelectionChange="handleSelectionChange" /> -->
    <!-- 添加或修改可疑车辆对话框 -->
    <el-dialog :title="title" :visible.sync="open" width="90%" append-to-body :close-on-click-modal="false">
      <dialogForm v-if="open" ref="dialogForm" @resSuccess="resSuccess" />
      <div slot="footer" class="dialog-footer">
        <el-button type="primary" @click="submitForm" v-if="!datFromDisabled">确 定</el-button>
        <el-button @click="open = false">取 消</el-button>
      </div>
    </el-dialog>

  </div>
</template>

<script>

import { listSuspiciousFileCarNo, delSuspicious, exportSuspicious } from "@/api/manager/suspicious";
import dialogForm from './index-form'
import editTable from '@/components/table/editTable';
import dialogformZj from './index-form-check'
import { resetForm } from "@/utils/srx.js";
import xTable from "@/components/table/xTable";
import RowLayout from "@/layout/components/Cell/Row.vue";
import ColLayout from "@/layout/components/Cell/Col.vue";
import { doExport } from '@/utils/ruoyi.js'
import CustomUpload from '@/components/upload/customUpload.vue'
import CustomUploadForm from '@/components/upload/customUploadForm.vue'
import { getCarinfo, addCarinfo, updateCarinfo } from "@/api/manager/carinfo";

export default {
  name: "SuspiciousIndex",
  components: {
    xTable, dialogForm, RowLayout, ColLayout, CustomUploadForm, dialogformZj, CustomUpload, editTable
  },
  data() {
    return {
      checkResultArr: [
        { label: "确认逃费", value: "1" },
        { label: "无逃费", value: "0" },
      ],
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
      fileBtnloading: false,
      fileFormTitle: '',
      fileFormVisible: false,
      carTypeDictList: [],
      carVehicleDictList: [],
      escapedTypeDictList: [],
      isSfDictList: [],
      carColorDictList: [],
      dataSourceDictList: [],
      cardirectionDictList: [],
      plateColorDictList: [],
      runTypeDictList: [],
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
        plateColor: null,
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
        gantryStationId: null,
        gantrytStation: null,
        gantryTime: null,
        fileIds: null,
        outGantryStationId: null,
        outGantrytStation: null,
        outGantryTime: null,
        outFileIds: null,
        escapedType: null,
        escapedTypeName: null,
        escapedNum: null,
        isExcept: null,
        checkStatus: null,
        orgId: null,
        orgName: null,
        isWhite: null,
        whiteRemark: null,
        roadCode: null,
        roadName: null,
        sectionCode: null,
        sectionName: null,
        trackJosn: null,
        backCol1: null,
        backCol2: null,
        status: null,
        sort: null,
        epsId: null,
        tenantId: null,
        applyTime1: '',
        applyTime2: '',
        carNoQuery: null
      },
      uploadData: {
        accept: '.xlsx,.xls,.pdf,.doc,.docx,.png,.jpg,.jpeg,.zip,.jar,.rar',
        uploadBtnShow: false,
        isView: true,
        ids: '',
        limit: 5,
      },
      // 处理信息
      /** 表单参数 */
      fetchList: {
        rightTool: false,
        list: [],
        isMultiple: true,
        typeIndex: true,
        tableHeader: [
          { label: '所属路段', name: 'sectionName', show: true, width: 100, overflowTool: true },
          {
            label: '车牌颜色', name: 'plateColor', show: true, formatter: (row, col) => {
              return this.getTableDic(this.plateColorDictList, row.plateColor);
            }
          },
          { label: '车牌号', name: 'carNo', show: true, width: 100, overflowTool: true },
          {
            label: '车型', name: 'carType', show: true, formatter: (row, col) => {
              return this.getTableDic(this.carTypeDictList, row.carType);
            }
          },
          {
            label: '车种', name: 'carVehicle', show: true, formatter: (row, col) => {
              return this.getTableDic(this.carVehicleDictList, row.carVehicle);
            }
          },
          { label: '轴数', name: 'carNum', show: true, overflowTool: true },
          {
            label: '通行标识', name: 'passType', show: true, formatter: (row, col) => {
              return this.getTableDic(this.runTypeDictList, row.passType);
            }
          },
          {
            label: '起始门架及时间', name: 'gantrytStation', show: true, overflowTool: true, width: 140, formatter: (row, col) => {
              let str = '';
              if (row.gantrytStation) {
                str += row.gantrytStation + " "
              }
              if (row.gantryTime) {
                str += row.gantryTime + " "
              }
              return str;
            }
          },
          {
            label: '终止门架及时间', name: 'outGantrytStation', show: true, overflowTool: true, width: 140, formatter: (row, col) => {
              let str = '';
              if (row.outGantrytStation) {
                str += row.outGantrytStation + " "
              }
              if (row.outGantrytStation) {
                str += row.outGantrytStation + " "
              }
              return str;
            }
          },

          { label: '异常通行门架次数', name: 'escapedNum', show: true, overflowTool: true, width: 135 },
          {
            label: '逃费类型', name: 'escapedType', show: true, width: 130, overflowTool: true, formatter: (row, col) => {
              return this.getTableDicMore(this.escapedTypeDictList, row.escapedType ? row.escapedType.split(',') : []);
            }
          },
          {
            label: '是否可疑车俩', name: 'isExcept', show: true, width: 120, formatter: (row, col) => {
              return this.getTableDic(this.isSfDictList, row.isExcept);
            }
          },
          {
            label: '是否核实', name: 'checkStatus', show: true, formatter: (row, col) => {
              return this.getTableDic(this.isSfDictList, row.checkStatus);
            }
          },
          /*   {
              label: '是否追缴', name: 'isWhite', show: true, width: 120, formatter: (row, col) => {
                return this.getTableDic(this.isSfDictList, row.status);
              }
            }, */
          { label: '备注', name: 'remark', show: true, width: 120, overflowTool: true },
          { label: '录入时间', name: 'createTime', show: true, overflowTool: true, width: 170 },
        ],
        listQuery: {
          page: 1,
          pageSize: 100
        },

        total: 0,
        operates: {
          show: false,
          fixed: "right",
          width: '275px',
          list: [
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
    this.getDictMore("car_type,car_vehicle,escaped_type,is_sf,car_color,data_source,cardirection,plate_color,run_type").then((response) => {
      this.carTypeDictList = response.data.car_type
      this.carVehicleDictList = response.data.car_vehicle
      this.escapedTypeDictList = response.data.escaped_type
      this.isSfDictList = response.data.is_sf
      this.carColorDictList = response.data.car_color
      this.dataSourceDictList = response.data.data_source
      this.cardirectionDictList = response.data.cardirection
      this.plateColorDictList = response.data.plate_color
      this.runTypeDictList = response.data.run_type
    });
  },
  methods: {
    init({ flag, id }) {
      this.flag = flag
      let o = {
        'add': () => {
          this.datFromDisabled = false
          // 附件
          this.uploadData.isView = false
          this.uploadData.ids = ''
        },
        'edit': () => {
          this.datFromDisabled = false
          // 附件
          this.uploadData.isView = false
          this.getData(id)
        },
        'view': () => {
          this.datFromDisabled = true
          // 附件
          this.uploadData.isView = true
          this.getData(id)
        }
      }
      o[flag]()
    },
    // 修改时回显数据
    getData(id) {
      getCarinfo(id).then(response => {
        this.form = response.data;
        // 回显附件
        this.uploadData.ids = this.form.fileIds || '';
        this.form.escapedType = this.form.escapedType ? this.form.escapedType.split(',') : [];
        this.handleTabsClick();
      })
    },
    handleTabsClick() {
      let paraFlag = 'view';
      if (this.flag === 'add' || this.flag === 'edit') {
        paraFlag = 'opt'
      }
      let paras = {
        "optFlag": paraFlag,
        "carId": this.form.id,
        "carNo": this.form.carNo,
        "plateColor": this.form.plateColor,
        "carType": this.form.carType,
        "carVehicle": this.form.carVehicle,
        "carNum": this.form.carNum
      };
      if (this.$refs[this.activeName]) {
        this.$refs[this.activeName].openTable(paras);
      } else {
        this.$nextTick(() => {
          this.$refs[this.activeName].openTable(paras);
        })
      }
    },
    openTable(paraData) {
      this.paras = paraData;
      this.getList();
    },
    /** 查询可疑车辆列表 */
    getList() {
      this.loading = true;
      this.queryParams.carNo = this.paras.carNo;
      let query = { ...this.queryParams }
      query.pageNum = this.fetchList.listQuery.page
      query.pageSize = this.fetchList.listQuery.pageSize
      listSuspiciousFileCarNo(query).then(response => {
        this.fetchList.list = response.rows;
        this.fetchList.list.map(item => {
          item.uploadData = {
            accept: '.xlsx,.xls,.pdf,.doc,.docx,.png,.jpg,.jpeg,.zip,.jar,.rar',
            uploadBtnShow: false,
            isView: true,
            ids: item.exceptFileIds || '',
            limit: 5,
          }
          item.fetchListInfo = {
            list: item.checkList,
            isMultiple: false,
            typeIndex: true,
            tableHeader: [
              {
                label: '逃费类型', name: 'escapedType', show: true, formatter: (row, col) => {
                  return this.getTableDic(this.escapedTypeDictList, row.escapedType);
                }
              },
              { label: '收费金额（元）', name: 'chargeAmount', show: true },
              { label: '应缴金额（元）', name: 'totalAmount', show: true },
              { label: '差额（元）', name: 'difAmount', show: true },
            ],
          }
        })
        this.fetchList.total = response.total;
        // this.fetchListInfo.list = response.rows.
        this.loading = false;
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
      this.title = "添加可疑车辆";
      this.$nextTick(() => {
        this.$refs.dialogForm.init({ "flag": 'add', "id": '' })
      })
    },
    /** 修改按钮操作 */
    handleUpdate(row) {
      this.open = true;
      this.datFromDisabled = false
      this.title = "修改可疑车辆"
      const id = row.id
      this.$nextTick(() => {
        this.$refs.dialogForm.init({ "flag": 'edit', "id": id })
      })
    },
    /** 查看按钮操作 */
    handleView(row) {
      this.open = true;
      this.datFromDisabled = true
      this.title = "查看可疑车辆"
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
      delSuspicious(id).then(() => {
        this.doQuery();
        this.msgSuccess("删除成功");
      });
    },
    /** 导出按钮操作 */
    handleExport() {
      const queryParams = this.queryParams;
      this.$confirm('是否确认导出所有可疑车辆数据项?', "警告", {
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
      let surl = "/manager/suspicious/export";
      let fileName = "可疑车辆.xlsx";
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
      this.getList()
    },
    /** 查询 */
    doQuery() {
      this.fetchList.listQuery.page = 1;
      this.getList();
    },
    fileView(row, flag) {
      if (row.fileIds) {
        this.fileFormVisible = true
        this.fileFormTitle = '查看附件'
        this.$nextTick(() => {
          this.$refs.fileFormRef.init(flag, row.fileIds)
        })
      }
    },
    /** 修改按钮操作 */
    handleCheck(row) {
      this.zjOpen = true;
      this.zjDatFromDisabled = false;
      this.zjTitle = "核实";
      const id = row.id
      this.$nextTick(() => {
        this.$refs.dialogformZjRef.init({ "flag": 'check', "id": id })
      })
    },
    // 表单提交
    zjSubmitForm() {
      this.$refs.dialogformZjRef.submitFormValidate()
    },
    zjResSuccess() {
      this.zjOpen = false;
      this.getList();
    }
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
.evidence_hander_text {
  margin-top: 20px;
  padding-left: 20px;
  font-family: Microsoft YaHei;
  font-weight: bold;
  font-size: 16px;
  color: #000;
  margin-bottom: 20px;
}
.evidence_box_wu {
  width: 100%;
  height: 100px;
  text-align: center;
  line-height: 100px;
  font-size: 18px;
  color: #333333;
}
.evidence_box {
  padding: 20px;
  box-sizing: border-box;
  background: #ffffff;
  border-radius: 2px;
  border: 1px solid #dddddd;
  margin-bottom: 20px;
  .evidence_hander {
    font-family: Microsoft YaHei;
    font-weight: bold;
    font-size: 16px;
    color: #333333;
  }
  .evidence_list {
    display: flex;
    flex-direction: row;
    align-items: center;
    margin: 20px 0;
    .evidence_list_item {
      width: 25%;
      display: flex;
      flex-direction: row;
    }
    .evidence_list_left {
      width: 132px;
      font-family: Microsoft YaHei;
      text-align: right;
      font-weight: 400;
      font-size: 14px;
      color: #666666;
      margin-right: 10px;
    }
    .evidence_list_right {
      flex: 1;
      text-align: left;
      font-family: Microsoft YaHei;
      font-weight: 400;
      font-size: 14px;
      color: #333333;
    }
  }
}
</style>
