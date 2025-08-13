<template>
  <div>
    <div style="display:flex;padding-bottom:20px;">
      <el-upload class="upload-demo" ref="aloneUploadRef" :action="action" :headers="headers" :name="'files'" :on-success="handleScueess" :accept="accept" :limit="2" :show-file-list="false"
        :file-list="fileList3" :on-change="handleChange">
        <el-button style="margin-right:20px;" size="small" type="primary" plain v-if="!isView" :loading="uploadLoading">点击上传</el-button>
      </el-upload>
      <el-button v-if="downTemplate.show && !isView" plain size="small" @click="downT" :loading="downTemplateLoad">下载模板</el-button>
    </div>
    <!-- 此页面用来上传单个文件并且上传完后及时在下方显示 -->

    <iframe v-if="iframeShow" :src="url" frameborder="0" :id="iframeId" style="width:100%; box-shadow: 0px 0px 10px rgb(0 0 0 / 18%);" :style="{height}"></iframe>
    <!-- <div v-if="iframeShow" :style="{height,overflow:'auto',border:'1px solid #ccc'}">
      <p class="arrow" v-if="isPaging">
        <span @click="changePdfPage(0)" class="turn" :class="{grey: currentPage==1}">上一页</span>
        {{currentPage}} / {{pageCount}}
        <span @click="changePdfPage(1)" class="turn" :class="{grey: currentPage==pageCount}">下一页</span>
      </p>
      当前展示的PDF页码
      @num-pages="pageCount=$event"
      PDF文件总页码
      @num-pages="pageCount=$event"
      一开始加载的页面
      @page-loaded="currentPage=$event"
      加载事件
       @loaded="loadPdfHandler"
       -

      <pdf v-loading="pdfloading" v-if="isPaging" :src="url" :id="iframeId" style="width:100%;" :page="currentPage" @num-pages="pageCount=$event" @page-loaded="currentPage=$event"
        @loaded="loadPdfHandler"></pdf>
      <div v-else>
        <pdf v-for="i in pageCount" :key="i" :src="url" :page="i" />
      </div> 

    </div>-->
    <div v-if="!iframeShow && explainTextShow" title="点击下载" class="clickDown" @click="downFile">{{original}}</div>
  </div>
</template>

<script>
import pdf from 'vue-pdf'
import { doExport } from '@/utils/index'
import { getToken } from "@/utils/auth";
import { getFilesUrl } from '@/api/system/file.js'
import { handleDownUrl } from '@/utils/ruoyi'
export default {
  components: { pdf },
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
    iframeShow: {
      type: Boolean,
      default: true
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
    // 某些情况下不显示iframe 但要显示我上传了东西 那么就开启这个参数（iframeShow跟explainTextShow只能显示一个或者都不显示）
    explainTextShow: {
      type: Boolean,
      default: false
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
    // 大小限制(MB)
    fileSize: {
      type: Number,
      default: 30,
    },
    /**
     * 是否需要word转pdf上传 一般用不到，只有开标室结果确认的时候用到了
     */
    wordTransformPdf: {
      type: Boolean,
      default: false
    },
    /**
     * 是否需要开启pdf分页
     *
     */
    isPaging: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      downId: '',
      lookFileId: '',
      uploadLoading: false,
      downTemplateLoad: false,
      pdfloading: false,
      url: '',
      original: '',
      action: '',
      lookFileName: '',
      lookBucketName: '',
      loading: {},
      currentPage: 1, // pdf当前页
      pageCount: 0, // pdf 总数

      headers: {
        'Authorization': "Bearer " + getToken()
      },
      fileList3: [
      ]
    }
  },
  created() {
    this.action = process.env.VUE_APP_BASE_API + '/system/file/uploadPdf'
    this.headers = {
      'Authorization': "Bearer " + getToken()
    }
  },
  mounted() {

  },
  methods: {
    // 计算pdf页面总数方便之后显示全部
    getConutPages() {
      let loadingTask = pdf.createLoadingTask(this.url)
      loadingTask.promise.then(pdf => {
        this.pageCount = pdf.numPages
        this.pdfloading = true
        setTimeout(() => {
          this.pdfloading = false
        }, 3000);
      }).catch(err => {
        console.error('pdf 加载失败', err);
      })
    },
    // 改变PDF页码,val传过来区分上一页下一页的值,0上一页,1下一页
    changePdfPage(val) {
      // console.log(val)
      if (val === 0 && this.currentPage > 1) {
        this.currentPage--
        // console.log(this.currentPage)
      }
      if (val === 1 && this.currentPage < this.pageCount) {
        this.currentPage++
        // console.log(this.currentPage)
      }
    },

    // pdf加载时
    loadPdfHandler(e) {
      this.currentPage = 1 // 加载的时候先加载第一页
    },
    views(item) {
      let url = `${process.env.VUE_APP_BASE_KKFIlE_URL}/onlinePreview?url=${process.env.VUE_APP_BASE_FIlE_URL}/system/file/view/${item.bucketName}/${item.fileName}`
      // let url = `${process.env.VUE_APP_BASE_FIlE_URLS}/system/file/view/${item.bucketName}/${item.fileName}`
      this.url = url
      // 加载全部pdf就调用这个方法
      if (!this.isPaging) {
        this.getConutPages()
      }

      // let id = this.iframeId
      // if (this.iframeShow) {
      // this.loading = this.$loading({
      //   text: '加载中。。。',
      //   spinner: 'el-icon-loading',
      //   target: document.getElementById(id)
      // });
      // } else {
      //   this.uploadLoading = true
      // }

      // this.iframeLoad()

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

    handleScueess(response, file, fileList) {
      if (response.code == 200) {
        if (this.iframeShow) {
          this.views(response.data[0])
        } else {
          this.original = file.name
          this.lookFileName = response.data[0].fileName
          this.lookBucketName = response.data[0].bucketName
          this.uploadLoading = false
          this.lookFileId = response.data[0].id
        }
        this.$emit('uploadSuccess', response.data[0])
      }

    },
    handleChange(file, fileList) {
      if (fileList.length > 1) {
        this.url = ""
        fileList.splice(0, 1)
        this.fileList3 = [fileList[fileList.length - 1]]
      }
      let fileValidateSize = this.fileSize * 1024 * 1024
      if (file.size > fileValidateSize) {
        this.msgWarning(`当前上传限制${this.fileSize}MB,文件${file.name}大小为${(file.size / 1024 / 1024).toFixed(2)}MB, 请检查!`)
        fileList.pop();
      }
    },
    /**
     * 某些时候可能要用来清除已经上传的文件
     */
    clearUploadUrl() {
      this.url = ''
      this.original = ''
    },
    /**
     * 下载 已上传的文件
    */
    downFile() {
      getFilesUrl(this.lookFileId).then(res => {
        if (res.code == 200) {
          const item = res.data[0]
          let url = `/system/file/${item.bucketName}/${item.fileName}`
          handleDownUrl(url, this.original)
        }
      })
    },
    /**
     * 下载模板按钮
     */
    downT() {
      this.downTemplateLoad = true
      doExport(this.downTemplate.url, this.downTemplate.params, this.downTemplate.filename, () => {
        this.downTemplateLoad = false
      }, () => {
        this.downTemplateLoad = false
      })
    }
  },
  watch: {
    fileId: {
      immediate: true,
      handler: function (val) {
        if (val) {  //有val代表回显
          getFilesUrl(val).then(res => {
            if (res.code == 200) {
              if (this.iframeShow) {
                this.views(res.data[0])
              } else {
                this.original = res.data[0].original
                this.lookFileName = res.data[0].fileName
                this.lookBucketName = res.data[0].bucketName
                this.lookFileId = val
              }

            }
          })
        } else {

        }
      }
    }
  },
}
</script>

<style lang='scss' scoped>
.clickDown {
  cursor: pointer;
  translate: all 0.3s;
  &:hover {
    color: #333;
    translate: all 0.3s;
  }
}
</style>
