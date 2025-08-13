<template>
  <div>
    <el-form @submit.native.prevent ref="form" :model="form" :rules="rules" label-width="auto" id="form">
      <el-row :gutter="20">
        <el-col :span="24">
          <el-form-item label="版本" prop="ver">
            <el-input :disabled="datFromDisabled" v-model="form.ver" placeholder="请输入版本" />
          </el-form-item>
        </el-col>
        <el-col :span="24">
          <el-form-item label="更新内容" prop="info">
            <Editor v-bind="{value:form.info,readOnly:datFromDisabled}" :key="datFromDisabled" ref="editorRef"></Editor>
          </el-form-item>
        </el-col>
      </el-row>
    </el-form>
  </div>
</template>

<script>
import { getUpgradeInfo, addUpgradeInfo, updateUpgradeInfo } from "@/api/system/upgradeInfo";
import Editor from '@/components/Editor/index.vue'
export default {
  components: {
    Editor
  },
  created() {
  },
  mounted() {
  },
  data() {
    return {
      subLoading: '',
      datFromDisabled: false,
      readOnly: false,
      form: {
        ver: null,
        info: null,
        backCol1: 1
      },
      // 表单校验
      rules: {
        ver: [
          { required: true, message: '版本不能为空', trigger: "blur" }
        ]
      },
    }
  },
  methods: {
    init(flag, id) {
      switch (flag) {
        case 'add':
          this.datFromDisabled = false
          break;
        case 'edit':
          this.datFromDisabled = false
          this.getData(id)
          break;
        case 'view':
          this.datFromDisabled = true
          this.getData(id)
          break;
      }
    },
    /** 提交按钮 */
    submitForm() {
      let formVa = this.$refs["form"]
      this.form.info = this.$refs.editorRef.currentValue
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
            updateUpgradeInfo(this.form).then(response => {
              this.msgSuccess("修改成功");
              this.$emit('resSuccess')
            }).catch(err => {
              this.subLoading.close()
            });
          } else {
            addUpgradeInfo(this.form).then(response => {
              this.msgSuccess("新增成功");
              this.$emit('resSuccess')
            }).catch(err => {
              this.subLoading.close()
            });
          }
        }
      });
    },
    // 修改时回显数据
    getData(id) {
      getUpgradeInfo(id).then(response => {
        this.form = response.data;
      })
    }
  },
}
</script>

<style lang='scss'>
</style>
