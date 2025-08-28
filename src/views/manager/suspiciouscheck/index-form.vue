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
            <el-form-item label="是否为可疑车辆" prop="suspicousFlag">
              <el-select style="width:100%;" :disabled="datFromDisabled" v-model="form.suspicousFlag" :clearable="true" filterable placeholder="请选择是否为可疑车辆">
                <el-option v-for="(item, index) in isSfDictList" :key="index" :label="item.dictLabel" :value="item.dictValue">
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="附件" prop="attachments">
              <el-input style="width:100%;" :disabled="datFromDisabled" v-model="form.attachments" type="textarea" :autosize="{minRows:2}" placeholder="请输入附件" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="逃费类型（字典：1少轴2屏蔽3货车客标4有入无出5绿通换挂）" prop="escapedType">
              <el-select style="width:100%;" :disabled="datFromDisabled" v-model="form.escapedType" :clearable="true" filterable placeholder="请选择逃费类型（字典：1少轴2屏蔽3货车客标4有入无出5绿通换挂）">
                <el-option v-for="(item, index) in $column.dictTypeCamelCaseDictList" :key="index" :label="item.dictLabel" :value="item.dictValue">
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="收费金额" prop="chargeAmount">
              <el-input style="width:100%;" :disabled="datFromDisabled" v-model="form.chargeAmount" placeholder="请输入收费金额" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="应缴金额" prop="totalAmount">
              <el-input style="width:100%;" :disabled="datFromDisabled" v-model="form.totalAmount" placeholder="请输入应缴金额" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="差额" prop="difAmount">
              <el-input style="width:100%;" :disabled="datFromDisabled" v-model="form.difAmount" placeholder="请输入差额" />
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
              是否为可疑车辆
            </template>
            <span>{{ form.suspicousFlag }}</span>
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              附件
            </template>
            <span>{{ form.attachments }}</span>
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              逃费类型（字典：1少轴2屏蔽3货车客标4有入无出5绿通换挂）
            </template>
            <span>{{ form.escapedType }}</span>
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              收费金额
            </template>
            <span>{{ form.chargeAmount }}</span>
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              应缴金额
            </template>
            <span>{{ form.totalAmount }}</span>
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              差额
            </template>
            <span>{{ form.difAmount }}</span>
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
import {
  getSuspiciouscheck,
  addSuspiciouscheck,
  updateSuspiciouscheck,
} from "@/api/manager/suspiciouscheck";
import { dialogLoading } from "@/mixins/dialogLoading.js";

export default {
  mixins: [dialogLoading],
  components: {},
  created() {
    this.getDictMore("is_sf").then((response) => {
      this.isSfDictList = response.data.is_sf;
    });
  },
  mounted() {},
  data() {
    return {
      flag: "",
      isSfDictList: [],
      suspicousFlagList: [],
      datFromDisabled: false,
      form: {
        id: null,
        carId: null,
        carNo: null,
        suspicousFlag: null,
        attachments: null,
        backCol1: null,
        backCol2: null,
        remark: null,
        status: null,
        escapedType: null,
        chargeAmount: null,
        totalAmount: null,
        difAmount: null,
      },
      // 表单校验
      rules: {
        carId: [{ required: true, message: "车辆id不能为空", trigger: "blur" }],
        carNo: [{ required: true, message: "车牌号不能为空", trigger: "blur" }],
        suspicousFlag: [
          {
            required: true,
            message: "是否为可疑车辆不能为空",
            trigger: "change",
          },
        ],
        attachments: [
          { required: true, message: "附件不能为空", trigger: "blur" },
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
        escapedType: [
          {
            required: true,
            message:
              "逃费类型（字典：1少轴2屏蔽3货车客标4有入无出5绿通换挂）不能为空",
            trigger: "change",
          },
        ],

        chargeAmount: [
          { required: true, message: "收费金额不能为空", trigger: "blur" },
        ],
        totalAmount: [
          { required: true, message: "应缴金额不能为空", trigger: "blur" },
        ],

        difAmount: [
          { required: true, message: "差额不能为空", trigger: "blur" },
        ],
      },
    };
  },
  methods: {
    init({ flag, id }) {
      this.flag = flag;
      let o = {
        add: () => {
          this.datFromDisabled = false;
        },
        edit: () => {
          this.datFromDisabled = false;
          this.getData(id);
        },
        view: () => {
          this.datFromDisabled = true;
          this.getData(id);
        },
      };
      o[flag]();
    },
    /** 提交按钮 */
    submitFormValidate() {
      this["$refs"].form.validate((valid) => {
        if (valid) {
          if (!this.openDialogLoading("form")) {
            return false;
          }
          this.submitForm();
        }
      });
    },
    // 提交方法 此时提交的参数应都处理完毕
    submitForm() {
      if (this.form.id) {
        updateSuspiciouscheck(this.form)
          .then((response) => {
            this.msgSuccess("修改成功");
            this.$emit("resSuccess");
          })
          .catch((err) => {
            this.closeDialogLoading();
          });
      } else {
        addSuspiciouscheck(this.form)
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
      getSuspiciouscheck(id).then((response) => {
        this.form = response.data;
      });
    },
  },
};
</script>

<style lang='scss'>
</style>
