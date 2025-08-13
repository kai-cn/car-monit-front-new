<template>
  <div>
    <!-- 手动上传 -->
    <!-- 可用xtable或element自带的样式 -->
    <el-upload class="upload-demo" :limit="limit" ref="upload" :before-upload="beforUpload" :headers="header" :action="action" :accept="accept" :on-preview="handlePreview"
      :on-success="handlUploadSuccess" :multiple="multiple" :on-error="handlUploadError" :on-remove="handleRemove" :on-exceed="handleExceed" :file-list="fileList" :on-change="onChange"
      :show-file-list="false">
      <el-button slot="trigger" size="small" type="primary" v-if="!uids">选取文件</el-button>
      <div slot="tip" class="el-upload__tip" v-if="tips !== '' && !uids">{{tips}}</div>
      <div slot="tip" class="el-upload__tip" v-else-if="!tips && !uids">只能选取{{accept}}类型的文件</div>
    </el-upload>
    <xTable v-bind="felist" style="width: 100%;" />

    <el-dialog title="预览" :visible.sync="dialogVisible" append-to-body width="90%" :close-on-click-modal="false">
      <iframe :src="url" frameborder="0" id="customUploadIframe" style="width:100%;"></iframe>
      <span slot="footer" class="dialog-footer">
        <el-button @click="dialogVisible = false">关 闭</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
import { handleDownUrl } from '@/utils/ruoyi'
import { getFilesUrl } from '@/api/system/file.js'
import { getToken } from "@/utils/auth";
import xTable from '@/components/table/xTable'
import store from '@/store'
export default {
  props: {
    accept: { // 上传的类型
      type: String,
      default: '.xlsx,.xls'
    },
    multiple: { //是否支持多选文件
      type: Boolean,
      default: false
    },
    tips: {
      type: String,
      default: ''
    },
    limit: {
      type: Number,
      default: 5
    },
    uids: {
      type: String,
      default: ''
    }
  },
  watch: {
    uids: {
      immediate: true,  //是否以当前的初始值执行handler函数
      handler: function (val) {
        if (val) {
          this.getFileUrl(val)
        }
      }
    }
  },
  components: {
    xTable
  },
  //   computed: {
  //     accepts() {
  //       let arr = this.accept.join(',')
  //       console.log(arr)
  //     }
  //   },
  created() {

  },
  mounted() {
    // 
    // console.log(arr)
  },
  data() {
    return {
      dialogVisible: false,
      url: '',
      fileList: [],
      action: process.env.VUE_APP_BASE_API + '/system/file/upload',
      header: {
        'Authorization': "Bearer " + getToken()
      },
      felist: {
        list: [],
        tableHeader: [
          {
            label: '文件名',
            name: 'name',
            show: true,
            minWidth: 200
          },
          {
            label: '大小',
            name: 'size',
            show: true,
            formatter: (row) => {
              let kb = row.size / 1024
              if (kb > 1024) {
                let mb = kb / 1024
                return mb.toFixed(2) + 'MB'
              }
              return kb.toFixed(2) + 'KB'
            }
          },
          {
            label: '状态',
            name: 'status',
            show: true,
            formatter: (row) => {
              let str = ''
              switch (row.status) {
                case 'ready':
                  str = "待上传"
                  break;
                case 'success':
                  str = "已上传"
                  break;
              }
              return str
            }
          }
        ],
        title: {
          show: false
        },
        operates: {
          show: true,
          list: [
            {
              label: '预览',
              type: 'text',
              filter: (row) => {
                return !!row.HX
              },
              icon: 'el-icon-view',
              method: (index, row) => {
                this.views(row)

              }
            },
            {
              label: '下载',
              type: 'text',
              filter: (row) => {
                return !!row.HX
              },
              icon: 'el-icon-download',
              method: (index, row) => {
                let url = `/system/file/${row.bucketName}/${row.fileName}`
                let name = row.name
                handleDownUrl(url, name)
              }
            },
            {
              label: '删除',
              type: 'text',
              filter: (row) => {
                return !row.HX
              },
              icon: 'el-icon-delete',
              method: (index, row) => {
                this.felist.list.splice(index, 1)
                this.fileList.splice(index, 1)
              }
            }
          ]
        },
      }
    }
  },
  methods: {
    beforUpload(file) {
      //   let arr = this.accept.join(',')
      const TYPE_ARR = [
        { label: '.pdf', value: 'application/pdf' },
        { label: '.xlsx', value: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' },
        { label: '.xls', value: 'application/vnd.ms-excel' },
        { label: '.doc', value: 'application/msword' },
        { label: '.docx', value: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' },
        { label: '.jpg', value: 'image/jpeg' },
        { label: '.png', value: 'image/png' }
      ]
      console.log(file)
      console.log(this.accept)
    },
    // 超出限制调用
    handleExceed(files, fileList) {
      console.log(files, fileList)
    },
    onChange(file, fileList) {
      console.log('change', file, fileList)
      this.felist.list = fileList
    },
    // 点击删除会调用这个
    handleRemove(file, fileList) {
      console.log('删除', file, fileList);
    },
    handlePreview(file) {
      console.log('查看', file);
    },
    handlUploadSuccess(response, file, fileList) {
      this.$emit('uploadSuccess', { response, file, fileList })
    },
    handlUploadError(err, file, fileList) {
      this.$emit('uploadError', { err, file, fileList })
    },
    // 通过uid 获取上传附件的路径、 名称 
    getFileUrl(val) {

      getFilesUrl(val).then(res => {
        if (res.data.code === 200) {
          for (var i = 0; i < res.data.length; i++) {
            this.fileList.push({
              id: res.data[i].id,
              name: res.data[i].original,
              url: process.env.VUE_APP_BASE_API + '/system/file/' + res.data[i].bucketName + '/' + res.data[i].fileName
            })
          }

          this.felist.list.push({
            name: data.original,
            size: data.fileSize,
            status: 'success',
            bucketName: data.bucketName,
            fileName: data.fileName,
            id: data.id,
            HX: true
          })
        }

      })
        .catch(err => {

        })
    },
    views(item) {
      let url = `${wiprocess.envndow.VUE_APP_BASE_KKFIlE_URL}/onlinePreview?url=${process.env.VUE_APP_BASE_FIlE_URL}/system/file/${item.bucketName}/${item.fileName}`
      this.dialogVisible = true
      this.url = url
      this.$nextTick(() => {
        let winHeight = window.innerHeight
        let iframeHeight = winHeight - 54 - 62 - 60 - 4
        $("#customUploadIframe").height(iframeHeight + 'px')
      })
    }
  },
}
</script>

<style lang='scss'>
</style>
