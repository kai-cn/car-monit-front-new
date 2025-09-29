<template>
  <div>
    <el-form ref="form" :model="form" :rules="rules" label-width="auto" id="form" @submit.native.prevent>
      <div class="form_hander">车辆信息</div>
      <el-row :gutter="24">
        <el-col :span="24">
          <div class="cheliang_list_free">
            <div class="cheliang_list_item">
              <div class="cheliang_list_item_left">车牌号：</div>
              <div class="cheliang_list_item_right">{{ form.carNo}}</div>
            </div>
            <div class="cheliang_list_item">
              <div class="cheliang_list_item_left">车型：</div>
              <div class="cheliang_list_item_right">{{ this.getTableDic(this.carTypeDictList, form.carType)}}</div>
            </div>
          </div>
          <div class="cheliang_list_free">
            <div class="cheliang_list_item">
              <div class="cheliang_list_item_left">车种：</div>
              <div class="cheliang_list_item_right">{{this.getTableDic(this.carVehicleDictList,form.carVehicle)}}</div>
            </div>
            <div class="cheliang_list_item">
              <div class="cheliang_list_item_left">逃费金额（元）：</div>
              <div class="cheliang_list_item_right">{{ form.difAmount }}</div>
            </div>
          </div>
        </el-col>
      </el-row>

      <el-row :gutter="24">
        <div class="form_hander" style="margin-top: 20px;">异常流水追缴</div>
        <el-col :span="24">
          <editTable v-bind="exceptRecordList" />
        </el-col>
      </el-row>

      <template v-if="!datFromDisabled">
        <div class="form_hander" style="margin-top: 20px;">录入信息</div>
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="录入单位" prop="orgId">
              <Treeselect v-model="form.orgId" :options="deptOptions" placeholder="请输入录入单位"></Treeselect>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="拆分金额（元）" prop="amount">
              <el-input style="width:100%;" :disabled="datFromDisabled" v-model="form.amount" type="number" placeholder="请输入拆分金额" />
            </el-form-item>
          </el-col>

          <el-col :span="24">
            <el-form-item label="备注">
              <el-input style="width:100%;" :disabled="datFromDisabled" v-model="form.remark" type="textarea" :autosize="{minRows:2}" placeholder="请输入备注" />
            </el-form-item>
          </el-col>

        </el-row>
        <el-row :gutter="24">
          <div class="form_hander" style="margin-top: 20px;">处理信息</div>
          <el-col :span="12">
            <el-form-item label="司机名称" prop="linkName">
              <el-input style="width:100%;" :disabled="datFromDisabled" v-model="form.linkName" placeholder="请输入司机名称" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="联系方式" prop="linkPhone">
              <el-input style="width:100%;" :disabled="datFromDisabled" v-model="form.linkPhone" placeholder="请输入联系方式" />
            </el-form-item>
          </el-col>

        </el-row>
        <el-row :gutter="24">
          <el-col :span="24">
            <editTable v-bind="fetchList" />
          </el-col>
        </el-row>

      </template>

      <template v-else>
        <div class="form_hander" style="margin-top: 20px;">处理信息</div>
        <!-- <el-descriptions :column="2" border :label-style="{width:'200px'}">
          <el-descriptions-item>
            <template slot="label">
              录入单位
            </template>
            <span>{{ form.orgName }}</span>
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              拆分金额（元）
            </template>
            <span>{{ form.amount }}</span>
          </el-descriptions-item>

          <el-descriptions-item :span="2">
            <template slot="label">
              备注
            </template>
            <span>{{ form.remark }}</span>
          </el-descriptions-item>

        </el-descriptions>

        <el-descriptions :column="2" border :label-style="{width:'200px'}">
          <el-descriptions-item>
            <template slot="label">
              司机名称
            </template>
            <span>{{ form.linkName }}</span>
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              联系方式
            </template>
            <span>{{ form.linkPhone }}</span>
          </el-descriptions-item>
        </el-descriptions> -->
        <div class="cheliang_list_free">
          <div class="cheliang_list_item">
            <div class="cheliang_list_item_left">录入单位：</div>
            <div class="cheliang_list_item_right">{{ form.orgName}}</div>
          </div>
          <div class="cheliang_list_item">
            <div class="cheliang_list_item_left">拆分金额（元）：</div>
            <div class="cheliang_list_item_right">{{ form.amount}}</div>
          </div>
        </div>

        <div class="cheliang_list_free">
          <div class="cheliang_list_item">
            <div class="cheliang_list_item_left">司机名称：</div>
            <div class="cheliang_list_item_right">{{form.linkName}}</div>
          </div>
          <div class="cheliang_list_item">
            <div class="cheliang_list_item_left">联系方式：</div>
            <div class="cheliang_list_item_right">{{ form.linkPhone }}</div>
          </div>
        </div>
        <div class="cheliang_list_free">
          <div class="cheliang_list_item" style="width: 100%;">
            <div class="cheliang_list_item_left">备注：</div>
            <div class="cheliang_list_item_right">{{form.remark}}</div>
          </div>
        </div>
        <el-row :gutter="24">
          <el-col :span="24">
            <editTable v-bind="fetchListView" />
          </el-col>
        </el-row>

      </template>

    </el-form>

  </div>
</template>

<script>
import { getConfimfree, addConfimfree, updateConfimfree } from "@/api/manager/confimfree";
import { dialogLoading } from '@/mixins/dialogLoading.js';
import editTable from '@/components/table/editTable';
import xTable from "@/components/table/xTable";
import { treeselect } from "@/api/system/dept";
import Treeselect from "@riophae/vue-treeselect";
import "@riophae/vue-treeselect/dist/vue-treeselect.css";
// import selectTree from './selectTree.vue'
export default {
  mixins: [dialogLoading],
  components: {
    xTable, editTable, Treeselect
  },
  created() {
    this.getDictMore("car_type,car_vehicle,run_type,escaped_type").then((response) => {
      this.carTypeDictList = response.data.car_type
      this.carVehicleDictList = response.data.car_vehicle
      this.runTypeDictList = response.data.run_type
      this.escapedTypeDictList = response.data.escaped_type
    });

    // 查询单位
    treeselect().then(response => {
      this.deptOptions = response.data;

      this.fetchList.tableHeader.map((item) => {
        if (item.name === 'orgId') {
          item.selectTreeselect.DictTreeselect = this.deptOptions;
        }
      })
      console.log(this.fetchList.tableHeader, 'tableHeader')

    });

  },
  mounted() {
  },
  data() {
    return {
      defaultProps: {
        children: 'children',
        label: 'label'
      },
      flag: '',
      carTypeDictList: [],
      carVehicleDictList: [],
      runTypeDictList: [],
      escapedTypeDictList: [],
      deptOptions: [], // 单位数组
      userList: [], // 人员数组
      datFromDisabled: false,
      form: {
        id: null,
        carId: null,
        carNo: null,
        carType: null,
        carVehicle: null,
        linkName: null,
        linkPhone: null,
        orgId: null,
        orgName: null,
        userIds: null,
        userNames: null,
        amount: null,
        exceptIds: null,
        backCol1: null,
        backCol2: null,
        remark: null,
        status: null,
        carAduitFreeList: [],
        carExceptRecordList: [],
      },
      // 异常信息
      exceptRecordList: {
        list: [],
        isMultiple: false,
        typeIndex: true,
        tableHeader: [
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
          /*   {
              label: '通行标识', name: 'passType', show: true, formatter: (row, col) => {
                return this.getTableDic(this.runTypeDictList, row.passType);
              }
            }, */
          { label: '入口站', name: 'inStation', show: true, overflowTool: true, width: 100 },
          { label: '入口时间', name: 'inTime', show: true, overflowTool: true, width: 100 },
          { label: '出口站', name: 'outStation', show: true, overflowTool: true, width: 100 },
          { label: '出口时间', name: 'outTime', show: true, overflowTool: true, width: 100 },
          { label: '应缴金额（元）', name: 'totalAmount', show: true, overflowTool: true, width: 120 },
          { label: '收费金额（元）', name: 'chargeAmount', show: true, overflowTool: true, width: 120 },
          { label: '差额（元）', name: 'difAmount', show: true, overflowTool: true, width: 100 },
          {
            label: '逃费类型', name: 'escapedType', show: true, width: 150, overflowTool: true, formatter: (row, col) => {
              return this.getTableDic(this.escapedTypeDictList, row.escapedType);
            }
          },
        ],
      },
      // 处理信息
      fetchList: {
        list: [],
        isMultiple: false,
        typeIndex: true,
        tableHeader: [
          { label: '处理单位', name: 'orgId', show: true, selectTreeselect: { show: true, DictTreeselect: [] } },
          { label: '处理人员', name: 'userNames', show: true, editTable: true, type: 'text' },
          { label: '拆分金额（元）', name: 'amount', show: true, editTable: true, type: 'number' },
          { label: '备注', name: 'remark', show: true, editTable: true, type: 'text' },
        ],
        total: 0,
        operates: {
          show: true,
          fixed: "right",
          list: [
            {
              label: '删除', type: 'text', icon: 'el-icon-delete', size: 'mini', method: (index, row) => {
                this.childDelete(index, row)
              }
            }
          ]
        },
        title: {
          show: true,
          list: [
            {
              label: '新增', icon: 'el-cion-plus', size: 'mini', method: () => {
                this.add()
              }
            },
          ]
        }
      },
      // 处理信息
      fetchListView: {
        list: [],
        isMultiple: false,
        typeIndex: true,
        tableHeader: [
          { label: '处理单位', name: 'orgName', show: true, overflowTool: true },
          { label: '处理人员', name: 'userNames', show: true, overflowTool: true },
          { label: '拆分金额（元）', name: 'amount', show: true, overflowTool: true },
          { label: '备注', name: 'remark', show: true, overflowTool: true },
        ],
      },
      // 表单校验
      rules: {
        carId: [
          { required: true, message: '车辆id不能为空', trigger: "blur" }
        ],
        carNo: [
          { required: true, message: '车牌号不能为空', trigger: "blur" }
        ],
        carType: [
          { required: true, message: '车型不能为空', trigger: "change" }
        ],
        carVehicle: [
          { required: true, message: '车种不能为空', trigger: "blur" }
        ],
        linkName: [
          { required: true, message: '司机名称不能为空', trigger: "blur" }
        ],
        linkPhone: [
          { required: true, message: '联系方式不能为空', trigger: "blur" }
        ],
        orgId: [
          { required: true, message: '录入单位不能为空', trigger: "blur" }
        ],
        orgName: [
          { required: true, message: '录入单位不能为空', trigger: "blur" }
        ],
        userIds: [
          { required: true, message: '录入人员ids不能为空', trigger: "blur" }
        ],
        userNames: [
          { required: true, message: '录入人员不能为空', trigger: "blur" }
        ],
        amount: [
          { required: true, message: '拆分金额不能为空', trigger: "blur" }
        ],
        exceptIds: [
          { required: true, message: '异常流水ids不能为空', trigger: "blur" }
        ],
        backCol1: [
          { required: true, message: '备用字段1不能为空', trigger: "blur" }
        ],
        backCol2: [
          { required: true, message: '备用字段2不能为空', trigger: "blur" }
        ],
        remark: [
          { required: true, message: '备注不能为空', trigger: "blur" }
        ],
        status: [
          { required: true, message: '状态不能为空', trigger: "blur" }
        ],
        tenantId: [
          { required: true, message: '租户单位ID不能为空', trigger: "blur" }
        ],
      },
    }
  },
  methods: {
    init({ flag, id }) {
      this.flag = flag
      let o = {
        'add': () => {
          this.datFromDisabled = false
        },
        'confimBj': () => {
          // 确认补缴
          this.datFromDisabled = false
          this.getInitData(id)
        },
        'edit': () => {
          this.datFromDisabled = false
          this.getData(id)
        },
        'view': () => {
          this.datFromDisabled = true
          this.getData(id)
        }
      }
      o[flag]()
    },
    /** 提交按钮 */
    submitFormValidate() {
      this['$refs'].form.validate((valid) => {
        if (valid) {
          if (!this.openDialogLoading('form')) {
            return false
          }

          let arr = this.fetchList.list;
          if (arr.length == 0) {
            this.$notify.closeAll();
            this.$notify.warning('处理单位不能为空！');
            this.closeDialogLoading();
            return false
          }
          for (let i = 0; i < arr.length; i++) {
            if (!arr[i].orgId) {
              this.$notify.closeAll();
              this.$notify.warning('第' + (i + 1) + '行，处理单位不能为空！');
              this.closeDialogLoading();
              return false
            }

            if (arr[i].userNames === '') {
              this.$notify.closeAll();
              this.$notify.warning('第' + (i + 1) + '行，处理人员不能为空！');
              this.closeDialogLoading();
              return false
            }

            if (arr[i].amount === null || arr[i].amount === '') {
              this.$notify.closeAll();
              this.$notify.warning('第' + (i + 1) + '行，拆分金额不能为空！');
              this.closeDialogLoading();
              return false
            }
          }

          this.submitForm()
        }
      });
    },
    // 提交方法 此时提交的参数应都处理完毕
    submitForm() {
      this.form.carAduitFreeList = this.fetchList.list
      if (this.form.id) {
        updateConfimfree(this.form).then(response => {
          this.msgSuccess("追缴成功");
          this.$emit('zjResSuccess')
        }).finally(err => {
          this.closeDialogLoading()
        });
      } else {
        addConfimfree(this.form).then(response => {
          this.msgSuccess("追缴成功");
          this.$emit('zjResSuccess')
        }).finally(err => {
          this.closeDialogLoading()
        });
      }
    },
    // 修改时回显数据
    getData(id) {
      getConfimfree(id).then(response => {
        this.form = response.data;
        this.exceptRecordList.list = this.form.carExceptRecordList; // 异常流水
        this.fetchList.list = this.form.carAduitFreeList;
        this.fetchListView.list = this.form.carAduitFreeList;
      })
    },
    // 确认追缴初始化
    getInitData(paraData) {
      this.form = paraData;
      this.exceptRecordList.list = this.form.carExceptRecordList; // // 异常流水
    },
    add() {
      this.fetchList.list.push({
        orgId: null,
        orgName: '',
        userIds: '',
        userNames: '',
        amount: '',
        remark: '',
      })
    },
    // 子表删除当前行
    childDelete(i, row) {
      this.fetchList.list.splice(i, 1);
    },
  },
}
</script>

<style lang='scss'>
#form {
  .process_hader {
    display: flex;
    flex-direction: row;
    height: 40px;
    width: 100%;
    color: #fff;
    background-color: #01a2a8;
    .process_hader_item {
      flex: 1;
      text-align: center;
      line-height: 40px;
      font-family: Microsoft YaHei;
      font-weight: 400;
      font-size: 14px;
    }
    .process_hader_caozuo {
      width: 100px;
      text-align: center;
      line-height: 40px;
    }
  }
  .process_center {
    display: flex;
    flex-direction: row;
    line-height: 40px;
    margin: 10px 0;
    // border: 1px solid #ccc;
    .process_center_item {
      flex: 1;
      padding: 5px 20px;
      box-sizing: border-box;
      display: flex;
      justify-content: center;
      align-items: center;
    }
    .process_center_caozuo {
      width: 100px;
      display: flex;
      justify-content: center;
      align-items: center;
    }
  }
  .form_hander {
    font-family: Microsoft YaHei;
    font-weight: bold;
    font-size: 16px;
    color: #333333;
    margin-bottom: 20px;
  }
  .cheliang_list_free {
    width: 100%;
    display: flex;
    flex-direction: row;
    align-items: center;
    margin-bottom: 15px;
    .cheliang_list_item {
      width: 50%;
      display: flex;
      flex-direction: row;
      align-items: center;
      .cheliang_list_item_left {
        width: 160px;
        text-align: right;
        font-family: Microsoft YaHei;
        font-weight: 400;
        font-size: 14px;
        color: #666666;
      }
      .cheliang_list_item_right {
        flex: 1;
        text-align: left;
        padding-left: 5px;
        box-sizing: border-box;
        font-family: Microsoft YaHei;
        font-weight: 400;
        font-size: 14px;
        color: #666666;
      }
    }
  }
}
</style>
