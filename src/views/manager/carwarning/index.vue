<template>
  <div class="app-container">
    <el-form
      :model="queryParams"
      ref="queryForm"
      :inline="true"
      label-width="auto"
      class="app-form"
      @submit.native.prevent
    >
      <RowLayout>
        <ColLayout :span="6">
          <el-form-item label="车牌颜色" prop="plateColor">
            <el-select
              class="searchWidthFixed"
              v-model="queryParams.plateColor"
              placeholder="请选择车牌颜色"
              clearable
              size="small"
            >
              <el-option
                v-for="(item, key) in plateColorDictList"
                :key="key"
                :label="item.dictLabel"
                :value="item.dictValue"
              />
            </el-select>
          </el-form-item>
        </ColLayout>

        <ColLayout :span="6">
          <el-form-item label="车牌号" prop="carNoQuery">
            <el-input
              class="searchWidthFixed"
              v-model="queryParams.carNoQuery"
              placeholder="请输入车牌号"
              clearable
              size="small"
              @keyup.enter.native="getList"
            />
          </el-form-item>
        </ColLayout>
        <ColLayout :span="6">
          <el-form-item label="逃费类型" prop="escapedType">
            <el-select
              class="searchWidthFixed"
              v-model="queryParams.escapedType"
              placeholder="请选择逃费类型"
              clearable
              size="small"
            >
              <el-option
                v-for="(item, key) in escapedTypeDictList"
                :key="key"
                :label="item.dictLabel"
                :value="item.dictValue"
              />
            </el-select>
          </el-form-item>
        </ColLayout>

        <ColLayout :span="6">
          <el-form-item label="查询范围" prop="queryRante">
            <el-select
              class="searchWidthFixed"
              v-model="queryParams.queryRante"
              placeholder="请选择逃费类型"
              clearable
              size="small"
            >
              <el-option
                v-for="(item, key) in warningRanteDictList"
                :key="key"
                :label="item.dictLabel"
                :value="item.dictValue"
              />
            </el-select>
          </el-form-item>
        </ColLayout>
        <ColLayout :span="18">
          <el-form-item label="路段">
            <div class="items-center">
              <el-select
                style="width: 240px"
                size="small"
                multiple
                collapse-tags
                v-model="queryParams.sectionCode"
                clearable
                filterable
                @change="getLuduan"
                placeholder="请选择"
                class="date-select"
              >
                <el-option
                  v-for="item in luduanTypeList"
                  :key="item.sectionCode"
                  :label="item.sectionName"
                  :value="item.sectionCode"
                >
                </el-option>
              </el-select>
              <div style="margin: 0 5px">-</div>
              <el-select
                style="width: 80px"
                size="small"
                v-model="queryParams.type"
                clearable
                filterable
                @change="getTollGantryFwqList"
                placeholder="请选择"
                class="date-select"
              >
                <el-option
                  v-for="item in mapTypeList"
                  :key="item.id"
                  :label="item.title"
                  :value="item.id"
                >
                </el-option>
              </el-select>
              <div style="margin: 0 5px">-</div>
              <el-select
                size="small"
                style="width: 300px"
                v-model="queryParams.code"
                clearable
                collapse-tags
                multiple
                filterable
                placeholder="请选择"
                class="date-select"
              >
                <el-option
                  v-for="item in mapTypeItemList"
                  :key="item.code"
                  :label="item.name"
                  :value="item.code"
                >
                </el-option>
              </el-select>
            </div>
          </el-form-item>
        </ColLayout>

        <ColLayout :span="6">
          <el-form-item>
            <el-button
              type="primary"
              icon="el-icon-search"
              size="mini"
              @click="doQuery"
              >搜索</el-button
            >
            <el-button icon="el-icon-refresh" size="mini" @click="resetQuery"
              >重置</el-button
            >
          </el-form-item>
        </ColLayout>
      </RowLayout>
    </el-form>
    <el-collapse v-model="activeNames">
      <el-collapse-item name="1">
        <template slot="title">
          <div class="flex-items-center" style="width: calc(100% - 50px)">
            <div
              class="ellipsisBox"
              :style="{ width: queryParams.code.length > 0 ? '50%' : '100%' }"
            >
              已选路段:
              {{ showLuDuanNames.map((item) => item.label).join(",") }}
            </div>
            <div
              v-if="queryParams.code.length > 0"
              class="ellipsisBox"
              style="width: 50%;"
            >
              已选{{
                mapTypeList.find((item) => item.id === queryParams.type).title
              }}: {{ mapTypeItemNames.map((item) => item.label).join(",") }}
            </div>
          </div>
        </template>
        <div class="flex-box tagBox">
          <el-tag
            closable
            v-for="(item, k) in showLuDuanNames"
            :key="k"
            @close="deleteTag(item)"
            >{{ item.label }}</el-tag
          >
        </div>
        <div
          class="flex-box tagBox"
          style="margin-top: 5px"
        >
          <el-tag
            type="warning"
            closable
            v-for="(item, k) in mapTypeItemNames"
            :key="k"
            @close="deleteTag2(item)"
            >{{ item.label }}</el-tag
          >
        </div>
      </el-collapse-item>
    </el-collapse>
    <div class="relativeBox">
      <xTable
        v-bind="fetchList"
        v-loading="loading"
        @handleCurrentChange="handleCurrentChange"
        @handleSizeChange="handleSizeChange"
        @handleSelectionChange="handleSelectionChange"
      >
        <template #rightTool>
          <el-button
            type="warning"
            icon="el-icon-download"
            size="mini"
            v-hasPermi="['manager:carwarning:export']"
            @click="handleExport()"
            >导出</el-button
          >
        </template>
      </xTable>
    </div>

    <!-- 添加或修改预警车辆对话框 -->
    <el-dialog
      :title="title"
      :visible.sync="open"
      width="80%"
      append-to-body
      :close-on-click-modal="false"
    >
      <dialogForm v-if="open" ref="dialogForm" @resSuccess="resSuccess" />
      <div slot="footer" class="dialog-footer">
        <el-button type="primary" @click="submitForm" v-if="!datFromDisabled"
          >确 定</el-button
        >
        <el-button @click="open = false">取 消</el-button>
      </div>
    </el-dialog>

    <!-- 附件查看 -->
    <el-dialog
      :title="fileFormTitle"
      append-to-body
      :close-on-click-modal="false"
      :visible.sync="fileFormVisible"
      width="80%"
    >
      <!-- 弹窗, 新增 / 修改 -->
      <CustomUploadForm
        v-if="fileFormVisible"
        ref="fileFormRef"
      ></CustomUploadForm>
      <span slot="footer" class="dialog-footer">
        <el-button @click="fileFormVisible = false">取消</el-button>
      </span>
    </el-dialog>

    <!-- 确认补缴 -->
    <el-dialog
      :title="zjTitle"
      :visible.sync="zjOpen"
      width="90%"
      append-to-body
      :close-on-click-modal="false"
    >
      <dialogformZj v-if="zjOpen" ref="dialogformZjRef" />
      <div slot="footer" class="dialog-footer">
        <el-button @click="zjOpen = false">取 消</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import {
  listCarwarning,
  delCarwarning,
  exportCarwarning,
} from "@/api/manager/carwarning";
import dialogForm from "./index-form";
import { resetForm } from "@/utils/srx.js";
import xTable from "@/components/table/xTable";
import RowLayout from "@/layout/components/Cell/Row.vue";
import ColLayout from "@/layout/components/Cell/Col.vue";
import { doExport } from "@/utils/ruoyi.js";
import CustomUploadForm from "@/components/upload/customUploadForm.vue";
import dialogformZj from "@/views/manager/carinfo/index-form.vue";
import { sectionList, tollGantryFwqList } from "@/api/bigscreen";

export default {
  name: "CarwarningIndex",
  components: {
    xTable,
    dialogForm,
    RowLayout,
    ColLayout,
    CustomUploadForm,
    dialogformZj,
  },
  computed: {
    showLuDuanNames() {
      if (this.queryParams.sectionCode) {
        return this.queryParams.sectionCode.map((item) => {
          return {
            label: this.luduanTypeDictList[item],
            id: item,
          };
        });
      }
      return [];
    },
    // 缓存对象
    luduanTypeDictList() {
      if (this.luduanTypeList.length > 0) {
        const obj = {};
        this.luduanTypeList.forEach((item) => {
          obj[item.sectionCode] = item.sectionName;
        });
        return obj;
      }
      return {};
    },
    mapTypeItemNames() {
      if (this.queryParams.code.length > 0) {
        return this.queryParams.code.map((item) => {
          return {
            label: this.mapTypeItemDictList[item],
            id: item,
          };
        });
      }
      return;
    },
    // 缓存对象
    mapTypeItemDictList() {
      if (this.mapTypeItemList.length > 0) {
        const obj = {};
        this.mapTypeItemList.forEach((item) => {
          obj[item.code] = item.name;
        });
        return obj;
      }
      return {};
    },
  },
  data() {
    return {
      activeNames: [],
      // 弹出层标题
      zjTitle: "",
      // 是否显示弹出层
      zjOpen: false,
      zjDatFromDisabled: false,

      fileFormTitle: "",
      fileFormVisible: false,
      carTypeDictList: [],
      carVehicleDictList: [],
      escapedTypeDictList: [],
      plateColorDictList: [],
      luduanTypeList: [],
      warningRanteDictList: [],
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
        code: [],
        type: "",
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
        sectionCode: [],
        sectionName: null,
        backCol1: null,
        backCol2: null,
        status: null,
        sort: null,
        epsId: null,
        tenantId: null,
        applyTime1: null,
        applyTime2: null,
        plateColor: null,
        queryRante: "curDate",
      },
      mapTypeList: [
        { id: 1, title: "收费站" },
        { id: 2, title: "门架" },
        { id: 3, title: "服务区" },
      ],
      mapTypeItemList: [],
      /** 表单参数 */
      fetchList: {
        rightTool: true,
        list: [],
        isMultiple: true,
        typeIndex: true,
        tableHeader: [
          {
            label: "车牌颜色",
            name: "plateColor",
            show: true,
            formatter: (row, col) => {
              return this.getTableDic(this.plateColorDictList, row.plateColor);
            },
          },
          {
            label: "车牌号",
            name: "carNo",
            show: true,
            width: 100,
            overflowTool: true,
          },
          {
            label: "车型",
            name: "carType",
            show: true,
            formatter: (row, col) => {
              return this.getTableDic(this.carTypeDictList, row.carType);
            },
          },
          /*  {
             label: '车种', name: 'carVehicle', show: true, formatter: (row, col) => {
               return this.getTableDic(this.carVehicleDictList, row.carVehicle);
             }
           },
           { label: '轴数', name: 'carNum', show: true, overflowTool: true }, */
          {
            label: "逃费类型",
            name: "escapedType",
            show: true,
            width: 130,
            overflowTool: true,
            formatter: (row, col) => {
              return this.getTableDicMore(
                this.escapedTypeDictList,
                row.escapedType ? row.escapedType.split(",") : []
              );
            },
          },
          {
            label: "逃费金额（元）",
            name: "escapedAmount",
            show: true,
            overflowTool: true,
            width: 120,
          },
          {
            label: "最新经过门架",
            name: "gantrytStation",
            show: true,
            overflowTool: true,
            width: 120,
          },
          {
            label: "经过时间",
            name: "gantryTime",
            show: true,
            overflowTool: true,
            width: 135,
          },
          {
            label: "入口站",
            name: "inStation",
            show: true,
            overflowTool: true,
            width: 120,
          },
          {
            label: "入口时间",
            name: "inTime",
            show: true,
            overflowTool: true,
            width: 135,
          },
          {
            label: "图片",
            name: "fileIds",
            show: true,
            overflowTool: true,
            formatter: (row, col) => {
              if (row.fileIds) {
                return `<a class="el-tag el-tag--success" style="cursor:pointer;margin:5px 2px;">查看附件</a>`;
              } else {
                return `<a class="el-tag el-tag--info" style="cursor:default;margin:5px 2px;">暂无附件</a>`;
              }
            },
            method: (row, col) => {
              if (row.fileIds) {
                this.fileView(row, "view");
              }
            },
          },
          {
            label: "预计下一个通行时间",
            name: "nextPassTime",
            show: true,
            overflowTool: true,
            width: 150,
          },
          {
            label: "预计下一个通行地址",
            name: "nextPassAddress",
            show: true,
            overflowTool: true,
            width: 150,
          },
        ],
        listQuery: {
          page: 1,
          pageSize: 10,
        },
        total: 0,
        operates: {
          show: true,
          fixed: "right",
          width: "180px",
          list: [
            {
              label: "追缴",
              type: "text",
              icon: "el-icon-edit",
              size: "mini",
              filter: (row) => {
                return true;
              },
              hasPermi: ["manager:carwarning:edit"],
              method: (index, row) => {
                this.confirmZj(row);
              },
            },
            {
              label: "查看",
              type: "text",
              icon: "el-icon-view",
              size: "mini",
              filter: (row) => {
                return true;
              },
              hasPermi: ["manager:carwarning:query"],
              method: (index, row) => {
                this.handleView(row);
              },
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
            /*  {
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
             } */
          ],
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
            /*  {
               show: true,
               label: "导出",
               type: "warning",
               icon: "el-icon-download",
               size: "mini",
               hasPermi: ['manager:carwarning:export'],
               method: () => {
                 this.handleExport();
               }
             }, */
          ],
        },
      },
    };
  },
  created() {
    this.getDictMore(
      "car_type,car_vehicle,escaped_type,plate_color,warning_rante"
    ).then((response) => {
      this.carTypeDictList = response.data.car_type;
      this.carVehicleDictList = response.data.car_vehicle;
      this.escapedTypeDictList = response.data.escaped_type;
      this.plateColorDictList = response.data.plate_color;
      this.warningRanteDictList = response.data.warning_rante;
    });
    sectionList({}).then((res) => {
      console.log(res, "sectionList");
      if (res.code == 200) {
        this.luduanTypeList = res.data;
      }
    });
    this.getTollGantryFwqList();
    this.getList();
  },
  methods: {
    //获取收费站门架服务区列表
    getTollGantryFwqList() {
      this.queryParams.code = [];
      tollGantryFwqList({
        type: this.queryParams.type,
        sectionCode: this.queryParams.sectionCode
          .map((i) => i.sectionCode)
          .join(","),
      }).then((res) => {
        if (res.code == 200) {
          console.log(res.data, "getTollGantryFwqList");
          this.mapTypeItemList = res.data;
        }
      });
    },
    // 获取路段数据
    getLuduan() {
      this.queryParams.type = "";
      this.queryParams.code = [];
      this.mapTypeItemList = [];
    },
    // 删除this.params.sectionCode中对应的id
    deleteTag({ id }) {
      const findIndex = this.queryParams.sectionCode.findIndex(
        (item) => item === id
      );
      if (findIndex !== -1) {
        this.queryParams.sectionCode.splice(findIndex, 1);
        if (
          this.queryParams.sectionCode.length === 0 &&
          this.queryParams.code.length === 0
        ) {
          this.activeNames = [];
        }
      }
    },
    deleteTag2({ id }) {
      const findIndex = this.queryParams.code.findIndex((item) => item === id);
      if (findIndex !== -1) {
        this.queryParams.code.splice(findIndex, 1);
        if (
          this.queryParams.sectionCode.length === 0 &&
          this.queryParams.code.length === 0
        ) {
          this.activeNames = [];
        }
      }
    },
    /** 查询预警车辆列表 */
    getList() {
      this.loading = true;
      let query = { ...this.queryParams };
      query.pageNum = this.fetchList.listQuery.page;
      query.pageSize = this.fetchList.listQuery.pageSize;
      query.sectionCode = this.queryParams.sectionCode.join(",") || null;
      query.code = this.queryParams.code.join(",") || null;
      listCarwarning(query).then((response) => {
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
      this.queryParams.queryRante = "curDate";
      this.queryParams.sectionCode = [];
      this.queryParams.code = [];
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
      this.title = "添加预警车辆";
      this.$nextTick(() => {
        this.$refs.dialogForm.init({ flag: "add", id: "" });
      });
    },
    /** 修改按钮操作 */
    handleUpdate(row) {
      this.open = true;
      this.datFromDisabled = false;
      this.title = "修改预警车辆";
      const id = row.id;
      this.$nextTick(() => {
        this.$refs.dialogForm.init({ flag: "edit", id: id });
      });
    },
    /** 查看按钮操作 */
    handleView(row) {
      this.open = true;
      this.datFromDisabled = true;
      this.title = "查看预警车辆";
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
      delCarwarning(id).then(() => {
        this.doQuery();
        this.msgSuccess("删除成功");
      });
    },
    /** 导出按钮操作 */
    handleExport() {
      const queryParams = this.queryParams;
      this.$confirm("是否确认导出所有预警车辆数据项?", "警告", {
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
      let surl = "/manager/carwarning/export";
      let fileName = "预警车辆.xlsx";
      doExport(surl, queryParams, fileName);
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
      const id = row.carId;
      this.$nextTick(() => {
        this.$refs.dialogformZjRef.init({ flag: "view", id: id, others: "zj" });
      });
    },
  },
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
.ellipsisBox {
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}
.tagBox{
  flex-wrap: wrap; gap: 5px;
}
</style>
