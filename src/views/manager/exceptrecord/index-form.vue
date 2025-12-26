<template>
  <div>
    <el-form ref="form" :model="form" :rules="rules" label-width="auto" id="form" @submit.native.prevent>
      <template v-if="!datFromDisabled">
        <el-row :gutter="20">

          <el-col :span="12">
            <el-form-item label="车牌号" prop="carNo">
              <el-input style="width:100%;" :disabled="datFromDisabled" readonly v-model="form.carNo" placeholder="请选择" v-if="flag ==='add'">
                <el-button slot="append" icon="el-icon-search" @click="suspiciousShow = true"></el-button>
              </el-input>
              <span v-else> {{  form.carNo }}</span>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="车型">
              {{ this.getTableDic(this.carTypeDictList, form.carType) }}
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="车种">
              {{ this.getTableDic(this.carVehicleDictList, form.carVehicle) }}
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="轴数">
              {{  form.carNum }}
            </el-form-item>
          </el-col>

          <el-col :span="12">
            <el-form-item label="通行标识">
   <el-input style="width:100%;" :disabled="datFromDisabled" v-model="form.passType"  placeholder="请输入通行标识" @blur="costJs" />
              <!-- <el-select style="width:100%;" :disabled="datFromDisabled" v-model="form.passType" :clearable="true" filterable placeholder="请选择通行标识">
                <el-option v-for="(item, index) in runTypeDictList" :key="index" :label="item.dictLabel" :value="item.dictValue">
                </el-option>
              </el-select> -->



            </el-form-item>
          </el-col>

          <el-col :span="12">
            <el-form-item label="入口站">
              <el-input style="width:100%;" :disabled="datFromDisabled" v-model="form.inStation" placeholder="请输入入口站">
                <el-button slot="append" :disabled="datFromDisabled" icon="el-icon-search" @click="selectSzdntoll('rkz')"></el-button>
              </el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="入口时间" prop="inTime">
              <el-date-picker style="width:100%;" :disabled="datFromDisabled" v-model="form.inTime" type="datetime" value-format="yyyy-MM-dd HH:mm:ss" placement="bottom-start" placeholder="入口时间">
              </el-date-picker>
            </el-form-item>
          </el-col>

          <el-col :span="12">
            <el-form-item label="出口站">
              <el-input style="width:100%;" :disabled="datFromDisabled" v-model="form.outStation" placeholder="请输入出口站">
                <el-button slot="append" :disabled="datFromDisabled" icon="el-icon-search" @click="selectSzdntoll('ckz')"></el-button>
              </el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="出口时间" prop="outTime">
              <el-date-picker style="width:100%;" :disabled="datFromDisabled" v-model="form.outTime" type="datetime" value-format="yyyy-MM-dd HH:mm:ss" placement="bottom-start" placeholder="出口时间">
              </el-date-picker>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="应缴金额（元）" prop="totalAmount">
              <el-input style="width:100%;" :disabled="datFromDisabled" v-model="form.totalAmount" type="numner" placeholder="请输入应缴金额" @blur="costJs" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="收费金额（元）" prop="chargeAmount">
              <el-input style="width:100%;" :disabled="datFromDisabled" v-model="form.chargeAmount" type="numner" placeholder="请输入收费金额" @blur="costJs" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="差额（元）">
              {{form.difAmount}}
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="逃费类型" prop="escapedType">
              <el-select style="width:100%;" :disabled="datFromDisabled" v-model="form.escapedType" :clearable="true" filterable placeholder="请选择逃费类型">
                <el-option v-for="(item, index) in escapedTypeDictList" :key="index" :label="item.dictLabel" :value="item.dictValue">
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>

          <el-col :span="24">
            <el-form-item label="备注">
              <el-input style="width:100%;" :disabled="datFromDisabled" v-model="form.remark" type="textarea" :autosize="{minRows:2}" placeholder="请输入备注" />
            </el-form-item>
          </el-col>

        </el-row>
      </template>
      <template v-else>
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
            <span>{{ this.getTableDic(this.carTypeDictList, form.carType) }}</span>
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              车种
            </template>
            <span>{{ this.getTableDic(this.carVehicleDictList, form.carVehicle) }}</span>
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              轴数
            </template>
            <span>{{ form.carNum }}</span>
          </el-descriptions-item>
          <el-descriptions-item :span="2">
            <template slot="label">
              通行标识
            </template>
            <span>{{ form.passType }}</span>
            <!-- <span>{{ this.getTableDic(this.runTypeDictList, form.passType) }} </span> -->
          </el-descriptions-item>

          <el-descriptions-item>
            <template slot="label">
              入口站
            </template>
            <span>{{ form.inStation }}</span>
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              入口时间
            </template>
            <span>{{ form.inTime }}</span>
          </el-descriptions-item>

          <el-descriptions-item>
            <template slot="label">
              出口站
            </template>
            <span>{{ form.outStation }}</span>
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              出口时间
            </template>
            <span>{{ form.outTime }}</span>
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              应缴金额（元）
            </template>
            <span>{{ form.totalAmount }}</span>
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              收费金额（元）
            </template>
            <span>{{ form.chargeAmount }}</span>
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              差额（元）
            </template>
            <span>{{ form.difAmount }}</span>
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              逃费类型
            </template>
            <span>{{ this.getTableDic(this.escapedTypeDictList, form.escapedType) }} </span>
          </el-descriptions-item>

          <el-descriptions-item :span="2">
            <template slot="label">
              备注
            </template>
            <span>{{ form.remark }} </span>
          </el-descriptions-item>

        </el-descriptions>
      </template>
    </el-form>

    <!--选车俩-->
    <suspiciousDialog :show="suspiciousShow" @beforClose="suspiciousShow=false" @getSuspiciousData="getSuspiciousData" />

    <!--选选择收费站-->
    <szdntollDialog :show="szdntollShow" @beforClose="szdntollShow=false" @getSzdntollData="getSzdntollData" />

  </div>
</template>

<script>
import { getExceptrecord, addExceptrecord, updateExceptrecord } from "@/api/manager/exceptrecord";
import { dialogLoading } from '@/mixins/dialogLoading.js'
import suspiciousDialog from "@/components/dialog/car-radio";
import szdntollDialog from "@/components/dialog/szdntoll-radio";
import { transformZero } from '@/utils'

export default {
  mixins: [dialogLoading],
  components: {
    suspiciousDialog, szdntollDialog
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
      szdntollType: null,
      szdntollShow: false,
      suspiciousShow: false,
      flag: '',
      carTypeDictList: [],
      carVehicleDictList: [],
      runTypeDictList: [],
      carTypeList: [],
      carVehicleList: [],
      passTypeList: [],
      escapedTypeDictList: [],
      datFromDisabled: false,
      form: {
        id: null,
        carId: null,
        carNo: null,
        carType: null,
        carVehicle: null,
        carNum: null,
        passType: null,
        inStationId: null,
        inStation: null,
        inTime: null,
        outStationId: null,
        outStation: null,
        outTime: null,
        totalAmount: null,
        chargeAmount: null,
        difAmount: null,
        escapedType: null,
        backCol1: null,
        backCol2: null,
        status: null,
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
          { required: true, message: '车种不能为空', trigger: "change" }
        ],
        carNum: [
          { required: true, message: '轴数不能为空', trigger: "blur" }
        ],
        passType: [
          { required: true, message: '通行标识不能为空', trigger: "change" }
        ],
        inStationId: [
          { required: true, message: '入口站id不能为空', trigger: "blur" }
        ],
        inStation: [
          { required: true, message: '入口站不能为空', trigger: "blur" }
        ],
        inTime: [
          { required: true, message: '入口时间不能为空', trigger: "blur" }
        ],
        outStationId: [
          { required: true, message: '出口站id不能为空', trigger: "blur" }
        ],
        outStation: [
          { required: true, message: '出口站不能为空', trigger: "blur" }
        ],
        outTime: [
          { required: true, message: '出口时间不能为空', trigger: "blur" }
        ],
        totalAmount: [
          { required: true, message: '应缴金额不能为空', trigger: "blur" }
        ],
        chargeAmount: [
          { required: true, message: '收费金额不能为空', trigger: "blur" }
        ],
        difAmount: [
          { required: true, message: '差额不能为空', trigger: "blur" }
        ],
        escapedType: [
          { required: true, message: '逃费类型不能为空', trigger: "change" }
        ],

      },
    }
  },
  methods: {
    init({ flag, id, paras }) {
      this.flag = flag
      let o = {
        'add': () => {
          this.datFromDisabled = false
        },
        'addNew': () => {
          this.datFromDisabled = false
          this.form.carId = paras.carId
          this.form.carNo = paras.carNo
          this.form.carType = paras.carType
          this.form.carVehicle = paras.carVehicle
          this.form.carNum = paras.carNum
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
      if (this.form.inTime && this.form.outTime) {
        if (this.form.inTime > this.form.outTime) {
          this.$message.warning('入口时间大于出口时间，请确认!');
          return
        }
      }


      if (this.form.chargeAmount && this.form.totalAmount) {
        let num1 = transformZero(this.form.totalAmount)
        let num2 = transformZero(this.form.chargeAmount)
        if (num2 > num1) {
          this.$message.warning('收费金额不能大于应缴金额，请确认!');
          return
        }
      }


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
        updateExceptrecord(this.form).then(response => {
          this.msgSuccess("修改成功");
          this.$emit('resSuccess')
        }).finally(err => {
          this.closeDialogLoading()
        });
      } else {
        addExceptrecord(this.form).then(response => {
          this.msgSuccess("新增成功");
          this.$emit('resSuccess')
        }).finally(err => {
          this.closeDialogLoading()
        });
      }
    },
    // 修改时回显数据
    getData(id) {
      getExceptrecord(id).then(response => {
        this.form = response.data;
      })
    },
    // 选择车俩
    getSuspiciousData(row) {
      this.form.carId = row.id
      this.form.carNo = row.carNo
      this.form.carType = row.carType
      this.form.carVehicle = row.carVehicle
      this.form.carNum = row.carNum
      this.suspiciousShow = false
    },
    // 选择入站
    selectSzdntoll(stype) {
      this.szdntollType = stype;
      this.szdntollShow = true
    },
    getSzdntollData(row) {
      if (this.szdntollType === 'rkz') {
        // 入口站
        this.form.inStationId = row.tollCode
        this.form.inStation = row.tollName
      } else if (this.szdntollType === 'ckz') {
        // 出口站
        this.form.outStationId = row.tollCode
        this.form.outStation = row.tollName
      }
      this.szdntollShow = false
    },
    costJs() {
      this.form.difAmount = (transformZero(this.form.totalAmount) - transformZero(this.form.chargeAmount)).toFixed(2)
    }
  },
}
</script>

<style lang='scss'>
</style>
