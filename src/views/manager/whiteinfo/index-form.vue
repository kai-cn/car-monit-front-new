<template>
  <div>
    <el-form ref="form" :model="form" :rules="rules" label-width="auto" id="form" @submit.native.prevent>
      <template v-if="!datFromDisabled">
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="车牌颜色" prop="plateColor">
              <el-select style="width:100%;" :disabled="datFromDisabled" v-model="form.plateColor" :clearable="true" filterable placeholder="请选择车型">
                <el-option v-for="(item, index) in plateColorDictList" :key="index" :label="item.dictLabel" :value="item.dictValue">
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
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
          <el-col :span="24">
            <el-form-item label="图片">
              <CustomUpload ref="uploadRef" v-bind="uploadData" />
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="备注" prop="remark">
              <el-input style="width:100%;" :disabled="datFromDisabled" v-model="form.remark" type="textarea" :autosize="{minRows:2}" placeholder="请输入备注" />
            </el-form-item>
          </el-col>
        </el-row>
      </template>
      <template v-else>
        <el-descriptions :column="2" border :label-style="{width:'200px'}">
          <el-descriptions-item>
            <template slot="label">
              车牌颜色
            </template>
            <span>{{ form.plateColor }}</span>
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
          <div class="cheliang_list">
            <div class="cheliang_list_item" style="width: 100%;">
              <div class="cheliang_list_item_left">图片：</div>
              <div class="cheliang_list_item_right">
                <CustomUpload ref="uploadRef" v-bind="uploadData" />
              </div>
            </div>
          </div>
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
import {
  getWhiteinfo,
  addWhiteinfo,
  updateWhiteinfo,
} from "@/api/manager/whiteinfo";
import { dialogLoading } from "@/mixins/dialogLoading.js";
import CustomUpload from '@/components/upload/customUpload.vue'

export default {
  mixins: [dialogLoading],
  components: {
    CustomUpload
  },
  created() {
    this.getDictMore("car_type,car_vehicle,plate_color").then((response) => {
      this.carTypeDictList = response.data.car_type
      this.carVehicleDictList = response.data.car_vehicle
      this.plateColorDictList = response.data.plate_color
    });
  },
  mounted() { },
  data() {
    return {
      flag: "",
      carTypeList: [],
      carTypeDictList: [],
      carVehicleDictList: [],
      plateColorDictList: [],
      datFromDisabled: false,
      uploadData: {
        accept: '.xlsx,.xls,.pdf,.doc,.docx,.png,.jpg,.jpeg,.zip,.jar,.rar',
        uploadBtnShow: false,
        isView: false,
        ids: '',
        limit: 5,
      },
      form: {
        id: null,
        plateColor: null,
        carNo: null,
        carType: null,
        carVehicle: null,
        carNum: null,
        fileIds: null,
        backCol1: null,
        backCol2: null,
        remark: null,
        status: null,
      },
      // 表单校验
      rules: {
        plateColor: [
          {
            required: true,
            message: "车牌颜色（字典：1白色2黑色）不能为空",
            trigger: "blur",
          },
        ],
        carNo: [{ required: true, message: "车牌号不能为空", trigger: "blur" }],
        carType: [
          { required: true, message: "车型不能为空", trigger: "change" },
        ],
        carVehicle: [
          { required: true, message: "车种不能为空", trigger: "blur" },
        ],
        carNum: [{ required: true, message: "轴数不能为空", trigger: "blur" }],
        fileIds: [
          {
            required: true,
            message: "相关附件(附件ids)不能为空",
            trigger: "blur",
          },
        ],
        backCol1: [
          { required: true, message: "备用字段1不能为空", trigger: "blur" },
        ],
        backCol2: [
          { required: true, message: "备用字段2不能为空", trigger: "blur" },
        ],
        remark: [{ required: true, message: "备注不能为空", trigger: "blur" }],
        status: [
          {
            required: true,
            message: "状态（0正常1停用）不能为空",
            trigger: "blur",
          },
        ],
        tenantId: [
          { required: true, message: "租户单位ID不能为空", trigger: "blur" },
        ],
      },
    };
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
      this["$refs"].form.validate((valid) => {
        if (valid) {
          if (!this.openDialogLoading("form")) {
            return false;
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
        updateWhiteinfo(this.form)
          .then((response) => {
            this.msgSuccess("修改成功");
            this.$emit("resSuccess");
          })
          .catch((err) => {
            this.closeDialogLoading();
          });
      } else {
        addWhiteinfo(this.form)
          .then((response) => {
            this.msgSuccess("新增成功");
            this.$emit("resSuccess");
          })
          .catch((err) => {
            this.closeDialogLoading();
          });
      }
    },
    // 修改时回显数据
    getData(id) {
      getWhiteinfo(id).then((response) => {
        this.form = response.data;
        // 回显附件
        this.uploadData.ids = this.form.fileIds || '';
      });
    },
  },
};
</script>

<style lang='scss'>
</style>
