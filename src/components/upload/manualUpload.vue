<template>
  <div>
    <!-- 目前给流程使用 -->
    <el-upload class="upload-demo" :limit="limit" ref="upload" action="/system/file/upload" :http-request="uploadFile" :accept="accept" :on-preview="handlePreview" :on-success="handlUploadSuccess"
      :multiple="true" :on-error="handlUploadError" :on-remove="handleRemove" :auto-upload="false" :on-exceed="handleExceed" :file-list="fileList" :on-change="onChange">

      <el-button slot="trigger" size="small" :disabled="btnloading" type="primary">选取文件</el-button>
      <el-button v-if="uploadBtnShow" size="small" style="margin-left:50px;" type="success" :loading="btnloading" @click="submitUpload">上传到服务器
      </el-button>

      <div slot="tip" class="el-upload__tip" v-if="tips !== ''">{{tips}}</div>
      <div slot="tip" class="el-upload__tip" v-else>请选取{{accept}}类型的文件</div>
    </el-upload>
  </div>
</template>

<script>
import { getFilesUrl } from '@/api/system/file.js'
import { getToken } from "@/utils/auth";
import store from '@/store'
export default {
  props: {
    accept: { // 上传的类型
      type: String,
      default: 'xlsx,xls,.doc,.docx,.jpg,.jpeg,.png,.gif,.pptx,ppt'
    },
    uploadBtnShow: {
      type: Boolean,
      default: true
    },
    tips: {
      type: String,
      default: ''
    },
    limit: {
      type: Number,
      default: 5
    },
    // 大小限制(MB)
    fileSize: {
      type: Number,
      default: 30,
    },
    ids: {
      type: String,
      default: ''
    }
  },
  created() {

  },
  mounted() {

  },
  data() {
    return {
      btnloading: false,
      fileData: new FormData(),  // 文件上传数据（多文件合一）
      fileList: [],
      felist: {}
    }
  },
  watch: {
    ids: {
      immediate: true,
      handler: function (val) {
        this.fileList = [];
        if (val) {  //有val为编辑，没有val为新增

          getFilesUrl(val).then(res => {
            for (var i = 0; i < res.data.length; i++) {
              this.fileList.push({
                id: res.data[i].id,
                name: res.data[i].original,
                url: process.env.VUE_APP_BASE_API + '/system/file/' + res.data[i].bucketName + '/' + res.data[i].fileName
              })
            }
          })
        } else {

        }
      }
    }
  },
  methods: {

    uploadFile(file) {
      this.fileData.append('files', file.file);
    },

    // 上传调这个
    submitUpload() {
      let _this = this
      return new Promise(function (resolve, reject) {
        _this.$refs.upload.submit()
        if (_this.fileData.get('files')) {
          _this.btnloading = true
          //手动发送请求
          axios({
            url: process.env.VUE_APP_BASE_API + '/system/file/upload',
            method: 'post',
            headers: {
              'Authorization': "Bearer " + getToken()
            },
            data: _this.fileData
          }).then(res => {
            if (res.data.code === 200) {

              _this.msgSuccess('上传成功！')
              let idsOldArr = []
              let idsNewArr = []
              let ids = ''
              let curIdsArr = res.data.data.map(item => item.id)
              // 如果有之前上传的一定要保存下来
              if (_this.fileList.length > 0) {
                idsOldArr = _this.fileList.filter(item => item.id)
                idsOldArr = idsOldArr.map(item => item.id)
              }
              if (idsOldArr.length > 0) {
                // 把之前上传的id跟本次上传成功后得到的id合并一起返回
                idsNewArr = curIdsArr.concat(idsOldArr)
              } else {
                idsNewArr = curIdsArr
              }
              ids = idsNewArr.join()

              resolve(ids)
              if (_this.uploadBtnShow) {
                _this.$emit('uploadSuccess', res.data.data)
              }
            }

          }).catch(err => {

            _this.msgError('上传失败！')

            reject(err)
          }).finally(() => {
            _this.btnloading = false
          })
        } else {
          // 确保已上传的不会被清空
          let ids = ''
          if (_this.fileList.length > 0) {
            ids = _this.fileList.map((item, index) => item.id).join()
          }
          resolve(ids)
        }
      })

    },
    // 超出限制调用
    handleExceed(files, fileList) {
      this.msgWarning(`当前限制选择 ${this.limit} 个文件，本次选择了 ${files.length} 个文件，共选择了 ${files.length + fileList.length} 个文件`);
    },
    onChange(file, fileList) {
      let existFile = fileList.slice(0, fileList.length - 1).find(f => f.name === file.name);
      if (existFile) {
        this.msgWarning('当前文件已经存在!');
        fileList.pop();
      }
      let fileValidateSize = this.fileSize * 1024 * 1024
      if (file.size > fileValidateSize) {
        this.msgWarning(`当前上传限制${this.fileSize}MB,文件:${file.name}大小为${(file.size / 1024 / 1024).toFixed(2)}MB, \n请检查!`)
        fileList.pop();
      }
      this.fileList = fileList;
      this.$emit('onChange', this.fileList)
    },
    // 点击删除会调用这个
    handleRemove(file, fileList) {
      this.fileList = fileList;
    },
    handlePreview(file) {
      console.log('查看', file);
    },
    handlUploadSuccess(response, file, fileList) {
      this.$emit('uploadSuccess', { response, file, fileList })
    },
    handlUploadError(err, file, fileList) {
      this.$emit('uploadError', { err, file, fileList })
    }
  },
}
</script>

<style lang='scss'>
</style>
