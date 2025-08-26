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
            <el-form-item label="门架id" prop="gantryStationId">
              <el-input style="width:100%;" :disabled="datFromDisabled" v-model="form.gantryStationId" placeholder="请输入门架id" />
            </el-form-item>
          </el-col> -->
          <el-col :span="12">
            <el-form-item label="门架名称" prop="gantrytStation">
              <el-input style="width:100%;" :disabled="datFromDisabled" v-model="form.gantrytStation" placeholder="请输入门架名称" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="经过时间" prop="gantryTime">
              <el-date-picker style="width:100%;" :disabled="datFromDisabled" v-model="form.gantryTime" type="date" value-format="yyyy-MM-dd" placement="bottom-start" placeholder="经过时间">
              </el-date-picker>
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="图片">
              <CustomUpload ref="uploadRef" v-bind="uploadData" />
            </el-form-item>
          </el-col>
          <!-- <el-col :span="24">
            <el-form-item label="图片(附件ids)" prop="fileIds">
              <el-input style="width:100%;" :disabled="datFromDisabled" v-model="form.fileIds" type="textarea" :autosize="{minRows:2}" placeholder="请输入图片(附件ids)" />
            </el-form-item>
          </el-col> -->
          <!-- <el-col :span="12">
            <el-form-item label="预计下一个通行时间" prop="nextPassTime">
              <el-date-picker style="width:100%;" :disabled="datFromDisabled" v-model="form.nextPassTime" type="date" value-format="yyyy-MM-dd" placement="bottom-start" placeholder="预计下一个通行时间">
              </el-date-picker>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="预计下一个通行类型" prop="nextPassType">
              <el-select style="width:100%;" :disabled="datFromDisabled" v-model="form.nextPassType" :clearable="true" filterable placeholder="请选择预计下一个通行类型">
                <el-option v-for="(item, index) in nextPassTypeList" :key="index" :label="item.dictLabel" :value="item.dictValue">
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="预计下一个通行地址" prop="nextPassAddress">
              <el-input style="width:100%;" :disabled="datFromDisabled" v-model="form.nextPassAddress" placeholder="请输入预计下一个通行地址" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="预计下一个通行经度" prop="nextPassLongitude">
              <el-input style="width:100%;" :disabled="datFromDisabled" v-model="form.nextPassLongitude" placeholder="请输入预计下一个通行经度" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="预计下一个通行维度" prop="nextPassLatitude">
              <el-input style="width:100%;" :disabled="datFromDisabled" v-model="form.nextPassLatitude" placeholder="请输入预计下一个通行维度" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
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
              门架id
            </template>
            <span>{{ form.gantryStationId }}</span>
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              门架名称
            </template>
            <span>{{ form.gantrytStation }}</span>
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              经过时间
            </template>
            <span>{{ form.gantryTime }}</span>
          </el-descriptions-item>
          <el-descriptions-item :span="2">
            <template slot="label">
              图片
            </template>
            <span>
              <CustomUpload ref="uploadRef" v-bind="uploadData" />
            </span>
          </el-descriptions-item>
          <!-- <el-descriptions-item>
            <template slot="label">
              预计下一个通行时间
            </template>
            <span>{{ form.nextPassTime }}</span>
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              预计下一个通行类型
            </template>
            <span>{{ form.nextPassType }}</span>
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              预计下一个通行地址
            </template>
            <span>{{ form.nextPassAddress }}</span>
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              预计下一个通行经度
            </template>
            <span>{{ form.nextPassLongitude }}</span>
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              预计下一个通行维度
            </template>
            <span>{{ form.nextPassLatitude }}</span>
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
          </el-descriptions-item> -->
        </el-descriptions>
      </template>
    </el-form>

  </div>
</template>

<script>
import { getCarwarning, addCarwarning, updateCarwarning } from "@/api/manager/carwarning";
import { dialogLoading } from '@/mixins/dialogLoading.js'
import CustomUpload from '@/components/upload/customUpload.vue'

export default {
  mixins: [dialogLoading],
  components: {
    CustomUpload
  },
  created() {
    this.getDictMore("car_type,car_vehicle,pass_type").then((response) => {
      this.carTypeDictList = response.data.car_type
      this.carVehicleDictList = response.data.car_vehicle
      this.nextPassTypeList = response.data.pass_type
    });
  },
  mounted() {
  },
  data() {
    return {
      uploadData: {
        accept: '.xlsx,.xls,.pdf,.doc,.docx,.png,.jpg,.jpeg,.zip,.jar,.rar',
        uploadBtnShow: false,
        isView: false,
        ids: '',
        limit: 5,
      },
      flag: '',
      carTypeDictList: [],
      carVehicleDictList: [],
      carTypeList: [],
      carVehicleList: [],
      nextPassTypeList: [],
      datFromDisabled: false,
      form: {
        id: null,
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
        inStationId: [
          { required: true, message: '入口站id不能为空', trigger: "blur" }
        ],
        inStation: [
          { required: true, message: '入口站不能为空', trigger: "blur" }
        ],
        inTime: [
          { required: true, message: '入口时间不能为空', trigger: "blur" }
        ],
        gantryStationId: [
          { required: true, message: '门架id不能为空', trigger: "blur" }
        ],
        gantrytStation: [
          { required: true, message: '门架名称不能为空', trigger: "blur" }
        ],
        gantryTime: [
          { required: true, message: '经过时间不能为空', trigger: "blur" }
        ],
        fileIds: [
          { required: true, message: '图片(附件ids)不能为空', trigger: "blur" }
        ],
        nextPassTime: [
          { required: true, message: '预计下一个通行时间不能为空', trigger: "blur" }
        ],
        nextPassType: [
          { required: true, message: '预计下一个通行类型不能为空', trigger: "change" }
        ],
        nextPassAddress: [
          { required: true, message: '预计下一个通行地址不能为空', trigger: "blur" }
        ],
        nextPassLongitude: [
          { required: true, message: '预计下一个通行经度不能为空', trigger: "blur" }
        ],
        nextPassLatitude: [
          { required: true, message: '预计下一个通行维度不能为空', trigger: "blur" }
        ],
        backCol1: [
          { required: true, message: '备用字段1不能为空', trigger: "blur" }
        ],
        backCol2: [
          { required: true, message: '备用字段2不能为空', trigger: "blur" }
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
          // 附件
          this.uploadData.isView = false
          this.uploadData.ids = ''
        },
        'edit': () => {
          this.datFromDisabled = false
          // 附件
          this.uploadData.isView = false
          this.getData(id)
        },
        'view': () => {
          this.datFromDisabled = true
          // 附件
          this.uploadData.isView = true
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
          this.$refs.uploadRef.submitUpload().then((ids) => {
            this.form.fileIds = ids || "";
            this.submitForm();
          }).catch((err) => {
            this.closeDialogLoading();
          });
        }
      });
    },
    // 提交方法 此时提交的参数应都处理完毕
    submitForm() {
      if (this.form.id) {
        updateCarwarning(this.form).then(response => {
          this.msgSuccess("修改成功");
          this.$emit('resSuccess')
        }).catch(err => {
          this.closeDialogLoading()
        });
      } else {
        addCarwarning(this.form).then(response => {
          this.msgSuccess("新增成功");
          this.$emit('resSuccess')
        }).catch(err => {
          this.closeDialogLoading()
        });
      }
    },
    // 修改时回显数据
    getData(id) {
      getCarwarning(id).then(response => {
        this.form = response.data;
        // 回显附件
        this.uploadData.ids = this.form.fileIds || ''
      })
    }
  },
}
</script>

<style lang='scss'>
</style>
