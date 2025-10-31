<template>
  <div id="heshi">
    <el-form ref="form" :model="form" :rules="rules" label-width="auto" id="formBox" @submit.native.prevent>

      <template>
        <div class="max_tan_cheliang">
          <div class="cheliang_hander">
            <span>车辆信息</span>
          </div>
          <el-row :gutter="24">
            <el-col :span="8">
              <el-form-item label="车牌颜色" prop="plateColor">
                <el-select style="width:100%;" :disabled="datFromDisabled" v-model="form.plateColor" :clearable="true" filterable placeholder="请选择车型">
                  <el-option v-for="(item, index) in plateColorDictList" :key="index" :label="item.dictLabel" :value="item.dictValue">
                  </el-option>
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="车牌号" prop="carNo">
                <el-input style="width:100%;" :disabled="datFromDisabled" v-model="form.carNo" placeholder="请输入车牌号" />
              </el-form-item>
            </el-col>

            <el-col :span="8">
              <el-form-item label="车型" prop="carType">
                <el-select style="width:100%;" :disabled="datFromDisabled" v-model="form.carType" :clearable="true" filterable placeholder="请选择车型">
                  <el-option v-for="(item, index) in carTypeDictList" :key="index" :label="item.dictLabel" :value="item.dictValue">
                  </el-option>
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="车种" prop="carVehicle">
                <el-select style="width:100%;" :disabled="datFromDisabled" v-model="form.carVehicle" :clearable="true" filterable placeholder="请选择车种">
                  <el-option v-for="(item, index) in carVehicleDictList" :key="index" :label="item.dictLabel" :value="item.dictValue">
                  </el-option>
                </el-select>
              </el-form-item>
            </el-col>

            <el-col :span="8">
              <el-form-item label="轴数">
                <el-input style="width:100%;" :disabled="datFromDisabled" v-model="form.carNum" placeholder="请输入轴数" type="number" />
              </el-form-item>
            </el-col>

            <el-col :span="8">
              <el-form-item label="通行标识">
                <el-select style="width:100%;" :disabled="datFromDisabled" v-model="form.passType" :clearable="true" filterable placeholder="请选择通行标识">
                  <el-option v-for="(item, index) in runTypeDictList" :key="index" :label="item.dictLabel" :value="item.dictValue">
                  </el-option>
                </el-select>
              </el-form-item>
            </el-col>

            <el-col :span="24">
              <el-form-item label="逃费类型">
                <el-select style="width:100%;" :disabled="datFromDisabled" multiple v-model="form.escapedType" :clearable="true" filterable placeholder="请选择逃费类型">
                  <el-option v-for="(item, index) in escapedTypeDictList" :key="index" :label="item.dictLabel" :value="item.dictValue">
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

        </div>

        <div class="max_tan_cheliang">
          <div class="cheliang_hander">
            <span>通行信息</span>
          </div>
          <!--  <div class="cheliang_list">
            <div class="cheliang_list_item" style="width: 33%;">
              <div class="cheliang_list_item_left">所属路段：</div>
              <div class="cheliang_list_item_right">{{ form.sectionName}}</div>
            </div>
            <div class="cheliang_list_item" style="width: 33%;">
              <div class="cheliang_list_item_left">通行标识：</div>
              <div class="cheliang_list_item_right">{{ this.getTableDic(this.runTypeDictList, form.passType)}}</div>
            </div>
            <div class="cheliang_list_item" style="width: 33%;">
              <div class="cheliang_list_item_left">异常通行门架次数：</div>
              <div class="cheliang_list_item_right">{{ form.escapedNum }}</div>
            </div>
            
          </div> -->

          <div class="cheliang_list">
            <div class="cheliang_list_item" style="width: 33%;">
              <div class="cheliang_list_item_left">入口站：</div>
              <div class="cheliang_list_item_right">{{ form.inStation }}</div>
            </div>
            <div class="cheliang_list_item" style="width: 33%;">
              <div class="cheliang_list_item_left">入口时间：</div>
              <div class="cheliang_list_item_right">{{ form.inTime }}</div>
            </div>

            <div class="cheliang_list_item" style="width: 33%;">
              <div class="cheliang_list_item_left">出口站：</div>
              <div class="cheliang_list_item_right">{{ form.outStation }}</div>
            </div>

          </div>

          <div class="cheliang_list">
            <div class="cheliang_list_item" style="width: 33%;">
              <div class="cheliang_list_item_left">出口时间：</div>
              <div class="cheliang_list_item_right">{{ form.outTime }}</div>
            </div>
            <div class="cheliang_list_item" style="width: 33%;">
              <div class="cheliang_list_item_left">起始门架：</div>
              <div class="cheliang_list_item_right">{{ form.gantrytStation }}</div>
            </div>
            <div class="cheliang_list_item" style="width: 33%;">
              <div class="cheliang_list_item_left">起始经过时间：</div>
              <div class="cheliang_list_item_right">{{ form.gantryTime }}</div>
            </div>
          </div>
          <div class="cheliang_list">
            <div class="cheliang_list_item" style="width: 33%;">
              <div class="cheliang_list_item_left">终止门架：</div>
              <div class="cheliang_list_item_right">{{ form.outGantrytStation }}</div>
            </div>
            <div class="cheliang_list_item" style="width: 33%;">
              <div class="cheliang_list_item_left">终止经过时间：</div>
              <div class="cheliang_list_item_right">{{ form.outGantryTime }}</div>
            </div>
            <div class="cheliang_list_item" style="width: 33%;">
              <div class="cheliang_list_item_left">轨迹查询：</div>
              <div class="cheliang_list_item_right" style="color: #01A2A8;cursor: pointer;" @click="chakan">查看</div>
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
              <el-input style="width:100%;" v-model="form.exceptRemark" type="textarea" :autosize="{ minRows: 2 }" placeholder="请输入备注" />
            </el-form-item>
          </el-col>

          <el-col :span="24" v-if="form.isExcept === '1'">
            <el-form-item label="证明材料">
              <el-button type="primary" size="mini" @click="imgList">选择抓拍图片</el-button>
              <CustomUpload ref="uploadRef" v-bind="uploadData" />
            </el-form-item>
          </el-col>

        </el-row>
        <div class="daofei">追缴清单</div>
        <el-row :gutter="24" v-if="form.isExcept === '1'">
          <el-col :span="24">
            <editTable v-bind="fetchList" @inputFn="inputChange" />
          </el-col>
        </el-row>

      </template>

    </el-form>
    <el-dialog title="请选择图片" :visible.sync="dialogVisible" width="70%" append-to-body v-if="dialogVisible">
      <el-table :data="imgInfoList" style="width: 100%;height: 500px;overflow-y: auto;">
        <el-table-column label="日期" width="200">
          <template slot-scope="scope">{{ scope.row.captureTime }}</template>
        </el-table-column>
        <el-table-column prop="devName" label="抓拍名称" width="240">
        </el-table-column>
        <el-table-column label="抓拍类型" width="240">
          <template slot-scope="scope">
            {{ stateNameObj[scope.row.stateType]  }}
          </template>
        </el-table-column>
        <el-table-column label="图片">
          <template slot-scope="scope">
            <div class="imgs_list">
              <passImg ref="passImgTable" :query="{ stateType:scope.row.stateType, pointUuid: scope.row.pointUuid, devName: scope.row.devName, captureTime: scope.row.captureTime,}" :choose="true"
                @mergeImageList="mergeImageList" @delImageList="delImageList"></passImg>
            </div>
          </template>
        </el-table-column>
      </el-table>
      <span slot="footer" class="dialog-footer">
        <el-button @click="dialogVisible = false">取 消</el-button>
        <el-button type="primary" @click="addUploadByUrl" v-loading="uploading">确 定</el-button>
      </span>
    </el-dialog>
    <!-- 历史轨迹 -->
    <div class="historical_trajectory" v-show="historicalShow">
      <div class="historical_trajectory_map">
        <div class="icon_pos" @click="historicalShow = false">
          <i class="el-icon-close " style="font-size: 24px;"></i>
        </div>
        <div class="historical_map">
          <!-- <markers :historyList="historyList" :total="total" :pageNum="pageNum" @getCurrentInfo="getCurrent" /> -->
          <mapText :markers="markers" :lineData="lineData" :isWhite="isWhite" @onClickGif="getMapItem" isLineFit @onMapClick="polyMarkerList = []" :isPoly="mapIsPoly"
            @onPolyMarkerClick="onPolyMarkerClick" @onClickLine="polyMarkerList = []">
            <div class="polyMarkerListBox" v-if="polyMarkerList && polyMarkerList.length">
              <div class="close el-icon-close" @click="polyMarkerList = []"></div>
              <div class="item" v-for="(v, i) in polyMarkerList" :key="i" @click="getMapItem(v)">
                {{ v.devName }}
              </div>
            </div>
          </mapText>
          <div class="equipment_pos equipment_pos_active" style="height: 240px;">
            <el-checkbox-group v-model="checkedCities" @change="handleCheckedCitiesChange">
              <div class="equipment_pos_item" v-for="item in equipmentList" :key="item.id">
                <img :src="item.img" class="equipment_pos_item_img" alt="" srcset="">
                <el-checkbox :label="item.stateType" :key="item.id">{{ item.title + ' ' + item.num }}</el-checkbox>
              </div>
            </el-checkbox-group>
          </div>
          <carLocus :deviceData="curData.trailDevCountBO" :timeList="carLocusTimeList" @onNodeView="getMapItem">
          </carLocus>
          <!-- <div class="markers_right_logo" :class="isImg?'':'isImg_active'" @click="addImgs"><span>{{ isImg?'轨迹展开1':'轨迹收起' }}</span> <img style="width: 12px;margin-left: 10px;" :src="isImg?zsImg:sqImg"
              alt="" srcset=""></div>
          <div class="markers_right" v-if="isImg">
            <el-timeline style="padding: 0;">
              <el-timeline-item v-for="(activity, index) in olMapMarkers" :key="index" :color="'#01A2A8'" :size="'normal'" :timestamp="activity.devName">
                {{activity.captureTime}}
              </el-timeline-item>
            </el-timeline>
          </div> -->
        </div>
      </div>
    </div>
    <div class="quey_pof" v-if="isMaxTan">
      <div class="quey_pof_center">
        <div class="pof_hander">
          <span class="pof_hander_size">{{ stateNameObj[stateFrom.stateType] }}</span>
          <img class="pof_hander_img" @click="isMaxTan = false" src="../../../assets/images/bigScreen/gbx.png" alt="" srcset="">
        </div>
        <!-- <div class="pof_list">
          <div class="pof_list_left">设备编号:</div>
          <div class="pof_list_right">{{ stateFrom.devCode }}</div>
        </div> -->
        <div class="pof_list">
          <div class="pof_list_left">设备名称:</div>
          <div class="pof_list_right">{{ stateFrom.devName }}</div>
        </div>
        <div class="pof_list">
          <div class="pof_list_left">抓拍时间:</div>
          <div class="pof_list_right">{{ stateFrom.captureTime }}</div>
        </div>
        <div class="pof_list">
          <!-- 经过图片 -->
          <div class="pof_list_left">图片:</div>
          <div class="pof_list_right">
            <passImg :query="{ stateType:stateFrom.stateType, pointUuid: stateFrom.id, captureTime: stateFrom.captureTime}"></passImg>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { getSuspicious, checkSuspicious, uploadByUrl } from "@/api/manager/suspicious";
import { dialogLoading } from '@/mixins/dialogLoading.js'
import CustomUpload from '@/components/upload/customUpload.vue'
import editTable from '@/components/table/editTable';
import xTable from "@/components/table/xTable";
import { transformZero } from '@/utils'
import mapText from '../../bigScreen/components/mapText.vue'
// import markers from '@/views/manager/routeinfo/markers.vue'
import carLocus from "@/components/carLocus"
import passImgByDialog from "@/components/passImg/passImgByDialog.vue";
import passImg from "@/components/passImg/passImg.vue";
export default {
  mixins: [dialogLoading],
  components: {
    CustomUpload, editTable, xTable, mapText, carLocus, passImg, passImgByDialog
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
      historicalShow: false,
      dialogVisible: false,
      imgInfoList: [],
      multipleSelection: [],
      uploading: false,
      olMapMarkers: [],
      isWhite: true,
      pageNum: 1,
      isMaxTan: false,
      mapIsPoly: true,//地图是否聚合
      polyMarkerList: [],
      lineData: {
        lineList: [{
          points: [

          ],
          color: '#01A2A8'
        }],
      },
      checkedCities: [],
      isMarkers: true,
      historyList: [],
      historyIndex: 0,
      stateTypeObj: {
        'BorderWeighingCapture': require('@/assets/images/logo/sjcz1.png'),
        'GantryCapture': require('@/assets/images/logo/mjsxt1.png'),
        'ProvCapture': require('@/assets/images/logo/sjzp1.png'),
        'ServiceAreaCapture': require('@/assets/images/logo/fwq1.png'),
        'StationCapture': require('@/assets/images/logo/sfz1.png'),
        'FeeStationEnter': require('@/assets/images/logo/gsrk1.png'),
        'FeeStationExit': require('@/assets/images/logo/gsck1.png'),
        'FeeRecord': require('@/assets/images/logo/kk1.png'),
      },
      stateNameObj: {
        'BorderWeighingCapture': '省界称重',
        'GantryCapture': '门架牌识',
        'ProvCapture': '省界抓拍',
        'ServiceAreaCapture': '服务区抓拍',
        'StationCapture': '收费站抓拍',
        'FeeStationEnter': '收费站入口流水',
        'FeeStationExit': '收费站出口流水',
        'FeeRecord': '门架流水',
      },
      colorObj: {
        0: '#01A2A8',
        1: 'yellow',
        2: 'pink',
        3: 'blue',
        4: '#999',
        5: 'red',
        6: '#000',
      },
      stateFrom: {
        stateType: null,
        captureTime: null,
        devCode: null,
        devName: null,
        imagesArry: [],
      },
      equipmentList: [
        { id: 1, title: '门架牌识', img: require('@/assets/images/logo/mjsxt.png'), check: true, stateType: 'GantryCapture', num: 0 },
        { id: 2, title: '省界抓拍', img: require('@/assets/images/logo/sjzp.png'), check: true, stateType: 'ProvCapture', num: 0 },
        { id: 3, title: '省界称重', img: require('@/assets/images/logo/sjcz.png'), check: true, stateType: 'BorderWeighingCapture', num: 0 },
        { id: 4, title: '服务区抓拍', img: require('@/assets/images/logo/fwq.png'), check: true, stateType: 'ServiceAreaCapture', num: 0 },
        { id: 5, title: '收费站抓拍', img: require('@/assets/images/logo/sfz.png'), check: true, stateType: 'StationCapture', num: 0 },
        { id: 6, title: '收费站入口流水', img: require('@/assets/images/logo/gsrk.png'), check: true, stateType: 'FeeStationEnter', num: 0 },
        { id: 7, title: '收费站出口流水', img: require('@/assets/images/logo/gsck.png'), check: true, stateType: 'FeeStationExit', num: 0 },
        { id: 8, title: '门架流水', img: require('@/assets/images/logo/kk.png'), check: true, stateType: 'FeeRecord', num: 0 },
      ],
      checkResultArr: [
        { label: "确认逃费", value: "1" },
        { label: "无逃费", value: "0" },
      ],
      selectGantryType: '',
      gantryShow: false,
      sectionShow: false,
      isImg: true,
      zsImg: require('@/assets/images/logo/zs.png'),
      sqImg: require('@/assets/images/logo/sq.png'),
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
        plateColor: [
          { required: true, message: '车牌颜色不能为空', trigger: "blur" }
        ],
        carNo: [
          { required: true, message: '车牌号不能为空', trigger: "blur" }
        ],
        carType: [
          { required: true, message: '车型不能为空', trigger: "change" }
        ],
        carVehicle: [
          { required: true, message: '车种不能为空', trigger: "blur" }
        ],
        carNum: [
          { required: true, message: '轴数不能为空', trigger: "blur" }
        ],
        isExcept: [
          { required: true, message: '核实结果不能为空', trigger: "blur" }
        ],
        exceptRemark: [
          { required: true, message: '备注不能为空', trigger: "blur" }
        ],
      },
    }
  },
  computed: {
    carLocusTimeList() {
      return this.olMapMarkers.filter(v => !v.type)
    },
    curData() {
      let defaultObj = {
        trailDevCountBO: {}
      }
      try {
        return this.historyList[this.historyIndex] || defaultObj
      } catch (error) {
        return defaultObj
      }
    },
    markers() {
      let markerList = this.olMapMarkers
      let d = this.historyList[this.historyIndex]?.tracks || null
      if (d) {
        console.log(d, '起点', [d.startLonDec, d.stratLatDec], '终点', [d.endLonDec, d.endLatDec])
        markerList.push({
          type: 'start_point',
          longitude: d.startLonDec,
          latitude: d.stratLatDec,
          devName: '起点',
          iconStyle: {
            img: require('@/assets/images/logo/start_point.png'),
            size: .9
          }
        }, {
          type: 'end_point',
          devName: '终点',
          longitude: d.endLonDec,
          latitude: d.endLatDec,
          iconStyle: {
            img: require('@/assets/images/logo/end_point.png'),
            size: .9
          }
        })
      }
      return markerList
    }
  },
  methods: {
    imgList() {
      this.multipleSelection = []
      this.dialogVisible = true
    },
    addImgs() {
      this.isImg = !this.isImg
    },
    mergeImageList(data) { // 选择图片后的回调
      this.multipleSelection.push(data)
    },
    delImageList(url) {
      const index = this.multipleSelection.findIndex(item => item.url === url)
      this.multipleSelection.splice(index, 1)
    },
    addUploadByUrl() {
      if(!this.multipleSelection || this.multipleSelection.length == 0) {
        this.$message.warning('请选择上传图片')
        return
      }
      this.uploading = true
      uploadByUrl({ list: this.multipleSelection }).then(res => {
        if (res.code == 200) {
          let curIdsArr = res.data.map((item) => item.id);
          if (curIdsArr) {
            if (curIdsArr.length > 0) {
              let uploadIds = curIdsArr.join();
              let oldIds = this.form.exceptFileIds;

              if (uploadIds) {
                if (oldIds) {
                  this.form.exceptFileIds = oldIds + "," + uploadIds
                } else {
                  this.form.exceptFileIds = uploadIds;
                }
                // 回显附件
                this.uploadData.ids = this.form.exceptFileIds || '';
              }
            }
          }
          this.msgSuccess("上传抓拍图片成功");
          this.dialogVisible = false
        }
      }).finally(() => {
        this.uploading = false
      })
    },
    onPolyMarkerClick(e) {
      console.log('聚合列表：', e)
      this.polyMarkerList = e
    },
    handleCheckedCitiesChange(value) {
      this.olMapMarkers = []
      this.equipmentList.map(item => {
        item.num = 0
      })
      if (value.length) {
        this.historyList[this.historyIndex].points.map(item => {
          value.map(kitm => {
            if (kitm == item.stateType) {
              this.olMapMarkers.push(item)
            }
          })
        })
        this.equipmentList.map(item => {
          this.olMapMarkers.map(kitm => {
            if (kitm.stateType == item.stateType) {
              item.num++
            }
          })
        })
      }
    },
    inputChange(obj) {
      this.fetchList.list[obj.$index]["difAmount"] = (transformZero(obj.row.totalAmount) - transformZero(obj.row.chargeAmount)).toFixed(2);
    },
    getCurrent(row) {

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
    // 地图显示隐藏
    getMapItem(row) {
      this.polyMarkerList = []
      if (['start_point', 'end_point'].includes(row.type)) return
      this.isMaxTan = true
      this.stateFrom = {
        id: row.pointUuid || row.id,
        stateType: row.stateType,
        captureTime: row.captureTime,
        devCode: row.devCode,
        devName: row.devName,
        imagesArry: row.imagesArry ? row.imagesArry.split(',') : [],
      }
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
              this.$notify.warning('追缴清单不能为空！');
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

              /* if (arr[i].difAmount === null || arr[i].difAmount === '') {
                this.$notify.closeAll();
                this.$notify.warning('第' + (i + 1) + '行，差额不能为空！');
                this.closeDialogLoading();
                return false
              } */


              if (arr[i].chargeAmount && arr[i].totalAmount) {
                if (arr[i].chargeAmount > arr[i].totalAmount) {
                  this.$notify.closeAll();
                  this.$notify.warning('第' + (i + 1) + '行，收费金额不能大于应缴金额！');
                  this.closeDialogLoading();
                  return false
                }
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
      let paras = { ...this.form };
      if (paras.escapedType && paras.escapedType.length > 0) {
        paras.escapedType = paras.escapedType.join(",");
      } else {
        paras.escapedType = '';
      }
      checkSuspicious(paras).then(response => {
        this.msgSuccess("核实成功");
        this.$emit('zjResSuccess')
      }).finally(err => {
        this.closeDialogLoading()
      });
    },
    // 查看历史轨迹
    chakan() {
      this.historicalShow = true
    },
    // 修改时回显数据
    getData(id) {
      getSuspicious(id).then(response => {
        this.form = response.data;
        this.form.escapedType = this.form.escapedType ? this.form.escapedType.split(',') : [];
        // 回显附件
        this.uploadData.ids = this.form.exceptFileIds || '';
        this.fetchList.list = this.form.checkList;
        this.trailList = response.data.trailList

        let parasTemp = this.trailList;

        for (let i = 0; i < parasTemp.length; i++) {
          let trailListChild = parasTemp[i].trailList;
          for (let z = 0; z < trailListChild.length; z++) {
            this.imgInfoList.push(trailListChild[z])
          }
        }
        if (this.imgInfoList.length) {
          this.imgInfoList.map(item => {
            item.imagesArryNew = item.imagesArry ? item.imagesArry.split(',') : []
          })
        }
        this.lineData.lineList = []
        this.olMapMarkers = []
        let lineList = []
        this.trailList.map((item, i) => {
          let arrObj = {
            points: [],
            raodTrailList: [],
            color: '#01A2A8',
            tracks: item.tracks,
            trailUuid: item.trailUuid,
            trailDevCountBO: item.trailDevCountBO
          }
          item.raodTrailList.map(jitm => {
            let paths = JSON.parse(jitm.paths)
            jitm.pathsList = []
            paths.map(sitm => {
              let objs = {
                latitude: sitm[1],
                longitude: sitm[0]
              }
              jitm.pathsList.push(objs)
            })
          })
          arrObj.raodTrailList = item.raodTrailList
          item.trailList.map(kitm => {
            let obj = {
              latitude: kitm.lat,
              longitude: kitm.lon,
              id: kitm.pointUuid,
              stateType: kitm.stateType,
              captureTime: kitm.captureTime,
              devCode: kitm.devCode,
              devName: kitm.devName,
              imagesArry: kitm.imagesArry,
              iconStyle: {
                img: this.stateTypeObj[kitm.stateType],
                opacity: 1,//图片透明度 default: 1
                size: {
                  StationCapture: .8,
                  FeeRecord: 1.3,
                  GantryCapture: .8
                }[kitm.stateType] || 1
              }
            }
            arrObj.points.push(obj)
          })
          if (arrObj.points.length) {
            lineList.push(arrObj)
          }
        })
        this.historyList = lineList
        this.checkedCities = ['BorderWeighingCapture', 'GantryCapture', 'ProvCapture', 'ServiceAreaCapture', 'StationCapture', 'FeeStationExit', 'FeeStationEnter', 'FeeRecord']
        this.historyIndex = 0
        if (lineList.length && lineList[0].points.length) {
          lineList[0].raodTrailList.map(item => {
            this.lineData.lineList.push({
              color: '#01A2A8',
              points: item.pathsList
            })
          })
          lineList[0].points.map(item => {
            this.olMapMarkers.push(item)
          })
          this.equipmentList.map(item => {
            this.olMapMarkers.map(kitm => {
              if (kitm.stateType == item.stateType) {
                item.num++
              }
            })
          })
        }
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
.imgs_list {
  display: flex;
  width: 100%;
  overflow: auto;
  padding: 10px;
  box-sizing: border-box;
  flex-wrap: wrap;

  .imgs_list_item {
    width: 100px;
    height: 100px;
    margin-right: 10px;
    margin-bottom: 10px;
  }
}

.polyMarkerListBox {
  // height: 220px;
  width: 180px;
  padding: 10px 0;
  box-sizing: border-box;
  position: relative;
  background-color: #fff;

  .close {
    position: absolute;
    right: -30px;
    top: -20px;
    cursor: pointer;
    font-size: 26px;
  }

  .item {
    height: 30px;
    text-align: center;
    line-height: 30px;
    border-bottom: 1px solid #ddd;
    margin-bottom: 10px;
    cursor: pointer;
  }
}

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
        width: 140px;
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

.daofei {
  width: 100%;
  line-height: 40px;
  text-align: center;
  font-size: 16px;
  color: #000;
  font-weight: 900;
}

.historical_trajectory {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.4);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 999;

  .historical_trajectory_map {
    width: 80%;
    height: 90%;
    background-color: #fff;
    border-radius: 20px;
    position: relative;

    .icon_pos {
      position: absolute;
      top: 10px;
      right: 20px;
      width: 36px;
      height: 36px;
      background-color: #ccc;
      border-radius: 50%;
      display: flex;
      justify-content: center;
      align-items: center;
      z-index: 999;
    }

    .historical_map {
      width: 100%;
      height: 100%;
      position: relative;
    }
  }
}

.markers_right {
  position: absolute;
  top: 5%;
  right: 20px;
  width: 240px;
  height: 80%;
  padding: 20px;
  background-color: #fff;
  overflow: auto;
}

.markers_right_logo {
  position: absolute;
  top: 5%;
  right: 270px;
  width: 100px;
  height: 30px;
  display: flex;
  cursor: pointer;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  background-color: #fff;
  border-radius: 5px;
}

.isImg_active {
  right: 30px;
}

.equipment_pos {
  position: absolute;
  top: 50px;
  left: 0px;
  width: 190px;
  height: 240px;
  background-color: #fff;
  border-radius: 5px;

  .equipment_pos_item {
    display: flex;
    width: 100%;
    height: 30px;
    flex-direction: row;
    align-items: center;
    padding-left: 10px;

    .equipment_pos_item_dx {
      width: 18px;
      height: 18px;
      background: #ffffff;
      border-radius: 2px;
      border: 1px solid #dddddd;
    }

    .equipment_pos_item_img {
      width: 18px;
      // height: 16px;
      margin-right: 10px;
    }
  }
}

.quey_pof {
  position: fixed;
  top: 0;
  left: 0;
  height: 100%;
  width: 100%;
  background: rgba(33, 33, 33, 0.4);
  z-index: 99999;
  display: flex;
  justify-content: center;
  align-items: center;

  .quey_pof_center {
    // height: 500px;
    width: 1060px;
    background-color: #fff;
    padding: 20px;
    box-sizing: border-box;
    border-radius: 10px;

    .pof_hander {
      padding-bottom: 10px;
      box-sizing: border-box;
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 20px;

      .pof_hander_size {
        font-family: Microsoft YaHei;
        font-weight: bold;
        font-size: 16px;
        color: #333333;
      }

      .pof_hander_img {
        height: 15px;
        width: 15px;
        cursor: pointer;
      }
    }

    .pof_list {
      display: flex;
      flex-direction: row;
      margin-bottom: 20px;
    }

    .pof_list_left {
      width: 100px;
      text-align: right;
      font-family: Microsoft YaHei;
      font-weight: 400;
      font-size: 14px;
      color: #444;
      margin-right: 10px;
    }

    .pof_list_right {
      flex: 1;
      text-align: left;
      font-family: Microsoft YaHei;
      font-weight: 400;
      font-size: 14px;
      color: #333333;
      display: flex;
      flex-wrap: wrap;

      .pof_list_right_img {
        width: 120px;
        height: 120px;
        margin-right: 20px;
        margin-bottom: 20px;
        border-radius: 10px;
      }
    }
  }
}
</style>