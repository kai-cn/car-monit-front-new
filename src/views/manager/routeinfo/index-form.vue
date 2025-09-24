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
              <el-input style="width:100%;" :disabled="datFromDisabled" v-model="form.carVehicle" placeholder="请输入车种" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="轴数" prop="carNum">
              <el-input style="width:100%;" :disabled="datFromDisabled" v-model="form.carNum" placeholder="请输入轴数" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="起点通行地址" prop="startAddress">
              <el-input style="width:100%;" :disabled="datFromDisabled" v-model="form.startAddress" placeholder="请输入起点通行地址" />
            </el-form-item>
          </el-col>
          <!-- <el-col :span="12">
            <el-form-item label="最后通行经度" prop="startLongitude">
              <el-input style="width:100%;" :disabled="datFromDisabled" v-model="form.startLongitude" placeholder="请输入最后通行经度" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="起点通行维度" prop="startLatitude">
              <el-input style="width:100%;" :disabled="datFromDisabled" v-model="form.startLatitude" placeholder="请输入起点通行维度" />
            </el-form-item>
          </el-col> -->
          <el-col :span="12">
            <el-form-item label="终点通行地址" prop="endAddress">
              <el-input style="width:100%;" :disabled="datFromDisabled" v-model="form.endAddress" placeholder="请输入终点通行地址" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="终点通行经度" prop="endLongitude">
              <el-input style="width:100%;" :disabled="datFromDisabled" v-model="form.endLongitude" placeholder="请输入终点通行经度" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="终点通行维度" prop="endLatitude">
              <el-input style="width:100%;" :disabled="datFromDisabled" v-model="form.endLatitude" placeholder="请输入终点通行维度" />
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="路线明细JOSN" prop="routeDetail">
              <el-input style="width:100%;" :disabled="datFromDisabled" v-model="form.routeDetail" type="textarea" :autosize="{minRows:2}" placeholder="请输入路线明细JOSN" />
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
          </el-col>
          <el-col :span="24">
            <el-form-item label="备注" prop="remark">
              <el-input style="width:100%;" :disabled="datFromDisabled" v-model="form.remark" type="textarea" :autosize="{minRows:2}" placeholder="请输入备注" />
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
              起点通行地址
            </template>
            <span>{{ form.startAddress }}</span>
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              最后通行经度
            </template>
            <span>{{ form.startLongitude }}</span>
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              起点通行维度
            </template>
            <span>{{ form.startLatitude }}</span>
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              终点通行地址
            </template>
            <span>{{ form.endAddress }}</span>
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              终点通行经度
            </template>
            <span>{{ form.endLongitude }}</span>
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              终点通行维度
            </template>
            <span>{{ form.endLatitude }}</span>
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              路线明细JOSN
            </template>
            <span>{{ form.routeDetail }}</span>
          </el-descriptions-item>
          <el-descriptions-item>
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
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              备注
            </template>
            <span>{{ form.remark }}</span>
          </el-descriptions-item>
        </el-descriptions>
      </template>
    </el-form>

  </div>
</template>

<script>
import { getRouteinfo, addRouteinfo, updateRouteinfo } from "@/api/manager/routeinfo";
import { dialogLoading } from '@/mixins/dialogLoading.js'

export default {
  mixins: [dialogLoading],
  components: {
  },
  created() {
    this.getDictMore("car_type").then((response) => {
      this.carTypeDictList = response.data.car_type
    });
  },
  mounted() {
  },
  data() {
    return {
      flag: '',
      carTypeDictList: [],
      carTypeList: [],
      datFromDisabled: false,
      form: {
        id: null,
        carId: null,
        carNo: null,
        carType: null,
        carVehicle: null,
        carNum: null,
        startAddress: null,
        startLongitude: null,
        startLatitude: null,
        endAddress: null,
        endLongitude: null,
        endLatitude: null,
        routeDetail: null,
        backCol1: null,
        backCol2: null,
        remark: null,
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
          { required: true, message: '车种不能为空', trigger: "blur" }
        ],
        carNum: [
          { required: true, message: '轴数不能为空', trigger: "blur" }
        ],
        startAddress: [
          { required: true, message: '起点通行地址不能为空', trigger: "blur" }
        ],
        startLongitude: [
          { required: true, message: '最后通行经度不能为空', trigger: "blur" }
        ],
        startLatitude: [
          { required: true, message: '起点通行维度不能为空', trigger: "blur" }
        ],
        endAddress: [
          { required: true, message: '终点通行地址不能为空', trigger: "blur" }
        ],
        endLongitude: [
          { required: true, message: '终点通行经度不能为空', trigger: "blur" }
        ],
        endLatitude: [
          { required: true, message: '终点通行维度不能为空', trigger: "blur" }
        ],
        routeDetail: [
          { required: true, message: '路线明细JOSN不能为空', trigger: "blur" }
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
        updateRouteinfo(this.form).then(response => {
          this.msgSuccess("修改成功");
          this.$emit('resSuccess')
        }).catch(err => {
          this.closeDialogLoading()
        });
      } else {
        addRouteinfo(this.form).then(response => {
          this.msgSuccess("新增成功");
          this.$emit('resSuccess')
        }).catch(err => {
          this.closeDialogLoading()
        });
      }
    },
    // 修改时回显数据
    getData(id) {
      getRouteinfo(id).then(response => {
        this.form = response.data;
      })
    }
  },
}
</script>

<style lang='scss'>
</style>
