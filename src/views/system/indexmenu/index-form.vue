<template>
  <div>
    <el-form @submit.native.prevent ref="form" :model="form" :rules="rules" label-width="auto" id="form">
      <el-row :gutter="20">
        <el-col :span="12">
          <el-form-item label="用户ID" prop="userId">
            <el-input :disabled="datFromDisabled" v-model="form.userId" placeholder="请输入用户ID" />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="菜单ID" prop="menuId">
            <el-input :disabled="datFromDisabled" v-model="form.menuId" placeholder="请输入菜单ID" />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="租户单位ID" prop="tenantId">
            <el-input :disabled="datFromDisabled" v-model="form.tenantId" placeholder="请输入租户单位ID" />
          </el-form-item>
        </el-col>
      </el-row>
    </el-form>
  </div>
</template>

<script>
import { getIndexmenu, addIndexmenu, updateIndexmenu } from "@/api/system/indexmenu";
export default {
  components: {
  },
  created() {
  },
  mounted() {
  },
  data() {
    return {
      subLoading: '',
      datFromDisabled: false,
      form: {
        userId: null,
        menuId: null,
        tenantId: null,
      },
      // 表单校验
      rules: {
        userId: [
          { required: true, message: '用户ID不能为空', trigger: "blur" }
        ],
        menuId: [
          { required: true, message: '菜单ID不能为空', trigger: "blur" }
        ],
        tenantId: [
          { required: true, message: '租户单位ID不能为空', trigger: "blur" }
        ],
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
            updateIndexmenu(this.form).then(response => {
              this.msgSuccess("修改成功");
              this.$emit('resSuccess')
            }).catch(err => {
              this.subLoading.close()
            });
          } else {
            addIndexmenu(this.form).then(response => {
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
      getIndexmenu(id).then(response => {
        this.form = response.data;
      })
    }
  },
}
</script>

<style lang='scss'>
</style>
