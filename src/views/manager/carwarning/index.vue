<template>
  <div class="app-container">
    <!-- <el-form :model="queryParams" ref="queryForm" :inline="true" label-width="auto" class="app-form" @submit.native.prevent>
      <RowLayout>
        <ColLayout :span="6">
          <el-form-item label="车牌号" prop="carNo">
            <el-input class="searchWidthFixed" v-model="queryParams.carNo" placeholder="请输入车牌号" clearable size="small" @keyup.enter.native="getList" />
          </el-form-item>
        </ColLayout>
        <ColLayout :span="6">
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
        </ColLayout>

        <ColLayout :span="6">
          <el-form-item label="门架名称" prop="gantrytStation">
            <el-input class="searchWidthFixed" v-model="queryParams.gantrytStation" placeholder="请输入门架名称" clearable size="small" @keyup.enter.native="getList" />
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
        <ColLayout :span="6">
          <el-form-item>
            <el-button type="primary" icon="el-icon-search" size="mini" @click="doQuery">搜索</el-button>
            <el-button icon="el-icon-refresh" size="mini" @click="resetQuery">重置</el-button>
          </el-form-item>
        </ColLayout>
      </RowLayout>
    </el-form> -->
    <div class="home_hander">
      <div class="search-label">路段</div>
      <el-select size="mini" v-model="queryParams.sectionCode" clearable filterable @change="getLuduan" style="width: 120px;margin-right: 10px;" placeholder="请选择" class="date-select">
        <el-option v-for="item in luduanTypeList" :key="item.sectionCode" :label="item.sectionName" :value="item.sectionCode">
        </el-option>
      </el-select>
      <el-select size="mini" v-model="queryParams.type" clearable filterable @change="getTollGantryFwqList" style="width: 90px;margin: 0 10px;" placeholder="请选择" class="date-select">
        <el-option v-for="item in mapTypeList" :key="item.id" :label="item.title" :value="item.id">
        </el-option>
      </el-select>
      <el-select size="mini" v-model="queryParams.code" clearable filterable style="width: 240px;margin: 0 10px;margin-right: 20px;" placeholder="请选择" class="date-select">
        <el-option v-for="item in mapTypeItemList" :key="item.code" :label="item.name" :value="item.code">
        </el-option>
      </el-select>
      <div class="search-label">逃费类型</div>
      <el-select size="mini" v-model="queryParams.escapedType" clearable filterable style="width: 120px;margin-right: 20px;" placeholder="请选择" class="date-select">
        <el-option v-for="item in escapedTypeDictList" :key="item.dictValue" :label="item.dictLabel" :value="item.dictValue">
        </el-option>
      </el-select>
      <el-input size="mini" v-model="queryParams.carNoQuery" clearable filterable placeholder="请输入车辆" class="date-select" style="width: 140px;margin-right: 20px;" />
      <el-button size="mini" type="primary" icon="el-icon-search" @click="doQuery">搜索</el-button>
       <el-button icon="el-icon-refresh" size="mini" @click="resetQuery">重置</el-button>
    </div>
    <xTable v-bind="fetchList" v-loading="loading" @handleCurrentChange="handleCurrentChange" @handleSizeChange="handleSizeChange" @handleSelectionChange="handleSelectionChange" />
    <!-- 添加或修改预警车辆对话框 -->
    <el-dialog :title="title" :visible.sync="open" width="80%" append-to-body :close-on-click-modal="false">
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

    <!-- 确认补缴 -->
    <el-dialog :title="zjTitle" :visible.sync="zjOpen" width="90%" append-to-body :close-on-click-modal="false">
      <dialogformZj v-if="zjOpen" ref="dialogformZjRef" />
      <div slot="footer" class="dialog-footer">
        <el-button @click="zjOpen = false">取 消</el-button>
      </div>
    </el-dialog>

  </div>
</template>

<script>

import { listCarwarning, delCarwarning, exportCarwarning } from "@/api/manager/carwarning";
import dialogForm from './index-form'
import { resetForm } from "@/utils/srx.js";
import xTable from "@/components/table/xTable";
import RowLayout from "@/layout/components/Cell/Row.vue";
import ColLayout from "@/layout/components/Cell/Col.vue";
import { doExport } from '@/utils/ruoyi.js'
import CustomUploadForm from '@/components/upload/customUploadForm.vue'
import dialogformZj from '@/views/manager/carinfo/index-form.vue';
import { sectionList,tollGantryFwqList } from '@/api/bigscreen'


export default {
  name: "CarwarningIndex",
  components: {
    xTable, dialogForm, RowLayout, ColLayout, CustomUploadForm, dialogformZj
  },
  data() {
    return {
      // 弹出层标题
      zjTitle: "",
      // 是否显示弹出层
      zjOpen: false,
      zjDatFromDisabled: false,

      fileFormTitle: '',
      fileFormVisible: false,
      carTypeDictList: [],
      carVehicleDictList: [],
      escapedTypeDictList: [],
      luduanTypeList:[],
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
        escapedType: null,
        carNoQuery: null,
        sectionCode:null,
        code:null,
        type:null,
        carId: null,
        carNo: null,
        carType: null,
        carVehicle: null,
        carNum: null,
        inStationId: null,
        inStation: null,
        inTime: null,
        gantryStationId: null,
        gantrytStation: null,
        gantryTime: null,
        fileIds: null,
        nextPassTime: null,
        nextPassType: null,
        nextPassAddress: null,
        nextPassLongitude: null,
        nextPassLatitude: null,
        roadCode: null,
        roadName: null,
        sectionCode: null,
        sectionName: null,
        backCol1: null,
        backCol2: null,
        status: null,
        sort: null,
        epsId: null,
        tenantId: null,
        applyTime1: null,
        applyTime2: null,
      },
      mapTypeList:[],
      mapTypeItemList:[],
      /** 表单参数 */
      fetchList: {
        rightTool: false,
        list: [],
        isMultiple: true,
        typeIndex: true,
        tableHeader: [
          /*  { label: '路段名称', name: 'sectionName', show: true, overflowTool: true, width: 100 }, */
          { label: '车牌号', name: 'carNo', show: true, overflowTool: true, width: 100 },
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
            label: '逃费类型', name: 'escapedType', show: true, width: 130, overflowTool: true, formatter: (row, col) => {
              return this.getTableDicMore(this.escapedTypeDictList, row.escapedType ? row.escapedType.split(',') : []);
            }
          },
          { label: '逃费金额（元）', name: 'escapedAmount', show: true, overflowTool: true, width: 120 },
          { label: '入口站', name: 'inStation', show: true, overflowTool: true, width: 120 },
          { label: '入口时间', name: 'inTime', show: true, overflowTool: true, width: 135 },
          { label: '最新经过门架', name: 'gantrytStation', show: true, overflowTool: true, width: 120 },
          { label: '经过时间', name: 'gantryTime', show: true, overflowTool: true, width: 135 },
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
          { label: '预计下一个通行时间', name: 'nextPassTime', show: true, overflowTool: true, width: 150 },
          { label: '预计下一个通行地址', name: 'nextPassAddress', show: true, overflowTool: true, width: 150 },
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
              label: '追缴',
              type: 'text',
              icon: 'el-icon-edit',
              size: 'mini',
              filter: (row) => {
                return true
              },
              hasPermi: ['manager:carwarning:edit'],
              method: (index, row) => {
                this.confirmZj(row)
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
              hasPermi: ['manager:carwarning:query'],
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
                 return true
               },
               hasPermi: ['manager:carwarning:edit'],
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
              hasPermi: ['manager:carwarning:remove'],
              method: (index, row) => {
                this.handleDelete(row)
              }
            }
          ]
        },
        title: {
          show: true,
          list: [
            /*   {
                show: true,
                label: "新增",
                type: "primary",
                icon: "el-icon-plus",
                size: "mini",
                hasPermi: ['manager:carwarning:add'],
                method: () => {
                  this.handleAdd();
                }
              }, */
            {
              show: true,
              label: "导出",
              type: "warning",
              icon: "el-icon-download",
              size: "mini",
              hasPermi: ['manager:carwarning:export'],
              method: () => {
                this.handleExport();
              }
            },
          ]
        }
      },
    };
  },
  created() {
    this.getDictMore("car_type,car_vehicle,escaped_type").then((response) => {
      this.carTypeDictList = response.data.car_type
      this.carVehicleDictList = response.data.car_vehicle
      this.escapedTypeDictList = response.data.escaped_type
    });
    sectionList({}).then(res => {
      console.log(res, 'sectionList')
      if (res.code == 200) {
        this.luduanTypeList = res.data
      }
    })
    this.getTollGantryFwqList()
    this.getList();
    
  },
  methods: {
    //获取收费站门架服务区列表
    getTollGantryFwqList() {
      this.queryParams.code = ''
      tollGantryFwqList({ type: this.queryParams.type,sectionCode: this.queryParams.sectionCode }).then(res => {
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
    /** 查询预警车辆列表 */
    getList() {
      this.loading = true;
      let query = { ...this.queryParams }
      query.pageNum = this.fetchList.listQuery.page
      query.pageSize = this.fetchList.listQuery.pageSize
      listCarwarning(query).then(response => {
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
      this.title = "添加预警车辆";
      this.$nextTick(() => {
        this.$refs.dialogForm.init({ "flag": 'add', "id": '' })
      })
    },
    /** 修改按钮操作 */
    handleUpdate(row) {
      this.open = true;
      this.datFromDisabled = false
      this.title = "修改预警车辆"
      const id = row.id
      this.$nextTick(() => {
        this.$refs.dialogForm.init({ "flag": 'edit', "id": id })
      })
    },
    /** 查看按钮操作 */
    handleView(row) {
      this.open = true;
      this.datFromDisabled = true
      this.title = "查看预警车辆"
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
      delCarwarning(id).then(() => {
        this.doQuery();
        this.msgSuccess("删除成功");
      });
    },
    /** 导出按钮操作 */
    handleExport() {
      const queryParams = this.queryParams;
      this.$confirm('是否确认导出所有预警车辆数据项?', "警告", {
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
      let surl = "/manager/carwarning/export";
      let fileName = "预警车辆.xlsx";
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
        /* this.fileFormVisible = true
        this.fileFormTitle = '查看附件'
        this.$nextTick(() => {
          this.$refs.fileFormRef.init(flag, row.fileIds)
        }) */
        window.open(row.fileIds);
      }
    },
    // 确认追缴
    confirmZj(row) {
      this.zjOpen = true;
      this.zjDatFromDisabled = false;
      this.zjTitle = "车辆追缴";
      const id = row.carId
      this.$nextTick(() => {
        this.$refs.dialogformZjRef.init({ "flag": 'view', "id": id, "others": 'zj' })
      })
    },

  }
};
</script>
<style lang="scss" scoped>
  .home_hander {
    width: 100%;
    display: flex;
    align-items: center;
    flex-wrap: wrap;
  }
  .search-label {
    padding: 0 10px;
    width: 80px;
    font-family: Microsoft YaHei;
    font-weight: 400;
    text-align: center;
    font-size: 14px;
    color: #000;
    line-height: 28px;
    margin-right: 10px;
  }
</style>
