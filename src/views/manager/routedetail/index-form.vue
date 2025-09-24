<template>
  <div>
    <el-form ref="form" :model="form" :rules="rules" label-width="auto" id="form" @submit.native.prevent>
      <template v-if="!datFromDisabled">
        <el-row :gutter="20">
          <!-- <el-col :span="12">
            <el-form-item label="路线d" prop="routeId">
              <el-input style="width:100%;" :disabled="datFromDisabled" v-model="form.routeId" placeholder="请输入路线d" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="车辆id" prop="carId">
              <el-input style="width:100%;" :disabled="datFromDisabled" v-model="form.carId" placeholder="请输入车辆id" />
            </el-form-item>
          </el-col> -->
          <el-col :span="12">
            <el-form-item label="车牌号" prop="carNo">
              <el-input style="width:100%;" :disabled="datFromDisabled" v-model="form.carNo" placeholder="请输入车牌号" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="数据来源(1?架抓拍2收费站抓拍)3服务区抓拍)4省界抓拍)" prop="dataSource">
              <el-select style="width:100%;" :disabled="datFromDisabled" v-model="form.dataSource" :clearable="true" filterable placeholder="请选择数据来源(1?架抓拍2收费站抓拍)3服务区抓拍)4省界抓拍)">
                <el-option v-for="(item, index) in dataSourceDictList" :key="index" :label="item.dictLabel" :value="item.dictValue">
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="来源名称" prop="dataSourceName">
              <el-input style="width:100%;" :disabled="datFromDisabled" v-model="form.dataSourceName" placeholder="请输入来源名称" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="最后通行时间" prop="lastPassTime">
              <el-date-picker style="width:100%;" :disabled="datFromDisabled" v-model="form.lastPassTime" type="date" value-format="yyyy-MM-dd" placement="bottom-start" placeholder="最后通行时间">
              </el-date-picker>
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="最后通行图片" prop="lastPassPicture">
              <el-input style="width:100%;" :disabled="datFromDisabled" v-model="form.lastPassPicture" type="textarea" :autosize="{minRows:2}" placeholder="请输入最后通行图片" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="最后通行类型(1?架2收费拍)3服务区)" prop="lastPassType">
              <el-select style="width:100%;" :disabled="datFromDisabled" v-model="form.lastPassType" :clearable="true" filterable placeholder="请选择最后通行类型(1?架2收费拍)3服务区)">
                <el-option v-for="(item, index) in $column.dictTypeCamelCaseDictList" :key="index" :label="item.dictLabel" :value="item.dictValue">
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="最后通行地址" prop="lastPassAddress">
              <el-input style="width:100%;" :disabled="datFromDisabled" v-model="form.lastPassAddress" placeholder="请输入最后通行地址" />
            </el-form-item>
          </el-col>
          <!-- <el-col :span="12">
            <el-form-item label="最后通行经度" prop="lastPassLongitude">
              <el-input style="width:100%;" :disabled="datFromDisabled" v-model="form.lastPassLongitude" placeholder="请输入最后通行经度" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="最后通行维度" prop="lastPassLatitude">
              <el-input style="width:100%;" :disabled="datFromDisabled" v-model="form.lastPassLatitude" placeholder="请输入最后通行维度" />
            </el-form-item>
          </el-col> -->
          <el-col :span="12">
            <el-form-item label="⾏驶⽅向(1上行2下行3未知)" prop="lastPassCardirection">
              <el-select style="width:100%;" :disabled="datFromDisabled" v-model="form.lastPassCardirection" :clearable="true" filterable placeholder="请选择⾏驶⽅向(1上行2下行3未知)">
                <el-option v-for="(item, index) in cardirectionDictList" :key="index" :label="item.dictLabel" :value="item.dictValue">
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <!-- <el-col :span="12">
            <el-form-item label="管理中心路段id" prop="roadSectionId">
              <el-input style="width:100%;" :disabled="datFromDisabled" v-model="form.roadSectionId" placeholder="请输入管理中心路段id" />
            </el-form-item>
          </el-col> -->
          <el-col :span="12">
            <el-form-item label="管理中心路段名称" prop="roadSectionName">
              <el-input style="width:100%;" :disabled="datFromDisabled" v-model="form.roadSectionName" placeholder="请输入管理中心路段名称" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="预计下一个通行时间" prop="nextPassTime">
              <el-date-picker style="width:100%;" :disabled="datFromDisabled" v-model="form.nextPassTime" type="date" value-format="yyyy-MM-dd" placement="bottom-start" placeholder="预计下一个通行时间">
              </el-date-picker>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="预计下一个通行类型" prop="nextPassType">
              <el-select style="width:100%;" :disabled="datFromDisabled" v-model="form.nextPassType" :clearable="true" filterable placeholder="请选择预计下一个通行类型">
                <el-option v-for="(item, index) in $column.dictTypeCamelCaseDictList" :key="index" :label="item.dictLabel" :value="item.dictValue">
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="预计下一个通行地址" prop="nextPassAddress">
              <el-input style="width:100%;" :disabled="datFromDisabled" v-model="form.nextPassAddress" placeholder="请输入预计下一个通行地址" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="预计下一个通行经度" prop="nextPassLongitude">
              <el-input style="width:100%;" :disabled="datFromDisabled" v-model="form.nextPassLongitude" placeholder="请输入预计下一个通行经度" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="预计下一个通行维度" prop="nextPassLatitude">
              <el-input style="width:100%;" :disabled="datFromDisabled" v-model="form.nextPassLatitude" placeholder="请输入预计下一个通行维度" />
            </el-form-item>
          </el-col>
          <!-- <el-col :span="12">
            <el-form-item label="管理中心id" prop="orgId">
              <el-input style="width:100%;" :disabled="datFromDisabled" v-model="form.orgId" placeholder="请输入管理中心id" />
            </el-form-item>
          </el-col> -->
          <el-col :span="12">
            <el-form-item label="管理中心名称" prop="orgName">
              <el-input style="width:100%;" :disabled="datFromDisabled" v-model="form.orgName" placeholder="请输入管理中心名称" />
            </el-form-item>
          </el-col>
          <!-- <el-col :span="12">
            <el-form-item label="备用字段1" prop="backCol1">
              <el-input style="width:100%;" :disabled="datFromDisabled" v-model="form.backCol1" placeholder="请输入备用字段1" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="备用字段2" prop="backCol2">
              <el-input style="width:100%;" :disabled="datFromDisabled" v-model="form.backCol2" placeholder="请输入备用字段2" />
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="备注" prop="remark">
              <el-input style="width:100%;" :disabled="datFromDisabled" v-model="form.remark" type="textarea" :autosize="{minRows:2}" placeholder="请输入备注" />
            </el-form-item>
          </el-col> -->
        </el-row>
      </template>
      <template v-else>
        <el-descriptions :column="2" border :label-style="{width:'200px'}">
          <el-descriptions-item>
            <template slot="label">
              路线d
            </template>
            <span>{{ form.routeId }}</span>
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              车辆id
            </template>
            <span>{{ form.carId }}</span>
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              车牌号
            </template>
            <span>{{ form.carNo }}</span>
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              数据来源(1?架抓拍2收费站抓拍)3服务区抓拍)4省界抓拍)
            </template>
            <span>{{ form.dataSource }}</span>
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              来源名称
            </template>
            <span>{{ form.dataSourceName }}</span>
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              最后通行时间
            </template>
            <span>{{ form.lastPassTime }}</span>
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              最后通行图片
            </template>
            <span>{{ form.lastPassPicture }}</span>
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              最后通行类型(1?架2收费拍)3服务区)
            </template>
            <span>{{ form.lastPassType }}</span>
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              最后通行地址
            </template>
            <span>{{ form.lastPassAddress }}</span>
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              最后通行经度
            </template>
            <span>{{ form.lastPassLongitude }}</span>
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              最后通行维度
            </template>
            <span>{{ form.lastPassLatitude }}</span>
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              ⾏驶⽅向(1上行2下行3未知)
            </template>
            <span>{{ form.lastPassCardirection }}</span>
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              管理中心路段id
            </template>
            <span>{{ form.roadSectionId }}</span>
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              管理中心路段名称
            </template>
            <span>{{ form.roadSectionName }}</span>
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              预计下一个通行时间
            </template>
            <span>{{ form.nextPassTime }}</span>
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              预计下一个通行类型
            </template>
            <span>{{ form.nextPassType }}</span>
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              预计下一个通行地址
            </template>
            <span>{{ form.nextPassAddress }}</span>
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              预计下一个通行经度
            </template>
            <span>{{ form.nextPassLongitude }}</span>
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              预计下一个通行维度
            </template>
            <span>{{ form.nextPassLatitude }}</span>
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              管理中心id
            </template>
            <span>{{ form.orgId }}</span>
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              管理中心名称
            </template>
            <span>{{ form.orgName }}</span>
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              备用字段1
            </template>
            <span>{{ form.backCol1 }}</span>
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              备用字段2
            </template>
            <span>{{ form.backCol2 }}</span>
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              备注
            </template>
            <span>{{ form.remark }}</span>
          </el-descriptions-item>
        </el-descriptions>
      </template>
    </el-form>

  </div>
</template>

<script>
import { getRoutedetail, addRoutedetail, updateRoutedetail } from "@/api/manager/routedetail";
import { dialogLoading } from '@/mixins/dialogLoading.js'

export default {
  mixins: [dialogLoading],
  components: {
  },
  created() {
    this.getDictMore("data_source,cardirection").then((response) => {
      this.dataSourceDictList = response.data.data_source
      this.cardirectionDictList = response.data.cardirection
    });
  },
  mounted() {
  },
  data() {
    return {
      flag: '',
      dataSourceDictList: [],
      cardirectionDictList: [],
      dataSourceList: [],
      lastPassTypeList: [],
      lastPassCardirectionList: [],
      nextPassTypeList: [],
      datFromDisabled: false,
      form: {
        id: null,
        routeId: null,
        carId: null,
        carNo: null,
        dataSource: null,
        dataSourceName: null,
        lastPassTime: null,
        lastPassPicture: null,
        lastPassType: null,
        lastPassAddress: null,
        lastPassLongitude: null,
        lastPassLatitude: null,
        lastPassCardirection: null,
        roadSectionId: null,
        roadSectionName: null,
        nextPassTime: null,
        nextPassType: null,
        nextPassAddress: null,
        nextPassLongitude: null,
        nextPassLatitude: null,
        orgId: null,
        orgName: null,
        backCol1: null,
        backCol2: null,
        remark: null,
        status: null,
      },
      // 表单校验
      rules: {
        routeId: [
          { required: true, message: '路线d不能为空', trigger: "blur" }
        ],
        carId: [
          { required: true, message: '车辆id不能为空', trigger: "blur" }
        ],
        carNo: [
          { required: true, message: '车牌号不能为空', trigger: "blur" }
        ],
        dataSource: [
          { required: true, message: '数据来源(1?架抓拍2收费站抓拍)3服务区抓拍)4省界抓拍)不能为空', trigger: "change" }
        ],
        dataSourceName: [
          { required: true, message: '来源名称不能为空', trigger: "blur" }
        ],
        lastPassTime: [
          { required: true, message: '最后通行时间不能为空', trigger: "blur" }
        ],
        lastPassPicture: [
          { required: true, message: '最后通行图片不能为空', trigger: "blur" }
        ],
        lastPassType: [
          { required: true, message: '最后通行类型(1?架2收费拍)3服务区)不能为空', trigger: "change" }
        ],
        lastPassAddress: [
          { required: true, message: '最后通行地址不能为空', trigger: "blur" }
        ],
        lastPassLongitude: [
          { required: true, message: '最后通行经度不能为空', trigger: "blur" }
        ],
        lastPassLatitude: [
          { required: true, message: '最后通行维度不能为空', trigger: "blur" }
        ],
        lastPassCardirection: [
          { required: true, message: '⾏驶⽅向(1上行2下行3未知)不能为空', trigger: "change" }
        ],
        roadSectionId: [
          { required: true, message: '管理中心路段id不能为空', trigger: "blur" }
        ],
        roadSectionName: [
          { required: true, message: '管理中心路段名称不能为空', trigger: "blur" }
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
        orgId: [
          { required: true, message: '管理中心id不能为空', trigger: "blur" }
        ],
        orgName: [
          { required: true, message: '管理中心名称不能为空', trigger: "blur" }
        ],
        backCol1: [
          { required: true, message: '备用字段1不能为空', trigger: "blur" }
        ],
        backCol2: [
          { required: true, message: '备用字段2不能为空', trigger: "blur" }
        ],
        remark: [
          { required: true, message: '备注不能为空', trigger: "blur" }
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
        updateRoutedetail(this.form).then(response => {
          this.msgSuccess("修改成功");
          this.$emit('resSuccess')
        }).catch(err => {
          this.closeDialogLoading()
        });
      } else {
        addRoutedetail(this.form).then(response => {
          this.msgSuccess("新增成功");
          this.$emit('resSuccess')
        }).catch(err => {
          this.closeDialogLoading()
        });
      }
    },
    // 修改时回显数据
    getData(id) {
      getRoutedetail(id).then(response => {
        this.form = response.data;
      })
    }
  },
}
</script>

<style lang='scss'>
</style>
