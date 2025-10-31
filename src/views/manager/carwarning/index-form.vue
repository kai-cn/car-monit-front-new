<template>
  <div>
    <el-form ref="form" :model="form" :rules="rules" label-width="auto" id="form" @submit.native.prevent>
      <template v-if="!datFromDisabled">
        <el-row :gutter="20">

          <el-col :span="12">
            <el-form-item label="车牌号" prop="carNo">
              <el-input style="width:100%;" :disabled="datFromDisabled" v-model="form.carNo" placeholder="请输入车牌号" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="车型" prop="carType">
              <el-select style="width:100%;" :disabled="datFromDisabled" v-model="form.carType" :clearable="true"
                filterable placeholder="请选择车型">
                <el-option v-for="(item, index) in carTypeDictList" :key="index" :label="item.dictLabel"
                  :value="item.dictValue">
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="车种" prop="carVehicle">
              <el-select style="width:100%;" :disabled="datFromDisabled" v-model="form.carVehicle" :clearable="true"
                filterable placeholder="请选择车种">
                <el-option v-for="(item, index) in carVehicleDictList" :key="index" :label="item.dictLabel"
                  :value="item.dictValue">
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="轴数" prop="carNum">
              <el-input style="width:100%;" :disabled="datFromDisabled" v-model="form.carNum" placeholder="请输入轴数" />
            </el-form-item>
          </el-col>

          <el-col :span="12">
            <el-form-item label="入口站" prop="inStation">
              <el-input style="width:100%;" :disabled="datFromDisabled" v-model="form.inStation" placeholder="请输入入口站" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="入口时间" prop="inTime">
              <el-date-picker style="width:100%;" :disabled="datFromDisabled" v-model="form.inTime" type="datetime"
                value-format="yyyy-MM-dd HH:mm:ss" placement="bottom-start" placeholder="入口时间">
              </el-date-picker>
            </el-form-item>
          </el-col>

          <el-col :span="12">
            <el-form-item label="最新经过门架" prop="gantrytStation">
              <el-input style="width:100%;" :disabled="datFromDisabled" v-model="form.gantrytStation"
                placeholder="请输入门架名称" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="经过时间" prop="gantryTime">
              <el-date-picker style="width:100%;" :disabled="datFromDisabled" v-model="form.gantryTime" type="datetime"
                value-format="yyyy-MM-dd HH:mm:ss" placement="bottom-start" placeholder="经过时间">
              </el-date-picker>
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="图片地址">
              <el-input style="width:100%;" :disabled="datFromDisabled" v-model="form.fileIds" placeholder="请输入图片" />
            </el-form-item>
          </el-col>

          <el-col :span="12">
            <el-form-item label="预计下一个通行时间">
              <el-date-picker style="width:100%;" :disabled="datFromDisabled" v-model="form.nextPassTime"
                type="datetime" value-format="yyyy-MM-dd HH:mm:ss" placement="bottom-start" placeholder="预计下一个通行时间">
              </el-date-picker>
            </el-form-item>
          </el-col>

          <el-col :span="12">
            <el-form-item label="预计下一个通行地址">
              <el-input style="width:100%;" :disabled="datFromDisabled" v-model="form.nextPassAddress"
                placeholder="请输入预计下一个通行地址" />
            </el-form-item>
          </el-col>

        </el-row>
      </template>
      <template v-else>
        <el-descriptions :column="2" border :label-style="{ width: '200px' }">
          <!--  <el-descriptions-item>
            <template slot="label">
              路线名称
            </template>
<span>{{ form.roadName}}</span>
</el-descriptions-item> -->
          <!--   <el-descriptions-item :span="2">
            <template slot="label">
              路段名称
            </template>
            <span>{{ form.sectionName }}</span>
          </el-descriptions-item> -->
          <el-descriptions-item>
            <template slot="label">
              车牌颜色
            </template>
            <span>{{ this.getTableDic(this.plateColorDictList, form.plateColor) }}</span>
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              车牌号
            </template>
            <span>{{ form.carNo }}</span>
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              车型
            </template>
            <span>{{ this.getTableDic(this.carTypeDictList, form.carType) }}</span>
          </el-descriptions-item>

          <el-descriptions-item>
            <template slot="label">
              轴数
            </template>
            <span>{{ form.carNum }}</span>
          </el-descriptions-item>

          <el-descriptions-item>
            <template slot="label">
              最新经过门架
            </template>
            <span>{{ form.gantrytStation }}</span>
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              经过时间
            </template>
            <span>{{ form.gantryTime }}</span>
          </el-descriptions-item>

          <el-descriptions-item>
            <template slot="label">
              入口站
            </template>
            <span>{{ form.inStation }}</span>
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              入口时间
            </template>
            <span>{{ form.inTime }}</span>
          </el-descriptions-item>

          <el-descriptions-item>
            <template slot="label">
              预计下一个通行时间
            </template>
            <span>{{ form.nextPassTime }}</span>
          </el-descriptions-item>

          <el-descriptions-item>
            <template slot="label">
              预计下一个通行地址
            </template>
            <span>{{ form.nextPassAddress }}</span>
          </el-descriptions-item>
          <el-descriptions-item :span="2">
            <template slot="label">
              图片
            </template>
            <div style="display: flex;flex-wrap: wrap;">
              <passImg ref="passImg" :query="{ stateType:form.trackJosn.stateType, pointUuid: form.trackJosn.pointUuid, captureTime: form.trackJosn.captureTime}"></passImg>
            </div>

            <!-- <span>
              {{ form.fileIds }}
            </span> -->
          </el-descriptions-item>

        </el-descriptions>
        <xTable v-bind="fetchList" style="margin-top: 10px;" />
      </template>
    </el-form>

  </div>
</template>

<script>
import { getCarwarning, addCarwarning, updateCarwarning } from "@/api/manager/carwarning";
import { dialogLoading } from '@/mixins/dialogLoading.js'
import xTable from "@/components/table/xTable";
import passImg from "@/components/passImg/passImg.vue";
export default {
  mixins: [dialogLoading],
  components: {
    xTable, passImg
  },
  created() {
    this.getDictMore("car_type,car_vehicle,pass_type,plate_color").then((response) => {
      this.carTypeDictList = response.data.car_type
      this.carVehicleDictList = response.data.car_vehicle
      this.nextPassTypeList = response.data.pass_type
      this.plateColorDictList = response.data.plate_color
    });
  },
  mounted() {
  },
  data() {
    return {
      uploadData: {
        accept: '.xlsx,.xls,.pdf,.doc,.docx,.png,.jpg,.jpeg,.zip,.jar,.rar',
        uploadBtnShow: false,
        isView: false,
        ids: '',
        limit: 5,
      },
      fetchList: {
        rightTool: false,
        list: [],
        isMultiple: true,
        typeIndex: true,
        tableHeader: [
          { label: '常用停车位置', name: 'devName', show: true,},
        ],
        title: {
          show: false,
          list: [

          ]
        }
      },
      flag: '',
      carTypeDictList: [],
      carVehicleDictList: [],
      carTypeList: [],
      carVehicleList: [],
      nextPassTypeList: [],
      plateColorDictList: [],
      datFromDisabled: false,
      form: {
        id: null,
        carId: null,
        carNo: null,
        carType: null,
        carVehicle: null,
        carNum: null,
        inStationId: null,
        inStation: null,
        inTime: null,
        gantryStationId: null,
        gantrytStation: null,
        gantryTime: null,
        fileIds: null,
        nextPassTime: null,
        nextPassType: null,
        nextPassAddress: null,
        nextPassLongitude: null,
        nextPassLatitude: null,
        backCol1: null,
        backCol2: null,
        status: null,
        fileIdList: [],
        trackJosn:{}
      },
      // 表单校验
      rules: {
        carId: [
          { required: true, message: '车辆id不能为空', trigger: "blur" }
        ],
        carNo: [
          { required: true, message: '车牌号不能为空', trigger: "blur" }
        ],
        carType: [
          { required: true, message: '车型不能为空', trigger: "change" }
        ],
        carVehicle: [
          { required: true, message: '车种不能为空', trigger: "change" }
        ],
        carNum: [
          { required: true, message: '轴数不能为空', trigger: "blur" }
        ],
        inStationId: [
          { required: true, message: '入口站id不能为空', trigger: "blur" }
        ],
        inStation: [
          { required: true, message: '入口站不能为空', trigger: "blur" }
        ],
        inTime: [
          { required: true, message: '入口时间不能为空', trigger: "blur" }
        ],
        gantryStationId: [
          { required: true, message: '门架id不能为空', trigger: "blur" }
        ],
        gantrytStation: [
          { required: true, message: '门架名称不能为空', trigger: "blur" }
        ],
        gantryTime: [
          { required: true, message: '经过时间不能为空', trigger: "blur" }
        ],
        fileIds: [
          { required: true, message: '图片(附件ids)不能为空', trigger: "blur" }
        ],
        nextPassTime: [
          { required: true, message: '预计下一个通行时间不能为空', trigger: "blur" }
        ],
        nextPassType: [
          { required: true, message: '预计下一个通行类型不能为空', trigger: "change" }
        ],
        nextPassAddress: [
          { required: true, message: '预计下一个通行地址不能为空', trigger: "blur" }
        ],
        nextPassLongitude: [
          { required: true, message: '预计下一个通行经度不能为空', trigger: "blur" }
        ],
        nextPassLatitude: [
          { required: true, message: '预计下一个通行维度不能为空', trigger: "blur" }
        ],
        backCol1: [
          { required: true, message: '备用字段1不能为空', trigger: "blur" }
        ],
        backCol2: [
          { required: true, message: '备用字段2不能为空', trigger: "blur" }
        ],
        status: [
          { required: true, message: '状态（0正常1停用）不能为空', trigger: "blur" }
        ],
        tenantId: [
          { required: true, message: '租户单位ID不能为空', trigger: "blur" }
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
          this.uploadData.ids = ''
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
          this.submitForm();
        }
      });
    },
    // 提交方法 此时提交的参数应都处理完毕
    submitForm() {
      if (this.form.id) {
        updateCarwarning(this.form).then(response => {
          this.msgSuccess("修改成功");
          this.$emit('resSuccess')
        }).catch(err => {
          this.closeDialogLoading()
        });
      } else {
        addCarwarning(this.form).then(response => {
          this.msgSuccess("新增成功");
          this.$emit('resSuccess')
        }).catch(err => {
          this.closeDialogLoading()
        });
      }
    },
    // 修改时回显数据
    getData(id) {
      getCarwarning(id).then(response => {
        this.form = response.data;
        this.fetchList.list=this.form.trailFwqList||[]
        this.form.fileIdList = this.form.fileIds.split(',')
        this.form.trackJosn =  response.data.trackJosn ? JSON.parse(response.data.trackJosn) : {}
      })
    }
  },
}
</script>

<style lang='scss'></style>
