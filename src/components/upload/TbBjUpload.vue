<template>
  <div>
    <!-- 投标报价 -->
    <div style="position:relative;padding-bottom:10px;display:flex;align-items: flex-start;">
      <el-button v-if="downTemplate.show && !isView" size="small" type="primary" @click="downT" :loading="downTemplateLoad">下载模板</el-button>
      <el-upload class="upload-demo" ref="aloneUploadRef" style="margin-left:15px;" :action="action" :data="uploadData" :headers="headers" :on-success="handleScueess" :accept="accept" :limit="2"
        :file-list="fileList3" :on-change="handleChange">
        <el-button size="small" type="primary" v-if="!isView">报价单上传校验</el-button>
      </el-upload>
      <el-button size="small" style="margin-left:15px;" type="primary" :loading="btnloading" @click="urlTransfromFile" :disabled="!fileTb">报价单签章</el-button>
      <el-button v-if="isjm" size="small" @click="jm" type="primary" style="margin-left:15px;">报价单加密</el-button>
    </div>
    <!-- 此页面用来上传单个文件并且上传完后及时在下方显示 -->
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
  </div>

</template>

<script>
import { doExport } from '@/utils/index'
import { getToken } from "@/utils/auth";
import { getFilesUrl } from '@/api/system/file.js'
import Sign from '@/components/sign/index'
export default {
  components: {
    Sign
  },
  props: {
    accept: {
      type: String,
      default: '.xlsx,xls,.doc,.docx,.jpg,.jpeg,.png,.gif,.pptx,ppt'
    },
    // iframe 的id名字
    iframeId: {
      type: String,
      default: 'iframeId'
    },
    // iframe的高度
    height: {
      type: String,
      default: '500px'
    },
    // 是否是查看
    isView: {
      type: Boolean,
      default: false
    },
    fileId: {
      type: String,
      default: ''
    },
    isjm: {
      type: Boolean,
      default: true
    },
    //上传地址
    action: {
      type: String,
      default: ''
    },
    uploadData: {//上传传参
      type: Object,
      default: function () {
        return {}
      }
    },
    /* 如果有下载的需求可以设置此参数
        @{show} 是否开启下载功能 一般用来下载模板
        @{url}  下载模板的地址  '/purchase/bidinginfo/exportNotice',
        @{params} 下载模板的参数，如果没有传{}
        @{filename}  下载模板的名字+类型   例：'招标公告模板.docx'
    */
    downTemplate: {
      type: Object,
      default: function () {
        return {
          show: false
        }
      }
    },
    getBjReady: {}
  },
  data() {
    return {
      btnloading: false,
      signFile: {
        url: '',
        name: '',
        fileId: ''
      },
      downTemplateLoad: false,
      dialogSignVisible: false, //报价盖章显示与否
      fileTb: '', // 报价单转换的PDF
      url: '',
      loading: {},
      headers: {
        'Authorization': "Bearer " + getToken()
      },
      fileList3: [
      ],
      errList: [],
      bjreaby: false,// 是否允许上传报价
    }
  },
  created() {
    this.headers = {
      'Authorization': "Bearer " + getToken()
    }
  },
  mounted() {

  },
  methods: {
    views(item) {

      let url = `${process.env.VUE_APP_BASE_KKFIlE_URL}/onlinePreview?url=${process.env.VUE_APP_BASE_FIlE_URL}/system/file/view/${item.bucketName}/${item.fileName}`
      this.url = url
      let id = this.iframeId
      this.loading = this.$loading({
        text: '加载中。。。',
        spinner: 'el-icon-loading',
        target: document.getElementById(id)
      });
      this.iframeLoad()

    },
    // 报价单加密
    jm() {
      this.$emit('jm')
    },
    iframeLoad() {
      let id = this.iframeId
      var iframe = document.getElementById(id);
      if (iframe.attachEvent) {
        iframe.attachEvent("onload", () => {
          //iframe加载完成后你需要进行的操作
          this.loading.close()
        })
      } else {
        iframe.onload = () => {
          //iframe加载完成后你需要进行的操作
          this.loading.close()
        }
      }
    },
    // 上传调这个
    submitUpload() {
      let _this = this
      return new Promise(function (resolve, reject) {
        _this.$refs.aloneUploadRef.submit(); // 提交调用uploadFile函数
        if (_this.fileData.get('files')) {
          _this.btnloading = true;
          let uploadUrl = process.env.VUE_APP_BASE_API + '/system/file/upload';
          if (_this.isEncUpload) {
            uploadUrl = process.env.VUE_APP_BASE_API + '/system/file/uploadFileEnc';
          }

          //手动发送请求、
          axios({
            url: uploadUrl,
            method: 'post',
            headers: {
              'Authorization': "Bearer " + getToken()
            },
            data: _this.fileData
          }).then(res => {
            if (res.data.code === 200) {

              resolve(res.data.data)
              _this.$emit('uploadSuccess', res.data.data)

            }

          }).catch(err => {

            _this.msgError('上传失败！')

            reject(err)
          }).finally(() => {
            // 不管有没有上传成功都要清空否则会造成连点重复上传的bug
            _this.fileData = {}
            _this.fileData = new FormData()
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
    handleScueess(response, file, fileList) {
      console.log(1000, response);
      if (response.code == 200) {
        this.errList = []
        this.fileTb = response.data.pdfId
        this.$emit('uploadSuccess', response.data)
      } else {
        if (response.data) {
          this.$message.error('请完善表格，输入数据不能为空');
          this.errList = response.data
        } else {
          this.errList = []
          this.$message.error(response.msg);
        }
        this.fileList3 = []
      }
    },
    handleChange(file, fileList) {
      if (fileList.length > 1) {
        this.url = ""
        fileList.splice(0, 1)
        this.fileList3 = [fileList[fileList.length - 1]]
      }
    },
    downT() {
      this.downTemplateLoad = true
      doExport(this.downTemplate.url, this.downTemplate.params, this.downTemplate.filename, () => {
        this.downTemplateLoad = false
      }, () => {
        this.downTemplateLoad = false
      })
    },
    // 获得的id通过接口 拿到file相关信息然后拼接可预览的地址
    urlTransfromFile() {
      if (!this.bjreaby) {
        this.$message.error("请先完成投标文件的盖章和加密后再对报价进行盖章！")
        return false
      }
      getFilesUrl(this.fileTb)
        .then(res => {
          if (res.code == 200) {
            const item = res.data[0]
            // pdf预览地址
            let url = `${process.env.VUE_APP_BASE_FIlE_URL}/system/file/view/${item.bucketName}/${item.fileName}`
            console.log(url);
            this.openSign({ url, fileId: this.fileTb })
          }
        })
    },
    /**
     * 签到之前要先调用附件 盖章
     * 之后再调用签到方法
     */
    openSign({ url, fileId }) {

      this.signFile = {
        url,
        fileId
      }
      this.$emit('baojiOpenSign', this.signFile)
    },
    /**
     * 签到成功并且附件覆盖完以后
     *
     *
     */
    signSubmit(obj) {

      // this.startSignIn()
      this.$emit('gaizhangSuccess')
    }
  },
  watch: {
    fileId: {
      immediate: true,
      handler: function (val) {
        if (val) {  //有val代表回显
          getFilesUrl(val).then(res => {
            if (res.code == 200) {
              this.views(res.data[0])
            }
          })
        } else {

        }
      }
    },
    getBjReady(n, o) { //n为新值,o为旧值;
      console.log(arguments)
      this.bjreaby = n;
    }
  },
}
</script>

<style lang='scss'>
</style>
