<template>
  <div>
    <el-form @submit.native.prevent ref="form" :model="form" :rules="rules" label-width="auto" id="form">
      <el-row :gutter="20">
        <el-col :span="12">
          <el-form-item label="单据OID" prop="billOid">
            <el-input v-model="form.billOid" placeholder="请输入单据OID" />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="流程类型" prop="bussType">
            <el-select v-model="form.bussType" :clearable="true" filterable placeholder="请选择流程类型">
              <el-option v-for="(item,index) in bussTypeList" :key="index" :label="item.label" :value="item.value">
              </el-option>
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="任务ID" prop="taskId">
            <el-input v-model="form.taskId" placeholder="请输入任务ID" />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="当前节点OID(流程节点OID)" prop="currentOid">
            <el-input v-model="form.currentOid" placeholder="请输入当前节点OID(流程节点OID)" />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="审核人" prop="shUser">
            <el-input v-model="form.shUser" placeholder="请输入审核人" />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="审核结论KEY（T同意F拒绝R退回S提交）" prop="shKey">
            <el-input v-model="form.shKey" placeholder="请输入审核结论KEY（T同意F拒绝R退回S提交）" />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="审核结论（T同意F拒绝R退回S提交）" prop="shValue">
            <el-input v-model="form.shValue" placeholder="请输入审核结论（T同意F拒绝R退回S提交）" />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="内容" prop="shContext">
            <el-input v-model="form.shContext" type="textarea" :autosize="{minRows:2}" placeholder="请输入内容" />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="备用字段1" prop="backCol1">
            <el-input v-model="form.backCol1" placeholder="请输入备用字段1" />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="备用字段2" prop="backCol2">
            <el-input v-model="form.backCol2" placeholder="请输入备用字段2" />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="备用字段3" prop="backCol3">
            <el-input v-model="form.backCol3" placeholder="请输入备用字段3" />
          </el-form-item>
        </el-col>
      </el-row>
    </el-form>
  </div>
</template>

<script>
import { getFlowlist, addFlowlist, updateFlowlist } from "@/api/flow/flowlist";
export default {
  components: {
  },
  created() {
  },
  mounted() {
  },
  data() {
    return {
      bussTypeList: [],
      subLoading: '',
      form: {
        billOid: null,
        bussType: null,
        taskId: null,
        currentOid: null,
        shUser: null,
        shKey: null,
        shValue: null,
        shContext: null,
        backCol1: null,
        backCol2: null,
        backCol3: null,
      },
      // 表单校验
      rules: {
        billOid: [
          { required: true, message: '单据OID不能为空', trigger: "blur" }
        ],
        bussType: [
          { required: true, message: '流程类型不能为空', trigger: "change" }
        ],
        taskId: [
          { required: true, message: '任务ID不能为空', trigger: "blur" }
        ],
        currentOid: [
          { required: true, message: '当前节点OID(流程节点OID)不能为空', trigger: "blur" }
        ],
        shUser: [
          { required: true, message: '审核人不能为空', trigger: "blur" }
        ],
        shKey: [
          { required: true, message: '审核结论KEY（T同意F拒绝R退回S提交）不能为空', trigger: "blur" }
        ],
        shValue: [
          { required: true, message: '审核结论（T同意F拒绝R退回S提交）不能为空', trigger: "blur" }
        ],
        shContext: [
          { required: true, message: '内容不能为空', trigger: "blur" }
        ],
        backCol1: [
          { required: true, message: '备用字段1不能为空', trigger: "blur" }
        ],
        backCol2: [
          { required: true, message: '备用字段2不能为空', trigger: "blur" }
        ],
        backCol3: [
          { required: true, message: '备用字段3不能为空', trigger: "blur" }
        ],
      },
    }
  },
  methods: {
    init(flag, id) {
      this.open = true
      switch (flag) {
        case 'add':
          break;
        case 'edit':
          this.getData(id)
          break;
      }
    },
    /** 提交按钮 */
    submitForm() {
      let formVa = this.$refs["form"]
      formVa.validate((valid) => {
        if (valid) {
          if (this.subLoading) {
            return false
          }
          this.subLoading = this.$loading({
            lock: true,
            text: 'Loading',
            spinner: 'el-icon-loading',
            target: document.getElementById('form'),
            background: 'rgba(255, 255, 255, 0.5)'
          });
          if (this.form.id != null) {
            updateFlowlist(this.form).then(response => {
              this.msgSuccess("修改成功");
              this.$emit('resSuccess')
            });
          } else {
            addFlowlist(this.form).then(response => {
              this.msgSuccess("新增成功");
              this.$emit('resSuccess')
            });
          }
        }
      });
    },
    // 修改时回显数据
    getData(id) {
      getFlowlist(id).then(response => {
        this.form = response.data;
      })
    }
  },
}
</script>

<style lang='scss'>
</style>
