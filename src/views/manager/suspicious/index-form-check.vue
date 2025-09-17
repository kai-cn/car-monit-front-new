<template>
  <div>
    <el-form ref="form" :model="form" :rules="rules" label-width="auto" id="formBox" @submit.native.prevent>

      <template>
        <div class="max_tan_cheliang">
          <div class="cheliang_hander">
            <span>车辆信息</span>
          </div>
          <div class="cheliang_list">
            <div class="cheliang_list_item" style="width: 25%;">
              <div class="cheliang_list_item_left">车牌颜色：</div>
              <div class="cheliang_list_item_right">{{ this.getTableDic(this.plateColorDictList, form.plateColor)}}</div>
            </div>
            <div class="cheliang_list_item" style="width: 25%;">
              <div class="cheliang_list_item_left">车牌号：</div>
              <div class="cheliang_list_item_right">{{ form.carNo }}</div>
            </div>
            <div class="cheliang_list_item" style="width: 25%;">
              <div class="cheliang_list_item_left">车型：</div>
              <div class="cheliang_list_item_right">{{ this.getTableDic(this.carTypeDictList, form.carType)}}</div>
            </div>
            <div class="cheliang_list_item" style="width: 25%;">
              <div class="cheliang_list_item_left">车种：</div>
              <div class="cheliang_list_item_right">{{this.getTableDic(this.carVehicleDictList,form.carVehicle)}}</div>
            </div>
          </div>
          <div class="cheliang_list">
            <div class="cheliang_list_item" style="width: 25%;">
              <div class="cheliang_list_item_left">轴数：</div>
              <div class="cheliang_list_item_right">{{ form.carNum }}</div>
            </div>

            <div class="cheliang_list_item" style="width: 25%;">
              <div class="cheliang_list_item_left">逃费类型：</div>
              <div class="cheliang_list_item_right">{{ this.getTableDicMore(this.escapedTypeDictList, form.escapedType)}}</div>
            </div>
          </div>

          <div class="cheliang_list">
            <div class="cheliang_list_item" style="width: 100%;">
              <div class="cheliang_list_item_left">备注：</div>
              <div class="cheliang_list_item_right">{{ form.remark }}</div>
            </div>
          </div>

        </div>

        <div class="max_tan_cheliang">
          <div class="cheliang_hander">
            <span>通行信息</span>
          </div>
          <div class="cheliang_list">
            <div class="cheliang_list_item">
              <div class="cheliang_list_item_left">所属路段：</div>
              <div class="cheliang_list_item_right">{{ form.sectionName}}</div>
            </div>
            <div class="cheliang_list_item">
              <div class="cheliang_list_item_left">通行标识：</div>
              <div class="cheliang_list_item_right">{{ this.getTableDic(this.runTypeDictList, form.passType)}}</div>
            </div>
            <div class="cheliang_list_item">
              <div class="cheliang_list_item_left">异常通行门架次数：</div>
              <div class="cheliang_list_item_right">{{ form.escapedNum }}</div>
            </div>

          </div>
          <div class="cheliang_list">
            <div class="cheliang_list_item">
              <div class="cheliang_list_item_left">起始门架：</div>
              <div class="cheliang_list_item_right">{{ form.gantrytStation }}</div>
            </div>
            <div class="cheliang_list_item">
              <div class="cheliang_list_item_left">起始经过时间：</div>
              <div class="cheliang_list_item_right">{{ form.gantryTime }}</div>
            </div>

            <div class="cheliang_list_item">
              <div class="cheliang_list_item_left">终止门架：</div>
              <div class="cheliang_list_item_right">{{ form.outGantrytStation }}</div>
            </div>
            <div class="cheliang_list_item">
              <div class="cheliang_list_item_left">终止经过时间：</div>
              <div class="cheliang_list_item_right">{{ form.outGantryTime }}</div>
            </div>
          </div>

        </div>

      </template>

      <template>

        <el-row :gutter="24">
          <div class="form_hander" style="margin-top: 20px;">核实信息</div>
          <el-col :span="24">
            <el-form-item label="核实结果" prop="isExcept">
              <el-radio-group v-model="form.isExcept" class="check-radio-group">
                <el-radio v-for="(item, index) in checkResultArr" :key="index" :label="item.value">{{ item.label }}
                </el-radio>
              </el-radio-group>
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="备注">
              <el-input style="width:100%;" v-model="form.exceptRemark" type="textarea" :autosize="{minRows:2}" placeholder="请输入备注" />
            </el-form-item>
          </el-col>
          <el-col :span="24" v-if="form.isExcept === '1'">
            <el-form-item label="证明材料">
              <CustomUpload ref="uploadRef" v-bind="uploadData" />
            </el-form-item>
          </el-col>

        </el-row>
        <el-row :gutter="24" v-if="form.isExcept === '1'">
          <el-col :span="24">
            <editTable v-bind="fetchList" @inputFn="inputChange" />
          </el-col>
        </el-row>

      </template>

    </el-form>

  </div>
</template>

<script>
import { getSuspicious, checkSuspicious } from "@/api/manager/suspicious";
import { dialogLoading } from '@/mixins/dialogLoading.js'
import CustomUpload from '@/components/upload/customUpload.vue'
import editTable from '@/components/table/editTable';
import xTable from "@/components/table/xTable";
import { transformZero } from '@/utils'

export default {
  mixins: [dialogLoading],
  components: {
    CustomUpload, editTable, xTable
  },
  created() {
    this.getDictMore("car_type,car_vehicle,escaped_type,is_sf,car_color,data_source,cardirection,plate_color,run_type").then((response) => {
      this.carTypeDictList = response.data.car_type
      this.carVehicleDictList = response.data.car_vehicle
      this.escapedTypeDictList = response.data.escaped_type
      this.isSfDictList = response.data.is_sf
      this.carColorDictList = response.data.car_color
      this.dataSourceDictList = response.data.data_source
      this.cardirectionDictList = response.data.cardirection
      this.plateColorDictList = response.data.plate_color
      this.runTypeDictList = response.data.run_type

      this.fetchList.tableHeader.map((item) => {
        if (item.name === 'escapedType') {
          item.selectTable.Dict = this.escapedTypeDictList
        }
      })

    });
  },
  mounted() {
  },
  data() {
    return {
      checkResultArr: [
        { label: "确认逃费", value: "1" },
        { label: "无逃费", value: "0" },
      ],
      selectGantryType: '',
      gantryShow: false,
      sectionShow: false,
      uploadData: {
        accept: '.xlsx,.xls,.pdf,.doc,.docx,.png,.jpg,.jpeg,.zip,.jar,.rar',
        uploadBtnShow: false,
        isView: false,
        ids: '',
        limit: 5,
      },
      flag: '',
      carTypeDictList: [],
      carVehicleDictList: [],
      escapedTypeDictList: [],
      isSfDictList: [],
      carColorDictList: [],
      dataSourceDictList: [],
      cardirectionDictList: [],
      plateColorDictList: [],
      runTypeDictList: [],
      datFromDisabled: false,
      form: {
        id: null,
        plateColor: null,
        carNo: null,
        carType: null,
        carVehicle: null,
        carNum: null,
        passType: null,
        inStationId: null,
        inStation: null,
        inTime: null,
        outStationId: null,
        outStation: null,
        outTime: null,
        gantryStationId: null,
        gantrytStation: null,
        gantryTime: null,
        fileIds: null,
        outGantryStationId: null,
        outGantrytStation: null,
        outGantryTime: null,
        outFileIds: null,
        escapedType: null,
        escapedTypeName: null,
        escapedNum: null,
        isExcept: null,
        exceptRemark: null,
        exceptFileIds: null,
        checkStatus: null,
        orgId: null,
        orgName: null,
        isWhite: null,
        whiteRemark: null,
        whiteFileIds: null,
        roadCode: null,
        roadName: null,
        sectionCode: null,
        sectionName: null,
        trackJosn: null,
        backCol1: null,
        backCol2: null,
        remark: null,
        status: null,
        checkList: [],
      },
      // 处理信息
      fetchList: {
        list: [],
        isMultiple: false,
        typeIndex: true,
        tableHeader: [
          { label: '逃费类型', name: 'escapedType', show: true, selectTable: { show: true, Dict: [] } },
          { label: '收费金额（元）', name: 'chargeAmount', show: true, editTable: true, type: 'number' },
          { label: '应缴金额（元）', name: 'totalAmount', show: true, editTable: true, type: 'number' },
          { label: '差额（元）', name: 'difAmount', show: true },
        ],
        total: 0,
        operates: {
          show: true,
          fixed: "right",
          list: [
            {
              label: '删除', type: 'text', icon: 'el-icon-delete', size: 'mini', method: (index, row) => {
                this.childDelete(index, row)
              }
            }
          ]
        },
        title: {
          show: true,
          list: [
            {
              label: '新增', icon: 'el-cion-plus', size: 'mini', method: () => {
                this.add()
              }
            },
          ]
        }
      },
      // 表单校验
      rules: {
        isExcept: [
          { required: true, message: '核实结果不能为空', trigger: "blur" }
        ],
        exceptRemark: [
          { required: true, message: '备注不能为空', trigger: "blur" }
        ],
      },
    }
  },
  methods: {
    inputChange(obj) {
      this.fetchList.list[obj.$index]["difAmount"] = (transformZero(obj.row.totalAmount) - transformZero(obj.row.chargeAmount)).toFixed(2);
    },
    init({ flag, id }) {
      this.flag = flag
      let o = {
        'check': () => {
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
          if (this.form.isExcept === '1') {

            let arr = this.fetchList.list;
            if (arr.length == 0) {
              this.$notify.closeAll();
              this.$notify.warning('逃费列表不能为空！');
              this.closeDialogLoading();
              return false
            }
            for (let i = 0; i < arr.length; i++) {
              if (arr[i].escapedType === '') {
                this.$notify.closeAll();
                this.$notify.warning('第' + (i + 1) + '行，逃费类型不能为空！');
                this.closeDialogLoading();
                return false
              }

              if (arr[i].chargeAmount === null || arr[i].chargeAmount === '') {
                this.$notify.closeAll();
                this.$notify.warning('第' + (i + 1) + '行，收费金额不能为空！');
                this.closeDialogLoading();
                return false
              }

              if (arr[i].totalAmount === null || arr[i].totalAmount === '') {
                this.$notify.closeAll();
                this.$notify.warning('第' + (i + 1) + '行，应缴金额不能为空！');
                this.closeDialogLoading();
                return false
              }

              if (arr[i].difAmount === null || arr[i].difAmount === '') {
                this.$notify.closeAll();
                this.$notify.warning('第' + (i + 1) + '行，差额不能为空！');
                this.closeDialogLoading();
                return false
              }
            }

            this.$refs.uploadRef.submitUpload().then((ids) => {
              this.form.exceptFileIds = ids || "";
              this.submitForm();
            }).catch((err) => {
              this.closeDialogLoading();
            });
          } else {
            this.submitForm();
          }
        }
      });
    },
    // 提交方法 此时提交的参数应都处理完毕
    submitForm() {
      this.form.checkList = this.fetchList.list
      this.form.escapedType = '';
      checkSuspicious(this.form).then(response => {
        this.msgSuccess("核实成功");
        this.$emit('zjResSuccess')
      }).finally(err => {
        this.closeDialogLoading()
      });
    },
    // 修改时回显数据
    getData(id) {
      getSuspicious(id).then(response => {
        this.form = response.data;
        this.form.escapedType = this.form.escapedType ? this.form.escapedType.split(',') : [];
        // 回显附件
        this.uploadData.ids = this.form.exceptFileIds || '';
        this.fetchList.list = this.form.checkList;
      })
    },

    add() {
      this.fetchList.list.push({
        escapedType: '',
        chargeAmount: '',
        totalAmount: '',
        difAmount: '',
      })
    },
    // 子表删除当前行
    childDelete(i, row) {
      this.fetchList.list.splice(i, 1);
    },

  },
}
</script>

 <style lang='scss'>
#formBox {
  .process_hader {
    display: flex;
    flex-direction: row;
    height: 40px;
    width: 100%;
    color: #fff;

    .process_hader_item {
      flex: 1;
      text-align: center;
      line-height: 40px;
      font-family: Microsoft YaHei;
      font-weight: 400;
      font-size: 14px;
    }
    .process_hader_caozuo {
      width: 100px;
      text-align: center;
      line-height: 40px;
    }
  }
  .process_center {
    display: flex;
    flex-direction: row;
    line-height: 40px;
    margin: 10px 0;
    // border: 1px solid #ccc;
    .process_center_item {
      flex: 1;
      padding: 5px 20px;
      box-sizing: border-box;
      display: flex;
      justify-content: center;
      align-items: center;
    }
    .process_center_caozuo {
      width: 100px;
      display: flex;
      justify-content: center;
      align-items: center;
    }
  }
  .form_hander {
    font-family: Microsoft YaHei;
    font-weight: bold;
    font-size: 16px;
    color: #333333;
    margin-bottom: 20px;
  }
  .cheliang_list_free {
    width: 100%;
    display: flex;
    flex-direction: row;
    align-items: center;
    margin-bottom: 15px;
    .cheliang_list_item {
      width: 50%;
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
}
</style>
 