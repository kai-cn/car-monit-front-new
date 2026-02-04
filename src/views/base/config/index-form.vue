<template>
  <div>
    <el-form ref="form" :model="form" :rules="rules" label-width="auto" id="form" @submit.native.prevent>
      <template v-if="!datFromDisabled">
        <el-row :gutter="20">

          <el-col :span="24">
            <el-form-item label="门架名称" prop="gantryNameIn">
              <el-input style="width:100%;" :disabled="datFromDisabled" v-model="form.gantryNameIn" placeholder="请选择" readonly="">
                <el-button slot="append" :disabled="datFromDisabled" icon="el-icon-search" @click="selectGantry('qsmj')"></el-button>
              </el-input>
            </el-form-item>
          </el-col>

          <el-col :span="24">
            <el-form-item label="下一个设备抓拍时间（分钟）" prop="timeSpan">
              <el-input style="width:100%;" :disabled="datFromDisabled" v-model="form.timeSpan" type="number" placeholder="请输入" />
            </el-form-item>
          </el-col>

          <el-col :span="24">
            <el-form-item label="预计停留服务区" prop="fwqbm">
              <el-select style="width:100%;" :disabled="datFromDisabled" v-model="form.fwqbm" :clearable="true" filterable placeholder="请选择">
                <el-option v-for="(item, index) in fwqmcList" :key="index" :label="item.fwqmc" :value="item.fwqbm">
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>

          <el-col :span="24">
            <el-form-item label="备注">
              <el-input style="width:100%;" :disabled="datFromDisabled" v-model="form.remark" type="textarea" :autosize="{ minRows: 2 }" placeholder="请输入备注" />
            </el-form-item>
          </el-col>

        </el-row>
      </template>
      <template v-else>
        <el-descriptions :column="2" border :label-style="{width:'200px'}">
          <el-descriptions-item>
            <template slot="label">
              进入门架编号（分离）
            </template>
            <span>{{ form.gantryCodeIn }}</span>
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              进入门架名称
            </template>
            <span>{{ form.gantryNameIn }}</span>
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              出去门架编号（分离）
            </template>
            <span>{{ form.gantryCodeOut }}</span>
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              出去门架名称
            </template>
            <span>{{ form.gantryNameOut }}</span>
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              判定时间间隔（分钟）
            </template>
            <span>{{ form.timeSpan }}</span>
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              判定进入的服务区编码
            </template>
            <span>{{ form.fwqbm }}</span>
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              判定进入的服务区名称
            </template>
            <span>{{ form.fwqmc }}</span>
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              经度
            </template>
            <span>{{ form.lon }}</span>
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              维度
            </template>
            <span>{{ form.lat }}</span>
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              路线编码
            </template>
            <span>{{ form.roadCode }}</span>
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              路段编码
            </template>
            <span>{{ form.sectionCode }}</span>
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              桩号
            </template>
            <span>{{ form.pileNo }}</span>
          </el-descriptions-item>
        </el-descriptions>
      </template>
    </el-form>

    <!--选门架-->
    <gantryDialog :show="gantryShow" @beforClose="gantryShow = false" @getGantryData="getGantryData" />

  </div>

</template>

<script>
import { getConfig, addConfig, updateConfig, listConfigServiceArea } from "@/api/base/config";
import { dialogLoading } from '@/mixins/dialogLoading.js'
import gantryDialog from "@/components/dialog/gantry-radio.vue";


export default {
  mixins: [dialogLoading],
  components: {
    gantryDialog
  },
  created() {
    this.getFwqList()
  },
  mounted() {
  },
  data() {
    return {
      fwqmcList: [],
      flag: '',
      datFromDisabled: false,
      selectGantryType: '',
      gantryShow: false,
      form: {
        id: null,
        gantryCodeIn: null,
        gantryNameIn: null,
        gantryCodeOut: null,
        gantryNameOut: null,
        timeSpan: null,
        fwqbm: null,
        fwqmc: null,
        lon: null,
        lat: null,
        roadCode: null,
        sectionCode: null,
        pileNo: null,
      },
      // 表单校验
      rules: {
        gantryCodeIn: [
          { required: true, message: '进入门架编号（分离）不能为空', trigger: "blur" }
        ],
        gantryNameIn: [
          { required: true, message: '进入门架名称不能为空', trigger: "blur" }
        ],
        gantryCodeOut: [
          { required: true, message: '出去门架编号（分离）不能为空', trigger: "blur" }
        ],
        gantryNameOut: [
          { required: true, message: '出去门架名称不能为空', trigger: "blur" }
        ],
        timeSpan: [
          { required: true, message: '判定时间间隔（分钟）不能为空', trigger: "blur" }
        ],
        fwqbm: [
          { required: true, message: '服务区名称不能为空', trigger: "blur" }
        ],
        fwqmc: [
          { required: true, message: '服务区名称不能为空', trigger: "blur" }
        ],
        lon: [
          { required: true, message: '经度不能为空', trigger: "blur" }
        ],
        lat: [
          { required: true, message: '维度不能为空', trigger: "blur" }
        ],
        roadCode: [
          { required: true, message: '路线编码不能为空', trigger: "blur" }
        ],
        sectionCode: [
          { required: true, message: '路段编码不能为空', trigger: "blur" }
        ],
        pileNo: [
          { required: true, message: '桩号不能为空', trigger: "blur" }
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
        updateConfig(this.form).then(response => {
          this.msgSuccess("修改成功");
          this.$emit('resSuccess')
        }).catch(err => {
          this.closeDialogLoading()
        });
      } else {
        addConfig(this.form).then(response => {
          this.msgSuccess("新增成功");
          this.$emit('resSuccess')
        }).catch(err => {
          this.closeDialogLoading()
        });
      }
    },
    // 修改时回显数据
    getData(id) {
      getConfig(id).then(response => {
        this.form = response.data;
      })
    },
    // 查询服务区
    getFwqList() {
      listConfigServiceArea().then(response => {
        this.fwqmcList = response.data;
      })
    },

    // 选择门架
    selectGantry(stype) {
      this.selectGantryType = stype;
      this.gantryShow = true
    },
    getGantryData(row) {
      if (this.selectGantryType === 'qsmj') {
        this.form.gantryCodeIn = row.gantryCode
        this.form.gantryNameIn = row.gantryName
      } else if (this.selectGantryType === 'zzmj') {
        this.form.gantryCodeOut = row.gantryCode
        this.form.gantryNameOut = row.gantryName
      }
      this.gantryShow = false
    },
  },
}
</script>

<style lang='scss'>
</style>
