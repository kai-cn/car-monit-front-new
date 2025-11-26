<template>
  <div class="app-container">
    <el-form :model="queryParams" ref="queryForm" :inline="true" label-width="auto" class="app-form" @submit.native.prevent>
      <RowLayout>
        <ColLayout :span="6">
          <el-form-item label="车牌号" prop="vehicleplate">
            <el-input class="searchWidthFixed" v-model="queryParams.vehicleplate" placeholder="请输入车牌号" clearable size="small" @keyup.enter.native="getList" />
          </el-form-item>
        </ColLayout>
        <ColLayout :span="18">
          <el-form-item label="计费交易时间">
            <el-date-picker :clearable="false" size="small" v-model="queryParams.inApplyTime1" type="datetime" value-format="yyyy-MM-dd HH:mm:ss" placeholder="开始日期" placement="bottom-start">
            </el-date-picker>
            -
            <el-date-picker :clearable="false" size="small" v-model="queryParams.inApplyTime2" type="datetime" value-format="yyyy-MM-dd HH:mm:ss" placeholder="结束日期" placement="bottom-start">
            </el-date-picker>
          </el-form-item>
        </ColLayout>
      </RowLayout>
      <RowLayout>

        <ColLayout :span="14">
          <el-form-item label="路段">
            <div class="items-center">
              <el-select style="width: 240px" size="small" multiple collapse-tags v-model="queryParams.sectionCode" clearable filterable @change="getLuduan" placeholder="请选择" class="date-select">
                <el-option v-for="item in luduanTypeList" :key="item.sectionCode" :label="item.sectionName" :value="item.sectionCode">
                </el-option>
              </el-select>
              <div style="margin: 0 5px">-</div>
              <el-select style="width: 100px" size="small" v-model="queryParams.type" filterable @change="getTollGantryFwqList" placeholder="请选择" class="date-select">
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
        <ColLayout :span="10">
          <el-form-item>
            <el-button type="primary" icon="el-icon-search" size="mini" @click="doQuery">搜索</el-button>
            <el-button icon="el-icon-refresh" size="mini" @click="resetQuery">重置</el-button>
            <span style="padding-left: 20px;color: red;"> 温馨提示：请输入计费交易时间查询</span>
          </el-form-item>
        </ColLayout>
      </RowLayout>
    </el-form>
    <el-collapse v-model="activeNames" v-if="queryParams.sectionCode.length > 0">
      <el-collapse-item name="1">
        <template slot="title">
          <div class="flex-items-center" style="width: calc(100% - 50px)">
            <div class="ellipsisBox" :style="{ width: queryParams.code.length > 0 ? '50%' : '100%' }">
              已选路段:
              {{ showLuDuanNames.map((item) => item.label).join(",") }}
            </div>
            <div v-if="queryParams.code.length > 0" class="ellipsisBox" style="width: 50%;">
              已选{{
                mapTypeList.find((item) => item.id === queryParams.type).title
              }}: {{ mapTypeItemNames.map((item) => item.label).join(",") }}
            </div>
          </div>
        </template>
        <div class="flex-box tagBox">
          <el-tag closable v-for="(item, k) in showLuDuanNames" :key="k" @close="deleteTag(item)">{{ item.label }}</el-tag>
        </div>
        <div class="flex-box tagBox" style="margin-top: 5px">
          <el-tag type="warning" closable v-for="(item, k) in mapTypeItemNames" :key="k" @close="deleteTag2(item)">{{ item.label }}</el-tag>
        </div>
      </el-collapse-item>
    </el-collapse>
    <xTable v-bind="fetchList" v-loading="loading" @handleCurrentChange="handleCurrentChange" @handleSizeChange="handleSizeChange" @handleSelectionChange="handleSelectionChange">
      <template #rightTool>
        <exportBtn ref="exportBtnRef" @sureSubmit="exportFn"></exportBtn>
      </template>
    </xTable>
    <!-- 添加或修改基础-收费流水对话框 -->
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

import { listFeerecords, delFeerecords, exportFeerecords } from "@/api/base/feerecords";
import dialogForm from './index-form'
import { resetForm } from "@/utils/srx.js";
import xTable from "@/components/table/xTable";
import RowLayout from "@/layout/components/Cell/Row.vue";
import ColLayout from "@/layout/components/Cell/Col.vue";
import dayjs from 'dayjs'
import { sectionList, tollGantryFwqList } from "@/api/bigscreen";
import { doExport } from '@/utils/ruoyi.js'
import exportBtn from '@/components/exportBtn'
export default {
  name: "FeerecordsIndex",
  components: {
    xTable, dialogForm, RowLayout, ColLayout, exportBtn
  },
  data() {
    return {
      activeNames: [],
      passstateDictList: [],
      plateColorDictList: [],
      carTypeDictList: [],
      carVehicleDictList: [],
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
        algorithmidentifier: null,
        antennaid: null,
        axlecount: null,
        balanceafter: null,
        balancebefore: null,
        cardfeesumafter: null,
        cardfeesumbefore: null,
        computerorder: null,
        consumetime: null,
        cpucardid: null,
        cpucardtype: null,
        cpuenddate: null,
        cpuissueid: null,
        cpunetid: null,
        cpustartdate: null,
        cpuvehicleplate: null,
        cpuvehicletype: null,
        cpuversion: null,
        dealstatus: null,
        discountfee: null,
        discountfeegroup: null,
        enlanetype: null,
        entime: null,
        entolllaneid: null,
        entollstationhex: null,
        fee: null,
        feecalcresult: null,
        feecalcspecial: null,
        feecalcspecials: null,
        feegroup: null,
        feeinfo1: null,
        feeinfo2: null,
        feeinfo3: null,
        feemileage: null,
        feeprovbeginhex: null,
        feespare1: null,
        feespare2: null,
        feevehicletype: null,
        gantryhex: null,
        gantryhexopposite: null,
        gantryid: null,
        gantryordernum: null,
        gantrytype: null,
        holidaystate: null,
        hourbatchno: null,
        keyversion: null,
        lastgantryhex: null,
        lastgantrytime: null,
        matchstatus: null,
        mediatype: null,
        nocardtimesafter: null,
        nocardtimesbefore: null,
        obuelectrical: null,
        obuenddate: null,
        obufeesumafter: null,
        obufeesumbefore: null,
        obuinfotyperead: null,
        obuinfotypewrite: null,
        obuissueid: null,
        obulastgantryhex: null,
        obulastgantrytime: null,
        obumac: null,
        obumileageafter: null,
        obumileagebefore: null,
        obupassstate: null,
        obupayfeesumafter: null,
        obupayfeesumbefore: null,
        obuprovfeesumafter: null,
        obuprovfeesumbefore: null,
        obuprovpayfeesumafter: null,
        obuprovpayfeesumbefore: null,
        obuprovtradesuccnumafter: null,
        obuprovtradesuccnumbefore: null,
        obusign: null,
        obusn: null,
        obustartdate: null,
        obustate: null,
        obutotaltradesuccnumafter: null,
        obutotaltradesuccnumbefore: null,
        obutraderesult: null,
        obuvehicleplate: null,
        obuvehicletype: null,
        obuversion: null,
        params: null,
        passid: null,
        passstate: null,
        pathfitflag: null,
        payfee: null,
        payfeegroup: null,
        pcrsuversion: null,
        provminfee: null,
        provincenumafter: null,
        provincenumbefore: null,
        ratecompute: null,
        ratefitcount: null,
        rateversion: null,
        readciphertextverify: null,
        receivetime: null,
        servicetype: null,
        stationdbtime: null,
        stationdealtime: null,
        stationmatchtime: null,
        stationvalidtime: null,
        tac: null,
        terminalno: null,
        terminaltransno: null,
        tollintervalid: null,
        tollintervalsign: null,
        totalweight: null,
        tradeid: null,
        tradereadciphertext: null,
        traderesult: null,
        tradetype: null,
        tradewriteciphertext: null,
        transfee: null,
        transno: null,
        transtime: null,
        transtype: null,
        validstatus: null,
        vehicleclass: null,
        vehiclehight: null,
        vehiclelength: null,
        vehicleplate: null,
        vehicleseat: null,
        vehiclesign: null,
        vehicletype: null,
        vehicleusertype: null,
        vehiclewidth: null,
        verifycode: null,
        loadTime: null,
        gradeLevel: null,
        inApplyTime1: null,
        inApplyTime2: null,
        type: 2,
        code: [],
        sectionCode: [],
      },
      luduanTypeList: [],
      mapTypeList: [
        { id: 2, title: "门架" },
      ],
      mapTypeItemList: [],
      /** 表单参数 */
      fetchList: {
        rightTool: true,
        list: [],
        isMultiple: true,
        typeIndex: true,
        tableHeader: [

          { label: '路线名称', name: 'roadname', show: true, overflowTool: true },
          { label: '路段名称', name: 'sectionName', show: true, overflowTool: true },
          { label: '车牌号', name: 'vehicleplate', show: true, overflowTool: true },
          /*   {
              label: '车辆类型', name: 'vehicletype', show: true, formatter: (row, col) => {
                return this.getTableDic(this.carTypeDictList, row.vehicletype);
              }
            }, */
          /*  {
             label: '车种', name: 'carVehicle', show: true, formatter: (row, col) => {
               return this.getTableDic(this.carVehicleDictList, row.carVehicle);
             }
           }, */
          { label: '车轴数', name: 'axlecount', show: true, overflowTool: true },
          { label: '车高', name: 'vehiclehight', show: true, overflowTool: true },
          { label: '车长', name: 'vehiclelength', show: true, overflowTool: true },
          /*   { label: '门架', name: 'gantryid', show: true, overflowTool: true }, */
          { label: '门架', name: 'gantryName', show: true, overflowTool: true, width: 210 },
          { label: '计费交易时间', name: 'transtimeStr', show: true, overflowTool: true, width: 160 },

          { label: '通过上一个门架的时间', name: 'lastgantrytimeStr', show: true, overflowTool: true, width: 200 },
          {
            label: '通行状态', name: 'passstate', show: true, formatter: (row, col) => {
              return this.getTableDic(this.passstateDictList, row.passstate);
            }
          },
          {
            label: '收费状态', name: 'chargeStatus', show: true, formatter: (row, col) => {
              return this.getTableDic(this.passstateDictList, row.chargeStatus);
            }
          }


          /*  { label: '通行介质类型', name: 'mediatype', show: true, overflowTool: true }, */
        ],
        listQuery: {
          page: 1,
          pageSize: 10
        },
        total: 0,
        operates: {
          show: false,
          fixed: "right",
          width: '220px',
          list: [

          ]
        },
        title: {
          show: true,
          list: [

          ]
        }
      },
    };
  },
  created() {
    this.getDictMore("car_type_old,car_vehicle,plate_color,passstate").then((response) => {
      this.carTypeDictList = response.data.car_type_old
      this.carVehicleDictList = response.data.car_vehicle
      this.plateColorDictList = response.data.plate_color
      this.passstateDictList = response.data.passstate
    });
    sectionList({}).then((res) => {
      if (res.code == 200) {
        this.luduanTypeList = res.data;
      }
    });
    this.getTollGantryFwqList()
    this.queryParamsDefault();
    // this.getList();
    this.loading = false;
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
      this.queryParams.type = 2;
      this.queryParams.code = [];
      this.mapTypeItemList = [];
      this.getTollGantryFwqList()
    },
    /** 查询条件默认 */
    queryParamsDefault() {
      // this.queryParams.inApplyTime1 = dayjs().add(-1, 'month').format('YYYY-MM-DD HH:mm:ss')
      this.queryParams.inApplyTime1 = dayjs().date(1).format('YYYY-MM-DD 00:00:00')
      this.queryParams.inApplyTime2 = dayjs().format('YYYY-MM-DD HH:mm:ss')
      this.queryParams.type = 2
      this.queryParams.code = []
      this.queryParams.sectionCode = []
    },
    /** 查询基础-收费流水列表 */
    getList() {
      this.loading = true;
      let query = { ...this.queryParams }
      query.pageNum = this.fetchList.listQuery.page
      query.pageSize = this.fetchList.listQuery.pageSize
      query.sectionCode = null;
      query.sectionCodeStr = this.queryParams.sectionCode.join(",") || null;
      query.code = this.queryParams.code.join(",") || null;
      listFeerecords(query).then(response => {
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
      // this.doQuery();
    },
    /** 多选框选中数据 */
    handleSelectionChange(selection) {
      this.selection = selection;
    },
    /** 新增按钮操作 */
    handleAdd() {
      this.open = true;
      this.datFromDisabled = false
      this.title = "添加基础-收费流水";
      this.$nextTick(() => {
        this.$refs.dialogForm.init({ "flag": 'add', "id": '' })
      })
    },
    /** 修改按钮操作 */
    handleUpdate(row) {
      this.open = true;
      this.datFromDisabled = false
      this.title = "修改基础-收费流水"
      const id = row.id
      this.$nextTick(() => {
        this.$refs.dialogForm.init({ "flag": 'edit', "id": id })
      })
    },
    /** 查看按钮操作 */
    handleView(row) {
      this.open = true;
      this.datFromDisabled = true
      this.title = "查看基础-收费流水"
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
      delFeerecords(id).then(() => {
        this.doQuery();
        this.msgSuccess("删除成功");
      });
    },
    exportFn(sonPageQuery) {
      let query = { ...this.queryParams }
      query.pageNum = sonPageQuery.pageNum
      query.pageSize = sonPageQuery.pageSize
      query.sectionCode = null;
      query.sectionCodeStr = this.queryParams.sectionCode.join(",") || null;
      query.code = this.queryParams.code.join(",") || null;

      let surl = "/base/feerecords/export";
      let fileName = "门架交易查询.xlsx";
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
      const day1 = dayjs(this.queryParams.inApplyTime1).unix()
      const day2 = dayjs(this.queryParams.inApplyTime2).unix()
      const bigDay = dayjs(this.queryParams.inApplyTime1).add(6, 'month').unix()
      if (bigDay < day2) {
        this.$message.warning('抓拍时间查询范围不能超过半年!');
        return
      }
      this.getList();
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

