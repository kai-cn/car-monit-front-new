<template>
  <div class="app-container">
    <el-form :model="queryParams" ref="queryForm" label-width="auto" class="app-form" @submit.native.prevent label-position="left">
      <RowLayout>
        <ColLayout :span="6">
          <el-form-item label="车牌号" prop="carNoQuery">
            <el-input class="searchWidthFixed" v-model="queryParams.carNoQuery" placeholder="请输入车牌号" clearable size="small" @keyup.enter.native="getList" />
          </el-form-item>
        </ColLayout>
        <!-- <ColLayout :span="6">
          <el-form-item label="车型" prop="carType">
            <el-select class="searchWidthFixed" v-model="queryParams.carType" placeholder="请选择车型" clearable size="small">
              <el-option v-for="(item, key) in carTypeDictList" :key="key" :label="item.dictLabel" :value="item.dictValue" />
            </el-select>
          </el-form-item>
        </ColLayout>
        <ColLayout :span="6">
          <el-form-item label="车种" prop="carVehicle">
            <el-select class="searchWidthFixed" v-model="queryParams.carVehicle" placeholder="请选择车种" clearable size="small">
              <el-option v-for="(item, key) in carVehicleDictList" :key="key" :label="item.dictLabel" :value="item.dictValue" />
            </el-select>
          </el-form-item>
        </ColLayout> -->

        <ColLayout :span="6">
          <el-form-item label="逃费类型" prop="escapedType">
            <el-select class="searchWidthFixed" v-model="queryParams.escapedType" placeholder="请选择逃费类型" clearable size="small">
              <el-option v-for="(item, key) in escapedTypeDictList" :key="key" :label="item.dictLabel" :value="item.dictValue" />
            </el-select>
          </el-form-item>
        </ColLayout>

        <!--   <ColLayout :span="6">
          <el-form-item label="车俩实时状态" prop="status">
            <el-select class="searchWidthFixed" v-model="queryParams.status" placeholder="请选择车俩实时状态" clearable size="small">
              <el-option v-for="(item, key) in carRunStatusDictList" :key="key" :label="item.dictLabel" :value="item.dictValue" />
            </el-select>
          </el-form-item>
        </ColLayout>
 -->

        <ColLayout :span="12">
          <el-form-item label="录入时间">
            <el-date-picker clearable size="small" v-model="queryParams.applyTime1" type="date" value-format="yyyy-MM-dd" placeholder="开始日期" placement="bottom-start">
            </el-date-picker>
            -
            <el-date-picker clearable size="small" v-model="queryParams.applyTime2" type="date" value-format="yyyy-MM-dd" placeholder="结束日期" placement="bottom-start">
            </el-date-picker>
          </el-form-item>
        </ColLayout>
      </RowLayout>
      <RowLayout>
        <ColLayout :span="12">
          <el-form-item label="录入单位" prop="createInfo">
            <el-input class="searchWidthFixed" v-model="queryParams.createInfo" placeholder="请输入录入单位" clearable size="small" @keyup.enter.native="getList" />
          </el-form-item>
        </ColLayout>

        <ColLayout :span="12">
          <el-form-item>
            <el-button type="primary" icon="el-icon-search" size="mini" @click="doQuery">搜索</el-button>
            <el-button icon="el-icon-refresh" size="mini" @click="resetQuery">重置</el-button>
          </el-form-item>
        </ColLayout>
      </RowLayout>
    </el-form>

    <xTable v-bind="fetchList" v-loading="loading" @handleCurrentChange="handleCurrentChange" @handleSizeChange="handleSizeChange" @handleSelectionChange="handleSelectionChange">
      <template #rightTool>
        <el-button type="danger" icon="el-icon-delete" size="mini" v-hasPermi="['manager:carinfo:remove']" @click="handleDeleteMore()">批量删除</el-button>
        <el-button type="warning" icon="el-icon-download" size="mini" v-hasPermi="['manager:carinfo:export']" @click="handleExport()">导出</el-button>

      </template>
    </xTable>

    <templatUpload v-bind="templateUploadData" v-if="templateUploadData.show" @closeDialog="templateUploadData.show = false" @uploadSuccess="uploadSuccess" />

    <!-- 添加或修改重点车辆库对话框 -->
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

  </div>
</template>

<script>

import { listCarinfo, delCarinfo, exportCarinfo } from "@/api/manager/carinfo";
import dialogForm from './index-form'
import { resetForm } from "@/utils/srx.js";
import xTable from "@/components/table/xTable";
import RowLayout from "@/layout/components/Cell/Row.vue";
import ColLayout from "@/layout/components/Cell/Col.vue";
import CustomUploadForm from '@/components/upload/customUploadForm.vue'
import { doExport } from '@/utils/ruoyi.js'
import templatUpload from '@/components/FileUpload/templateUpload'


export default {
  name: "CarinfoIndex",
  components: {
    xTable, dialogForm, RowLayout, ColLayout, CustomUploadForm, templatUpload
  },
  data() {
    return {
      templateUploadData: {
        show: false,
        action: process.env.VUE_APP_BASE_API + '/manager/carinfo/import',
        accept: "xlsx,xls",
        limit: 1,
        downloadUrl: '/downTemplate/carinfo',
        downloadName: '重点车辆库.xlsx'
      },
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
      carRunStatusDictList: [],
      // 选中数组
      selection: [],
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
        carNo: null,
        carType: null,
        carVehicle: null,
        carNum: null,
        escapedType: null,
        escapedTypeName: null,
        escapedAmount: null,
        escapedNum: null,
        returnAmount: null,
        isWhite: null,
        whiteRemark: null,
        fileIds: null,
        brand: null,
        plateColor: null,
        plateType: null,
        carColor: null,
        dataSource: null,
        dataSourceName: null,
        lastPassTime: null,
        lastPassPicture: null,
        lastPassType: null,
        lastPassAddress: null,
        lastPassLongitude: null,
        lastPassLatitude: null,
        lastPassCardirection: null,
        roadSectionId: null,
        roadSectionName: null,
        nextPassTime: null,
        nextPassType: null,
        nextPassAddress: null,
        nextPassLongitude: null,
        nextPassLatitude: null,
        orgId: null,
        orgName: null,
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
      /** 表单参数 */
      fetchList: {
        rightTool: true,
        list: [],
        isMultiple: true,
        typeIndex: true,
        tableHeader: [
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
          /* {
            label: '车种', name: 'carVehicle', show: true, formatter: (row, col) => {
              return this.getTableDic(this.carVehicleDictList, row.carVehicle);
            }
          },
          { label: '轴数', name: 'carNum', show: true, overflowTool: true }, */
          {
            label: '逃费类型', name: 'escapedType', show: true, width: 130, overflowTool: true, formatter: (row, col) => {
              return this.getTableDicMore(this.escapedTypeDictList, row.escapedType ? row.escapedType.split(',') : []);
            }
          },
          { label: '逃费金额（元）', name: 'escapedAmount', show: true, overflowTool: true, width: 120 },
          /*  {
             label: '车辆实时状态', name: 'status', show: true, width: 120, formatter: (row, col) => {
               return this.getTableDic(this.carRunStatusDictList, row.status);
             }
           }, */
          { label: '录入单位以及用户', name: 'createInfo', show: true, overflowTool: true, width: 180 },
          { label: '录入时间', name: 'createTime', show: true, overflowTool: true, width: 170 },

          {
            label: '图片', name: 'fileIds', show: true, overflowTool: true,
            formatter: (row, col) => {
              if (row.fileIds) {
                return `<a class="el-tag el-tag--success" style="cursor:pointer;margin:5px 2px;">查看附件</a>`;
              } else {
                return `<a class="el-tag el-tag--info" style="cursor:default;margin:5px 2px;">暂无附件</a>`;
              }
            },
            method: (row, col) => {
              if (row.fileIds) {
                this.fileView(row, 'view')
              }
            },
          },

          { label: '备注', name: 'remark', show: true, width: 150, overflowTool: true },
        ],
        listQuery: {
          page: 1,
          pageSize: 10
        },
        total: 0,
        operates: {
          show: true,
          fixed: "right",
          width: '245px',
          list: [
            {
              label: '查看',
              type: 'text',
              icon: 'el-icon-view',
              size: 'mini',
              filter: (row) => {
                return true
              },
              hasPermi: ['manager:carinfo:query'],
              method: (index, row) => {
                this.handleView(row)
              }
            },
            {
              label: '追缴',
              type: 'text',
              icon: 'el-icon-edit',
              size: 'mini',
              filter: (row) => {
                return true
              },
              hasPermi: ['manager:carinfo:query'],
              method: (index, row) => {
                this.confirmZj(row)
              }
            },
            /* {
              label: '业务处理',
              type: 'text',
              icon: 'el-icon-edit',
              size: 'mini',
              filter: (row) => {
                return true
              },
              hasPermi: ['manager:carinfo:edit'],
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
                return true
              },
              hasPermi: ['manager:carinfo:remove'],
              method: (index, row) => {
                this.handleDelete(row)
              }
            }
          ]
        },
        title: {
          show: true,
          list: [
            {
              show: true,
              label: "新增",
              type: "primary",
              icon: "el-icon-plus",
              size: "mini",
              hasPermi: ['manager:carinfo:add'],
              method: () => {
                this.handleAdd();
              }
            },
            /* {
              show: true,
              label: "导出",
              type: "warning",
              icon: "el-icon-download",
              size: "mini",
              hasPermi: ['manager:carinfo:export'],
              method: () => {
                this.handleExport();
              }
            }, */
            {
              show: true,
              label: "车辆导入",
              type: "warning",
              icon: "el-icon-upload",
              size: "mini",
              hasPermi: ['manager:carinfo:add'],
              method: () => {
                this.templateUploadData.action = process.env.VUE_APP_BASE_API + '/manager/carinfo/import';
                this.templateUploadData.downloadUrl = '/downTemplate/carinfo';
                this.templateUploadData.downloadName = '重点车辆导入.xlsx';
                this.templateUploadData.show = true
              }
            },
            {
              show: true,
              label: "追缴流水导入",
              type: "warning",
              icon: "el-icon-upload",
              size: "mini",
              hasPermi: ['manager:carinfo:add'],
              method: () => {
                this.templateUploadData.action = process.env.VUE_APP_BASE_API + '/manager/exceptrecord/import';
                this.templateUploadData.downloadUrl = '/downTemplate/carExcept';
                this.templateUploadData.downloadName = '追缴流水导入.xlsx';
                this.templateUploadData.show = true
              }
            },
          ]
        }
      },
    };
  },
  created() {
    this.getDictMore("car_type,car_vehicle,escaped_type,is_sf,car_color,data_source,cardirection,plate_color,car_run_status").then((response) => {
      this.carTypeDictList = response.data.car_type
      this.carVehicleDictList = response.data.car_vehicle
      this.escapedTypeDictList = response.data.escaped_type
      this.isSfDictList = response.data.is_sf
      this.carColorDictList = response.data.car_color
      this.dataSourceDictList = response.data.data_source
      this.cardirectionDictList = response.data.cardirection
      this.plateColorDictList = response.data.plate_color
      this.carRunStatusDictList = response.data.car_run_status
    });
    this.getList();
  },
  methods: {
    /** 查询重点车辆库列表 */
    getList() {
      this.loading = true;
      let query = { ...this.queryParams }
      query.pageNum = this.fetchList.listQuery.page
      query.pageSize = this.fetchList.listQuery.pageSize
      listCarinfo(query).then(response => {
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
      this.title = "添加重点车辆库";
      this.$nextTick(() => {
        this.$refs.dialogForm.init({ "flag": 'add', "id": '' })
      })
    },
    /** 修改按钮操作 */
    handleUpdate(row) {
      this.open = true;
      this.datFromDisabled = false
      this.title = "修改重点车辆库"
      const id = row.id
      this.$nextTick(() => {
        this.$refs.dialogForm.init({ "flag": 'edit', "id": id })
      })
    },
    /** 修改按钮操作 */
    confirmZj(row) {
      this.open = true;
      this.datFromDisabled = false
      this.title = "车辆追缴"
      const id = row.id
      this.$nextTick(() => {
        this.$refs.dialogForm.init({ "flag": 'edit', "id": id, "others": 'zj' })
      })
    },
    /** 查看按钮操作 */
    handleView(row) {
      this.open = true;
      this.datFromDisabled = true
      this.title = "查看重点车辆库"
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
    /** 删除按钮操作 */
    handleDeleteMore() {
      let ids = '';
      if (this.selection.length > 0) {
        for (let i = 0; i < this.selection.length; i++) {
          ids += this.selection[i].id + ",";
        }
        ids = ids.substring(0, ids.length - 1);
      } else {
        this.msgWarning('请至少选择一条');
        return
      }

      this.$confirm('是否确认删除该数据吗?', "警告", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning"
      }).then(() => {
        this.delFn(ids);
      }).catch(() => {
        this.msgInfo("已取消删除");
      });
    },
    delFn(id) {
      delCarinfo(id).then(() => {
        this.doQuery();
        this.msgSuccess("删除成功");
      });
    },
    /** 导出按钮操作 */
    handleExport() {
      const queryParams = this.queryParams;
      this.$confirm('确认要导出吗?', "警告", {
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
      const queryParams = this.queryParams;
      let surl = "/manager/carinfo/export";
      let fileName = "重点车辆库.xlsx";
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
    uploadSuccess(res) {
      this.msgSuccess("导入成功！");
      this.templateUploadData.show = false
      this.getList();
    },
  }
};
</script>

