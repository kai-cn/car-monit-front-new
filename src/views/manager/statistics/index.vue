<template>
  <div class="app-container">
    <div class="statistics_hander">
      <div class="statistics_hander_item" v-for="(item,index) in carStatisticsList">
        <div class="hander_item_top">
          <img class="hander_item_top_img" :src="keyObj[index+1]" alt="" srcset="">
          <span>{{ item.escapedTypeName }}</span>
        </div>
        <div class="hander_item_center">
          <div class="hander_item_center_item">
            <span class="item_num">{{ item.number }}</span>
            <span class="item_text">车辆数</span>
          </div>
          <div class="hander_item_center_item">
            <span class="item_num" style="color: #FF3C1B;">￥{{ item.escapedAmount }}</span>
            <span class="item_text">逃费金额</span>
          </div>
        </div>
      </div>
    </div>
    <el-form :model="queryParams" ref="queryForm" label-width="80px" class="app-form" @submit.native.prevent label-position="left">
      <div class="queryForm_list">
        <el-form-item label="录入单位:" prop="orgId">
          <Treeselect v-model="queryParams.orgId" style="width: 190px;height: 30px !important;line-height: 30px;" :options="deptOptions" placeholder="请输入录入单位"></Treeselect>
        </el-form-item>
        <el-form-item label="逃费类型:" prop="escapedType">
          <el-select class="searchWidthFixed" v-model="queryParams.escapedType" placeholder="请选择逃费类型" clearable size="small">
            <el-option v-for="(item, key) in escapedTypeDictList" :key="key" :label="item.dictLabel" :value="item.dictValue" />
          </el-select>
        </el-form-item>
        <el-form-item label="录入时间:">
          <el-date-picker clearable size="small" v-model="queryParams.applyTime1" type="date" value-format="yyyy-MM-dd" placeholder="开始日期" placement="bottom-start">
          </el-date-picker>
          -
          <el-date-picker clearable size="small" v-model="queryParams.applyTime2" type="date" value-format="yyyy-MM-dd" placeholder="结束日期" placement="bottom-start">
          </el-date-picker>
        </el-form-item>
        <div>
          <el-button type="primary" icon="el-icon-search" size="mini" @click="doQuery">搜索</el-button>
          <el-button icon="el-icon-refresh" size="mini" @click="resetQuery">重置</el-button>
        </div>
      </div>
    </el-form>
    <div class="statistics_daochu"><el-button size="mini" type="warning" plain icon="el-icon-download" @click="handleExport">导出数据</el-button></div>
    <el-table :data="statisticsList" style="width: 100%;margin-bottom:20px;">
      <!--   <el-table-column type="expand">
        <template slot-scope="props">
          <el-table :data="props.row.detailVOList" border style="width: 100%">
            <el-table-column prop="plateColor" label="车牌颜色">
              <template slot-scope="scope">
                <div>{{ getTableDic(plateColorDictList, scope.row.plateColor) }}</div>
              </template>
            </el-table-column>
            <el-table-column prop="carNo" label="车牌号">
            </el-table-column>
            <el-table-column prop="carType" label="车型">
              <template slot-scope="scope">
                <div>{{ getTableDic(carTypeDictList, scope.row.carType) }}</div>
              </template>
            </el-table-column>
            <el-table-column prop="escapedType" label="逃费类型">
              <template slot-scope="scope">
                <div>{{ getTableDicMore(escapedTypeDictList, scope.row.escapedType ? scope.row.escapedType.split(',') : []) }}</div>
              </template>
            </el-table-column>
            <el-table-column prop="escapedAmount" label="逃费金额">
              <template slot-scope="scope">
                <div>￥{{ scope.row.escapedAmount }}</div>
              </template>
            </el-table-column>
            <el-table-column prop="orgName" label="录入单位">
            </el-table-column>
            <el-table-column prop="createTime" label="录入时间">
            </el-table-column>
          </el-table>
        </template>
      </el-table-column> -->
      <el-table-column label="序号" type="index">
      </el-table-column>
      <el-table-column label="单位名称" prop="orgName">
      </el-table-column>
      <el-table-column label="少轴（车辆数/金额)">
        <template slot-scope="scope">
          <div>{{ scope.row.escapedType10Num+'/'+scope.row.escapedType10Amount }}</div>
        </template>
      </el-table-column>
      <el-table-column label="屏蔽（车辆数/金额)">
        <template slot-scope="scope">
          <div>{{ scope.row.escapedType20Num+'/'+scope.row.escapedType20Amount }}</div>
        </template>
      </el-table-column>
      <el-table-column label="货车客标（车辆数/金额)">
        <template slot-scope="scope">
          <div>{{ scope.row.escapedType30Num+'/'+scope.row.escapedType30Amount }}</div>
        </template>
      </el-table-column>
      <el-table-column label="有入无出（车辆数/金额)">
        <template slot-scope="scope">
          <div>{{ scope.row.escapedType40Num+'/'+scope.row.escapedType40Amount }}</div>
        </template>
      </el-table-column>
      <el-table-column label="绿通换挂（车辆数/金额)">
        <template slot-scope="scope">
          <div>{{ scope.row.escapedType50Num+'/'+scope.row.escapedType50Amount }}</div>
        </template>

      </el-table-column>
      <el-table-column label="合计">
        <template slot-scope="scope">
          <div>{{ scope.row.totalNum+'/'+scope.row.totalAmount }}</div>
        </template>

      </el-table-column>

      <el-table-column label="操作">
        <template slot-scope="scope">
          <div class="table-view" @click="handleView(scope.row.orgId)"><i class="el-icon el-icon-view"></i>查看明细</div>
        </template>
      </el-table-column>

    </el-table>

    <!-- 添加或修改重点车辆库对话框 -->
    <el-dialog :title="title" :visible.sync="open" width="90%" append-to-body :close-on-click-modal="false">
      <dialogForm v-if="open" ref="dialogForm" @resSuccess="resSuccess" />
      <div slot="footer" class="dialog-footer">
        <el-button @click="open = false">取 消</el-button>
      </div>
    </el-dialog>

  </div>
</template>

<script>
import { carStatics } from "@/api/manager/statistics";
import { resetForm } from "@/utils/srx.js";
import { carStatistics } from '@/api/bigscreen/index.js';
import { treeselect } from "@/api/system/dept";
import { doExport } from '@/utils/ruoyi.js'
import Treeselect from "@riophae/vue-treeselect";
import "@riophae/vue-treeselect/dist/vue-treeselect.css";
import dialogForm from './index-car.vue'
export default {
  name: "statistics",
  components: {
    Treeselect, dialogForm
  },
  data() {
    return {
      /** 遮罩层 */
      loading: true,
      /** 弹出层标题 */
      title: "",
      /** 是否显示弹出层 */
      open: false,
      datFromDisabled: false,
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        orgId: null,
        escapedType: '',
        applyTime1: '',
        applyTime2: '',
      },
      total: 0,
      statisticsList: [],
      keyObj: {
        1: require('@/assets/images/bigScreenBox/szt.png'),
        2: require('@/assets/images/bigScreenBox/pb.png'),
        3: require('@/assets/images/bigScreenBox/hckb.png'),
        4: require('@/assets/images/bigScreenBox/yrwc.png'),
        5: require('@/assets/images/bigScreenBox/lt.png'),
      },
      carStatisticsList: [],
      deptOptions: [],
      carTypeDictList: [],
      carVehicleDictList: [],
      escapedTypeDictList: [],
      isSfDictList: [],
      carColorDictList: [],
      dataSourceDictList: [],
      cardirectionDictList: [],
      plateColorDictList: [],
      runTypeDictList: [],


    }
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
    // 查询单位
    treeselect().then(response => {
      this.deptOptions = response.data;
    });
    this.quertTj({});
    this.getList()

  },
  methods: {
    quertTj(para) {
      // 获取头部数据
      carStatistics(para).then(res => {
        if (res.code == 200) {
          this.carStatisticsList = res.data
        }
      })
    },
    // 点击导出
    handleExport() {
      // this.exportFn();
      this.$confirm('是否确认导出重点关注车辆统计?', "警告", {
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
      let surl = "/manager/confimfree/exportCarStatics";
      let fileName = "重点车辆逃费统计.xlsx";
      doExport(surl, this.queryParams, fileName)
    },
    // 分页
    getCurrent(row) {
      //  console.log(row, 'getCurrent')
      this.queryParams.pageNum = row
      this.getList()
    },
    // 搜索
    doQuery() {
      this.queryParams.pageNum = 1
      this.getList()
    },
    // 获取列表数据
    getList() {
      carStatics(this.queryParams).then(res => {
        if (res.code == 200) {
          this.statisticsList = res.rows;
          this.total = res.total;

          this.quertTj(this.queryParams);
        }
      })
    },
    // 重置
    resetQuery() {
      this.queryParams = resetForm(this.queryParams);
      this.doQuery();
    },
    handleView(id) {
      this.open = true;
      this.datFromDisabled = true
      this.title = "查看明细"
      this.$nextTick(() => {
        this.$refs.dialogForm.init({
          "orgId": id,
          "escapedType": this.queryParams.escapedType,
          "applyTime1": this.queryParams.applyTime1,
          "applyTime2": this.queryParams.applyTime2
        })
      })
    }
  }
};
</script>
<style lang="scss" scoped>
.statistics_hander {
  display: flex;
  flex-direction: row;
  margin-bottom: 20px;
  .statistics_hander_item {
    flex: 1;
    margin-right: 20px;
    padding: 20px;
    box-sizing: border-box;
    background: #ffffff;
    box-shadow: 0px 2px 10px 0px rgba(153, 153, 153, 0.2);
    border-radius: 2px;
    .hander_item_top {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding-bottom: 20px;
      box-sizing: border-box;
      border-bottom: 1px solid #dddddd;
      font-family: Microsoft YaHei;
      font-weight: bold;
      font-size: 14px;
      color: #333333;
      .hander_item_top_img {
        width: 20px;
        height: 24px;
      }
    }
    .hander_item_center {
      padding-top: 20px;
      box-sizing: border-box;
      display: flex;
      flex-direction: row;
      .hander_item_center_item {
        flex: 1;
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        .item_num {
          font-family: Microsoft YaHei;
          font-weight: bold;
          font-size: 20px;
          color: #01a2a8;
          margin-bottom: 10px;
        }
        .item_text {
          font-family: Microsoft YaHei;
          font-weight: 400;
          font-size: 14px;
          color: #333333;
        }
      }
    }
  }
}
.queryForm_list {
  display: flex;
  flex-wrap: wrap;
  .el-form-item {
    margin-right: 20px;
    margin-bottom: 10px;
  }
}
.table-view {
  font-size: 12px;
  color: #01a2a8;
  cursor: pointer;
  i {
    margin-right: 5px;
  }
}
.statistics_fenye {
  display: flex;
  justify-content: center;
  align-items: center;
}
.statistics_daochu {
  display: flex;
  justify-content: flex-end;
  padding-right: 20px;
  box-sizing: border-box;
}
.vue-treeselect__control {
  height: 30px;
  font-size: 12px;
  color: #333;
}
</style>

