<template>
  <section>
    <el-form
      @submit.native.prevent
      ref="fieldForm"
      :model="form"
      :rules="rules"
      label-width="150px"
    >
      <el-form-item label="是否开启导入">
        <el-radio-group v-model="form.canImport">
          <el-radio :label="1">开启</el-radio>
          <el-radio :label="2">关闭</el-radio>
        </el-radio-group>
      </el-form-item>
      <el-form-item label="导入字段">
        <el-button size="small" type="primary" @click="showSelDialog('importItems')">选择字段</el-button>
      </el-form-item>
      <el-form-item label="是否开启导出">
        <el-radio-group v-model="form.canExport">
          <el-radio :label="1">开启</el-radio>
          <el-radio :label="2">关闭</el-radio>
        </el-radio-group>
      </el-form-item>
      <el-form-item label="导出字段">
        <el-button size="small" type="primary" @click="showSelDialog('exportItems')">选择字段</el-button>
      </el-form-item>
    </el-form>
    <select-dialog ref="selectDialog" @confirm="selFileds"></select-dialog>
  </section>
</template>

<script>
import selectDialog from "./selectDialog.vue";
export default {
  name: "fieldForm",
  props: {
    info: {
      type: Object,
      default: null,
    },
  },
  components: {
    selectDialog,
  },
  data() {
    return {
      rules: {
        tplCategory: [
          { required: true, message: "请选择生成模板", trigger: "blur" },
        ],
        packageName: [
          { required: true, message: "请输入生成包路径", trigger: "blur" },
        ],
        moduleName: [
          { required: true, message: "请输入生成模块名", trigger: "blur" },
        ],
        businessName: [
          { required: true, message: "请输入生成业务名", trigger: "blur" },
        ],
        functionName: [
          { required: true, message: "请输入生成功能名", trigger: "blur" },
        ],
      },
      form: {
        canImport: 1, // 是否可导入
        importItems: [], //导入字段
        canExport: 1, // 是否可导出
        exportItems: [], //导出字段
      },
    };
  },
  methods: {
    showSelDialog(name){
      this.$refs['selectDialog'].showDialog(name)
    },
    selFileds(data){
      console.log(data);
    }
  },
};
</script>
