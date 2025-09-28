<template>
  <div>
    <el-form ref="form" :model="form" :rules="rules" label-width="auto" id="form" @submit.native.prevent>
      <template v-if="!datFromDisabled">
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="路线编号" prop="lxbh">
              <el-input style="width:100%;" :disabled="datFromDisabled" v-model="form.lxbh" placeholder="请输入路线编号" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="路线方向" prop="lxfx">
              <el-input style="width:100%;" :disabled="datFromDisabled" v-model="form.lxfx" placeholder="请输入路线方向" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="起点桩号" prop="qdzh">
              <el-input style="width:100%;" :disabled="datFromDisabled" v-model="form.qdzh" placeholder="请输入起点桩号" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="终点桩号" prop="zdzh">
              <el-input style="width:100%;" :disabled="datFromDisabled" v-model="form.zdzh" placeholder="请输入终点桩号" />
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="经纬度" prop="paths">
              <el-input style="width:100%;" :disabled="datFromDisabled" v-model="form.paths" type="textarea" :autosize="{minRows:2}" placeholder="请输入经纬度" />
            </el-form-item>
          </el-col>
        </el-row>
      </template>
      <template v-else>
        <el-descriptions :column="2" border :label-style="{width:'200px'}">
          <el-descriptions-item>
            <template slot="label">
              路线编号
            </template>
            <span>{{ form.lxbh }}</span>
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              路线方向
            </template>
            <span>{{ form.lxfx }}</span>
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              起点桩号
            </template>
            <span>{{ form.qdzh }}</span>
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              终点桩号
            </template>
            <span>{{ form.zdzh }}</span>
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              经纬度
            </template>
            <span>{{ form.paths }}</span>
          </el-descriptions-item>
        </el-descriptions>
      </template>
    </el-form>

  </div>
</template>

<script>
import { getGeometry, addGeometry, updateGeometry } from "@/api/base/geometry";
import { dialogLoading } from '@/mixins/dialogLoading.js'

export default {
  mixins: [dialogLoading],
  components: {
  },
  created() {
  },
  mounted() {
  },
  data() {
    return {
      flag: '',
      datFromDisabled: false,
      form: {
        id: null,
        lxbh: null,
        lxfx: null,
        qdzh: null,
        zdzh: null,
        paths: null,
      },
      // 表单校验
      rules: {
        lxbh: [
          { required: true, message: '路线编号不能为空', trigger: "blur" }
        ],
        lxfx: [
          { required: true, message: '路线方向不能为空', trigger: "blur" }
        ],
        qdzh: [
          { required: true, message: '起点桩号不能为空', trigger: "blur" }
        ],
        zdzh: [
          { required: true, message: '终点桩号不能为空', trigger: "blur" }
        ],
        paths: [
          { required: true, message: '经纬度不能为空', trigger: "blur" }
        ],
      },
    }
  },
  methods: {
    init({ flag, id }) {
      this.flag = flag
      let o = {
        'add': () => {
          this.datFromDisabled = false
        },
        'edit': () => {
          this.datFromDisabled = false
          this.getData(id)
        },
        'view': () => {
          this.datFromDisabled = true
          this.getData(id)
        }
      }
      o[flag]()
    },
    /** 提交按钮 */
    submitFormValidate() {
      this['$refs'].form.validate((valid) => {
        if (valid) {
          if (!this.openDialogLoading('form')) {
            return false
          }
          this.submitForm()
        }
      });
    },
    // 提交方法 此时提交的参数应都处理完毕
    submitForm() {
      if (this.form.id) {
        updateGeometry(this.form).then(response => {
          this.msgSuccess("修改成功");
          this.$emit('resSuccess')
        }).catch(err => {
          this.closeDialogLoading()
        });
      } else {
        addGeometry(this.form).then(response => {
          this.msgSuccess("新增成功");
          this.$emit('resSuccess')
        }).catch(err => {
          this.closeDialogLoading()
        });
      }
    },
    // 修改时回显数据
    getData(id) {
      getGeometry(id).then(response => {
        this.form = response.data;
      })
    }
  },
}
</script>

<style lang='scss'>
</style>