<template>
  <div class="Pop-ups-form">
    <el-form @submit.native.prevent ref="form" :model="form" :rules="rules" label-width="auto" id="form">
      <div class="Pop-ups-form-data">
        <RowLayout>
          <ColLayout :span="24">
            <el-form-item label="标题" prop="title">
              <span v-if="flag=='view'">{{ form.title }}</span>
              <el-input v-else :disabled="datFromDisabled" v-model="form.title" type="input" placeholder="请输入标题"/>
            </el-form-item>
          </ColLayout>
        </RowLayout>
        <RowLayout>
          <ColLayout :span="24">
            <el-form-item label="附件">
              <CustomUpload ref="uploadRef" v-bind="uploadData"/>
            </el-form-item>
          </ColLayout>
        </RowLayout>
      </div>
    </el-form>
  </div>
</template>

<script>
import { getManual, addManual, updateManual } from '@/api/system/manual'
import CustomUpload from '@/components/upload/customUpload.vue'

import RowLayout from '@/layout/components/Cell/Row.vue'
import ColLayout from '@/layout/components/Cell/Col.vue'

export default {
  components: {
    CustomUpload, RowLayout, ColLayout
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
        title: null,
        fileId: null
      },
      flag: 'add',
      uploadData: {
        accept: '.xlsx,.xls,.pdf,.doc,.docx,.png,.jpg,.jpeg,.zip,.jar,.rar',
        uploadBtnShow: true,
        isView: false,
        limit: 1,
        ids: ''
      },
      // 表单校验
      rules: {
        title: [{ required: true, message: '标题不能为空', trigger: 'blur' }],
        fileId: [
          { required: true, message: '附件不能为空', trigger: 'blur' }
        ]
      }
    }
  },
  methods: {
    init(flag, id) {
      this.flag = flag
      switch (flag) {
        case 'add':
          this.datFromDisabled = false
          this.uploadData.ids = ''
          break
        case 'edit':
          this.datFromDisabled = false
          this.getData(id)
          break
        case 'view':
          this.datFromDisabled = true
          this.uploadData.isView = true
          this.getData(id)
          break
      }
    },
    /** 提交按钮 */
    submitForm() {
      let formVa = this.$refs['form']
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
          })
          this.$nextTick(() => {
            this.$refs.uploadRef.submitUpload()
              .then(ids => {
                // 等所有附件上传完毕保存id之后再提交
                this.saveObj(ids)
              }).catch(err => {

            })
          })
        }
      })
    },
    // 修改时回显数据
    getData(id) {
      getManual(id).then((response) => {
        this.form = response.data
        this.uploadData.ids = this.form.fileId || ''
      })
    },
    saveObj(ids) {
      this.form.fileId = ids || ''
      this.form['saveType'] = this.saveType
      if (!this.form.fileId) {
        this.msgWarning('附件不能为空！')
        this.subLoading.close()
        return
      } else {
        if (this.form.id != null) {
          updateManual(this.form).then(response => {
            this.msgSuccess('修改成功')
            this.$emit('resSuccess')
          }).finally(() => {
            this.subLoading.close()
          })
        } else {
          addManual(this.form).then(response => {
            this.msgSuccess('新增成功')
            this.$emit('resSuccess')
          }).finally(() => {
            this.subLoading.close()
          })
        }
      }
    }
  }
}
</script>

<style lang="scss">
</style>
