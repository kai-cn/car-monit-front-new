<template>
  <div>
    <el-dialog title="导入" custom-class="templateUploadDialog" :visible.sync="show" width="500" :before-close="handleClose" append-to-body :close-on-click-modal="false">
      <el-form @submit.native.prevent label-width="auto">
        <el-form-item label="第一步:">
          <el-button size="small" @click="downloadModule" :loading="download">下载模板</el-button>
        </el-form-item>
        <el-form-item label="第二步:">
          <el-upload class="utemplate-pload" ref="upload" :headers="header" :limit="limit" :action="action" :accept="accept" :on-preview="handlePreview" :multiple="multiple" :on-remove="handleRemove"
            :on-exceed="handleExceed" :data="uploadData" :on-error="handleError" :before-upload="beforUpload" :file-list="fileList" :auto-upload="false" :on-change="onChange">
            <el-button slot="trigger" type="primary">点击上传</el-button>
            <div slot="tip" class="el-upload__tip" v-if="tips !== ''">{{tips}}</div>
            <div slot="tip" class="el-upload__tip" v-else>只能选取{{accept}}类型的文件 限制个数{{limit}}</div>
          </el-upload>
        </el-form-item>
      </el-form>

      <table border="1" align="center" v-if="errList && errList.length && errList.length > 0" style="width:100%;">
        <tr align="center">
          <th>行数</th>
          <th>错误列</th>
          <th>错误提示</th>
        </tr>
        <tr v-for="(item,index) in errList" :key="index" align="center">
          <td>{{item.rowNo}}</td>
          <td>{{item.colName}}</td>
          <td>{{item.message}}</td>
        </tr>
      </table>
      <span slot="footer" class="dialog-footer">
        <el-button @click="handleClose">取 消</el-button>
        <el-button type="primary" @click="submitUpload">确 定</el-button>
      </span>

    </el-dialog>
  </div>
</template>

<script>
import { doExport } from '@/utils'
import { getToken } from "@/utils/auth";
export default {
  props: {
    show: {
      type: Boolean,
      default: false
    },
    accept: { // 上传的类型
      type: String,
      default: 'xlsx,xls'
    },
    multiple: { //是否支持多选文件
      type: Boolean,
      default: false
    },
    limit: {
      type: Number,
      default: 1
    },
    tips: {
      type: String,
      default: ''
    },
    action: {
      type: String,
      default: ''
    },
    downloadUrl: {
      type: String,
      default: '/'
    },
    params: {
      type: Object,
      default: function () {
        return {}
      }
    },
    downloadName: {
      type: String,
      default: 'xxx.xlsx'
    },
    uploadData: {//上传传参
      type: Object,
      default: function () {
        return {}
      }
    }
  },

  created() {

  },
  mounted() {

  },
  data() {
    return {
      loading: '',
      download: false,
      btnloading: false,
      fileList: [],
      changeList: [],
      errList: [],
      header: {
        'Authorization': 'Bearer ' + getToken()
      }
    }
  },
  methods: {
    // 下载模板
    downloadModule() {
      this.download = true
      let surl = this.downloadUrl;
      let fileName = this.downloadName;
      let params = this.params
      doExport(surl, params, fileName, () => {
        this.download = false
      }, () => {
        this.download = false
      })
    },
    // 上传调这个
    submitUpload() {
      if (this.changeList.length) {
        if (this.changeList.length > 0) {
          if (this.changeList.some(item => item.status === 'ready')) {
            let dialogElm = document.getElementsByClassName('el-dialog__body')[0]
            this.loading = this.$loading({
              text: '数据导入中,请稍候。。。',
              spinner: 'el-icon-loading',
              target: dialogElm
            });
            this.btnloading = true
            this.$refs.upload.submit();
          }
        } else {
          this.msgWarning({ message: '请先上传文件' })
        }
      } else {
        this.msgWarning({ message: '请先上传文件' })
      }

    },
    beforUpload(file) {
      console.log(file)
      const isxlsx = file.type === 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
      if (!isxlsx) {

        this.msgWarning('上传的格式只能是xlsx')
        this.loading.close()
        this.btnloading = false
        return false
      }
      this.list = []
      return true

    },
    // 超出限制调用
    handleExceed(files, fileList) {
      console.log(files, fileList)
      this.msgWarning('超出了导入限制')
    },
    onChange(file, fileList) {
      this.changeList = fileList
      console.log('change', file, fileList)
      if (file.response) {
        this.btnloading = false
        this.loading.close()
        if (file.response.code === 200) {
          this.msgSuccess({ message: file.response.msg })
          this.$emit('uploadSuccess', file.response)
        } else {

          if (file.response.data) {
            this.errList = file.response.data
            this.msgError({ message: '导入失败' })
          } else {
            this.errList = []
            this.msgError({ message: file.response.msg })
          }
          let arr = []
          this.fileList.forEach((item, index) => {
            if (item.uid !== fileList[0].uid) {
              arr.push(item)
            }
          })
          this.fileList = arr
        }
      }
    },
    // 点击删除会调用这个
    handleRemove(file, fileList) {
      console.log('删除', file, fileList);
      this.errList = []
    },
    handlePreview(file) {
      console.log('查看', file);
    },
    handleError(err, file, fileList) {
      console.log(err)
      this.btnloading = false
      this.loading.close()
      this.msgError({ message: '导入失败,服务器内部错误' + err })
    },
    handleClose() {
      if (this.btnloading) {
        return
      }
      this.$emit('closeDialog')
    }
  },
}
</script>

<style lang='scss'>
</style>
