<template>
  <div class="Pop-ups-form">
    <el-form @submit.native.prevent ref="form" :model="form" :rules="rules" label-width="auto" id="form" class="Pop-ups-form-data">
      <el-row :gutter="20">
        <!-- <el-col :span="24">
          <el-form-item label="流程类型" prop="flowBusinessType">
            <el-select v-model="form.flowBusinessType" placeholder="流程类型" clearable size="small" style="width:100%">
              <el-option v-for="dict in flowTypeOptions" :key="dict.dictValue" :label="dict.dictLabel" :value="dict.dictValue" />
            </el-select>
          </el-form-item>
        </el-col> -->
        <el-col :span="24">
          <el-form-item label="流程KEY" prop="flowKey">
            <treeselect v-if="form.flowBusinessType == '2'" v-model="form.flowKey" :options="flowOptions" :normalizer="normalizer" :show-count="true" placeholder="选择流程KEY" />
            <el-input v-else v-model="form.flowKey" placeholder="请输入流程KEY" />
          </el-form-item>
        </el-col>
        <el-col :span="24">
          <el-form-item label="流程名称" prop="flowTitle">
            <el-input v-model="form.flowTitle" placeholder="请输入流程名称" />
          </el-form-item>
        </el-col>
        <el-col :span="24">
          <el-form-item label="业务名称">
            <el-input v-model="form.bussName" placeholder="请输入业务名称" />
          </el-form-item>
        </el-col>
        <el-col :span="24">
          <el-form-item label="内容" prop="flowContext">
            <el-input v-model="form.flowContext" type="textarea" :autosize="{minRows:2}" placeholder="请输入内容" />
          </el-form-item>
        </el-col>
      </el-row>
    </el-form>
  </div>
</template>

<script>
import { getFlowname, addFlowname, updateFlowname } from "@/api/flow/flowname";
import Treeselect from "@riophae/vue-treeselect";
import "@riophae/vue-treeselect/dist/vue-treeselect.css";
import { handleTree } from '@/utils/ruoyi.js'

export default {
  components: {
    Treeselect
  },
  created() {
  },
  mounted() {
  },
  data() {
    return {
      subLoading: '',
      form: {
        flowKey: null,
        flowBusinessType: '1',
        flowTitle: null,
        bussName: null,
        flowContext: null,
      },
      flowTypeOptions: [ // 流程类型
        { dictLabel: '工作流类型', dictValue: '1' },
        { dictLabel: '业务流类型', dictValue: '2' },
      ],
      flowOptions: [],// 流程option
      // 表单校验
      rules: {
        flowKey: [
          { required: true, message: '流程KEY不能为空', trigger: "blur" }
        ],
        flowBusinessType: [
          { required: true, message: '流程类型不能为空', trigger: "blur" }
        ],
        flowTitle: [
          { required: true, message: '流程名称不能为空', trigger: "blur" }
        ],
        flowContext: [
          { required: true, message: '内容不能为空', trigger: "blur" }
        ],
      }
    }
  },
  methods: {
    handleTree,
    init(flag, id) {
      this.getDictMore('flow_business_type').then(res => {
        if (res.code === 200) {
          // 业务类型
          this.flowTypeOptions = res.data.flow_business_type
        }
      })
      switch (flag) {
        case 'add':
          break;
        case 'edit':
          this.getData(id)
          break;
      }
    },
    /** 转换菜单数据结构 */
    normalizer(node) {
      if (node.childrenProcess && !node.childrenProcess.length) {
        delete node.childrenProcess;
      }
      return {
        id: node.id,
        label: node.processName,
        children: node.childrenProcess,
        parentId: node.parentProcessId
      };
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
            updateFlowname(this.form).then(response => {
              this.subLoading.close()
              this.msgSuccess("修改成功");
              this.$emit('resSuccess')
            }).catch(err => {
              this.subLoading.close()
            })
          } else {
            addFlowname(this.form).then(response => {
              this.subLoading.close()
              this.msgSuccess("新增成功");
              this.$emit('resSuccess')
            }).catch(err => {
              this.subLoading.close()
            })
          }
        }
      });
    },
    // 修改时回显数据
    getData(id) {
      getFlowname(id).then(response => {
        this.form = response.data;
      })
    }
  },
}
</script>

<style lang='scss'>
</style>
