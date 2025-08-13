<template>
  <div class="compontents-Vue-Quill-Editor-index">
    <quill-editor
      :style="{ height, fontSize: '20px' }"
      class="editor"
      v-model="content"
      ref="myQuillEditor"
      :options="editorOption"
      @blur="onEditorBlur($event)"
      @focus="onEditorFocus($event)"
      @change="onEditorChange($event)"
    >
    </quill-editor>
    <n-upload
      ref="nUploadRef"
      v-bind="nUploadBind"
      @beforeUpload="beforeUpload"
      @uploadSuccess="uploadSuccess"
      @uploadError="uploadError"
    />
  </div>
</template>
<script>
var toolbarOptions = [
  ["bold", "italic", "underline", "strike"], // 加粗 斜体 下划线 删除线
  ["blockquote", "code-block"], // 引用  代码块
  [{ header: 1 }, { header: 2 }], // 1、2 级标题
  [{ list: "ordered" }, { list: "bullet" }], // 有序、无序列表
  [{ script: "sub" }, { script: "super" }], // 上标/下标
  [{ indent: "-1" }, { indent: "+1" }], // 缩进
  // [{'direction': 'rtl'}],                         // 文本方向
  [{ size: ["small", false, "large", "huge"] }], // 字体大小
  [{ header: [1, 2, 3, 4, 5, 6, false] }], // 标题
  [{ color: [] }, { background: [] }], // 字体颜色、字体背景颜色
  [{ font: [] }], // 字体种类
  [{ align: [] }], // 对齐方式
  ["clean"], // 清除文本格式
  ["link", "image"], // 链接、图片、video
];
import nUpload from "@/components/upload/noListUpload.vue";
import store from "@/store";
import { getFilesUrl } from "@/api/system/file.js";
import { quillEditor } from "vue-quill-editor";
import "quill/dist/quill.core.css";
import "quill/dist/quill.snow.css";
// import "quill/dist/quill.bubble.css";
export default {
  components: {
    quillEditor,
    nUpload,
  },
  props: {
    /*编辑器的内容*/
    editorValue: {
      type: String,
    },
    /*图片大小*/
    maxSize: {
      type: Number,
      default: 4000, //kb
    },
    height: {
      type: String,
      default: "250px",
    },
    isEdit: {
      type: Boolean,
      default: true,
    },
  },

  data() {
    return {
      nUploadBind: {
        accept: ".jpg,.jpeg,.png",
        limit: 100,
      },
      content: this.editorValue,
      quillUpdateImg: false, // 根据图片上传状态来确定是否显示loading动画，刚开始是false,不显示
      editorOption: {
        theme: "snow", // or 'bubble'
        placeholder: "请在此输入内容",
        modules: {
          toolbar: {
            container: toolbarOptions,
            handlers: {
              image: (value) => {
                if (value && this.isEdit) {
                  this.$refs.nUploadRef.uploadClick();
                } else {
                  this.quill.format("image", false);
                }
              },
            },
          },
        },
      },
      header: {
        Authorization: "Bearer " + store.getters.access_token,
      }, // 有的图片服务器要求请求头需要有token
    };
  },
  mounted() {
    this.setEdit(this.isEdit);
  },
  watch: {
    editorValue: {
      handler: function (val, oldval) {
        this.content = val;
      },
      deep: true, //对象内部的属性监听，也叫深度监听
    },
    isEdit: {
      handler: function (newV, oldV) {
        this.setEdit(newV);
      },
      deep: true,
    },
  },
  methods: {
    onEditorBlur() {
      //失去焦点事件
      this.$emit("onEditorBlur");
    },
    onEditorFocus() {
      //获得焦点事件
      this.$emit("onEditorFocus");
    },
    onEditorChange() {
      //内容改变事件
      this.$emit("onEditorChange", this.content);
    },

    // 富文本图片上传前
    beforeUpload(file) {
      // 显示loading动画
      this.quillUpdateImg = true;
    },

    uploadSuccess({ response, file, fileList }) {
      // res为图片服务器返回的数据
      // 获取富文本组件实例
      let quill = this.$refs.myQuillEditor.quill;
      // 如果上传成功
      if (response.code == 200) {
        let id = response.data[0].id;
        getFilesUrl(id)
          .then((res) => {
            let url = `${process.env.VUE_APP_BASE_API}/system/file/view/${res.data[0].bucketName}/${res.data[0].fileName}`;
            console.log(url)
            // 获取光标所在位置
            let length = quill.getSelection().index;
            // 插入图片
            quill.insertEmbed(length, "image", url);
            // 调整光标到最后
            quill.setSelection(length + 1);
            // loading动画消失
          })
          .finally(() => {
            this.quillUpdateImg = false;
          });
      } else {
        this.msgError("图片插入失败");
        // loading动画消失
        this.quillUpdateImg = false;
      }
    },
    // 富文本图片上传失败
    uploadError() {
      // loading动画消失
      this.quillUpdateImg = false;
      this.msgError("图片插入失败");
    },
    /**
     * 验证方法 供父页面调用
     * @returns {boolean}
     */
    validate() {
      let text = this.$refs.myQuillEditor.quill
        .getText()
        .replace(/^\s+|\s+$/g, "");
      if (text !== "") {
        return true;
      }
      return false;
    },
    /**
     * 设置富文本是否可编辑
     * @param {bool} bool
     */
    setEdit(bool) {
      this.$refs.myQuillEditor.quill.enable(bool);
    },
  },
};
</script>
<style>
.ql-container.ql-snow {
  height: calc(100% - 96px) !important;
}
</style>
<style lang="scss">
.compontents-Vue-Quill-Editor-index {
}
.editor {
  line-height: normal !important;
  min-height: 200px;
}
::v-deep .ql-container.ql-snow {
  height: calc(100% - 96px) !important;
}
:deep(.ql-container.ql-snow) {
  height: calc(100% - 96px) !important;
}
>>> .ql-container.ql-snow {
  height: calc(100% - 96px) !important;
}
.ql-snow .ql-tooltip[data-mode="link"]::before {
  content: "请输入链接地址:";
}
.ql-snow .ql-tooltip.ql-editing a.ql-action::after {
  border-right: 0px;
  content: "保存";
  padding-right: 0px;
}

.ql-snow .ql-tooltip[data-mode="video"]::before {
  content: "请输入视频地址:";
}

.ql-snow .ql-picker.ql-size .ql-picker-label::before,
.ql-snow .ql-picker.ql-size .ql-picker-item::before {
  content: "14px";
}
.ql-snow .ql-picker.ql-size .ql-picker-label[data-value="small"]::before,
.ql-snow .ql-picker.ql-size .ql-picker-item[data-value="small"]::before {
  content: "10px";
}
.ql-snow .ql-picker.ql-size .ql-picker-label[data-value="large"]::before,
.ql-snow .ql-picker.ql-size .ql-picker-item[data-value="large"]::before {
  content: "18px";
}
.ql-snow .ql-picker.ql-size .ql-picker-label[data-value="huge"]::before,
.ql-snow .ql-picker.ql-size .ql-picker-item[data-value="huge"]::before {
  content: "32px";
}

.ql-snow .ql-picker.ql-header .ql-picker-label::before,
.ql-snow .ql-picker.ql-header .ql-picker-item::before {
  content: "文本";
}
.ql-snow .ql-picker.ql-header .ql-picker-label[data-value="1"]::before,
.ql-snow .ql-picker.ql-header .ql-picker-item[data-value="1"]::before {
  content: "标题1";
}
.ql-snow .ql-picker.ql-header .ql-picker-label[data-value="2"]::before,
.ql-snow .ql-picker.ql-header .ql-picker-item[data-value="2"]::before {
  content: "标题2";
}
.ql-snow .ql-picker.ql-header .ql-picker-label[data-value="3"]::before,
.ql-snow .ql-picker.ql-header .ql-picker-item[data-value="3"]::before {
  content: "标题3";
}
.ql-snow .ql-picker.ql-header .ql-picker-label[data-value="4"]::before,
.ql-snow .ql-picker.ql-header .ql-picker-item[data-value="4"]::before {
  content: "标题4";
}
.ql-snow .ql-picker.ql-header .ql-picker-label[data-value="5"]::before,
.ql-snow .ql-picker.ql-header .ql-picker-item[data-value="5"]::before {
  content: "标题5";
}
.ql-snow .ql-picker.ql-header .ql-picker-label[data-value="6"]::before,
.ql-snow .ql-picker.ql-header .ql-picker-item[data-value="6"]::before {
  content: "标题6";
}

.ql-snow .ql-picker.ql-font .ql-picker-label::before,
.ql-snow .ql-picker.ql-font .ql-picker-item::before {
  content: "标准字体";
}
.ql-snow .ql-picker.ql-font .ql-picker-label[data-value="serif"]::before,
.ql-snow .ql-picker.ql-font .ql-picker-item[data-value="serif"]::before {
  content: "衬线字体";
}
.ql-snow .ql-picker.ql-font .ql-picker-label[data-value="monospace"]::before,
.ql-snow .ql-picker.ql-font .ql-picker-item[data-value="monospace"]::before {
  content: "等宽字体";
}
</style>
