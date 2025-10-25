<template>
  <div>
    <el-form ref="form" :model="form" :rules="rules" label-width="auto" id="form" @submit.native.prevent>
      <template v-if="!datFromDisabled">
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="车牌颜色" prop="plateColor">
              <el-select style="width:100%;" :disabled="datFromDisabled" v-model="form.plateColor" :clearable="true"
                filterable placeholder="请选择车型">
                <el-option v-for="(item, index) in plateColorDictList" :key="index" :label="item.dictLabel"
                  :value="item.dictValue">
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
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
            <el-form-item label="车种">
              <el-select style="width:100%;" :disabled="datFromDisabled" v-model="form.carVehicle" :clearable="true"
                filterable placeholder="请选择车种">
                <el-option v-for="(item, index) in carVehicleDictList" :key="index" :label="item.dictLabel"
                  :value="item.dictValue">
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="轴数">
              <el-input style="width:100%;" :disabled="datFromDisabled" type="number" v-model="form.carNum"
                placeholder="请输入轴数" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="逃费类型" prop="escapedType">
              <el-select style="width:100%;" :disabled="datFromDisabled" multiple v-model="form.escapedType"
                :clearable="true" filterable placeholder="请选择逃费类型">
                <el-option v-for="(item, index) in escapedTypeDictList" :key="index" :label="item.dictLabel"
                  :value="item.dictValue">
                </el-option>
              </el-select>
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
            <el-form-item label="逃费金额（元）" prop="escapedAmount">
              <el-input style="width:100%;" :disabled="datFromDisabled" v-model="form.escapedAmount"
                placeholder="请输入逃费金额（元）" type="number" />
            </el-form-item>
          </el-col>

          <el-col :span="24">
            <el-form-item label="图片">
              <CustomUpload ref="uploadRef" v-bind="uploadData" />
            </el-form-item>
          </el-col>

          <el-col :span="24">
            <el-form-item label="备注">
              <el-input style="width:100%;" :disabled="datFromDisabled" v-model="form.remark" type="textarea"
                :autosize="{ minRows: 2 }" placeholder="请输入备注" />
            </el-form-item>
          </el-col>
        </el-row>
      </template>
      <template v-else>
        <div class="max_tan_cheliang">
          <div class="cheliang_hander">
            <!-- <img class="cheliang_hander_img" src="@/assets/images/bigScreen/zdcl.png" alt="" srcset=""> -->
            <span>车辆信息</span>
            <el-button type="danger" size="mini" @click="doZj()">追缴</el-button>
          </div>
          <div class="cheliang_list">
            <div class="cheliang_list_item">
              <div class="cheliang_list_item_left">车牌颜色：</div>
              <div class="cheliang_list_item_right">{{ this.getTableDic(this.plateColorDictList, form.plateColor) }}
              </div>
            </div>
            <div class="cheliang_list_item">
              <div class="cheliang_list_item_left">车牌号：</div>
              <div class="cheliang_list_item_right">{{ form.carNo }}</div>
            </div>
            <div class="cheliang_list_item">
              <div class="cheliang_list_item_left">车型：</div>
              <div class="cheliang_list_item_right">{{ this.getTableDic(this.carTypeDictList, form.carType) }}</div>
            </div>
            <div class="cheliang_list_item">
              <div class="cheliang_list_item_left">车种：</div>
              <div class="cheliang_list_item_right">{{ this.getTableDic(this.carVehicleDictList, form.carVehicle) }}
              </div>
            </div>
          </div>
          <div class="cheliang_list">
            <div class="cheliang_list_item">
              <div class="cheliang_list_item_left">轴数：</div>
              <div class="cheliang_list_item_right">{{ form.carNum }}</div>
            </div>

            <div class="cheliang_list_item">
              <div class="cheliang_list_item_left">逃费类型：</div>
              <div class="cheliang_list_item_right">{{ this.getTableDicMore(this.escapedTypeDictList,
                form.escapedType) }}</div>
            </div>

            <!-- <div class="cheliang_list_item">
              <div class="cheliang_list_item_left">车辆实时状态：</div>
              <div class="cheliang_list_item_right">{{ this.getTableDic(this.carRunStatusDictList, form.status)}}</div>
            </div> -->

          </div>

          <div class="cheliang_list">
            <div class="cheliang_list_item" style="width: 100%;">
              <div class="cheliang_list_item_left">备注：</div>
              <div class="cheliang_list_item_right">{{ form.remark }}</div>
            </div>
          </div>

          <div class="cheliang_list">
            <div class="cheliang_list_item" style="width: 100%;">
              <div class="cheliang_list_item_left">图片：</div>
              <div class="cheliang_list_item_right">
                <CustomUpload ref="uploadRef" v-bind="uploadData" />
              </div>
            </div>
          </div>
        </div>

      </template>

      <el-tabs v-model="activeName" @tab-click="handleTabsClick" v-if="flag == 'edit' || flag == 'view'">
        <el-tab-pane v-for="(item) in options" :label="item.label" :name="item.name" :key="item.name"></el-tab-pane>
      </el-tabs>
      <component :is="activeName" :ref="activeName" :activeName="activeName" :key="nowMs"
        @refreshDataList="resetDataList" v-if="flag == 'edit' || flag == 'view'" />

    </el-form>

  </div>
</template>

<script>
import { getCarinfo, addCarinfo, updateCarinfo } from "@/api/manager/carinfo";
import { dialogLoading } from '@/mixins/dialogLoading.js'
import CustomUpload from '@/components/upload/customUpload.vue'
import tab1 from '@/views/manager/cartrackinfo/index-car6.vue'
import tab2 from '@/views/manager/cartrackinfo/index-car.vue'
import tab3 from '@/views/manager/exceptrecord/index-car.vue'
import tab4 from '@/views/manager/confimfree/index-car.vue'
import tab5 from '@/views/manager/suspicious/index-car.vue'
export default {
  mixins: [dialogLoading],
  components: {
    CustomUpload, tab1, tab3, tab4, tab5, tab2
  },
  created() {
    this.getDictMore("car_type,car_vehicle,escaped_type,is_sf,car_color,data_source,cardirection,plate_color,car_run_status").then((response) => {
      this.carTypeDictList = response.data.car_type
      this.carVehicleDictList = response.data.car_vehicle
      this.escapedTypeDictList = response.data.escaped_type
      this.isSfDictList = response.data.is_sf
      this.carColorDictList = response.data.car_color
      this.dataSourceDictList = response.data.data_source
      this.cardirectionDictList = response.data.cardirection
      this.plateColorDictList = response.data.plate_color
      this.carRunStatusDictList = response.data.car_run_status
    });
  },
  mounted() {
  },
  data() {
    return {
      activeName: 'tab1',
      options: [
        {
          label: '实时轨迹',
          name: "tab1",
          color: '#F7A35C'

        },
        {
          label: '历史轨迹',
          name: "tab2",
          color: '#F7A35C'

        },
        {
          label: '车辆追缴单',
          name: "tab3",
          color: '#7ACC95'
        },
        {
          label: '补缴明细单',
          name: "tab4",
          color: '#848DCA'
        },
        {
          label: '证据资料',
          name: "tab5",
          color: '#848DCA'
        },

      ],
      uploadData: {
        accept: '.xlsx,.xls,.pdf,.doc,.docx,.png,.jpg,.jpeg,.zip,.jar,.rar',
        uploadBtnShow: false,
        isView: false,
        ids: '',
        limit: 5,
      },
      flag: '',
      nowMs: '',
      others: '',
      carTypeDictList: [],
      carVehicleDictList: [],
      escapedTypeDictList: [],
      isSfDictList: [],
      carColorDictList: [],
      dataSourceDictList: [],
      cardirectionDictList: [],
      carTypeList: [],
      carVehicleList: [],
      escapedTypeList: [],
      isWhiteList: [],
      plateColorList: [],
      plateTypeList: [],
      carColorList: [],
      dataSourceList: [],
      lastPassTypeList: [],
      lastPassCardirectionList: [],
      nextPassTypeList: [],
      plateColorDictList: [],
      carRunStatusDictList: [],
      datFromDisabled: false,
      form: {
        id: null,
        carNo: null,
        carType: null,
        carVehicle: null,
        carNum: null,
        escapedType: [],
        escapedTypeName: null,
        escapedAmount: null,
        escapedNum: null,
        returnAmount: null,
        isWhite: null,
        whiteRemark: null,
        fileIds: null,
        brand: null,
        plateColor: null,
        plateType: null,
        carColor: null,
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
        linkName: null,
        linkPhone: null,
        backCol1: null,
        backCol2: null,
        remark: null,
        status: null,
      },
      // 表单校验
      rules: {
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
        escapedType: [
          { required: true, message: '逃费类型不能为空', trigger: "change" }
        ],
        escapedTypeName: [
          { required: true, message: '逃费类型名称不能为空', trigger: "blur" }
        ],
        escapedAmount: [
          { required: true, message: '逃费金额（元）不能为空', trigger: "blur" }
        ],
        escapedNum: [
          { required: true, message: '逃费次数(反改)不能为空', trigger: "blur" }
        ],
        returnAmount: [
          { required: true, message: '累计追缴金额（元）不能为空', trigger: "blur" }
        ],
        isWhite: [
          { required: true, message: '是否在白名单不能为空', trigger: "change" }
        ],
        whiteRemark: [
          { required: true, message: '白名单原因不能为空', trigger: "blur" }
        ],
        fileIds: [
          { required: true, message: '图片不能为空', trigger: "blur" }
        ],
        brand: [
          { required: true, message: '车辆品牌不能为空', trigger: "blur" }
        ],
        plateColor: [
          { required: true, message: '车牌颜色不能为空', trigger: "change" }
        ],
        plateType: [
          { required: true, message: '车牌类型不能为空', trigger: "change" }
        ],
        carColor: [
          { required: true, message: '车辆颜色不能为空', trigger: "change" }
        ],
        dataSource: [
          { required: true, message: '数据来源不能为空', trigger: "change" }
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
          { required: true, message: '最后通行类型不能为空', trigger: "change" }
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
          { required: true, message: '行驶方向不能为空', trigger: "change" }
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
        // backCol1: [
        //   { required: true, message: '备用字段1不能为空', trigger: "blur" }
        // ],
        // backCol2: [
        //   { required: true, message: '备用字段2不能为空', trigger: "blur" }
        // ],
        // remark: [
        //   { required: true, message: '备注不能为空', trigger: "blur" }
        // ],
        // status: [
        //   { required: true, message: '状态不能为空', trigger: "blur" }
        // ],
        // tenantId: [
        //   { required: true, message: '租户单位ID不能为空', trigger: "blur" }
        // ],
      },
    }
  },
  methods: {
    init({ flag, id, others }) {
      this.nowMs = Date.now()
      this.flag = flag
      this.others = ''
      if (others) {
        this.others = others
      }
      let o = {
        'add': () => {
          this.datFromDisabled = false
          // 附件
          this.uploadData.isView = false
          this.uploadData.ids = ''
        },
        'edit': () => {
          this.datFromDisabled = false
          // 附件
          this.uploadData.isView = false
          this.getData(id)
        },
        'view': () => {
          this.datFromDisabled = true
          // 附件
          this.uploadData.isView = true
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
          this.$refs.uploadRef.submitUpload().then((ids) => {
            this.form.fileIds = ids || "";
            this.submitForm();
          }).catch((err) => {
            this.closeDialogLoading();
          });
        }
      });
    },
    // 提交方法 此时提交的参数应都处理完毕
    submitForm() {

      let paras = { ...this.form };
      if (paras.escapedType && paras.escapedType.length > 0) {
        paras.escapedType = paras.escapedType.join(",");
      } else {
        paras.escapedType = '';
      }

      if (this.form.id) {
        updateCarinfo(paras).then(response => {
          this.msgSuccess("修改成功");
          this.$emit('resSuccess')
        }).catch(err => {
          this.closeDialogLoading()
        });
      } else {
        addCarinfo(paras).then(response => {
          this.msgSuccess("新增成功");
          this.$emit('resSuccess')
        }).catch(err => {
          this.closeDialogLoading()
        });
      }
    },
    // 修改时回显数据
    getData(id) {
      getCarinfo(id).then(response => {
        this.form = response.data;
        // if (this.form.status === '1') {
        //   this.activeName = 'tab1'
        // } else {
        //   this.activeName = 'tab2'
        // }
        // 回显附件
        this.uploadData.ids = this.form.fileIds || '';
        this.form.escapedType = this.form.escapedType ? this.form.escapedType.split(',') : [];
        if (this.form.status == 0) {
          this.activeName = 'tab2'
          this.options.map((item, i) => {
            if (item.label == '实时轨迹') {
              this.options.splice(i, 1)
            }
          })
        }
        this.$forceUpdate();
        if (this.others === 'zj') {
          this.doZj();
        } else {
          this.handleTabsClick();
        }
      })
    },
    handleTabsClick() {
      let paraFlag = 'view';
      if (this.flag === 'add' || this.flag === 'edit') {
        paraFlag = 'opt'
      }

      let paras = {
        "optFlag": paraFlag,
        "carId": this.form.id,
        "carNo": this.form.carNo,
        "plateColor": this.form.plateColor,
        "carType": this.form.carType,
        "carVehicle": this.form.carVehicle,
        "carNum": this.form.carNum,
        "status": this.form.status,
        "trailList": this.form.trailList,
      };
      if (this.$refs[this.activeName]) {
        this.$refs[this.activeName].openTable(paras);
      } else {
        this.$nextTick(() => {
          this.$refs[this.activeName].openTable(paras);
        })
      }
    },
    resetDataList() {

    },
    doZj() {
      this.activeName = 'tab3'
      let paras = {
        "optFlag": 'opt',
        "carId": this.form.id,
        "carNo": this.form.carNo,
        "plateColor": this.form.plateColor,
        "carType": this.form.carType,
        "carVehicle": this.form.carVehicle,
        "carNum": this.form.carNum,
        "status": this.form.status,
        "trailList": this.form.trailList,
      };
      if (this.$refs[this.activeName]) {
        this.$refs[this.activeName].openTable(paras);
      } else {
        this.$nextTick(() => {
          this.$refs[this.activeName].openTable(paras);
        })
      }
    }
  },
}
</script>

<style lang='scss'>
.max_tan_cheliang {
  padding: 10px 20px;
  box-sizing: border-box;
  background: #ffffff;
  //box-shadow: 0px 2px 10px 0px rgba(153, 153, 153, 0.2);
  border-radius: 2px;

  .cheliang_hander {
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-family: Microsoft YaHei;
    font-weight: bold;
    font-size: 14px;
    color: #000;
    margin-bottom: 20px;

    .cheliang_hander_img {
      width: 21px;
      height: 16px;
      margin-right: 8px;
    }
  }
}

.cheliang_list {
  display: flex;
  flex-direction: row;
  align-items: center;
  margin-bottom: 15px;

  .cheliang_list_item {
    width: 25%;
    display: flex;
    flex-direction: row;
    align-items: center;

    .cheliang_list_item_left {
      width: 120px;
      text-align: right;
      font-family: Microsoft YaHei;
      font-weight: 400;
      font-size: 14px;
      color: #666666;
    }

    .cheliang_list_item_right {
      flex: 1;
      text-align: left;
      padding-left: 5px;
      box-sizing: border-box;
      font-family: Microsoft YaHei;
      font-weight: 400;
      font-size: 14px;
      color: #666666;
    }
  }
}
</style>
