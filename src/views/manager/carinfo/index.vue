<template>
  <div class="app-container">
    <el-form :model="queryParams" ref="queryForm" :inline="true" label-width="auto" class="app-form" @submit.native.prevent>
      <RowLayout>
        <ColLayout isDefaultSearchLayout>
          <el-form-item label="车牌号" prop="carNo">
            <el-input class="searchWidthFixed" v-model="queryParams.carNo" placeholder="请输入车牌号" clearable size="small" @keyup.enter.native="getList" />
          </el-form-item>
        </ColLayout>
        <ColLayout isDefaultSearchLayout>
          <el-form-item label="车型" prop="carType">
            <el-select class="searchWidthFixed" v-model="queryParams.carType" placeholder="请选择车型" clearable size="small">
              <el-option v-for="(item, key) in carTypeDictList" :key="key" :label="item.dictLabel" :value="item.dictValue" />
            </el-select>
          </el-form-item>
        </ColLayout>
        <ColLayout isDefaultSearchLayout>
          <el-form-item label="车种" prop="carVehicle">
            <el-select class="searchWidthFixed" v-model="queryParams.carVehicle" placeholder="请选择车种" clearable size="small">
              <el-option v-for="(item, key) in carVehicleDictList" :key="key" :label="item.dictLabel" :value="item.dictValue" />
            </el-select>
          </el-form-item>
        </ColLayout>
        <ColLayout isDefaultSearchLayout>
          <el-form-item label="轴数" prop="carNum">
            <el-input class="searchWidthFixed" v-model="queryParams.carNum" placeholder="请输入轴数" clearable size="small" @keyup.enter.native="getList" />
          </el-form-item>
        </ColLayout>
        <ColLayout isDefaultSearchLayout>
          <el-form-item label="逃费类型" prop="escapedType">
            <el-select class="searchWidthFixed" v-model="queryParams.escapedType" placeholder="请选择逃费类型" clearable size="small">
              <el-option v-for="(item, key) in escapedTypeDictList" :key="key" :label="item.dictLabel" :value="item.dictValue" />
            </el-select>
          </el-form-item>
        </ColLayout>
        <ColLayout isDefaultSearchLayout>
          <el-form-item label="逃费类型名称" prop="escapedTypeName">
            <el-input class="searchWidthFixed" v-model="queryParams.escapedTypeName" placeholder="请输入逃费类型名称" clearable size="small" @keyup.enter.native="getList" />
          </el-form-item>
        </ColLayout>
        <ColLayout isDefaultSearchLayout>
          <el-form-item label="逃费金额" prop="escapedAmount">
            <el-input class="searchWidthFixed" v-model="queryParams.escapedAmount" placeholder="请输入逃费金额" clearable size="small" @keyup.enter.native="getList" />
          </el-form-item>
        </ColLayout>
        <ColLayout isDefaultSearchLayout>
          <el-form-item label="逃费次数(反改)" prop="escapedNum">
            <el-input class="searchWidthFixed" v-model="queryParams.escapedNum" placeholder="请输入逃费次数(反改)" clearable size="small" @keyup.enter.native="getList" />
          </el-form-item>
        </ColLayout>
        <ColLayout isDefaultSearchLayout>
          <el-form-item label="累计追缴金额" prop="returnAmount">
            <el-input class="searchWidthFixed" v-model="queryParams.returnAmount" placeholder="请输入累计追缴金额" clearable size="small" @keyup.enter.native="getList" />
          </el-form-item>
        </ColLayout>
        <ColLayout isDefaultSearchLayout>
          <el-form-item label="是否在白名单" prop="isWhite">
            <el-select class="searchWidthFixed" v-model="queryParams.isWhite" placeholder="请选择是否在白名单" clearable size="small">
              <el-option v-for="(item, key) in isSfDictList" :key="key" :label="item.dictLabel" :value="item.dictValue" />
            </el-select>
          </el-form-item>
        </ColLayout>
        <ColLayout isDefaultSearchLayout>
          <el-form-item label="车辆品牌" prop="brand">
            <el-input class="searchWidthFixed" v-model="queryParams.brand" placeholder="请输入车辆品牌" clearable size="small" @keyup.enter.native="getList" />
          </el-form-item>
        </ColLayout>
        <ColLayout isDefaultSearchLayout>
          <el-form-item label="车牌颜色" prop="plateColor">
            <el-select class="searchWidthFixed" v-model="queryParams.plateColor" placeholder="请选择车牌颜色" clearable size="small">
              <el-option v-for="(item, key) in carColorDictList" :key="key" :label="item.dictLabel" :value="item.dictValue" />
            </el-select>
          </el-form-item>
        </ColLayout>
        <ColLayout isDefaultSearchLayout>
          <el-form-item label="车辆颜色" prop="carColor">
            <el-select class="searchWidthFixed" v-model="queryParams.carColor" placeholder="请选择车辆颜色" clearable size="small">
              <el-option v-for="(item, key) in carColorDictList" :key="key" :label="item.dictLabel" :value="item.dictValue" />
            </el-select>
          </el-form-item>
        </ColLayout>
        <ColLayout isDefaultSearchLayout>
          <el-form-item label="数据来源(1?架抓拍2收费站抓拍)3服务区抓拍)4省界抓拍)" prop="dataSource">
            <el-select class="searchWidthFixed" v-model="queryParams.dataSource" placeholder="请选择数据来源(1?架抓拍2收费站抓拍)3服务区抓拍)4省界抓拍)" clearable size="small">
              <el-option v-for="(item, key) in dataSourceDictList" :key="key" :label="item.dictLabel" :value="item.dictValue" />
            </el-select>
          </el-form-item>
        </ColLayout>
        <ColLayout isDefaultSearchLayout>
          <el-form-item label="来源名称" prop="dataSourceName">
            <el-input class="searchWidthFixed" v-model="queryParams.dataSourceName" placeholder="请输入来源名称" clearable size="small" @keyup.enter.native="getList" />
          </el-form-item>
        </ColLayout>
        <ColLayout isDefaultSearchLayout>
          <el-form-item label="最后通行时间" prop="lastPassTime">
            <el-date-picker class="searchWidthFixed" clearable size="small" v-model="queryParams.lastPassTime" type="date" value-format="yyyy-MM-dd" placeholder="选择最后通行时间" placement="bottom-start">
            </el-date-picker>
          </el-form-item>
        </ColLayout>
        <ColLayout isDefaultSearchLayout>
          <el-form-item label="最后通行地址" prop="lastPassAddress">
            <el-input class="searchWidthFixed" v-model="queryParams.lastPassAddress" placeholder="请输入最后通行地址" clearable size="small" @keyup.enter.native="getList" />
          </el-form-item>
        </ColLayout>
        <ColLayout isDefaultSearchLayout>
          <el-form-item label="最后通行经度" prop="lastPassLongitude">
            <el-input class="searchWidthFixed" v-model="queryParams.lastPassLongitude" placeholder="请输入最后通行经度" clearable size="small" @keyup.enter.native="getList" />
          </el-form-item>
        </ColLayout>
        <ColLayout isDefaultSearchLayout>
          <el-form-item label="最后通行维度" prop="lastPassLatitude">
            <el-input class="searchWidthFixed" v-model="queryParams.lastPassLatitude" placeholder="请输入最后通行维度" clearable size="small" @keyup.enter.native="getList" />
          </el-form-item>
        </ColLayout>
        <ColLayout isDefaultSearchLayout>
          <el-form-item label="行驶方向(1上行2下行3未知)" prop="lastPassCardirection">
            <el-select class="searchWidthFixed" v-model="queryParams.lastPassCardirection" placeholder="请选择行驶方向(1上行2下行3未知)" clearable size="small">
              <el-option v-for="(item, key) in cardirectionDictList" :key="key" :label="item.dictLabel" :value="item.dictValue" />
            </el-select>
          </el-form-item>
        </ColLayout>
        <ColLayout isDefaultSearchLayout>
          <el-form-item label="管理中心路段id" prop="roadSectionId">
            <el-input class="searchWidthFixed" v-model="queryParams.roadSectionId" placeholder="请输入管理中心路段id" clearable size="small" @keyup.enter.native="getList" />
          </el-form-item>
        </ColLayout>
        <ColLayout isDefaultSearchLayout>
          <el-form-item label="管理中心路段名称" prop="roadSectionName">
            <el-input class="searchWidthFixed" v-model="queryParams.roadSectionName" placeholder="请输入管理中心路段名称" clearable size="small" @keyup.enter.native="getList" />
          </el-form-item>
        </ColLayout>
        <ColLayout isDefaultSearchLayout>
          <el-form-item label="预计下一个通行时间" prop="nextPassTime">
            <el-date-picker class="searchWidthFixed" clearable size="small" v-model="queryParams.nextPassTime" type="date" value-format="yyyy-MM-dd" placeholder="选择预计下一个通行时间" placement="bottom-start">
            </el-date-picker>
          </el-form-item>
        </ColLayout>
        <ColLayout isDefaultSearchLayout>
          <el-form-item label="预计下一个通行地址" prop="nextPassAddress">
            <el-input class="searchWidthFixed" v-model="queryParams.nextPassAddress" placeholder="请输入预计下一个通行地址" clearable size="small" @keyup.enter.native="getList" />
          </el-form-item>
        </ColLayout>
        <ColLayout isDefaultSearchLayout>
          <el-form-item label="预计下一个通行经度" prop="nextPassLongitude">
            <el-input class="searchWidthFixed" v-model="queryParams.nextPassLongitude" placeholder="请输入预计下一个通行经度" clearable size="small" @keyup.enter.native="getList" />
          </el-form-item>
        </ColLayout>
        <ColLayout isDefaultSearchLayout>
          <el-form-item label="预计下一个通行维度" prop="nextPassLatitude">
            <el-input class="searchWidthFixed" v-model="queryParams.nextPassLatitude" placeholder="请输入预计下一个通行维度" clearable size="small" @keyup.enter.native="getList" />
          </el-form-item>
        </ColLayout>
        <ColLayout isDefaultSearchLayout>
          <el-form-item label="管理中心id" prop="orgId">
            <el-input class="searchWidthFixed" v-model="queryParams.orgId" placeholder="请输入管理中心id" clearable size="small" @keyup.enter.native="getList" />
          </el-form-item>
        </ColLayout>
        <ColLayout isDefaultSearchLayout>
          <el-form-item label="管理中心名称" prop="orgName">
            <el-input class="searchWidthFixed" v-model="queryParams.orgName" placeholder="请输入管理中心名称" clearable size="small" @keyup.enter.native="getList" />
          </el-form-item>
        </ColLayout>
        <ColLayout isDefaultSearchLayout>
          <el-form-item label="备用字段1" prop="backCol1">
            <el-input class="searchWidthFixed" v-model="queryParams.backCol1" placeholder="请输入备用字段1" clearable size="small" @keyup.enter.native="getList" />
          </el-form-item>
        </ColLayout>
        <ColLayout isDefaultSearchLayout>
          <el-form-item label="备用字段2" prop="backCol2">
            <el-input class="searchWidthFixed" v-model="queryParams.backCol2" placeholder="请输入备用字段2" clearable size="small" @keyup.enter.native="getList" />
          </el-form-item>
        </ColLayout>
        <ColLayout isDefaultSearchLayout>
          <el-form-item label="排序" prop="sort">
            <el-input class="searchWidthFixed" v-model="queryParams.sort" placeholder="请输入排序" clearable size="small" @keyup.enter.native="getList" />
          </el-form-item>
        </ColLayout>
        <ColLayout isDefaultSearchLayout>
          <el-form-item label="创建人所在单位或科室" prop="epsId">
            <el-input class="searchWidthFixed" v-model="queryParams.epsId" placeholder="请输入创建人所在单位或科室" clearable size="small" @keyup.enter.native="getList" />
          </el-form-item>
        </ColLayout>
        <ColLayout isDefaultSearchLayout>
          <el-form-item label="租户单位ID" prop="tenantId">
            <el-input class="searchWidthFixed" v-model="queryParams.tenantId" placeholder="请输入租户单位ID" clearable size="small" @keyup.enter.native="getList" />
          </el-form-item>
        </ColLayout>
        <ColLayout isDefaultSearchLayout>
          <el-form-item>
            <el-button type="primary" icon="el-icon-search" size="mini" @click="doQuery">搜索</el-button>
            <el-button icon="el-icon-refresh" size="mini" @click="resetQuery">重置</el-button>
          </el-form-item>
        </ColLayout>
      </RowLayout>
    </el-form>

    <xTable v-bind="fetchList" v-loading="loading" @handleCurrentChange="handleCurrentChange" @handleSizeChange="handleSizeChange" @handleSelectionChange="handleSelectionChange" />
    <!-- 添加或修改车辆信息对话框 -->
    <el-dialog :title="title" :visible.sync="open" width="1000px" append-to-body :close-on-click-modal="false">
      <dialogForm v-if="open" ref="dialogForm" @resSuccess="resSuccess" />
      <div slot="footer" class="dialog-footer">
        <el-button type="primary" @click="submitForm" v-if="!datFromDisabled">确 定</el-button>
        <el-button @click="open = false">取 消</el-button>
      </div>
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

export default {
  name: "CarinfoIndex",
  components: {
    xTable, dialogForm, RowLayout, ColLayout
  },
  data() {
    return {
      carTypeDictList: [], carVehicleDictList: [], escapedTypeDictList: [], isSfDictList: [], carColorDictList: [], carColorDictList: [], dataSourceDictList: [], cardirectionDictList: [],                /** 表单是否编辑 */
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
      },
      /** 表单参数 */
      fetchList: {
        rightTool: false,
        list: [],
        isMultiple: true,
        typeIndex: true,
        tableHeader: [
          { label: '车牌号', name: 'carNo', show: true, overflowTool: true },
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
            label: '逃费类型（字典：1少轴2屏蔽3货车客标4有入无出5绿通换挂）', name: 'escapedType', show: true, formatter: (row, col) => {
              return this.getTableDic(this.escapedTypeDictList, row.escapedType);
            }
          },
          { label: '逃费类型名称', name: 'escapedTypeName', show: true, overflowTool: true },
          { label: '逃费金额（元）', name: 'escapedAmount', show: true, overflowTool: true },
          { label: '逃费次数(反改)', name: 'escapedNum', show: true, overflowTool: true },
          { label: '累计追缴金额（元）', name: 'returnAmount', show: true, overflowTool: true },
          {
            label: '是否在白名单（0否1是）', name: 'isWhite', show: true, formatter: (row, col) => {
              return this.getTableDic(this.isSfDictList, row.isWhite);
            }
          },
          { label: '白名单原因', name: 'whiteRemark', show: true, overflowTool: true },
          { label: '图片(附件ids)', name: 'fileIds', show: true, overflowTool: true },
          { label: '车辆品牌', name: 'brand', show: true, overflowTool: true },
          {
            label: '车牌颜色（字典：1白色2黑色）', name: 'plateColor', show: true, formatter: (row, col) => {
              return this.getTableDic(this.carColorDictList, row.plateColor);
            }
          },
          { label: '车牌类型', name: 'plateType', show: true, overflowTool: true },
          {
            label: '车辆颜色（字典：1白色2黑色）', name: 'carColor', show: true, formatter: (row, col) => {
              return this.getTableDic(this.carColorDictList, row.carColor);
            }
          },
          {
            label: '数据来源(1?架抓拍2收费站抓拍)3服务区抓拍)4省界抓拍)', name: 'dataSource', show: true, formatter: (row, col) => {
              return this.getTableDic(this.dataSourceDictList, row.dataSource);
            }
          },
          { label: '来源名称', name: 'dataSourceName', show: true, overflowTool: true },
          { label: '最后通行时间', name: 'lastPassTime', show: true, overflowTool: true },
          { label: '最后通行图片', name: 'lastPassPicture', show: true, overflowTool: true },
          { label: '最后通行类型(1?架2收费拍)3服务区)', name: 'lastPassType', show: true, overflowTool: true },
          { label: '最后通行地址', name: 'lastPassAddress', show: true, overflowTool: true },
          { label: '最后通行经度', name: 'lastPassLongitude', show: true, overflowTool: true },
          { label: '最后通行维度', name: 'lastPassLatitude', show: true, overflowTool: true },
          {
            label: '行驶方向(1上行2下行3未知)', name: 'lastPassCardirection', show: true, formatter: (row, col) => {
              return this.getTableDic(this.cardirectionDictList, row.lastPassCardirection);
            }
          },
          { label: '管理中心路段id', name: 'roadSectionId', show: true, overflowTool: true },
          { label: '管理中心路段名称', name: 'roadSectionName', show: true, overflowTool: true },
          { label: '预计下一个通行时间', name: 'nextPassTime', show: true, overflowTool: true },
          { label: '预计下一个通行类型', name: 'nextPassType', show: true, overflowTool: true },
          { label: '预计下一个通行地址', name: 'nextPassAddress', show: true, overflowTool: true },
          { label: '预计下一个通行经度', name: 'nextPassLongitude', show: true, overflowTool: true },
          { label: '预计下一个通行维度', name: 'nextPassLatitude', show: true, overflowTool: true },
          { label: '管理中心id', name: 'orgId', show: true, overflowTool: true },
          { label: '管理中心名称', name: 'orgName', show: true, overflowTool: true },
          { label: '备用字段1', name: 'backCol1', show: true, overflowTool: true },
          { label: '备用字段2', name: 'backCol2', show: true, overflowTool: true },
          { label: '备注', name: 'remark', show: true, overflowTool: true },
          { label: '状态（0正常1停用）', name: 'status', show: true, overflowTool: true },
          { label: '租户单位ID', name: 'tenantId', show: true, overflowTool: true },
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
              hasPermi: ['manager:carinfo:query'],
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
                return true
              },
              hasPermi: ['manager:carinfo:edit'],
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
            {
              show: true,
              label: "导出",
              type: "warning",
              icon: "el-icon-download",
              size: "mini",
              hasPermi: ['manager:carinfo:export'],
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
    this.getDictMore("car_type,car_vehicle,escaped_type,is_sf,car_color,car_color,data_source,cardirection").then((response) => {
      this.carTypeDictList = response.data.car_type
      this.carVehicleDictList = response.data.car_vehicle
      this.escapedTypeDictList = response.data.escaped_type
      this.isSfDictList = response.data.is_sf
      this.carColorDictList = response.data.car_color
      this.carColorDictList = response.data.car_color
      this.dataSourceDictList = response.data.data_source
      this.cardirectionDictList = response.data.cardirection
    });
    this.getList();
  },
  methods: {
    /** 查询车辆信息列表 */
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
      this.title = "添加车辆信息";
      this.$nextTick(() => {
        this.$refs.dialogForm.init({ "flag": 'add', "id": '' })
      })
    },
    /** 修改按钮操作 */
    handleUpdate(row) {
      this.open = true;
      this.datFromDisabled = false
      this.title = "修改车辆信息"
      const id = row.id
      this.$nextTick(() => {
        this.$refs.dialogForm.init({ "flag": 'edit', "id": id })
      })
    },
    /** 查看按钮操作 */
    handleView(row) {
      this.open = true;
      this.datFromDisabled = true
      this.title = "查看车辆信息"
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
      delCarinfo(id).then(() => {
        this.doQuery();
        this.msgSuccess("删除成功");
      });
    },
    /** 导出按钮操作 */
    handleExport() {
      const queryParams = this.queryParams;
      this.$confirm('是否确认导出所有车辆信息数据项?', "警告", {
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
      exportCarinfo(this.queryParams).then((response) => {
        this.download(response.msg);
      });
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
  }
};
</script>
