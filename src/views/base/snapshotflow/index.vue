<template>
  <div class="app-container">
    <el-form :model="queryParams" ref="queryForm" :inline="true" label-width="auto" class="app-form" @submit.native.prevent>
      <RowLayout>

        <ColLayout :span="6">
          <el-form-item label="车牌号" prop="platenumber">
            <el-input class="searchWidthFixed" v-model="queryParams.platenumber" placeholder="请输入车牌号" clearable size="small" @keyup.enter.native="getList" />
          </el-form-item>
        </ColLayout>
        <ColLayout :span="12">
          <el-form-item label="抓拍时间">
            <el-date-picker :clearable="false" size="small" v-model="queryParams.applyTime1" type="datetime" value-format="yyyy-MM-dd HH:mm:ss" placeholder="开始日期" placement="bottom-start">
            </el-date-picker>
            -
            <el-date-picker :clearable="false" size="small" v-model="queryParams.applyTime2" type="datetime" value-format="yyyy-MM-dd HH:mm:ss" placeholder="结束日期" placement="bottom-start">
            </el-date-picker>
          </el-form-item>
        </ColLayout>

        <!-- <ColLayout :span="6">
          <el-form-item label="路段名称" prop="sectionname">
            <el-input class="searchWidthFixed" v-model="queryParams.sectionname" placeholder="请输入路段名称" clearable size="small" @keyup.enter.native="getList" />
          </el-form-item>
        </ColLayout> -->

        <!--    <ColLayout :span="6">
          <el-form-item label="车牌颜色" prop="platecolor">
            <el-input class="searchWidthFixed" v-model="queryParams.platecolor" placeholder="请输入车牌颜色" clearable size="small" @keyup.enter.native="getList" />
          </el-form-item>
        </ColLayout> -->

        <!-- <ColLayout :span="6">
          <el-form-item label="门架" prop="gantryname">
            <el-input class="searchWidthFixed" v-model="queryParams.gantryname" placeholder="请输入门架" clearable size="small" @keyup.enter.native="getList" />
          </el-form-item>
        </ColLayout> -->
        <ColLayout :span="18">
          <el-form-item label="路段">
            <div class="items-center">
              <el-select style="width: 240px" size="small" multiple collapse-tags v-model="queryParams.sectionCode" clearable filterable @change="getLuduan" placeholder="请选择" class="date-select">
                <el-option v-for="item in luduanTypeList" :key="item.sectionCode" :label="item.sectionName" :value="item.sectionCode">
                </el-option>
              </el-select>
              <div style="margin: 0 5px">-</div>
              <el-select style="width: 80px" size="small" v-model="queryParams.type" clearable filterable @change="getTollGantryFwqList" placeholder="请选择" class="date-select">
                <el-option v-for="item in mapTypeList" :key="item.id" :label="item.title" :value="item.id">
                </el-option>
              </el-select>
              <div style="margin: 0 5px">-</div>
              <el-select size="small" style="width: 300px" v-model="queryParams.code" clearable collapse-tags multiple filterable placeholder="请选择" class="date-select">
                <el-option v-for="item in mapTypeItemList" :key="item.code" :label="item.name" :value="item.code">
                </el-option>
              </el-select>
            </div>
          </el-form-item>
        </ColLayout>
        <ColLayout :span="6">
          <el-form-item>
            <el-button type="primary" icon="el-icon-search" size="mini" @click="doQuery">搜索</el-button>
            <el-button icon="el-icon-refresh" size="mini" @click="resetQuery">重置</el-button>
          </el-form-item>
        </ColLayout>
      </RowLayout>
    </el-form>
    <div class="tips-carno">
      温馨提示：请输入车牌号和抓拍时间查询
    </div>
    <xTable v-bind="fetchList" v-loading="loading" @handleCurrentChange="handleCurrentChange" @handleSizeChange="handleSizeChange" @handleSelectionChange="handleSelectionChange" />
    <!-- 添加或修改门架抓拍流水对话框 -->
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

import { listSnapshotflow, delSnapshotflow, exportSnapshotflow } from "@/api/base/snapshotflow";
import dialogForm from './index-form'
import { resetForm } from "@/utils/srx.js";
import xTable from "@/components/table/xTable";
import RowLayout from "@/layout/components/Cell/Row.vue";
import ColLayout from "@/layout/components/Cell/Col.vue";
import dayjs from 'dayjs'
import { sectionList, tollGantryFwqList } from "@/api/bigscreen";
export default {
  name: "SnapshotflowIndex",
  components: {
    xTable, dialogForm, RowLayout, ColLayout,
  },
  data() {
    return {
      directionDictList: [],
      fileFormTitle: '',
      fileFormVisible: false,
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
        dataSource: null,
        cameraType: null,
        deviceId: null,
        gantryCode: null,
        roadCode: null,
        roadName: null,
        sectionName: null,
        tollCode: null,
        tollName: null,
        orgCode: null,
        orgName: null,
        hexCode: null,
        direction: null,
        hexcode: null,
        pileno: null,
        lon: null,
        lat: null,
        deviceIp: null,
        siteId: null,
        laneId: null,
        snapshotTimeUnix: null,
        snapshotTime: null,
        receivedTimeUnix: null,
        receivedTime: null,
        plateNumber: null,
        plateColor: null,
        plateColorCode: null,
        plateType: null,
        plateTypeCode: null,
        plateConfidence: null,
        carBrand: null,
        carColor: null,
        carColorCode: null,
        carType: null,
        carTypeCode: null,
        carDirection: null,
        snapPicturePath: null,
        loadTime: null,
        gradeLevel: null,
        backCol1: null,
        backCol2: null,
        status: null,
        sort: null,
        epsId: null,
        tenantId: null,
        applyTime1: '',
        applyTime2: '',
        type: '',
        code: [],
        sectionCode: [],

      },
      luduanTypeList: [],
      mapTypeList: [],
      mapTypeItemList: [],
      /** 表单参数 */
      fetchList: {
        rightTool: false,
        list: [],
        isMultiple: true,
        typeIndex: true,
        tableHeader: [
          { label: '所属路线名称', name: 'roadname', show: true, overflowTool: true },
          { label: '所属路段名称', name: 'sectionname', show: true, overflowTool: true },
          { label: '车牌颜色', name: 'platecolor', show: true, overflowTool: true },
          { label: '车牌号', name: 'platenumber', show: true, overflowTool: true },
          { label: '车辆类型', name: 'cartype', show: true, overflowTool: true },
          { label: '门架', name: 'gantryname', show: true, overflowTool: true, width: 190 },
          {
            label: '方向', name: 'direction', show: true, formatter: (row, col) => {
              return this.getTableDic(this.directionDictList, row.direction + "");
            }
          },
          { label: '抓拍时间', name: 'snapshottimeStr', show: true, overflowTool: true, width: 160 },

          {
            label: '图片路径', name: 'snappicturepath', show: true, overflowTool: true,
            formatter: (row, col) => {
              if (row.snappicturepath) {
                return `<a class="el-tag el-tag--success" style="cursor:pointer;margin:5px 2px;">查看附件</a>`;
              } else {
                return `<a class="el-tag el-tag--info" style="cursor:default;margin:5px 2px;">暂无附件</a>`;
              }
            },
            method: (row, col) => {
              if (row.snappicturepath) {
                this.fileView(row.snappicturepath, 'view')
              }
            },
          },
        ],
        listQuery: {
          page: 1,
          pageSize: 10
        },
        total: 0,
        title: {
          show: false,
          list: [
            {
              show: true,
              label: "导出",
              type: "warning",
              icon: "el-icon-download",
              size: "mini",
              hasPermi: ['base:snapshotflow:export'],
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
    this.getDictMore("direction").then((response) => {
      this.directionDictList = response.data.direction
    });
    sectionList({}).then((res) => {
      if (res.code == 200) {
        this.luduanTypeList = res.data;
      }
    });
    this.getTollGantryFwqList()
    this.queryParamsDefault();
    this.getList();
  },
  methods: {
     //获取收费站门架服务区列表
     getTollGantryFwqList() {
      this.queryParams.code = [];
      tollGantryFwqList({
        type: this.queryParams.type,
        sectionCode: this.queryParams.sectionCode.join(",")
      }).then((res) => {
        if (res.code == 200) {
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
    /** 查询条件默认 */
    queryParamsDefault() {
      this.queryParams.applyTime1 = dayjs().date(1).format('YYYY-MM-DD 00:00:00')
      this.queryParams.applyTime2 = dayjs().format('YYYY-MM-DD HH:mm:ss')
    },
    /** 查询门架抓拍流水列表 */
    getList() {
      this.loading = true;
      let query = { ...this.queryParams }
      query.pageNum = this.fetchList.listQuery.page
      query.pageSize = this.fetchList.listQuery.pageSize
      listSnapshotflow(query).then(response => {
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
      this.queryParamsDefault();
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
      this.title = "添加门架抓拍流水";
      this.$nextTick(() => {
        this.$refs.dialogForm.init({ "flag": 'add', "id": '' })
      })
    },
    /** 修改按钮操作 */
    handleUpdate(row) {
      this.open = true;
      this.datFromDisabled = false
      this.title = "修改门架抓拍流水"
      const id = row.id
      this.$nextTick(() => {
        this.$refs.dialogForm.init({ "flag": 'edit', "id": id })
      })
    },
    /** 查看按钮操作 */
    handleView(row) {
      this.open = true;
      this.datFromDisabled = true
      this.title = "查看门架抓拍流水"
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
      delSnapshotflow(id).then(() => {
        this.doQuery();
        this.msgSuccess("删除成功");
      });
    },
    /** 导出按钮操作 */
    handleExport() {
      const queryParams = this.queryParams;
      this.$confirm('是否确认导出所有门架抓拍流水数据项?', "警告", {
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
      exportSnapshotflow(this.queryParams).then((response) => {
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
      const day1 = dayjs(this.queryParams.applyTime1).unix()
      const day2 = dayjs(this.queryParams.applyTime2).unix()
      const bigDay = dayjs(this.queryParams.applyTime1).add(6, 'month').unix()
      if (bigDay < day2) {
        this.$message.warning('抓拍时间查询范围不能超过半年!');
        return
      }
      this.getList();
    },
    fileView(filePicUrl) {
      if (filePicUrl) {
        window.open(filePicUrl);
      }
    },
  }
};

</script>
<style scoped>
.tips-carno {
  margin-bottom: 10px;
  text-align: right;
  color: red;
}
</style>
