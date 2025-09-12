<template>
  <div class="app-container">
    <el-form :model="queryParams" ref="queryForm" :inline="true" label-width="auto" class="app-form" @submit.native.prevent>
      <RowLayout>
        <ColLayout isDefaultSearchLayout>
          <el-form-item label="车牌颜色" prop="plateColor">
            <el-select class="searchWidthFixed" v-model="queryParams.carType" placeholder="请选择车牌颜色" clearable size="small">
              <el-option v-for="(item, key) in plateColorDictList" :key="key" :label="item.dictLabel" :value="item.dictValue" />
            </el-select>
          </el-form-item>
        </ColLayout>
        <ColLayout :span="6">
          <el-form-item label="车牌号" prop="carNoQuery">
            <el-input class="searchWidthFixed" v-model="queryParams.carNoQuery" placeholder="请输入车牌号" clearable size="small" @keyup.enter.native="getList" />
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
        <!-- <ColLayout isDefaultSearchLayout>
                        <el-form-item label="备用字段1" prop="backCol1">
                            <el-input  class="searchWidthFixed" v-model="queryParams.backCol1" placeholder="请输入备用字段1" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="备用字段2" prop="backCol2">
                            <el-input  class="searchWidthFixed" v-model="queryParams.backCol2" placeholder="请输入备用字段2" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="排序" prop="sort">
                            <el-input  class="searchWidthFixed" v-model="queryParams.sort" placeholder="请输入排序" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="创建人所在单位或科室" prop="epsId">
                            <el-input  class="searchWidthFixed" v-model="queryParams.epsId" placeholder="请输入创建人所在单位或科室" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="租户单位ID" prop="tenantId">
                            <el-input  class="searchWidthFixed" v-model="queryParams.tenantId" placeholder="请输入租户单位ID" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout> -->
        <ColLayout isDefaultSearchLayout>
          <el-form-item>
            <el-button type="primary" icon="el-icon-search" size="mini" @click="doQuery">搜索</el-button>
            <el-button icon="el-icon-refresh" size="mini" @click="resetQuery">重置</el-button>
          </el-form-item>
        </ColLayout>
      </RowLayout>
    </el-form>

    <xTable v-bind="fetchList" v-loading="loading" @handleCurrentChange="handleCurrentChange" @handleSizeChange="handleSizeChange" @handleSelectionChange="handleSelectionChange" />
    <!-- 添加或修改车俩白名单对话框 -->
    <el-dialog :title="title" :visible.sync="open" width="1000px" append-to-body :close-on-click-modal="false">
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
import {
  listWhiteinfo,
  delWhiteinfo,
  exportWhiteinfo,
} from "@/api/manager/whiteinfo";
import dialogForm from "./index-form";
import { resetForm } from "@/utils/srx.js";
import xTable from "@/components/table/xTable";
import RowLayout from "@/layout/components/Cell/Row.vue";
import ColLayout from "@/layout/components/Cell/Col.vue";
import CustomUploadForm from '@/components/upload/customUploadForm.vue'
import { doExport } from '@/utils/ruoyi.js'

export default {
  name: "WhiteinfoIndex",
  components: {
    xTable,
    dialogForm,
    RowLayout,
    ColLayout,
    CustomUploadForm
  },
  data() {
    return {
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
        fileIds: null,
        backCol1: null,
        backCol2: null,
        status: null,
        sort: null,
        epsId: null,
        tenantId: null,
      },
      carTypeDictList: [],
      carVehicleDictList: [],
      plateColorDictList: [],
      fileFormTitle: '',
      fileFormVisible: false,
      /** 表单参数 */
      fetchList: {
        rightTool: false,
        list: [],
        isMultiple: true,
        typeIndex: true,
        tableHeader: [
          {
            label: '车牌颜色', name: 'plateColor', show: true, formatter: (row, col) => {
              return this.getTableDic(this.plateColorDictList, row.plateColor);
            }
          },
          { label: "车牌号", name: "carNo", show: true, overflowTool: true },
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
          { label: "轴数", name: "carNum", show: true, overflowTool: true },
          { label: "备注", name: "remark", show: true, overflowTool: true },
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
          /* {
            label: "备用字段1",
            name: "backCol1",
            show: true,
            overflowTool: true,
          },
          {
            label: "备用字段2",
            name: "backCol2",
            show: true,
            overflowTool: true,
          },
          {
            label: "状态（0正常1停用）",
            name: "status",
            show: true,
            overflowTool: true,
          },
          {
            label: "租户单位ID",
            name: "tenantId",
            show: true,
            overflowTool: true,
          }, */
        ],
        listQuery: {
          page: 1,
          pageSize: 10,
        },
        total: 0,
        operates: {
          show: true,
          fixed: "right",
          width: "220px",
          list: [
            {
              label: "查看",
              type: "text",
              icon: "el-icon-view",
              size: "mini",
              filter: (row) => {
                return true;
              },
              hasPermi: ["manager:whiteinfo:query"],
              method: (index, row) => {
                this.handleView(row);
              },
            },
            {
              label: "修改",
              type: "text",
              icon: "el-icon-edit",
              size: "mini",
              filter: (row) => {
                return true;
              },
              hasPermi: ["manager:whiteinfo:edit"],
              method: (index, row) => {
                this.handleUpdate(row);
              },
            },
            {
              label: "删除",
              type: "text",
              icon: "el-icon-delete",
              size: "mini",
              filter: (row) => {
                return true;
              },
              hasPermi: ["manager:whiteinfo:remove"],
              method: (index, row) => {
                this.handleDelete(row);
              },
            },
          ],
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
              hasPermi: ["manager:whiteinfo:add"],
              method: () => {
                this.handleAdd();
              },
            },
            {
              show: true,
              label: "导出",
              type: "warning",
              icon: "el-icon-download",
              size: "mini",
              hasPermi: ["manager:whiteinfo:export"],
              method: () => {
                this.handleExport();
              },
            },
          ],
        },
      },
    };
  },
  created() {
    this.getDictMore("car_type,car_vehicle,plate_color").then((response) => {
      this.carTypeDictList = response.data.car_type
      this.carVehicleDictList = response.data.car_vehicle
      this.plateColorDictList = response.data.plate_color
    });
    this.getList();
  },
  methods: {
    /** 查询车俩白名单列表 */
    getList() {
      this.loading = true;
      let query = { ...this.queryParams };
      query.pageNum = this.fetchList.listQuery.page;
      query.pageSize = this.fetchList.listQuery.pageSize;
      listWhiteinfo(query).then((response) => {
        this.fetchList.list = response.rows;
        this.fetchList.total = response.total;
        this.loading = false;
      });
    },
    /** 每页数 */
    handleSizeChange(val) {
      this.fetchList.listQuery.pageSize = val;
      this.doQuery();
    },
    /** 当前页 */
    handleCurrentChange(val) {
      this.fetchList.listQuery.page = val;
      this.getList();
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
      this.datFromDisabled = false;
      this.title = "添加车俩白名单";
      this.$nextTick(() => {
        this.$refs.dialogForm.init({ flag: "add", id: "" });
      });
    },
    /** 修改按钮操作 */
    handleUpdate(row) {
      this.open = true;
      this.datFromDisabled = false;
      this.title = "修改车俩白名单";
      const id = row.id;
      this.$nextTick(() => {
        this.$refs.dialogForm.init({ flag: "edit", id: id });
      });
    },
    /** 查看按钮操作 */
    handleView(row) {
      this.open = true;
      this.datFromDisabled = true;
      this.title = "查看车俩白名单";
      const id = row.id;
      this.$nextTick(() => {
        this.$refs.dialogForm.init({ flag: "view", id: id });
      });
    },
    /** 删除按钮操作 */
    handleDelete(row) {
      const ids = row.id || this.ids;
      this.$confirm("是否确认删除该数据吗?", "警告", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      })
        .then(() => {
          this.delFn(row.id);
        })
        .catch(() => {
          this.msgInfo("已取消删除");
        });
    },
    delFn(id) {
      delWhiteinfo(id).then(() => {
        this.doQuery();
        this.msgSuccess("删除成功");
      });
    },
    /** 导出按钮操作 */
    handleExport() {
      const queryParams = this.queryParams;
      this.$confirm("是否确认导出所有车俩白名单数据项?", "警告", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      })
        .then(() => {
          this.exportFn();
        })
        .catch(() => {
          this.msgInfo("已取消导出操作");
        });
    },
    exportFn() {
      const queryParams = this.queryParams;
      let surl = "/manager/whiteinfo/export";
      let fileName = "车辆白名单.xlsx";
      doExport(surl, queryParams, fileName)
    },
    /** 表单提交 */
    submitForm() {
      this.$refs.dialogForm.submitFormValidate();
    },
    /** 接口请求成功回调 */
    resSuccess() {
      this.open = false;
      this.fetchList.listQuery.page = 1;
      this.getList();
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
  },
};
</script>
