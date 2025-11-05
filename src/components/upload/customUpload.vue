<template>
  <div class="custom-upload" v-loading="uploadLoading" element-loading-text="数据加载中，请稍后" element-loading-spinner="el-icon-loading" element-loading-background="rgba(0, 0, 0, 0.8)">
    <el-button v-if="downTemplate.show && !isView" size="small" @click="downT" :loading="downTemplateLoad">下载模板</el-button>

    <el-upload class="upload-demo" :limit="limit" ref="upload" action="/system/file/upload" :http-request="uploadFile" :accept="accept" :on-success="handlUploadSuccess" :multiple="true"
      :on-error="handlUploadError" :show-file-list="false" :auto-upload="false" :before-upload="beforeUpload" :on-exceed="handleExceed" :file-list="fileList" :on-change="onChange">
      <i slot="trigger" ref="uploadTrigger"></i>
      <div v-if="!isView && fileList.length < limit" class="custom-upload-item-contain" @click="$refs.uploadTrigger.click()">
        <div class="flex-center">
          <i style="font-size: 1.98vw; color: #1162e6" class="el-icon-upload"></i>
          <span style="color: #1162e6; font-size: 1.25vw">上传附件</span>
        </div>
        <div style="font-size: 0.833vw; font-weight: 400; color: #999999">
          <span>{{tips}}</span>
        </div>
      </div>

      <div v-for="(item, index) in fileList" :key="index" class="custom-upload-item flex-box">
        <div v-if="item.id && (item.type === 'jpg' ||item.type === 'jpeg' ||item.type === 'png' ||item.type === 'gif' ||item.type === 'pdf')" class="photo-view">
          <el-image :src="`${processURL1}/system/file/view/${item.bucketName}/${item.fileName}`" :preview-src-list="[`${processURL1}/system/file/view/${item.bucketName}/${item.fileName}`]" class="imag-show"/>
          <span>{{ item.name }}</span>
        </div>
        <div v-else class="left-content" :class="customClass(item)">
          <span>{{ item.name }}</span>
          <!--  <div class="size">
            <span>{{ item.fileSize }}MB</span>
          </div> -->
        </div>
        <div class="operation-right flex-items-center">
           <!-- <div class="btn flex-items-center" v-if="item.id && (item.type === 'jpg' ||item.type === 'jpeg' ||item.type === 'png'
           ||item.type === 'gif' ||item.type === 'pdf') " @click="views1(item)" style="color: #1162e6">
            <i class="el-icon-view"></i>
            <span>预览</span>
          </div> -->
          <div class="btn flex-items-center" @click="download(item)" v-if="item.id" style="color: #409EFF">
            <i class="el-icon-download"></i>
            <span>下载</span>
          </div>
          <div class="btn flex-items-center" v-if="!isView" @click="del(item, index)" style="color: #f42121">
            <i class="el-icon-delete"></i>
            <span>删除</span>
          </div>
        </div>
      </div>
    </el-upload>

    <!-- <div v-if="isView && fileList.length === 0">
      <img style='width:180px;height:120px;' src="@/assets/images/upload/nofile.jpg" alt="">
    </div> -->
    <div v-if="isView && fileList.length === 0"><span style="color:red">暂无附件</span></div>
    <el-dialog title="查看" append-to-body :visible.sync="show" fullscreen>
      <iframe :src="url" frameborder="0" id="customUploadIframe" style="width: 100%"></iframe>
      <span slot="footer" class="dialog-footer">
        <el-button @click="show = false">关 闭</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
import fileVar from "@/assets/styles/file-variables.scss";
import { doExport } from "@/utils/index";
import { handleDownUrl } from "@/utils/ruoyi";
import { getFilesUrl } from "@/api/system/file.js";
import { getToken } from "@/utils/auth";
import axios from "axios";
export default {
  props: {
    accept: {
      // 上传的类型
      type: String,
      default:
        ".xlsx,.xls,.doc,.docx,.jpg,.jpeg,.png,.gif,.ppt,.pptx,.pdf,.zip,.rar,.mp4,.mp3,.txt",
    },
    tips: {
      type: String,
      default: "（支持的文件类型为：PDF、Word、Excel、TXT、图片、视频、压缩包等）",
    },
    limit: {
      type: Number,
      default: 20,
    },
    ids: {
      type: String,
      default: "",
    },
    isView: {
      type: Boolean,
      default: false,
    },
    // 大小限制(MB)
    fileSize: {
      type: Number,
      default: 30,
    },
    downTemplate: {
      type: Object,
      default: function () {
        return {
          show: false,
        };
      },
    },
    // 是否加密
    isEncUpload: {
      type: Boolean,
      default: false,
    },
    // 是否显示文件大小
    hasSize: {
      type: Boolean,
      default: false,
    },
    bussType: {
      type: String,
      default: "",
    },
    bussName: {
      type: String,
      default: "",
    },
    bussId: {
      type: String,
      default: "",
    },
  },
  created() { },
  mounted() { },
  data() {
    return {
      processURL1: process.env.VUE_APP_BASE_FIlE_URL1,
      btnloading: false,
      uploadLoading: false,
      fileData: new FormData(), // 文件上传数据（多文件合一）
      fileList: [],
      felist: {},
      show: false,
      url: "",
      downTemplateLoad: false,
    };
  },
  watch: {
    ids: {
      immediate: true,
      handler: function (val) {
        this.fileList = [];
        if (val) {
          //有val为编辑，没有val为新增
          getFilesUrl(val).then((res) => {
            for (var i = 0; i < res.data.length; i++) {
              this.fileList.push({
                id: res.data[i].id,
                type: res.data[i].type,
                name: res.data[i].original,
                bucketName: res.data[i].bucketName,
                fileName: res.data[i].fileName,
                size: (res.data[i].fileSize / 1024 / 1024).toFixed(1),
                url:
                  process.env.VUE_APP_BASE_API +
                  "/system/file/" +
                  res.data[i].bucketName +
                  "/" +
                  res.data[i].fileName,
              });
            }
          });
        } else {
        }
      },
    },
  },
  methods: {
    views(item) {
      let url = `${process.env.VUE_APP_BASE_KKFIlE_URL}/onlinePreview?url=${process.env.VUE_APP_BASE_FIlE_URL}/system/file/view/${item.bucketName}/${item.fileName}`;
      this.show = true;
      this.url = url;

      this.$nextTick(() => {
        let winHeight = window.innerHeight;
        let iframeHeight = winHeight - 54 - 62 - 60 - 8;
        $("#customUploadIframe").height(iframeHeight + "px");
      });
    },
    views1(item) {
      /*  let url = `${process.env.VUE_APP_BASE_KKFIlE_URL}/onlinePreview?url=${process.env.VUE_APP_BASE_FIlE_URL2}/system/file/view/${item.bucketName}/${item.fileName}`;
       if (item.fileName) {
         let iconType = item.fileName.toLowerCase();
         if (iconType.indexOf("jpg") > 0 || iconType.indexOf("png") > 0 || iconType.indexOf("gif") > 0) {
           url = `${process.env.VUE_APP_BASE_KKFIlE_URL}/onlinePreview?url=${process.env.VUE_APP_BASE_FIlE_URL1}/system/file/view/${item.bucketName}/${item.fileName}`;
         }
       } */
      let url = `${process.env.VUE_APP_BASE_FIlE_URL1}/system/file/view/${item.bucketName}/${item.fileName}`;
      window.open(url);
    },
    customClass(item) {
      let index = item.name.lastIndexOf(".");
      let str = item.name.substring(index + 1);
      return "custom-upload-icon-" + str;
    },
    uploadFile(file) {
      console.log(file, 'tempFiles')
      this.fileData.append("files", file.file);
    },

    // 上传调这个
    submitUpload() {
      let _this = this;
      return new Promise(function (resolve, reject) {
        _this.$refs.upload.submit();

        // 提交调用uploadFile函数
        if (_this.fileData.get("files")) {
          _this.btnloading = true;
          let uploadUrl = process.env.VUE_APP_BASE_API + "/system/file/upload";
          //手动发送请求、
          axios({
            url: uploadUrl,
            method: "post",
            headers: {
              Authorization: "Bearer " + getToken(),
            },
            data: _this.fileData,
          })
            .then((res) => {
              if (res.data.code === 200) {
                let idsOldArr = [];
                let idsNewArr = [];
                let ids = "";
                let curIdsArr = res.data.data.map((item) => item.id);
                // 如果有之前上传的一定要保存下来
                if (_this.fileList.length > 0) {
                  idsOldArr = _this.fileList.filter((item) => item.id);
                  idsOldArr = idsOldArr.map((item) => item.id);
                }
                if (idsOldArr.length > 0) {
                  // 把之前上传的id跟本次上传成功后得到的id合并一起返回
                  idsNewArr = curIdsArr.concat(idsOldArr);
                } else {
                  idsNewArr = curIdsArr;
                }
                ids = idsNewArr.join();
                resolve(ids);
                _this.$emit("uploadSuccess", res.data.data);
              } else {
                _this.msgError("上传失败！");
                _this.$emit("uploadError", res?.msg);
                reject(res?.msg);
              }
            })
            .catch((err) => {
              _this.msgError("上传失败！");
              _this.$emit("uploadError", err);
              reject(err);
            })
            .finally(() => {
              // 不管有没有上传成功都要清空否则会造成连点重复上传的bug
              _this.fileData = {};
              _this.fileData = new FormData();
              _this.btnloading = false;
            });
        } else {
          // 确保已上传的不会被清空
          let ids = "";
          if (_this.fileList.length > 0) {
            ids = _this.fileList.map((item, index) => item.id).join();
          }
          resolve(ids);
        }
      });
    },
    // 超出限制调用
    handleExceed(files, fileList) {
      this.msgWarning(`只能上传 ${this.limit} 个文件`);
    },
    onChange(file, fileList) {
      let existFile = fileList
        .slice(0, fileList.length - 1)
        .find((f) => f.name === file.name);
      if (existFile) {
        this.msgWarning("当前文件已经存在!");
        fileList.pop();
      }
      let fileValidateSize = this.fileSize * 1024 * 1024;
      if (file.size > fileValidateSize) {
        this.msgWarning(
          `当前上传限制${this.fileSize}MB,文件:${file.name}大小为${(
            file.size /
            1024 /
            1024
          ).toFixed(2)}MB, 请检查!`
        );
        fileList.pop();
      }
      this.fileList = fileList;
      this.$emit("onChange", this.fileList);
    },
    download(item) {
      this.uploadLoading = true
      let url = `/system/file/${item.bucketName}/${item.fileName}`;
      let name = item.name;
      handleDownUrl(url, name, () => {
        this.uploadLoading = false
      });
    },
    del(item, index) {
      // 如果是待上传的文件直接删除
      if (item.status === "success") {
        // 如果是已经上传的文件需要同时保存id再表单保存前调用接口删除
        this.$emit("saveDelId", item.id);
      }
      this.fileList.splice(index, 1);
    },
    beforeUpload(file) { },
    handlUploadSuccess(response, file, fileList) {
      this.$emit("uploadSuccess", { response, file, fileList });
    },
    handlUploadError(err, file, fileList) {
      this.$emit("uploadError", { err, file, fileList });
    },
    downT() {
      this.downTemplateLoad = true;
      doExport(
        this.downTemplate.url,
        this.downTemplate.params,
        this.downTemplate.filename,
        () => {
          this.downTemplateLoad = false;
        },
        () => {
          this.downTemplateLoad = false;
        }
      );
    },
    /**
     * 字符串长度 * 字体大小 > 200 ? 使用tool : 使用默认的文字
     * @param {number} len 长度
     * @returns {number}
     */
    isLonglength(len) {
      return len * fileVar.fineNameFont > 200 ? true : false;
    },
  },
};
</script>

<style lang='scss'>
@import '~@/assets/styles/file-variables.scss';
.custom-upload {
  .custom-upload-item-contain {
    padding: 1.40625vw 2.65625vw;
    border: 1px dashed #1162e6;
    border-radius: 4px;
    margin: 5px;
    display: block;
    text-align: center;
    position: relative;
    background-repeat: no-repeat;
    background-size: 72px 72px;
    background-position: center 12px;

    cursor: pointer;
    &:hover {
      border-color: #409eff;
    }
  }

  .custom-upload-item {
    margin: 15px 0 5px 0;
    .left-content {
      width: auto !important;
      padding-left: 54px !important;
      height: 42px !important;
      line-height: 42px;
      background-image: url(~@/assets/images/upload/upload-icon-default.png);
      background-size: 35px 42px;
      background-repeat: no-repeat;
      background-position: 0 center;
      padding-right: 0 !important;
      padding-top: 0 !important;
      padding-bottom: 0 !important;
      overflow: hidden !important;
      .size {
        font-size: 14px;
        color: #666;
      }
    }

    .photo-view {
      display: flex;
      align-items: center;
      .imag-show {
        width: 42px;
        height: 42px;
        margin-right: 8px;
      }
    }

    
    .custom-upload-icon-jpg,
    .custom-upload-icon-jpeg,
    .custom-upload-icon-png {
      background-image: url(~@/assets/images/upload/upload-icon-img.png);
    }
    .custom-upload-icon-doc,
    .custom-upload-icon-docx {
      background-image: url(~@/assets/images/upload/upload-icon-word.png);
    }
    .custom-upload-icon-pdf {
      background-image: url(~@/assets/images/upload/upload-icon-pdf.png);
    }
    .custom-upload-icon-xls,
    .custom-upload-icon-xlsx {
      background-image: url(~@/assets/images/upload/upload-icon-Excel.png);
    }
    .custom-upload-icon-ppt,
    .custom-upload-icon-pptx {
      background-image: url(~@/assets/images/upload/upload-icon-ppt.png);
    }
    .custom-upload-icon-zip,
    .custom-upload-icon-rar {
      background-image: url(~@/assets/images/upload/upload-icon-zip.png);
    }
    .custom-upload-icon-txt {
      background-image: url(~@/assets/images/upload/upload-icon-txt.png);
    }
    .custom-upload-icon-mp3 {
      background-image: url(~@/assets/images/upload/upload-icon-mp3.png);
    }
    .custom-upload-icon-mp4 {
      background-image: url(~@/assets/images/upload/upload-icon-mp4.png);
    }
    .operation-right {
      .btn {
        cursor: pointer;
        font-size: 16px;
        font-weight: 500;
        margin-left: 29px;
        white-space: nowrap;
        i {
          font-size: 16px;
        }
        span {
          padding-inline-start: 5px;
        }
      }
    }
  }
}
</style>
