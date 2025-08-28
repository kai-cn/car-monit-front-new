<template>
  <div>
    <el-form ref="form" :model="form" :rules="rules" label-width="auto" id="form" @submit.native.prevent>
      <template v-if="!datFromDisabled">
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="规则名称" prop="ruleName">
              <el-input style="width:100%;" :disabled="datFromDisabled" v-model="form.ruleName" placeholder="请输入规则名称" />
            </el-form-item>
          </el-col>
          <!-- <el-col :span="24">
            <el-form-item label="预警范围id(包含的路段范围)" prop="noticeRangeId">
              <el-input style="width:100%;" :disabled="datFromDisabled" v-model="form.noticeRangeId" type="textarea" :autosize="{minRows:2}" placeholder="请输入预警范围id(包含的路段范围)" />
            </el-form-item>
          </el-col> -->
          <el-col :span="24">
            <el-form-item label="预警范围(包含的路段范围)" prop="noticeRangeAnme">
              <el-input style="width:100%;" :disabled="datFromDisabled" v-model="form.noticeRangeAnme" type="textarea" :autosize="{minRows:2}" placeholder="请输入预警范围(包含的路段范围)" />
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="通知" prop="notice">
              <el-input style="width:100%;" :disabled="datFromDisabled" v-model="form.notice" type="textarea" :autosize="{minRows:2}" placeholder="请输入通知" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="通知方式" prop="noticeType">
              <el-select style="width:100%;" :disabled="datFromDisabled" v-model="form.noticeType" :clearable="true" filterable placeholder="请选择通知方式">
                <el-option v-for="(item, index) in noticeTypeDictList" :key="index" :label="item.dictLabel" :value="item.dictValue">
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <!-- <el-col :span="24">
            <el-form-item label="通知人员id" prop="noticeUserId">
              <el-input style="width:100%;" :disabled="datFromDisabled" v-model="form.noticeUserId" type="textarea" :autosize="{minRows:2}" placeholder="请输入通知人员id" />
            </el-form-item>
          </el-col> -->
          <el-col :span="24">
            <el-form-item label="通知人员" prop="noticeUserName">
              <el-input style="width:100%;" :disabled="datFromDisabled" v-model="form.noticeUserName" type="textarea" :autosize="{minRows:2}" placeholder="请输入通知人员" />
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="所属站/所" prop="orgId">
              <el-input style="width:100%;" :disabled="datFromDisabled" v-model="form.orgId" type="textarea" :autosize="{minRows:2}" placeholder="请输入所属站/所" />
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="所属站/所" prop="orgName">
              <el-input style="width:100%;" :disabled="datFromDisabled" v-model="form.orgName" type="textarea" :autosize="{minRows:2}" placeholder="请输入所属站/所" />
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
              规则名称
            </template>
            <span>{{ form.ruleName }}</span>
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              预警范围id(包含的路段范围)
            </template>
            <span>{{ form.noticeRangeId }}</span>
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              预警范围(包含的路段范围)
            </template>
            <span>{{ form.noticeRangeAnme }}</span>
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              通知
            </template>
            <span>{{ form.notice }}</span>
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              通知方式
            </template>
            <span>{{ form.noticeType }}</span>
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              通知人员id
            </template>
            <span>{{ form.noticeUserId }}</span>
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              通知人员
            </template>
            <span>{{ form.noticeUserName }}</span>
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              所属站/所
            </template>
            <span>{{ form.orgId }}</span>
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              所属站/所
            </template>
            <span>{{ form.orgName }}</span>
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
import { getWarningrule, addWarningrule, updateWarningrule } from "@/api/manager/warningrule";
import { dialogLoading } from '@/mixins/dialogLoading.js'

export default {
  mixins: [dialogLoading],
  components: {
  },
  created() {
    this.getDictMore("notice_type").then((response) => {
      this.noticeTypeDictList = response.data.notice_type
    });
  },
  mounted() {
  },
  data() {
    return {
      flag: '',
      noticeTypeDictList: [],
      noticeTypeList: [],
      datFromDisabled: false,
      form: {
        id: null,
        ruleName: null,
        noticeRangeId: null,
        noticeRangeAnme: null,
        notice: null,
        noticeType: null,
        noticeUserId: null,
        noticeUserName: null,
        orgId: null,
        orgName: null,
        backCol1: null,
        backCol2: null,
        remark: null,
        status: null,
      },
      // 表单校验
      rules: {
        ruleName: [
          { required: true, message: '规则名称不能为空', trigger: "blur" }
        ],
        noticeRangeId: [
          { required: true, message: '预警范围id(包含的路段范围)不能为空', trigger: "blur" }
        ],
        noticeRangeAnme: [
          { required: true, message: '预警范围(包含的路段范围)不能为空', trigger: "blur" }
        ],
        notice: [
          { required: true, message: '通知不能为空', trigger: "blur" }
        ],
        noticeType: [
          { required: true, message: '通知方式不能为空', trigger: "change" }
        ],
        noticeUserId: [
          { required: true, message: '通知人员id不能为空', trigger: "blur" }
        ],
        noticeUserName: [
          { required: true, message: '通知人员不能为空', trigger: "blur" }
        ],
        orgId: [
          { required: true, message: '所属站/所不能为空', trigger: "blur" }
        ],
        orgName: [
          { required: true, message: '所属站/所不能为空', trigger: "blur" }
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
        updateWarningrule(this.form).then(response => {
          this.msgSuccess("修改成功");
          this.$emit('resSuccess')
        }).catch(err => {
          this.closeDialogLoading()
        });
      } else {
        addWarningrule(this.form).then(response => {
          this.msgSuccess("新增成功");
          this.$emit('resSuccess')
        }).catch(err => {
          this.closeDialogLoading()
        });
      }
    },
    // 修改时回显数据
    getData(id) {
      getWarningrule(id).then(response => {
        this.form = response.data;
      })
    }
  },
}
</script>

<style lang='scss'>
</style>
