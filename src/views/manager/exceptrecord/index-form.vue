<template>
  <div>
    <el-form ref="form" :model="form" :rules="rules" label-width="auto" id="form" @submit.native.prevent>
      <template v-if="!datFromDisabled">
        <el-row :gutter="20">
          <!-- <el-col :span="12">
            <el-form-item label="车辆id" prop="carId">
              <el-input style="width:100%;" :disabled="datFromDisabled" v-model="form.carId" placeholder="请输入车辆id" />
            </el-form-item>
          </el-col> -->
          <el-col :span="12">
            <el-form-item label="车牌号" prop="carNo">
              <el-input style="width:100%;" :disabled="datFromDisabled" v-model="form.carNo" placeholder="请输入车牌号" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="车型" prop="carType">
              <el-select style="width:100%;" :disabled="datFromDisabled" v-model="form.carType" :clearable="true" filterable placeholder="请选择车型">
                <el-option v-for="(item, index) in carTypeDictList" :key="index" :label="item.dictLabel" :value="item.dictValue">
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="车种" prop="carVehicle">
              <el-select style="width:100%;" :disabled="datFromDisabled" v-model="form.carVehicle" :clearable="true" filterable placeholder="请选择车种">
                <el-option v-for="(item, index) in carVehicleDictList" :key="index" :label="item.dictLabel" :value="item.dictValue">
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="轴数" prop="carNum">
              <el-input style="width:100%;" :disabled="datFromDisabled" v-model="form.carNum" placeholder="请输入轴数" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="通行标识（1人工2ETC）" prop="passType">
              <el-select style="width:100%;" :disabled="datFromDisabled" v-model="form.passType" :clearable="true" filterable placeholder="请选择通行标识（1人工2ETC）">
                <el-option v-for="(item, index) in runTypeDictList" :key="index" :label="item.dictLabel" :value="item.dictValue">
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <!-- <el-col :span="12">
            <el-form-item label="入口站id" prop="inStationId">
              <el-input style="width:100%;" :disabled="datFromDisabled" v-model="form.inStationId" placeholder="请输入入口站id" />
            </el-form-item>
          </el-col> -->
          <el-col :span="12">
            <el-form-item label="入口站" prop="inStation">
              <el-input style="width:100%;" :disabled="datFromDisabled" v-model="form.inStation" placeholder="请输入入口站" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="入口时间" prop="inTime">
              <el-date-picker style="width:100%;" :disabled="datFromDisabled" v-model="form.inTime" type="date" value-format="yyyy-MM-dd" placement="bottom-start" placeholder="入口时间">
              </el-date-picker>
            </el-form-item>
          </el-col>
          <!-- <el-col :span="12">
            <el-form-item label="出口站id" prop="outStationId">
              <el-input style="width:100%;" :disabled="datFromDisabled" v-model="form.outStationId" placeholder="请输入出口站id" />
            </el-form-item>
          </el-col> -->
          <el-col :span="12">
            <el-form-item label="出口站" prop="outStation">
              <el-input style="width:100%;" :disabled="datFromDisabled" v-model="form.outStation" placeholder="请输入出口站" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="出口时间" prop="outTime">
              <el-date-picker style="width:100%;" :disabled="datFromDisabled" v-model="form.outTime" type="date" value-format="yyyy-MM-dd" placement="bottom-start" placeholder="出口时间">
              </el-date-picker>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="应缴金额" prop="totalAmount">
              <el-input style="width:100%;" :disabled="datFromDisabled" v-model="form.totalAmount" placeholder="请输入应缴金额" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="收费金额" prop="chargeAmount">
              <el-input style="width:100%;" :disabled="datFromDisabled" v-model="form.chargeAmount" placeholder="请输入收费金额" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="差额" prop="difAmount">
              <el-input style="width:100%;" :disabled="datFromDisabled" v-model="form.difAmount" placeholder="请输入差额" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="逃费类型（字典：1少轴2屏蔽3货车客标4有入无出5绿通换挂）" prop="escapedType">
              <el-select style="width:100%;" :disabled="datFromDisabled" v-model="form.escapedType" :clearable="true" filterable placeholder="请选择逃费类型（字典：1少轴2屏蔽3货车客标4有入无出5绿通换挂）">
                <el-option v-for="(item, index) in escapedTypeDictList" :key="index" :label="item.dictLabel" :value="item.dictValue">
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <!-- <el-col :span="12">
            <el-form-item label="备用字段1" prop="backCol1">
              <el-input style="width:100%;" :disabled="datFromDisabled" v-model="form.backCol1" placeholder="请输入备用字段1" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="备用字段2" prop="backCol2">
              <el-input style="width:100%;" :disabled="datFromDisabled" v-model="form.backCol2" placeholder="请输入备用字段2" />
            </el-form-item>
          </el-col> -->
        </el-row>
      </template>
      <template v-else>
        <el-descriptions :column="2" border :label-style="{width:'200px'}">
          <el-descriptions-item>
            <template slot="label">
              车辆id
            </template>
            <span>{{ form.carId }}</span>
          </el-descriptions-item>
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
            <span>{{ form.carType }}</span>
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              车种
            </template>
            <span>{{ form.carVehicle }}</span>
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              轴数
            </template>
            <span>{{ form.carNum }}</span>
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              通行标识（1人工2ETC）
            </template>
            <span>{{ form.passType }}</span>
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              入口站id
            </template>
            <span>{{ form.inStationId }}</span>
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
              出口站id
            </template>
            <span>{{ form.outStationId }}</span>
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
              应缴金额
            </template>
            <span>{{ form.totalAmount }}</span>
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              收费金额
            </template>
            <span>{{ form.chargeAmount }}</span>
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              差额
            </template>
            <span>{{ form.difAmount }}</span>
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              逃费类型（字典：1少轴2屏蔽3货车客标4有入无出5绿通换挂）
            </template>
            <span>{{ form.escapedType }}</span>
          </el-descriptions-item>
          <!-- <el-descriptions-item>
            <template slot="label">
              备用字段1
            </template>
            <span>{{ form.backCol1 }}</span>
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              备用字段2
            </template>
            <span>{{ form.backCol2 }}</span>
          </el-descriptions-item> -->
        </el-descriptions>
      </template>
    </el-form>

  </div>
</template>

<script>
import { getExceptrecord, addExceptrecord, updateExceptrecord } from "@/api/manager/exceptrecord";
import { dialogLoading } from '@/mixins/dialogLoading.js'

export default {
  mixins: [dialogLoading],
  components: {
  },
  created() {
    this.getDictMore("car_type,car_vehicle,run_type").then((response) => {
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
          { required: true, message: '通行标识（1人工2ETC）不能为空', trigger: "change" }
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
          { required: true, message: '逃费类型（字典：1少轴2屏蔽3货车客标4有入无出5绿通换挂）不能为空', trigger: "change" }
        ],
        // backCol1: [
        //   { required: true, message: '备用字段1不能为空', trigger: "blur" }
        // ],
        // backCol2: [
        //   { required: true, message: '备用字段2不能为空', trigger: "blur" }
        // ],
        // status: [
        //   { required: true, message: '状态（0未补交1全部补交）不能为空', trigger: "blur" }
        // ],
        // tenantId: [
        //   { required: true, message: '租户单位ID不能为空', trigger: "blur" }
        // ],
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
        updateExceptrecord(this.form).then(response => {
          this.msgSuccess("修改成功");
          this.$emit('resSuccess')
        }).catch(err => {
          this.closeDialogLoading()
        });
      } else {
        addExceptrecord(this.form).then(response => {
          this.msgSuccess("新增成功");
          this.$emit('resSuccess')
        }).catch(err => {
          this.closeDialogLoading()
        });
      }
    },
    // 修改时回显数据
    getData(id) {
      getExceptrecord(id).then(response => {
        this.form = response.data;
      })
    }
  },
}
</script>

<style lang='scss'>
</style>
