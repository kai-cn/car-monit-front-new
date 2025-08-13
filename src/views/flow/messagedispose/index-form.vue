<template>
  <div>
    <el-form @submit.native.prevent ref="form" :model="form" :rules="rules" label-width="auto" id="form">
      <el-row :gutter="20">
        <el-col :span="12">
          <el-form-item label="消息外键" prop="mid">
            <el-input v-model="form.mid" placeholder="请输入消息外键" />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="处理对象ID" prop="bussId">
            <el-input v-model="form.bussId" placeholder="请输入处理对象ID" />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="处理对象名称" prop="bussName">
            <el-input v-model="form.bussName" placeholder="请输入处理对象名称" />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="消息状态（1：已办理，2：未办理）" prop="msgStatus">
            <el-input v-model="form.msgStatus" placeholder="请输入消息状态（1：已办理，2：未办理）" />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="处理时间" prop="hangTime">
            <el-date-picker v-model="form.hangTime" type="date" value-format="yyyy-MM-dd" placeholder="处理时间">
            </el-date-picker>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="其他" prop="disposeOther">
            <el-input v-model="form.disposeOther" placeholder="请输入其他" />
          </el-form-item>
        </el-col>
      </el-row>
    </el-form>
  </div>
</template>

<script>
import { getMessagedispose, addMessagedispose, updateMessagedispose } from "@/api/flow/messagedispose";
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
      form: {
        mid: null,
        bussId: null,
        bussName: null,
        msgStatus: null,
        hangTime: null,
        disposeOther: null,
      },
      // 表单校验
      rules: {
        mid: [
          { required: true, message: '消息外键不能为空', trigger: "blur" }
        ],
        bussId: [
          { required: true, message: '处理对象ID不能为空', trigger: "blur" }
        ],
        bussName: [
          { required: true, message: '处理对象名称不能为空', trigger: "blur" }
        ],
        msgStatus: [
          { required: true, message: '消息状态（1：已办理，2：未办理）不能为空', trigger: "blur" }
        ],
        hangTime: [
          { required: true, message: '处理时间不能为空', trigger: "blur" }
        ],
        disposeOther: [
          { required: true, message: '其他不能为空', trigger: "blur" }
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
            updateMessagedispose(this.form).then(response => {
              this.msgSuccess("修改成功");
              this.$emit('resSuccess')
            });
          } else {
            addMessagedispose(this.form).then(response => {
              this.msgSuccess("新增成功");
              this.$emit('resSuccess')
            });
          }
        }
      });
    },
    // 修改时回显数据
    getData(id) {
      getMessagedispose(id).then(response => {
        this.form = response.data;
      })
    }
  },
}
</script>

<style lang='scss'>
</style>
