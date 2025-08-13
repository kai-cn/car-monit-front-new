<template>
  <div class="Pop-ups-form">
    <el-form @submit.native.prevent ref="form" label-width="100px" id="form" class="Pop-ups-form-data" :label-position="labelPosition">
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
import { updateFile, updateCAFile } from '@/api/system/file'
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
        accept: '.zip,.rar',
        uploadBtnShow: false,
        isView: false,
        ids: '',
        limit: 1,
        fileSize: 100
      },
      flag: '',
    }
  },
  methods: {
    init(flag, id) {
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
          this.getData(id)
          break;
        case 'view':
          this.datFromDisabled = true
          // 附件
          this.uploadData.isView = true
          this.getData(id)
          break;
      }
    },
    uploadCa() {
      let _this = this
      this.subLoading = this.$loading({
        lock: true,
        text: 'Loading',
        spinner: 'el-icon-loading',
        target: document.getElementById('form'),
        background: 'rgba(255, 255, 255, 0.5)'
      });

      this.$refs.uploadRef.submitUpload()
        .then(ids => {
          _this.uploadData.ids = ids
        }).then(data => {
          updateFile({ id: _this.uploadData.ids, bussType: 'ca' }).then(data => {
            this.updateCa(data.data)
          })
        }).catch(err => {
          _this.subLoading.close()
        })
    },
    updateCa(id) {
      updateCAFile({ "id": id }).then(data => {
        this.msgSuccess("上传成功");
        this.$emit('resSuccess')
      })
    }
  }
}
</script>

<style lang='scss'>
</style>
