<template>
  <div class="app-container">
    <el-form :model="queryParams" ref="queryForm" :inline="true" label-width="auto" class="app-form" @submit.native.prevent>
      <RowLayout>

        <ColLayout :span="4">
          <el-form-item label="车牌颜色" prop="plateColor">
            <el-select class="searchWidthFixed" v-model="queryParams.plateColor" placeholder="请选择颜色" clearable size="small" style="width:115px">
              <el-option v-for="(item, key) in plateColorDictList" :key="key" :label="item.dictLabel" :value="item.dictValue" />
            </el-select>
          </el-form-item>
        </ColLayout>

        <ColLayout :span="4">
          <el-form-item label="车牌号" prop="carNoQuery">
            <el-input class="searchWidthFixed" v-model="queryParams.carNoQuery" placeholder="请输入车牌号" clearable size="small" @keyup.enter.native="getList" style="width:115px" />
          </el-form-item>
        </ColLayout>

        <ColLayout :span="4">
          <el-form-item label="稽查状态" prop="checkStatus">
            <el-select class="searchWidthFixed" v-model="queryParams.checkStatus" placeholder="请选择稽查状态" clearable size="small" style="width:115px">
              <el-option v-for="(item, key) in checkStatusDictList" :key="key" :label="item.dictLabel" :value="item.dictValue" />
            </el-select>
          </el-form-item>
        </ColLayout>

        <ColLayout :span="12">
          <el-form-item label="通行时间">
            <el-date-picker clearable size="small" v-model="queryParams.applyTime1" type="datetime" value-format="yyyy-MM-dd HH:mm:ss" placeholder="开始日期" placement="bottom-start">
            </el-date-picker>
            -
            <el-date-picker clearable size="small" v-model="queryParams.applyTime2" type="datetime" value-format="yyyy-MM-dd HH:mm:ss" placeholder="结束日期" placement="bottom-start">
            </el-date-picker>
          </el-form-item>
        </ColLayout>

        <ColLayout :span="12">
          <el-form-item label="路段" prop="sectionCode">
            <el-select size="small" v-model="queryParams.sectionCode" clearable filterable @change="getLuduan" style="width: 120px;margin-right: 10px;" placeholder="请选择" class="date-select">
              <el-option v-for="item in luduanTypeList" :key="item.sectionCode" :label="item.sectionName" :value="item.sectionCode">
              </el-option>
            </el-select>
            <el-select size="small" v-model="queryParams.type" clearable filterable @change="getTollGantryFwqList" style="width: 90px;margin: 0 10px;" placeholder="请选择" class="date-select">
              <el-option v-for="item in mapTypeList" :key="item.id" :label="item.title" :value="item.id">
              </el-option>
            </el-select>
            <el-select size="small" v-model="queryParams.code" clearable filterable style="width: 240px;margin: 0 10px;margin-right: 20px;" placeholder="请选择" class="date-select">
              <el-option v-for="item in mapTypeItemList" :key="item.code" :label="item.name" :value="item.code">
              </el-option>
            </el-select>
          </el-form-item>
        </ColLayout>

        <ColLayout :span="4">
          <el-form-item label="逃费类型" prop="escapedType">
            <el-select class="searchWidthFixed" v-model="queryParams.escapedType" placeholder="请选择逃费类型" clearable size="small" style="width:115px">
              <el-option v-for="(item, key) in escapedTypeDictList" :key="key" :label="item.dictLabel" :value="item.dictValue" />
            </el-select>
          </el-form-item>
        </ColLayout>

        <ColLayout :span="8">
          <el-form-item label="逃费场景" prop="backCol1">
            <el-select class="searchWidthFixed" v-model="queryParams.backCol1" placeholder="请选择逃费场景" clearable size="small" style="width:145px">
              <el-option v-for="(item, key) in escapedTfcjList" :key="key" :label="item.dictLabel" :value="item.dictValue" />
            </el-select>
          </el-form-item>
          <el-form-item>
            <el-button type="primary" icon="el-icon-search" size="mini" @click="doQuery">搜索</el-button>
            <el-button icon="el-icon-refresh" size="mini" @click="resetQuery">重置</el-button>
          </el-form-item>
        </ColLayout>

        <!--  <ColLayout :span="4">
          <el-form-item>
            <el-button type="primary" icon="el-icon-search" size="mini" @click="doQuery">搜索</el-button>
            <el-button icon="el-icon-refresh" size="mini" @click="resetQuery">重置</el-button>
          </el-form-item>
        </ColLayout> -->
      </RowLayout>
    </el-form>

    <xTable v-bind="fetchList" v-loading="loading" @handleCurrentChange="handleCurrentChange" @handleSizeChange="handleSizeChange" @handleSelectionChange="handleSelectionChange">
      <template #rightTool>
        <exportBtn ref="exportBtnRef" v-hasPermi="['manager:suspicious:export']" @sureSubmit="exportFn"></exportBtn>
      </template>
    </xTable>
    <!-- 添加或修改可疑车辆对话框 -->
    <el-dialog :title="title" :visible.sync="open" width="90%" append-to-body :close-on-click-modal="false">
      <dialogForm v-if="open" ref="dialogForm" @resSuccess="resSuccess" />
      <div slot="footer" class="dialog-footer">
        <el-button type="primary" @click="submitForm" v-if="!datFromDisabled">确 定</el-button>
        <el-button @click="open = false">取 消</el-button>
      </div>
    </el-dialog>

    <!-- 附件查看 -->
    <el-dialog :title="fileFormTitle" append-to-body :close-on-click-modal="false" :visible.sync="fileFormVisible" width="80%">
      <!-- 弹窗, 新增 / 修改 -->
      <CustomUploadForm v-if="fileFormVisible" ref="fileFormRef"></CustomUploadForm>
      <span slot="footer" class="dialog-footer">
        <el-button @click="fileFormVisible = false">取消</el-button>
      </span>
    </el-dialog>

    <!-- 确认核实 -->
    <el-dialog :title="zjTitle" :visible.sync="zjOpen" width="90%" append-to-body :close-on-click-modal="false">
      <dialogformZj v-if="zjOpen" ref="dialogformZjRef" @zjResSuccess="zjResSuccess" />
      <div slot="footer" class="dialog-footer">
        <el-button type="primary" @click="zjSubmitForm" v-if="!zjDatFromDisabled">确 定</el-button>
        <el-button @click="zjOpen = false">取 消</el-button>
      </div>
    </el-dialog>

  </div>
</template>

<script>

import { listSuspicious, delSuspicious, exportSuspicious } from "@/api/manager/suspicious";
import dialogForm from './index-form'
import dialogformZj from './index-form-check'
import { resetForm } from "@/utils/srx.js";
import xTable from "@/components/table/xTable";
import RowLayout from "@/layout/components/Cell/Row.vue";
import ColLayout from "@/layout/components/Cell/Col.vue";
import { doExport } from '@/utils/ruoyi.js'
import CustomUploadForm from '@/components/upload/customUploadForm.vue'
import { sectionList, tollGantryFwqList } from '@/api/bigscreen'
import exportBtn from '@/components/exportBtn/index-new.vue'
import dayjs from 'dayjs'
export default {
  name: "SuspiciousIndex",
  components: {
    xTable, dialogForm, RowLayout, ColLayout, CustomUploadForm, dialogformZj, exportBtn
  },
  data() {
    return {
      luduanTypeList: [],
      mapTypeList: [],
      mapTypeItemList: [],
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
      checkStatusDictList: [],
      escapedTfcjList: [],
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
        carNoQuery: null,
        code: null,
        type: '',
      },
      /** 表单参数 */
      fetchList: {
        rightTool: true,
        list: [],
        isMultiple: true,
        typeIndex: true,
        tableHeader: [
          /*   { label: '所属路段', name: 'sectionName', show: true, width: 100, overflowTool: true }, */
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
          /* 
                    {
                      label: '通行时间', name: 'inTime', show: true, width: 160, formatter: (row, col) => {
                        let str = '';
                        if (row.inTime) {
                          str += row.inTime + "-"
                        }
                        if (row.outTime) {
                          str += row.outTime
                        }
                        return str;
                      }
         }, */
          /*  {
             label: '入口站及出口站', name: 'inStation', show: true, width: 160, formatter: (row, col) => {
               let str = '';
               if (row.inStation) {
                 str += row.inStation + "至"
               }
               if (row.outStation) {
                 str += row.outStation
               }
               return str;
             }
           }, */
          {
            label: '经过门架时间', name: 'gantryTime', show: true, width: 175, formatter: (row, col) => {
              let str = '';
              if (row.gantryTime) {
                str += row.gantryTime + "</br><span style='color:#999;margin-right:8px;'>至</span>"
              }
              if (row.outGantryTime) {
                str += row.outGantryTime
              }
              return str;
            }
          },
          {
            label: '起始门架及终止门架', name: 'gantrytStation', show: true, width: 230, formatter: (row, col) => {
              let str = '';
              if (row.gantrytStation) {
                str += row.gantrytStation + "</br><span style='color:#999;margin-right:8px;'>至</span>"
              }
              if (row.outGantrytStation) {
                str += row.outGantrytStation
              }
              return str;
            }
          },
          { label: '轴数', name: 'carNum', show: true, overflowTool: true },
          { label: '通行标识', name: 'passType', show: true, overflowTool: true },
          {
            label: '逃费类型', name: 'escapedType', show: true, width: 130, overflowTool: true, formatter: (row, col) => {
              return this.getTableDicMore(this.escapedTypeDictList, row.escapedType ? row.escapedType.split(',') : []);
            }
          },
          {
            label: '是否可疑车辆', name: 'isExcept', show: true, width: 120, formatter: (row, col) => {
              return this.getTableDic(this.isSfDictList, row.isExcept);
            }
          },
          {
            label: '稽查状态', name: 'checkStatus', show: true, width: 120, formatter: (row, col) => {
              return this.getTableDic(this.checkStatusDictList, row.checkStatus);
            }
          },
          /*  {
             label: '逃费场景', name: 'backCol1', show: true, width: 120, formatter: (row, col) => {
               return this.getTableDic(this.escapedTfcjList, row.backCol1);
             }
           }, */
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
          pageSize: 10
        },
        total: 0,
        operates: {
          show: true,
          fixed: "right",
          width: '275px',
          list: [
            {
              label: '核实',
              type: 'text',
              icon: 'el-icon-edit',
              size: 'mini',
              filter: (row) => {
                return row.status === '0'
              },
              hasPermi: ['manager:suspicious:check'],
              method: (index, row) => {
                this.handleCheck(row)
              }
            },
            {
              label: '查看',
              type: 'text',
              icon: 'el-icon-view',
              size: 'mini',
              filter: (row) => {
                return true
              },
              hasPermi: ['manager:suspicious:query'],
              method: (index, row) => {
                this.handleView(row)
              }
            },
            /*  {
               label: '修改',
               type: 'text',
               icon: 'el-icon-edit',
               size: 'mini',
               filter: (row) => {
                 return row.status === '0'
               },
               hasPermi: ['manager:suspicious:edit'],
               method: (index, row) => {
                 this.handleUpdate(row)
               }
             }, */
            {
              label: '删除',
              type: 'text',
              icon: 'el-icon-delete',
              size: 'mini',
              filter: (row) => {
                return row.status === '0'
              },
              hasPermi: ['manager:suspicious:remove'],
              method: (index, row) => {
                this.handleDelete(row)
              }
            },

          ]
        },
        title: {
          show: true,
          list: [
            /*  {
               show: true,
               label: "新增",
               type: "primary",
               icon: "el-icon-plus",
               size: "mini",
               hasPermi: ['manager:suspicious:add'],
               method: () => {
                 this.handleAdd();
               }
             }, */
            /* {
              show: true,
              label: "导出",
              type: "warning",
              icon: "el-icon-download",
              size: "mini",
              hasPermi: ['manager:suspicious:export'],
              method: () => {
                this.handleExport();
              }
            }, */
          ]
        }
      },
    };
  },
  created() {



    this.getDictMore("car_type,car_vehicle,escaped_type,is_sf,car_color,data_source,cardirection,plate_color,run_type,check_status,escaped_tfcj").then((response) => {
      this.carTypeDictList = response.data.car_type
      this.carVehicleDictList = response.data.car_vehicle
      this.escapedTypeDictList = response.data.escaped_type
      this.isSfDictList = response.data.is_sf
      this.carColorDictList = response.data.car_color
      this.dataSourceDictList = response.data.data_source
      this.cardirectionDictList = response.data.cardirection
      this.plateColorDictList = response.data.plate_color
      this.runTypeDictList = response.data.run_type
      this.checkStatusDictList = response.data.check_status
      this.escapedTfcjList = response.data.escaped_tfcj
    });

    this.queryParams.checkStatus = '0'
    sectionList({}).then(res => {
      if (res.code == 200) {
        this.luduanTypeList = res.data
      }
    })
    this.getTollGantryFwqList()

    this.queryParamsDefault();

  },
  methods: {
    /** 查询条件默认 */
    queryParamsDefault() {
      this.queryParams.applyTime1 = dayjs().add(-2, 'day').format('YYYY-MM-DD 00:00:00')
      this.queryParams.applyTime2 = dayjs().add(-1, 'day').format('YYYY-MM-DD 00:00:00');
      this.getList();
    },
    /** 查询可疑车辆列表 */
    getList() {
      this.loading = true;
      let query = { ...this.queryParams }
      query.pageNum = this.fetchList.listQuery.page
      query.pageSize = this.fetchList.listQuery.pageSize
      listSuspicious(query).then(response => {
        this.fetchList.list = response.rows;
        this.fetchList.total = response.total;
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
      this.queryParams.checkStatus = '0';
      this.fetchList.listQuery.page = 1;
      this.queryParamsDefault();
      //  this.doQuery();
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
    exportFn(sonPageQuery) {
      let query = { ...this.queryParams }
      query.pageNum = sonPageQuery.pageNum
      query.pageSize = sonPageQuery.pageSize

      let surl = "/manager/suspicious/export";
      let fileName = "可疑车辆.xlsx";
      doExport(surl, query, fileName).finally(() => {
        this.$refs.exportBtnRef.exportSuccess()
      })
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
    },
    //获取收费站门架服务区列表
    getTollGantryFwqList() {
      this.queryParams.code = ''
      tollGantryFwqList({ type: this.queryParams.type, sectionCode: this.queryParams.sectionCode }).then(res => {
        if (res.code == 200) {
          console.log(res.data, 'getTollGantryFwqList')
          this.mapTypeItemList = res.data
        }
      })
    },
    // 获取路段数据
    getLuduan() {
      this.queryParams.type = ''
      this.queryParams.code = ''
      this.mapTypeItemList = []
      this.mapTypeList = [
        { id: 1, title: '收费站' },
        { id: 2, title: '门架' },
        { id: 3, title: '服务区' },
      ]
    },

  }
};
</script>
