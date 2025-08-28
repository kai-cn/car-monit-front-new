<template>
  <div>
    <el-form ref="form" :model="form" :rules="rules" label-width="auto" id="form" @submit.native.prevent>
      <template v-if="!datFromDisabled">
        <el-row :gutter="20">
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
            <el-form-item label="通行时间" prop="inTime">
              <el-date-picker style="width:100%;" :disabled="datFromDisabled" v-model="form.inTime" type="date" value-format="yyyy-MM-dd" placement="bottom-start" placeholder="通行时间">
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
          <!-- <el-col :span="24">
            <el-form-item label="图片(附件ids)" prop="fileIds">
              <el-input style="width:100%;" :disabled="datFromDisabled" v-model="form.fileIds" type="textarea" :autosize="{minRows:2}" placeholder="请输入图片(附件ids)" />
            </el-form-item>
          </el-col> -->
          <el-col :span="12">
            <el-form-item label="逃费类型（字典：1少轴2屏蔽3货车客标4有入无出5绿通换挂）" prop="escapedType">
              <el-select style="width:100%;" :disabled="datFromDisabled" v-model="form.escapedType" :clearable="true" filterable placeholder="请选择逃费类型（字典：1少轴2屏蔽3货车客标4有入无出5绿通换挂）">
                <el-option v-for="(item, index) in escapedTypeDictList" :key="index" :label="item.dictLabel" :value="item.dictValue">
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="逃费类型名称" prop="escapedTypeName">
              <el-input style="width:100%;" :disabled="datFromDisabled" v-model="form.escapedTypeName" placeholder="请输入逃费类型名称" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="是否为可疑车辆" prop="isExcept">
              <el-select style="width:100%;" :disabled="datFromDisabled" v-model="form.isExcept" :clearable="true" filterable placeholder="请选择是否为可疑车辆">
                <el-option v-for="(item, index) in isSfDictList" :key="index" :label="item.dictLabel" :value="item.dictValue">
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <!-- <el-col :span="12">
            <el-form-item label="管理中心id" prop="orgId">
              <el-input style="width:100%;" :disabled="datFromDisabled" v-model="form.orgId" placeholder="请输入管理中心id" />
            </el-form-item>
          </el-col> -->
          <el-col :span="12">
            <el-form-item label="管理中心名称" prop="orgName">
              <el-input style="width:100%;" :disabled="datFromDisabled" v-model="form.orgName" placeholder="请输入管理中心名称" />
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="图片">
              <CustomUpload ref="uploadRef" v-bind="uploadData" />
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
              通行时间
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
          <el-descriptions-item>
            <template slot="label">
              图片(附件ids)
            </template>
            <span>{{ form.fileIds }}</span>
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              逃费类型（字典：1少轴2屏蔽3货车客标4有入无出5绿通换挂）
            </template>
            <span>{{ form.escapedType }}</span>
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              逃费类型名称
            </template>
            <span>{{ form.escapedTypeName }}</span>
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              是否为可疑车辆
            </template>
            <span>{{ form.isExcept }}</span>
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              管理中心id
            </template>
            <span>{{ form.orgId }}</span>
          </el-descriptions-item>
          <el-descriptions-item :span="2">
            <template slot="label">
              图片
            </template>
            <span>
              <CustomUpload ref="uploadRef" v-bind="uploadData" />
            </span>
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              管理中心名称
            </template>
            <span>{{ form.orgName }}</span>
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
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              备注
            </template>
            <span>{{ form.remark }}</span>
          </el-descriptions-item> -->
        </el-descriptions>
      </template>
    </el-form>

  </div>
</template>

<script>
import { getSuspicious, addSuspicious, updateSuspicious } from "@/api/manager/suspicious";
import { dialogLoading } from '@/mixins/dialogLoading.js'
import CustomUpload from '@/components/upload/customUpload.vue'

export default {
  mixins: [dialogLoading],
  components: {
    CustomUpload
  },
  created() {
    this.getDictMore("car_type,car_vehicle,escaped_type,is_sf").then((response) => {
      this.carTypeDictList = response.data.car_type
      this.carVehicleDictList = response.data.car_vehicle
      this.escapedTypeDictList = response.data.escaped_type
      this.isSfDictList = response.data.is_sf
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
      escapedTypeDictList: [],
      isSfDictList: [],
      carTypeList: [],
      escapedTypeList: [],
      isExceptList: [],
      datFromDisabled: false,
      form: {
        id: null,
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
        escapedType: null,
        escapedTypeName: null,
        isExcept: null,
        orgId: null,
        orgName: null,
        isWhite: null,
        whiteRemark: null,
        backCol1: null,
        backCol2: null,
        remark: null,
        status: null,
      },
      // 表单校验
      rules: {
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
        inStationId: [
          { required: true, message: '入口站id不能为空', trigger: "blur" }
        ],
        inStation: [
          { required: true, message: '入口站不能为空', trigger: "blur" }
        ],
        inTime: [
          { required: true, message: '通行时间不能为空', trigger: "blur" }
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
        escapedType: [
          { required: true, message: '逃费类型（字典：1少轴2屏蔽3货车客标4有入无出5绿通换挂）不能为空', trigger: "change" }
        ],
        escapedTypeName: [
          { required: true, message: '逃费类型名称不能为空', trigger: "blur" }
        ],
        isExcept: [
          { required: true, message: '是否为可疑车辆不能为空', trigger: "change" }
        ],
        orgId: [
          { required: true, message: '管理中心id不能为空', trigger: "blur" }
        ],
        orgName: [
          { required: true, message: '管理中心名称不能为空', trigger: "blur" }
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
        updateSuspicious(this.form).then(response => {
          this.msgSuccess("修改成功");
          this.$emit('resSuccess')
        }).catch(err => {
          this.closeDialogLoading()
        });
      } else {
        addSuspicious(this.form).then(response => {
          this.msgSuccess("新增成功");
          this.$emit('resSuccess')
        }).catch(err => {
          this.closeDialogLoading()
        });
      }
    },
    // 修改时回显数据
    getData(id) {
      getSuspicious(id).then(response => {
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
