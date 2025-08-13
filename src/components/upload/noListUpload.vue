<template>
  <div class="custom-upload">
    <!-- 不显示上传列表的上传 -->
    <el-upload
      class="upload-demo"
      :limit="limit"
      name="files"
      ref="upload"
      :headers="headers"
      :action="action"
      :accept="accept"
      :on-success="handlUploadSuccess"
      :multiple="true"
      :on-error="handlUploadError"
      :show-file-list="false"
      :on-exceed="handleExceed"
      :file-list="fileList"
      :on-change="onChange"
      :before-upload="beforeUpload"
    >
      <i slot="trigger" ref="nolistuploadref"></i>
      <!-- <div v-for="(item,index) in fileList" :key="index">
            <div class="custom-upload-item-box" :class="customClass(item)">
             
          </div>-->
    </el-upload>
  </div>
</template>

<script>
import { getToken } from "@/utils/auth";
import { getFilesUrl } from "@/api/system/file.js";

export default {
  props: {
    accept: {
      // 上传的类型
      type: String,
      default: "xlsx,xls,.doc,.docx,.jpg,.jpeg,.png,.gif,.pptx,ppt",
    },
    limit: {
      type: Number,
      default: 5,
    },
    ids: {
      type: String,
      default: "",
    },
  },
  created() {
    this.headers = {
      Authorization: "Bearer " + getToken(),
    };
  },
  mounted() {},
  data() {
    return {
    //   action: process.env.VUE_APP_BASE_API + "/system/file/upload/richText",
      action: process.env.VUE_APP_BASE_API + "/system/file/upload",
      btnloading: false,
      fileData: new FormData(), // 文件上传数据（多文件合一）
      fileList: [],
      felist: {},
      show: false,
      url: "",
      headers: {
        Authorization: "Bearer " + getToken(),
      },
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
            for (let i in res.data.data) {
              this.fileList.push({
                id: res.data.data[i].id,
                name: res.data.data[i].original,
                bucketName: res.data.data[i].bucketName,
                fileName: res.data.data[i].fileName,
                url:
                  "/system/file/" +
                  res.data.data[i].bucketName +
                  "/" +
                  res.data.data[i].fileName,
              });
            }
          });
        } else {
        }
      },
    },
  },
  methods: {
    beforeUpload(file) {
      this.$emit("beforeUpload", file);
    },
    uploadClick() {
      this.$refs.nolistuploadref.click();
    },
    // 超出限制调用
    handleExceed(files, fileList) {
      this.$notify.warning(
        `当前限制选择 ${this.limit} 个文件，本次选择了 ${
          files.length
        } 个文件，共选择了 ${files.length + fileList.length} 个文件`
      );
    },
    onChange(file, fileList) {
      let existFile = fileList
        .slice(0, fileList.length - 1)
        .find((f) => f.name === file.name);
      if (existFile) {
        this.$notify.warning("当前文件已经存在!");
        fileList.pop();
      }
      this.fileList = fileList;
      this.$emit("onChange", this.fileList);
    },
    // download(item) {
    //   console.log(item)
    //   let url = `/system/file/${item.bucketName}/${item.fileName}`
    //   let name = item.name
    //   handleDownUrl(url, name)
    // },
    del(item, index) {
      // 如果是待上传的文件直接删除
      if (item.status === "success") {
        // 如果是已经上传的文件需要同时保存id再表单保存前调用接口删除
        this.$emit("saveDelId", item.id);
      }
      this.fileList.splice(index, 1);
    },
    handlUploadSuccess(response, file, fileList) {
      this.$emit("uploadSuccess", { response, file, fileList });
    },
    handlUploadError(err, file, fileList) {
      this.$emit("uploadError", { err, file, fileList });
    },
  },
};
</script>

<style lang="scss">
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
    $fineNameFont: 14px;
    &.last-item {
      cursor: pointer;
      &:hover {
        border-color: #409eff;
      }
    }
    .file-name {
      font-size: $fineNameFont;
      position: absolute;
      top: calc(50% - 1.5 * #{$fineNameFont});
      width: 100%;
      text-align: center;
      transform: translateY(-50%);
      color: #333;
      font-size: 14px;
      font-weight: 400;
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
