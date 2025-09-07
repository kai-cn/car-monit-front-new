<template>
  <div>
    <el-form ref="form" :model="form" :rules="rules" label-width="auto" id="form" @submit.native.prevent>
      <template>
        <el-descriptions :column="2" border :label-style="{width:'200px'}">
          <el-descriptions-item>
            <template slot="label">
              车牌号
            </template>
            <span>{{ form.carNo }}</span>
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              车型
            </template>
            <span>{{ this.getTableDic(this.carTypeDictList, form.carType)}}</span>
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              车种
            </template>
            <span>{{this.getTableDic(this.carVehicleDictList,form.carVehicle)}}</span>
          </el-descriptions-item>

          <el-descriptions-item>
            <template slot="label">
              逃费金额（元）
            </template>
            <span>{{ form.difAmount }}</span>
          </el-descriptions-item>

        </el-descriptions>

        <el-row :gutter="24">
          <el-col :span="24">
            <el-divider content-position="left"><span style="font-size: 18px">异常流水</span></el-divider>
            <editTable v-bind="exceptRecordList" />
          </el-col>
        </el-row>

      </template>
    </el-form>

  </div>
</template>

<script>
import { getConfimfree, addConfimfree, updateConfimfree } from "@/api/manager/confimfree";
import { dialogLoading } from '@/mixins/dialogLoading.js'
import editTable from '@/components/table/editTable'
import xTable from "@/components/table/xTable"

export default {
  mixins: [dialogLoading],
  components: {
    xTable, editTable
  },
  created() {
    this.getDictMore("car_type,car_vehicle,run_type,escaped_type").then((response) => {
      this.carTypeDictList = response.data.car_type
      this.carVehicleDictList = response.data.car_vehicle
      this.runTypeDictList = response.data.run_type
      this.escapedTypeDictList = response.data.escaped_type
    });

  },
  mounted() {
  },
  data() {
    return {
      flag: '',
      carTypeDictList: [],
      carVehicleDictList: [],
      runTypeDictList: [],
      escapedTypeDictList: [],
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
      // 费用详情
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
          {
            label: '通行标识', name: 'passType', show: true, formatter: (row, col) => {
              return this.getTableDic(this.runTypeDictList, row.passType);
            }
          },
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
          { required: true, message: '录入单位id不能为空', trigger: "blur" }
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
          { required: true, message: '状态（0正常1停用）不能为空', trigger: "blur" }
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
          this.submitForm()
        }
      });
    },
    // 提交方法 此时提交的参数应都处理完毕
    submitForm() {
      if (this.form.id) {
        updateConfimfree(this.form).then(response => {
          this.msgSuccess("修改成功");
          this.$emit('resSuccess')
        }).catch(err => {
          this.closeDialogLoading()
        });
      } else {
        addConfimfree(this.form).then(response => {
          this.msgSuccess("新增成功");
          this.$emit('resSuccess')
        }).catch(err => {
          this.closeDialogLoading()
        });
      }
    },
    // 修改时回显数据
    getData(id) {
      getConfimfree(id).then(response => {
        this.form = response.data;
        this.exceptRecordList.list = this.form.carExceptRecordList; // 异常流水
      })
    },
    // 确认追缴初始化
    getInitData(paraData) {
      this.form = paraData;
      this.exceptRecordList.list = this.form.carExceptRecordList; // // 异常流水
    },
  },
}
</script>

<style lang='scss'>
</style>
