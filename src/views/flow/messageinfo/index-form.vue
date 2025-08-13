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
          <el-form-item label="业务类型-字典" prop="bussType">
            <el-select v-model="form.bussType" :clearable="true" filterable placeholder="请选择业务类型-字典">
              <el-option v-for="(item,index) in bussTypeList" :key="index" :label="item.label" :value="item.value">
              </el-option>
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="标题" prop="msgTitle">
            <el-input v-model="form.msgTitle" placeholder="请输入标题" />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="内容" prop="msgContext">
            <el-input v-model="form.msgContext" type="textarea" :autosize="{minRows:2}" placeholder="请输入内容" />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="消息类型(1:通知业务，2:办理业务)" prop="msgType">
            <el-select v-model="form.msgType" :clearable="true" filterable placeholder="请选择消息类型(1:通知业务，2:办理业务)">
              <el-option v-for="(item,index) in msgTypeList" :key="index" :label="item.label" :value="item.value">
              </el-option>
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="处理的URL" prop="msgUrl">
            <el-input v-model="form.msgUrl" placeholder="请输入处理的URL" />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="批次OID" prop="pcOid">
            <el-input v-model="form.pcOid" placeholder="请输入批次OID" />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="申请人" prop="applyName">
            <el-input v-model="form.applyName" placeholder="请输入申请人" />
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
import { getMessageinfo, addMessageinfo, updateMessageinfo } from "@/api/flow/messageinfo";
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
      msgTypeList: [],
      subLoading: '',
      form: {
        billOid: null,
        bussType: null,
        msgTitle: null,
        msgContext: null,
        msgType: null,
        msgUrl: null,
        pcOid: null,
        applyName: null,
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
          { required: true, message: '业务类型-字典不能为空', trigger: "change" }
        ],
        msgTitle: [
          { required: true, message: '标题不能为空', trigger: "blur" }
        ],
        msgContext: [
          { required: true, message: '内容不能为空', trigger: "blur" }
        ],
        msgType: [
          { required: true, message: '消息类型(1:通知业务，2:办理业务)不能为空', trigger: "change" }
        ],
        msgUrl: [
          { required: true, message: '处理的URL不能为空', trigger: "blur" }
        ],
        pcOid: [
          { required: true, message: '批次OID不能为空', trigger: "blur" }
        ],
        applyName: [
          { required: true, message: '申请人不能为空', trigger: "blur" }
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
            updateMessageinfo(this.form).then(response => {
              this.msgSuccess("修改成功");
              this.$emit('resSuccess')
            });
          } else {
            addMessageinfo(this.form).then(response => {
              this.msgSuccess("新增成功");
              this.$emit('resSuccess')
            });
          }
        }
      });
    },
    // 修改时回显数据
    getData(id) {
      getMessageinfo(id).then(response => {
        this.form = response.data;
      })
    }
  },
}
</script>

<style lang='scss'>
</style>
