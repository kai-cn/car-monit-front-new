<template>
  <div>
    <el-form @submit.native.prevent ref="form" :model="form" :rules="rules" label-width="auto" id="form">
      <el-row :gutter="20">
        <el-col :span="12">
          <el-form-item label="流程OID" prop="flowOid">
            <el-input v-model="form.flowOid" placeholder="请输入流程OID" />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="当前节点OID(流程节点OID)" prop="currentOid">
            <el-input v-model="form.currentOid" placeholder="请输入当前节点OID(流程节点OID)" />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="节点顺序" prop="nodeOrder">
            <el-input v-model="form.nodeOrder" placeholder="请输入节点顺序" />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="节点KEY" prop="nodeKey">
            <el-input v-model="form.nodeKey" placeholder="请输入节点KEY" />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="节点名称" prop="nodeName">
            <el-input v-model="form.nodeName" placeholder="请输入节点名称" />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="当前流程类型(字典：1人员2角色3其他)" prop="configType">
            <el-select v-model="form.configType" :clearable="true" filterable placeholder="请选择当前流程类型(字典：1人员2角色3其他)">
              <el-option v-for="(item,index) in configTypeList" :key="index" :label="item.label" :value="item.value">
              </el-option>
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="节点配置id" prop="configId">
            <el-input v-model="form.configId" placeholder="请输入节点配置id" />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="节点配置名称" prop="configName">
            <el-input v-model="form.configName" placeholder="请输入节点配置名称" />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="单据OID" prop="billOid">
            <el-input v-model="form.billOid" placeholder="请输入单据OID" />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="处理人ID" prop="auitEmpOid">
            <el-input v-model="form.auitEmpOid" placeholder="请输入处理人ID" />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="处理人名称" prop="auitEmpName">
            <el-input v-model="form.auitEmpName" placeholder="请输入处理人名称" />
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
import { getCurrentnode, addCurrentnode, updateCurrentnode } from "@/api/flow/currentnode";
export default {
  components: {
  },
  created() {
  },
  mounted() {
  },
  data() {
    return {
      configTypeList: [],
      subLoading: '',
      form: {
        flowOid: null,
        currentOid: null,
        nodeOrder: null,
        nodeKey: null,
        nodeName: null,
        configType: null,
        configId: null,
        configName: null,
        billOid: null,
        auitEmpOid: null,
        auitEmpName: null,
        backCol1: null,
        backCol2: null,
        backCol3: null,
      },
      // 表单校验
      rules: {
        flowOid: [
          { required: true, message: '流程OID不能为空', trigger: "blur" }
        ],
        currentOid: [
          { required: true, message: '当前节点OID(流程节点OID)不能为空', trigger: "blur" }
        ],
        nodeOrder: [
          { required: true, message: '节点顺序不能为空', trigger: "blur" }
        ],
        nodeKey: [
          { required: true, message: '节点KEY不能为空', trigger: "blur" }
        ],
        nodeName: [
          { required: true, message: '节点名称不能为空', trigger: "blur" }
        ],
        configType: [
          { required: true, message: '当前流程类型(字典：1人员2角色3其他)不能为空', trigger: "change" }
        ],
        configId: [
          { required: true, message: '节点配置id不能为空', trigger: "blur" }
        ],
        configName: [
          { required: true, message: '节点配置名称不能为空', trigger: "blur" }
        ],
        billOid: [
          { required: true, message: '单据OID不能为空', trigger: "blur" }
        ],
        auitEmpOid: [
          { required: true, message: '处理人ID不能为空', trigger: "blur" }
        ],
        auitEmpName: [
          { required: true, message: '处理人名称不能为空', trigger: "blur" }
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
            updateCurrentnode(this.form).then(response => {
              this.msgSuccess("修改成功");
              this.$emit('resSuccess')
            });
          } else {
            addCurrentnode(this.form).then(response => {
              this.msgSuccess("新增成功");
              this.$emit('resSuccess')
            });
          }
        }
      });
    },
    // 修改时回显数据
    getData(id) {
      getCurrentnode(id).then(response => {
        this.form = response.data;
      })
    }
  },
}
</script>

<style lang='scss'>
</style>
