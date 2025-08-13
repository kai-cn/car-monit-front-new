<template>
  <el-form @submit.native.prevent ref="form" :model="user" :rules="rules" label-width="80px" style="width:400px;">
    <el-form-item label="旧密码" prop="oldPassword">
      <el-input v-model="user.oldPassword" placeholder="请输入旧密码" type="password" />
    </el-form-item>
    <el-form-item label="新密码" prop="newPassword">
      <el-input v-model="user.newPassword" placeholder="请输入新密码" type="password" />
    </el-form-item>
    <el-form-item label="确认密码" prop="confirmPassword">
      <el-input v-model="user.confirmPassword" placeholder="请确认密码" type="password" />
    </el-form-item>
    <el-form-item>
      <el-button type="primary" size="mini" @click="submit" :loading="btnloading">保存</el-button>
      <!-- <el-button type="danger" size="mini" @click="close">关闭</el-button> -->
    </el-form-item>
  </el-form>
</template>

<script>
import { isPwdStrength } from '@/utils/validate'
import { updateUserPwd } from "@/api/system/user";

export default {
  data() {
    var PwdStrength = (rule, value, callback) => {
      if (isPwdStrength(value)) {
        callback()
      }
      return callback(new Error('必须包含大小写、特殊字符、数字、8-20位'));
    };
    const equalToPassword = (rule, value, callback) => {
      if (this.user.newPassword !== value) {
        callback(new Error("两次输入的密码不一致"));
      } else {
        callback();
      }
    };
    return {
      btnloading: false,
      test: "1test",
      user: {
        oldPassword: undefined,
        newPassword: undefined,
        confirmPassword: undefined
      },
      // 表单校验
      rules: {
        oldPassword: [
          { required: true, message: "旧密码不能为空", trigger: "blur" }
        ],
        newPassword: [
          { required: true, message: "新密码不能为空", trigger: "blur" },
          { required: true, validator: PwdStrength, trigger: "blur" }
        ],
        confirmPassword: [
          { required: true, message: "确认密码不能为空", trigger: "blur" },
          { required: true, validator: equalToPassword, trigger: "blur" }
        ]
      }
    };
  },
  methods: {
    submit() {
      this.$refs["form"].validate(valid => {
        if (valid) {
          this.btnloading = true
          updateUserPwd(this.user.oldPassword, this.user.newPassword).then(
            response => {
              this.msgSuccess("修改成功");
              setTimeout(window.location.reload(), 1000)
            }
          ).finally(() => {
            this.btnloading = false
          })
        }
      });
    },
    // close() {
    //   this.$store.dispatch("tagsView/delView", this.$route);
    //   this.$router.push({ path: "/index" });
    // }
  }
};
</script>
