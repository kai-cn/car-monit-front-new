<template>
  <div>
    <el-form ref="form" :model="form" :rules="rules" label-width="auto" id="form" @submit.native.prevent>
      <template v-if="!datFromDisabled">
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="业务名称" prop="billName">
              <el-input style="width:100%;" :disabled="datFromDisabled" v-model="form.billName" placeholder="请输入业务名称" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="业务名称(字典：1业务2其他)" prop="billType">
              <el-select style="width:100%;" :disabled="datFromDisabled" v-model="form.billType" :clearable="true" filterable placeholder="请选择业务名称(字典：1业务2其他)">
                <el-option v-for="(item, index) in isSfDictList" :key="index" :label="item.dictLabel" :value="item.dictValue">
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="金额" prop="amount">
              <el-input style="width:100%;" :disabled="datFromDisabled" v-model="form.amount" placeholder="请输入金额" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="部门id" prop="deptId">
              <el-input style="width:100%;" :disabled="datFromDisabled" v-model="form.deptId" placeholder="请输入部门id" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="人员id" prop="userId">
              <el-input style="width:100%;" :disabled="datFromDisabled" v-model="form.userId" placeholder="请输入人员id" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="申请时间" prop="applyTime">
              <el-date-picker style="width:100%;" :disabled="datFromDisabled" v-model="form.applyTime" type="date" value-format="yyyy-MM-dd" placement="bottom-start" placeholder="申请时间">
              </el-date-picker>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="时间时分秒" prop="applyTime2">
              <el-date-picker style="width:100%;" :disabled="datFromDisabled" v-model="form.applyTime2" type="date" value-format="yyyy-MM-dd" placement="bottom-start" placeholder="时间时分秒">
              </el-date-picker>
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="上传附件">
              <CustomUpload ref="uploadRef" v-bind="uploadData" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="审核时间" prop="shTime">
              <el-date-picker style="width:100%;" :disabled="datFromDisabled" v-model="form.shTime" type="date" value-format="yyyy-MM-dd" placement="bottom-start" placeholder="审核时间">
              </el-date-picker>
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
              业务名称
            </template>
            <span>{{ form.billName }}</span>
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              业务名称(字典：1业务2其他)
            </template>
            <span>{{ form.billType }}</span>
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              金额
            </template>
            <span>{{ form.amount }}</span>
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              部门id
            </template>
            <span>{{ form.deptId }}</span>
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              人员id
            </template>
            <span>{{ form.userId }}</span>
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              申请时间
            </template>
            <span>{{ form.applyTime }}</span>
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              时间时分秒
            </template>
            <span>{{ form.applyTime2 }}</span>
          </el-descriptions-item>
          <el-descriptions-item :span="2">
            <template slot="label">
              附件
            </template>
            <span>
              <CustomUpload ref="uploadRef" v-bind="uploadData" />
            </span>
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              审核时间
            </template>
            <span>{{ form.shTime }}</span>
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
          <el-descriptions-item :span="2">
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
import { getBusstest, addBusstest, updateBusstest } from "@/api/manager/busstest";
import { dialogLoading } from '@/mixins/dialogLoading.js'
import CustomUpload from "@/components/upload/customUpload.vue";

export default {
  mixins: [dialogLoading],
  components: {
    CustomUpload
  },
  created() {
    this.getDictMore("is_sf").then((response) => {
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
      isSfDictList: [],
      billTypeList: [],
      datFromDisabled: false,
      form: {
        id: null,
        billName: null,
        billType: null,
        amount: null,
        deptId: null,
        userId: null,
        applyTime: null,
        applyTime2: null,
        fileIds: null,
        backCol1: null,
        backCol2: null,
        remark: null,
        status: null,
      },
      // 表单校验
      rules: {
        billName: [
          { required: true, message: '业务名称不能为空', trigger: "blur" }
        ],
        billType: [
          { required: true, message: '业务名称(字典：1业务2其他)不能为空', trigger: "change" }
        ],
        amount: [
          { required: true, message: '金额不能为空', trigger: "blur" }
        ],
        deptId: [
          { required: true, message: '部门id不能为空', trigger: "blur" }
        ],
        userId: [
          { required: true, message: '人员id不能为空', trigger: "blur" }
        ],
        applyTime: [
          { required: true, message: '申请时间不能为空', trigger: "blur" }
        ],
        applyTime2: [
          { required: true, message: '时间时分秒不能为空', trigger: "blur" }
        ],
        fileIds: [
          { required: true, message: '附件(逗号多个分割)不能为空', trigger: "blur" }
        ],
        shTime: [
          { required: true, message: '审核时间不能为空', trigger: "blur" }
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
          // 附件
          this.uploadData.isView = false
          this.uploadData.ids = ''
        },
        'edit': () => {
          this.datFromDisabled = false
          this.uploadData.isView = false
          this.getData(id)
        },
        'view': () => {
          this.datFromDisabled = true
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

          this.$refs.uploadRef
            .submitUpload()
            .then((ids) => {
              this.form.fileIds = ids;
              this.submitForm();
            })
            .catch((err) => {
              this.closeDialogLoading();
            });
        }
      });
    },
    // 提交方法 此时提交的参数应都处理完毕
    submitForm() {
      if (this.form.id) {
        updateBusstest(this.form).then(response => {
          this.msgSuccess("修改成功");
          this.$emit('resSuccess')
        }).catch(err => {
          this.closeDialogLoading()
          this.subLoading.close()
        });
      } else {
        addBusstest(this.form).then(response => {
          this.msgSuccess("新增成功");
          this.$emit('resSuccess')
        }).catch(err => {
          this.closeDialogLoading()
          this.subLoading.close()
        });
      }
    },
    // 修改时回显数据
    getData(id) {
      getBusstest(id).then(response => {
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
