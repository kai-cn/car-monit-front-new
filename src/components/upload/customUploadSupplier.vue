<template>
  <div class="custom-upload">
    <el-button v-if="downTemplate.show && !isView" size="small" @click="downT" :loading="downTemplateLoad">下载模板</el-button>
    <!-- 项目管理使用-简易显示排列 使用了自定义样式 -->
    <el-upload class="upload-demo" :limit="limit" ref="upload" action="/system/file/uploadSupplier" :http-request="uploadFile" :accept="accept" :on-success="handlUploadSuccess" :multiple="true"
      :on-error="handlUploadError" :show-file-list="false" :data="{fileList:fileList}" :auto-upload="false" :on-exceed="handleExceed" :file-list="fileList" :on-change="onChange">
      <i slot="trigger" ref="uploadTrigger"></i>
      <el-form @submit.native.prevent :inline="true">
        <el-form-item v-for="(item,index) in fileList" :key="index">
          <div class="custom-upload-item-box" :class="customClass(item)">

            <el-tooltip v-if="isLonglength(item.name.length)" class="item" effect="dark" :content="item.name" placement="top">
              <p class="file-name">
                {{item.name}}
              </p>
            </el-tooltip>
            <p class="file-name" :title="item.name" v-else>{{item.name}}</p>
            <div class="operates-box">
              <div class="btn" v-if="item.id" @click="views1(item)">
                <i class="el-icon-document"></i>
                <span>查看</span>
              </div>
              <div class="btn" @click="download(item)" v-if="item.id">
                <i class="el-icon-download"></i>
                <span>下载</span>
              </div>
              <div class="btn" v-if="!isView" @click="del(item,index)">
                <i class="el-icon-delete"></i>
                <span>删除</span>
              </div>
            </div>
          </div>
          <div class="operates-input" v-if="bussType=='fileDlz' ">

            <el-date-picker :disabled="isView || dateisdisabled" v-model="item.bussName" type="date" value-format="yyyy-MM-dd" placeholder="请输入代理证有效期"></el-date-picker>
          </div>
        </el-form-item>
        <el-form-item :span="4" v-if="!isView && fileList.length < limit && addShow">
          <div class="custom-upload-item-box last-item" @click="$refs.uploadTrigger.click()">

            <div class="yuan">
              <i class="el-icon-plus" :loading="btnloading">

              </i>
            </div>
          </div>
        </el-form-item>
      </el-form>

    </el-upload>
    <el-dialog title="查看" append-to-body :visible.sync="show" fullscreen>
      <iframe :src="url" frameborder="0" id="customUploadIframe" style="width:100%;"></iframe>
      <span slot="footer" class="dialog-footer">
        <el-button @click="show = false">关 闭</el-button>

      </span>
    </el-dialog>
  </div>
</template>

<script>
import fileVar from '@/assets/styles/file-variables.scss'
import { doExport } from '@/utils/index'
import { handleDownUrl } from '@/utils/ruoyi'
import { getFilesUrl } from '@/api/system/file.js'
import { getToken } from "@/utils/auth";
import axios from 'axios'
export default {
  props: {
    accept: { // 上传的类型
      type: String,
      default: '.xlsx,.xls,.doc,.docx,.jpg,.jpeg,.png,.gif,.ppt,.pptx,.pdf,.zip,.rar,'
    },
    tips: {
      type: String,
      default: ''
    },
    limit: {
      type: Number,
      default: 100
    },
    ids: {
      type: String,
      default: ''
    },
    bussType: {
      type: String,
      default: ''
    },
    isView: {
      type: Boolean,
      default: false
    },
    downTemplate: {
      type: Object,
      default: function () {
        return {
          show: false
        }
      }
    },
    // 是否加密
    isEncUpload: {
      type: Boolean,
      default: false
    },
    addShow: {
      type: Boolean,
      default: true
    },
    dateisdisabled: {
      type: Boolean,
      default: false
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
      felist: {},
      show: false,
      url: '',
      downTemplateLoad: false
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
                bucketName: res.data[i].bucketName,
                fileName: res.data[i].fileName,
                bussName: res.data[i].bussName,
                status: 'success',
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

    views(item) {
      let url = `${process.env.VUE_APP_BASE_KKFIlE_URL}/onlinePreview?url=${process.env.VUE_APP_BASE_FIlE_URL}/system/file/view/${item.bucketName}/${item.fileName}`
      this.show = true;
      this.url = url;
      console.log(url);
      this.$nextTick(() => {
        let winHeight = window.innerHeight;
        let iframeHeight = winHeight - 54 - 62 - 60 - 8;
        $("#customUploadIframe").height(iframeHeight + 'px')
      })
    },
    views1(item) {
      let url = `${process.env.VUE_APP_BASE_KKFIlE_URL}/onlinePreview?url=${process.env.VUE_APP_BASE_FIlE_URL2}/system/file/view/${item.bucketName}/${item.fileName}`
      if (item.fileName) {
        let iconType = item.fileName.toLowerCase();
        if (iconType.indexOf('jpg') > 0 || iconType.indexOf('png') > 0 || iconType.indexOf('gif') > 0) {
          url = `${process.env.VUE_APP_BASE_KKFIlE_URL}/onlinePreview?url=${process.env.VUE_APP_BASE_FIlE_URL1}/system/file/view/${item.bucketName}/${item.fileName}`
        }
      }
      window.open(url)
    },
    customClass(item) {
      let index = item.name.lastIndexOf('.');
      let str = item.name.substring(index + 1);
      return 'custom-upload-' + str;
    },
    uploadFile(file) {
      let fileName = file.file.name;
      let files = this.fileList.filter(item => item.name == fileName)[0];
      if (!files.bussName) {
        files['bussName'] = 'bussName-false';
      }
      this.fileData.append('bussNames', files.bussName);
      this.fileData.append('files', file.file);
    },

    // 上传调这个
    submitUpload() {
      let _this = this;
      return new Promise(function (resolve, reject) {
        let bussNames = _this.fileList.map(item => !!item.bussName);
        if (bussNames.join().indexOf("false") > -1) {
          _this.msgWarning('附件上传-代理证未输入有效期，请确认！');
          resolve(false);
          return false
        }
        _this.$refs.upload.submit(); // 提交调用uploadFile函数
        if (_this.fileData.get('files')) {
          _this.btnloading = true;
          let uploadUrl = process.env.VUE_APP_BASE_API + '/system/file/uploadSupplier';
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
              let idsOldArr = [];
              let idsNewArr = [];
              let ids = '';
              let curIdsArr = res.data.data.map(item => item.id);
              // 如果有之前上传的一定要保存下来
              if (_this.fileList.length > 0) {
                idsOldArr = _this.fileList.filter(item => item.id);
                idsOldArr = idsOldArr.map(item => item.id);
              }
              if (idsOldArr.length > 0) {
                // 把之前上传的id跟本次上传成功后得到的id合并一起返回
                idsNewArr = curIdsArr.concat(idsOldArr)
              } else {
                idsNewArr = curIdsArr
              }
              ids = idsNewArr.join();
              resolve(ids);
              _this.$emit('uploadSuccess', res.data.data)
            }
          }).catch(err => {

            _this.msgError('上传失败！');

            reject(err)
          }).finally(() => {
            // 不管有没有上传成功都要清空否则会造成连点重复上传的bug
            _this.fileData = {};
            _this.fileData = new FormData();
            _this.btnloading = false
          })
        } else {
          // 确保已上传的不会被清空
          let ids = '';
          if (_this.fileList.length > 0) {
            ids = _this.fileList.map((item, index) => item.id).join()
          }
          resolve(ids)
        }
      })

    },
    // 超出限制调用
    handleExceed(files, fileList) {
      this.msgWarning(`只能上传 ${this.limit} 个文件`);
    },
    onChange(file, fileList) {
      let existFile = fileList.slice(0, fileList.length - 1).find(f => f.name === file.name);
      if (existFile) {
        this.msgWarning('当前文件已经存在!');
        fileList.pop();
      }
      this.fileList = fileList;
      this.$emit('onChange', this.fileList)
    },
    download(item) {
      let url = `/system/file/${item.bucketName}/${item.fileName}`;
      let name = item.name;
      handleDownUrl(url, name)
    },
    del(item, index) {
      // 如果是待上传的文件直接删除
      if (item.status === 'success') {
        // 如果是已经上传的文件需要同时保存id再表单保存前调用接口删除
        this.$emit('saveDelId', item.id)
      }
      this.fileList.splice(index, 1)
    },
    handlUploadSuccess(response, file, fileList) {
      this.$emit('uploadSuccess', { response, file, fileList })
    },
    handlUploadError(err, file, fileList) {
      this.$emit('uploadError', { err, file, fileList })
    },
    downT() {
      this.downTemplateLoad = true;
      doExport(this.downTemplate.url, this.downTemplate.params, this.downTemplate.filename, () => {
        this.downTemplateLoad = false
      }, () => {
        this.downTemplateLoad = false
      })
    },
    /**
     * 字符串长度 * 字体大小 > 200 ? 使用tool : 使用默认的文字
     * @param {number} len 长度
     * @returns {number}
     */
    isLonglength(len) {
      return len * fileVar.fineNameFont > 200 ? true : false
    }
  },
}
</script>

<style lang='scss'>
@import '~@/assets/styles/file-variables.scss';
.custom-upload {
  .custom-upload-item-box {
    width: 148px !important;
    height: 112px !important;
    border: 1px solid #d9d9d9;
    border-radius: 2px;
    margin: 5px;
    display: block;
    text-align: center;
    position: relative;
    background-repeat: no-repeat;
    background-size: 72px 72px;
    background-position: center 12px;

    &.last-item {
      cursor: pointer;
      &:hover {
        border-color: #409eff;
      }
    }
    .file-name {
      font-size: #{$fineNameFont}px;
      position: absolute;
      top: calc(50% - 1.5 * #{$fineNameFont}px);
      width: 100%;
      text-align: center;
      transform: translateY(-50%);
      color: #333;
      font-weight: 400;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .operates-input {
      width: 100%;
      height: 26px;
      position: absolute;
      bottom: 0;
      left: 0;
      display: flex;
      justify-content: center;
    }
    .operates-box {
      width: 100%;
      position: absolute;
      bottom: 7px;
      left: 0;
      display: flex;
      justify-content: center;
      .btn {
        padding: 0 2px;
        line-height: 1.5;
        font-size: #{$fineNameFont}px;
        margin: 0 3px;
        color: #2468ff;
        border: 1px solid #3379FB;
        border-radius: 2px;
        display: flex;
        justify-content: center;
        align-items: center;
        cursor: pointer;
        background: #fff;
        word-break: keep-all;
        &:hover {
          color: #409eff;
        }
      }
    }
  }

  .yuan {
    width: 80px;
    height: 80px;
    background-color: rgba(65, 157, 247, 0.5);
    border-radius: 50%;
    position: absolute;
    top: 50%;
    left: 50%;
    margin-left: -40px;
    margin-top: -40px;
    z-index: 1;
    display: flex;
    justify-content: center;
    align-items: center;
    i {
      font-size: 28px;
    }
  }

  .custom-upload-jpg,
  .custom-upload-png {
    background-image: url(~@/assets/images/upload/bg-else.png);
    background-position: center 21px;
    background-size: 80px 59px;
  }
  .custom-upload-doc,
  .custom-upload-docx {
    background-image: url(~@/assets/images/upload/bg-word.png);
  }
  .custom-upload-pdf {
    background-image: url(~@/assets/images/upload/bg-pdf.png);
  }
  .custom-upload-ppt,
  .custom-upload-pptx {
    background-image: url(~@/assets/images/upload/bg-ppt.png);
  }
  .custom-upload-xls,
  .custom-upload-xlsx {
    background-image: url(~@/assets/images/upload/bg-xlsx.png);
  }
}
</style>
