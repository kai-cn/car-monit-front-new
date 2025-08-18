<template>
  <div class="Pop-ups-form">
    <el-form @submit.native.prevent ref="form" :model="form" :rules="rules" label-width="100px" id="form" class="Pop-ups-form-data" :label-position="labelPosition">
      <el-row :gutter="24">

        <el-col :span="24">
          <el-form-item label="相关附件：">
            <CustomUpload ref="uploadRef" v-bind="uploadData" />
          </el-form-item>
        </el-col>

      </el-row>
    </el-form>

  </div>
</template>

<script>
import CustomUpload from '@/components/upload/customUpload.vue'
export default {
  components: {
    CustomUpload
  },
  created() {
  },
  mounted() {
  },
  data() {
    return {
      labelPosition: 'left',
      subLoading: '',
      datFromDisabled: false,
      uploadData: {
        accept: '.xlsx,.xls,.pdf,.doc,.docx,.png,.jpg,.jpeg,.zip,.jar,.rar',
        uploadBtnShow: false,
        isView: false,
        ids: '',
      },
      flag: '',
      form: {
        bidingId: null,
      },
      // 表单校验
      rules: {
        projectCode: [
          { required: true, message: '项目编号不能为空', trigger: "blur" }
        ],
        fcTitle: [
          { required: true, message: '标题不能为空', trigger: "blur" }
        ],
      },
    }
  },
  methods: {
    init(flag, fileIds) {
      this.flag = flag
      switch (flag) {
        case 'add':
          this.datFromDisabled = false
          // 附件
          this.uploadData.isView = false
          this.uploadData.ids = ''
          break;
        case 'edit':
          this.datFromDisabled = false
          // 附件
          this.uploadData.isView = false
          this.uploadData.ids = fileIds
          break;
        case 'view':
          this.datFromDisabled = true
          // 附件
          this.uploadData.isView = true
          this.uploadData.ids = fileIds
          break;
      }
    },
    /** 提交按钮 */
    dataFormSubmit() {
      /* if (this.subLoading) {
        return false
      }
      this.subLoading = this.$loading({
        lock: true,
        text: 'Loading',
        spinner: 'el-icon-loading',
        target: document.getElementById('form'),
        background: 'rgba(255, 255, 255, 0.5)'
      }); */

      this.$nextTick(() => {
        this.$refs.uploadRef.submitUpload()
          .then(ids => {
            // 等所有附件上传完毕保存id之后再提交
            this.$emit('refreshFile', ids)
          }).catch(err => {

          })
      })
    },
    saveDelId(id) {
      // this.fileDelIds.push(id)
    },
    saveObj(ids) {


    },
    // 修改时回显数据
    getData(id) {

    },
  },
}
</script>

<style lang='scss'>
</style>
