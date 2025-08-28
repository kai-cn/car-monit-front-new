<template>
  <div>
    <el-form ref="form" :model="form" :rules="rules" label-width="auto" id="form" @submit.native.prevent>
      <template v-if="!datFromDisabled">
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="车辆id" prop="carId">
              <el-input style="width:100%;" :disabled="datFromDisabled" v-model="form.carId" placeholder="请输入车辆id" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="车牌号" prop="carNo">
              <el-input style="width:100%;" :disabled="datFromDisabled" v-model="form.carNo" placeholder="请输入车牌号" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="经度" prop="longitude">
              <el-input style="width:100%;" :disabled="datFromDisabled" v-model="form.longitude" placeholder="请输入经度" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="维度" prop="latitude">
              <el-input style="width:100%;" :disabled="datFromDisabled" v-model="form.latitude" placeholder="请输入维度" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="设备类型" prop="deviceType">
              <el-select style="width:100%;" :disabled="datFromDisabled" v-model="form.deviceType" :clearable="true" filterable placeholder="请选择设备类型">
                <el-option v-for="(item, index) in dataSourceDictList" :key="index" :label="item.dictLabel" :value="item.dictValue">
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="设备编号" prop="deviceNo">
              <el-input style="width:100%;" :disabled="datFromDisabled" v-model="form.deviceNo" placeholder="请输入设备编号" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="车道编号" prop="laneNo">
              <el-input style="width:100%;" :disabled="datFromDisabled" v-model="form.laneNo" placeholder="请输入车道编号" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="抓拍时间" prop="snapTime">
              <el-date-picker style="width:100%;" :disabled="datFromDisabled" v-model="form.snapTime" type="date" value-format="yyyy-MM-dd" placement="bottom-start" placeholder="抓拍时间">
              </el-date-picker>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="接收时间" prop="receiveTime">
              <el-date-picker style="width:100%;" :disabled="datFromDisabled" v-model="form.receiveTime" type="date" value-format="yyyy-MM-dd" placement="bottom-start" placeholder="接收时间">
              </el-date-picker>
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="抓拍图片" prop="snapPic">
              <el-input style="width:100%;" :disabled="datFromDisabled" v-model="form.snapPic" type="textarea" :autosize="{minRows:2}" placeholder="请输入抓拍图片" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="管理中心路段id" prop="roadSectionId">
              <el-input style="width:100%;" :disabled="datFromDisabled" v-model="form.roadSectionId" placeholder="请输入管理中心路段id" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="管理中心路段名称" prop="roadSectionName">
              <el-input style="width:100%;" :disabled="datFromDisabled" v-model="form.roadSectionName" placeholder="请输入管理中心路段名称" />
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
              经度
            </template>
            <span>{{ form.longitude }}</span>
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              维度
            </template>
            <span>{{ form.latitude }}</span>
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              设备类型
            </template>
            <span>{{ form.deviceType }}</span>
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              设备编号
            </template>
            <span>{{ form.deviceNo }}</span>
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              车道编号
            </template>
            <span>{{ form.laneNo }}</span>
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              抓拍时间
            </template>
            <span>{{ form.snapTime }}</span>
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              接收时间
            </template>
            <span>{{ form.receiveTime }}</span>
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              抓拍图片
            </template>
            <span>{{ form.snapPic }}</span>
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              管理中心路段id
            </template>
            <span>{{ form.roadSectionId }}</span>
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              管理中心路段名称
            </template>
            <span>{{ form.roadSectionName }}</span>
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
import { getCartrackinfo, addCartrackinfo, updateCartrackinfo } from "@/api/manager/cartrackinfo";
import { dialogLoading } from '@/mixins/dialogLoading.js'

export default {
  mixins: [dialogLoading],
  components: {
  },
  created() {
    this.getDictMore("data_source").then((response) => {
      this.dataSourceDictList = response.data.data_source
    });
  },
  mounted() {
  },
  data() {
    return {
      flag: '',
      dataSourceDictList: [],
      deviceTypeList: [],
      datFromDisabled: false,
      form: {
        id: null,
        carId: null,
        carNo: null,
        longitude: null,
        latitude: null,
        deviceType: null,
        deviceNo: null,
        laneNo: null,
        snapTime: null,
        receiveTime: null,
        snapPic: null,
        roadSectionId: null,
        roadSectionName: null,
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
        longitude: [
          { required: true, message: '经度不能为空', trigger: "blur" }
        ],
        latitude: [
          { required: true, message: '维度不能为空', trigger: "blur" }
        ],
        deviceType: [
          { required: true, message: '设备类型不能为空', trigger: "change" }
        ],
        deviceNo: [
          { required: true, message: '设备编号不能为空', trigger: "blur" }
        ],
        laneNo: [
          { required: true, message: '车道编号不能为空', trigger: "blur" }
        ],
        snapTime: [
          { required: true, message: '抓拍时间不能为空', trigger: "blur" }
        ],
        receiveTime: [
          { required: true, message: '接收时间不能为空', trigger: "blur" }
        ],
        snapPic: [
          { required: true, message: '抓拍图片不能为空', trigger: "blur" }
        ],
        roadSectionId: [
          { required: true, message: '管理中心路段id不能为空', trigger: "blur" }
        ],
        roadSectionName: [
          { required: true, message: '管理中心路段名称不能为空', trigger: "blur" }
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
        updateCartrackinfo(this.form).then(response => {
          this.msgSuccess("修改成功");
          this.$emit('resSuccess')
        }).catch(err => {
          this.closeDialogLoading()
        });
      } else {
        addCartrackinfo(this.form).then(response => {
          this.msgSuccess("新增成功");
          this.$emit('resSuccess')
        }).catch(err => {
          this.closeDialogLoading()
        });
      }
    },
    // 修改时回显数据
    getData(id) {
      getCartrackinfo(id).then(response => {
        this.form = response.data;
      })
    }
  },
}
</script>

<style lang='scss'>
</style>
