<template>
  <el-dialog title="选择车俩" :visible.sync="show" width="850px" append-to-body :before-close="beforeClose">
    <el-form :model="queryParams" label-width="auto" @keyup.enter.native="getList" ref="queryForm">
      <el-row :gutter="20">
        <el-col :span="8">
          <el-form-item label="车牌号">
            <el-input v-model="queryParams.carNoQuery"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-button type="primary" @click="doQuery">查询</el-button>
          <el-button @click="resetDataList">重置</el-button>
        </el-col>
      </el-row>
    </el-form>
    <div>
      <xTable v-bind="fetchList" v-loading="dataListLoading" @handleCurrentChange="handleCurrentChange" @handleSizeChange="handleSizeChange" @handleRefresh="getList"
        @handleRowClick="handleRowClick" />
    </div>
    <span slot="footer" class="dialog-footer">
      <el-button @click="beforeClose">取消</el-button>
      <el-button type="primary" @click="selectData">保 存</el-button>
    </span>
  </el-dialog>
</template>
<script>
import { listCarinfoAll } from "@/api/manager/carinfo";
import xTable from "@/components/table/xTable";
export default {
  props: {
    show: {
      type: Boolean,
      default: false
    },
  },
  data() {
    return {
      carTypeDictList: [],
      carVehicleDictList: [],
      escapedTypeDictList: [],
      isSfDictList: [],
      carColorDictList: [],
      dataSourceDictList: [],
      cardirectionDictList: [],
      plateColorDictList: [],
      isSfDictList: [],
      queryParams: {
        orderByCol: "", // 要排序的字段
        orderByRule: "", // @params{desc}:降序 or @params{asc}:升序
        carNoQuery: "",
      },
      dataListLoading: false,
      fetchList: {
        list: [],
        radio: 'id',
        isMultiple: false,
        typeIndex: true,
        rightTool: false,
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
        ],
        listQuery: {
          page: 1,
          pageSize: 10,
        },
        total: 0,
        operates: {
          show: false,
          width: 220,
          fixed: "right",
          list: [
          ],
        },
        title: {
          show: false,
          list: [
          ],
        },
      },
      row: null,
    };
  },
  components: {
    xTable,
  },
  created() {
    this.getDictMore("car_type,car_vehicle,escaped_type,is_sf,car_color,data_source,cardirection,plate_color").then((response) => {
      this.carTypeDictList = response.data.car_type
      this.carVehicleDictList = response.data.car_vehicle
      this.escapedTypeDictList = response.data.escaped_type
      this.isSfDictList = response.data.is_sf
      this.carColorDictList = response.data.car_color
      this.dataSourceDictList = response.data.data_source
      this.cardirectionDictList = response.data.cardirection
      this.plateColorDictList = response.data.plate_color
    });
    this.getList();
  },
  methods: {
    // 获取数据列表
    getList() {
      this.dataListLoading = true;
      let query = { ...this.queryParams }
      query.pageNum = this.fetchList.listQuery.page
      query.pageSize = this.fetchList.listQuery.pageSize
      listCarinfoAll(query).then(response => {
        this.fetchList.list = response.rows
        this.fetchList.total = response.total
        this.dataListLoading = false;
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
    handleRowClick(row) {
      this.row = row;
    },
    /** 查询 */
    doQuery() {
      this.fetchList.listQuery.page = 1;
      this.getList();
    },
    // 重置
    resetDataList() {
      for (let key in this.queryParams) {
        this.queryParams[key] = "";
      }
      this.doQuery();
    },
    beforeClose() {
      this.$emit('beforClose')
    },
    selectData() {
      if (this.row && this.row.id) {
        this.$emit("getSuspiciousData", this.row);
      } else {
        this.msgWarning('请选中一条数据')
      }
    },
  },
};
</script>
