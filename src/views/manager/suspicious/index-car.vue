<template>
  <div v-loading="loading">
    <el-form :model="queryParams" ref="queryForm" :inline="true" label-width="auto" class="app-form" @submit.native.prevent>
      <!-- <el-form-item label="所属路段" prop="sectionName">
        <el-input class="searchWidthFixed" v-model="queryParams.sectionName" placeholder="请输入车牌号" clearable size="small" @keyup.enter.native="getList" />
      </el-form-item>
      <el-form-item label="逃费类型" prop="escapedType">
        <el-select class="searchWidthFixed" v-model="queryParams.escapedType" placeholder="请选择逃费类型" clearable size="small">
          <el-option v-for="(item, key) in escapedTypeDictList" :key="key" :label="item.dictLabel" :value="item.dictValue" />
        </el-select>
      </el-form-item> -->
      <el-form-item label="通行时间">
        <el-date-picker clearable size="small" v-model="queryParams.applyTime1" type="datetime" value-format="yyyy-MM-dd HH:mm:ss" placeholder="开始日期" placement="bottom-start">
        </el-date-picker>
        至
        <el-date-picker clearable size="small" v-model="queryParams.applyTime2" type="datetime" value-format="yyyy-MM-dd HH:mm:ss" placeholder="结束日期" placement="bottom-start">
        </el-date-picker>
      </el-form-item>
      <el-form-item>
        <el-button type="primary" icon="el-icon-search" style="margin-right: 10px;" size="mini" @click="doQuery">搜索</el-button>
        <el-button icon="el-icon-refresh" size="mini" style="margin-right: 10px;" @click="resetQuery">重置</el-button>
        <!--        <el-button size="mini" type="warning" plain icon="el-icon-download" @click="handleExport()">导出</el-button>-->
      </el-form-item>
    </el-form>
    <div class="evidence_box" v-for="(form,index) in fetchList.list">
      <div style="display: flex; flex-direction: row;">
        <div class="evidence_hander">通行异常{{ index+1 }}</div>
        <el-button size="mini" type="warning" plain icon="el-icon-download" @click="handleExportAbnormalPassage(form.id, form.carNo + '_通行异常' + (index+1) + '.docx')">下载
        </el-button>
      </div>

      <!--  <div class="evidence_list">
        <div class="evidence_list_item">
          <div class="evidence_list_left">所属路段：</div>
          <div class="evidence_list_right">{{ form.sectionName}}</div>
        </div>
        <div class="evidence_list_item">
          <div class="evidence_list_left">通行标识：</div>
          <div class="evidence_list_right">{{ getTableDic(runTypeDictList, form.passType)}}</div>
        </div>
        <div class="evidence_list_item">
          <div class="evidence_list_left">异常通行门架次数：</div>
          <div class="evidence_list_right">{{ form.escapedNum }}</div>
        </div>
      </div> -->
      <div class="evidence_list">
        <div class="evidence_list_item">
          <div class="evidence_list_left">入口站：</div>
          <div class="evidence_list_right">{{ form.inStation }}</div>
        </div>
        <div class="evidence_list_item">
          <div class="evidence_list_left">入口时间：</div>
          <div class="evidence_list_right">{{ form.inTime }}</div>
        </div>
        <div class="evidence_list_item">
          <div class="evidence_list_left">出口站：</div>
          <div class="evidence_list_right">{{ form.outStation }}</div>
        </div>
        <div class="evidence_list_item">
          <div class="evidence_list_left">出口时间：</div>
          <div class="evidence_list_right">{{ form.outTime }}</div>
        </div>
      </div>
      <div class="evidence_list">
        <div class="evidence_list_item">
          <div class="evidence_list_left">起始门架：</div>
          <div class="evidence_list_right">{{ form.gantrytStation }}</div>
        </div>
        <div class="evidence_list_item">
          <div class="evidence_list_left">起始经过时间：</div>
          <div class="evidence_list_right">{{ form.gantryTime }}</div>
        </div>
        <div class="evidence_list_item">
          <div class="evidence_list_left">终止门架：</div>
          <div class="evidence_list_right">{{ form.outGantrytStation }}</div>
        </div>
        <div class="evidence_list_item">
          <div class="evidence_list_left">终止经过时间：</div>
          <div class="evidence_list_right">{{ form.outGantryTime }}</div>
        </div>
      </div>
      <div class="evidence_list">
        <div class="evidence_list_item">
          <div class="evidence_list_left">逃费类型：</div>
          <div class="evidence_list_right">{{ form.escapedTypeName }}</div>
        </div>
        <div class="evidence_list_item">
          <div class="evidence_list_left">收费金额（元）：</div>
          <div class="evidence_list_right">{{ form.chargeAmount }}</div>
        </div>
        <div class="evidence_list_item">
          <div class="evidence_list_left">应缴金额（元）：</div>
          <div class="evidence_list_right">{{ form.totalAmount }}</div>
        </div>
        <div class="evidence_list_item">
          <div class="evidence_list_left">差额（元）：</div>
          <div class="evidence_list_right">{{ form.difAmount }}</div>
        </div>
      </div>
      <div class="evidence_list">
        <div class="evidence_list_item">
          <div class="evidence_list_left">轨迹查询：</div>
          <div class="evidence_list_right" style="color: #01A2A8;cursor: pointer;" @click="chakan(form)">查看</div>
        </div>
      </div>
      <div class="evidence_hander">核实信息</div>
      <div class="evidence_list">
        <div class="evidence_list_item" style="width: 100%;">
          <div class="evidence_list_left">核实结果：</div>
          <div class="evidence_list_right">
            {{ getTableDicCustom(checkResultArr, form.isExcept,'label','value')}}
          </div>
        </div>
      </div>
      <div class="evidence_list">
        <div class="evidence_list_item" style="width: 100%;">
          <div class="evidence_list_left">备注：</div>
          <div class="evidence_list_right">
            {{ form.exceptRemark}}
          </div>
        </div>
      </div>
      <div class="evidence_list">
        <div class="evidence_list_item" style="width: 100%;">
          <div class="evidence_list_left">图片：</div>
          <div class="evidence_list_right">
            <CustomUpload ref="uploadRef" v-bind="form.uploadData" />
          </div>
        </div>
      </div>
      <!--       <div class="daofei">追缴清单</div>
      <el-row :gutter="24" v-if="form.isExcept === '1'">
        <el-col :span="24">
          <editTable v-bind="form.fetchListInfo" />
        </el-col>
      </el-row>-->
    </div>
    <div class="evidence_box_wu" v-show="fetchList.list.length==0">暂无数据</div>
    <!-- <xTable v-bind="fetchList" v-loading="loading" @handleCurrentChange="handleCurrentChange" @handleSizeChange="handleSizeChange" @handleSelectionChange="handleSelectionChange" /> -->
    <!-- 添加或修改可疑车辆对话框 -->
    <el-dialog :title="title" :visible.sync="open" width="90%" append-to-body :close-on-click-modal="false">
      <dialogForm v-if="open" ref="dialogForm" @resSuccess="resSuccess" />
      <div slot="footer" class="dialog-footer">
        <el-button type="primary" @click="submitForm" v-if="!datFromDisabled">确 定</el-button>
        <el-button @click="open = false">取 消</el-button>
      </div>
    </el-dialog>
    <!-- 历史轨迹 -->
    <div class="historical_trajectory" v-show="historicalShow">
      <div class="historical_trajectory_map">
        <div class="icon_pos" @click="historicalShow=false">
          <i class="el-icon-close " style="font-size: 24px;"></i>
        </div>

        <div class="historical_map">
          <!-- <markers :historyList="historyList" :total="total" :pageNum="queryParams.pageNum" @getCurrentInfo="getCurrent" /> -->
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
                <el-checkbox :label="item.stateType" :key="item.id">{{item.title+'  '+item.num}}</el-checkbox>
              </div>
            </el-checkbox-group>

          </div>
           <carLocus :deviceData="curData.trailDevCountBO" :timeList="carLocusTimeList" @onNodeView="getMapItem"></carLocus>
          <!-- <div class="markers_right_logo" :class="isImg?'':'isImg_active'" @click="addImgs"><span>{{ isImg?'轨迹展开':'轨迹收起' }}</span> <img style="width: 12px;margin-left: 10px;" :src="isImg?zsImg:sqImg"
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
          <img class="pof_hander_img" @click="isMaxTan=false" src="../../../assets/images/bigScreen/gbx.png" alt="" srcset="">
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
            <passImg ref="passImg" :query="{ stateType:stateFrom.stateType, pointUuid: stateFrom.id, captureTime:stateFrom.captureTime}"></passImg>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>

import { listSuspiciousFileCarNo, delSuspicious, exportSuspicious } from "@/api/manager/suspicious";
import dialogForm from './index-form'
import editTable from '@/components/table/editTable';
import dialogformZj from './index-form-check'
import { resetForm } from "@/utils/srx.js";
import xTable from "@/components/table/xTable";
import RowLayout from "@/layout/components/Cell/Row.vue";
import ColLayout from "@/layout/components/Cell/Col.vue";
import { doExport } from '@/utils/ruoyi.js'
import CustomUpload from '@/components/upload/customUpload.vue'
import CustomUploadForm from '@/components/upload/customUploadForm.vue'
import { getCarinfo, addCarinfo, updateCarinfo } from "@/api/manager/carinfo";
import mapText from '../../bigScreen/components/mapText.vue'
import carLocus from "@/components/carLocus"
import passImg from "@/components/passImg/passImg.vue";
export default {
  name: "SuspiciousIndex",
  components: {
    xTable, dialogForm, RowLayout, ColLayout, CustomUploadForm, dialogformZj, CustomUpload, editTable, mapText,carLocus, passImg
  },
  data() {
    return {
      checkResultArr: [
        { label: "确认逃费", value: "1" },
        { label: "无逃费", value: "0" },
      ],
      historicalShow: false,
      olMapMarkers: [],
      isWhite: true,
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
      isImg: true,
      zsImg: require('@/assets/images/logo/zs.png'),
      sqImg: require('@/assets/images/logo/sq.png'),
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
      total: 0,
      szdntollType: null,
      szdntollShow: false,
      checkResultArr: [
        { label: "确认逃费", value: "1" },
        { label: "无逃费", value: "0" },
      ],
      suspiciouList: [
        { id: 1, title: '历史轨迹' },
        { id: 2, title: '通行信息' },
        { id: 3, title: '核实信息' },
      ],
      trailList: [],
      paras: {
        optFlag: null,
        carId: null,
        carNo: null,
        plateColor: null,
        carType: null,
        carVehicle: null,
        carNum: null,
      },
      // 弹出层标题
      zjTitle: "",
      // 是否显示弹出层
      zjOpen: false,
      zjDatFromDisabled: false,
      fileBtnloading: false,
      fileFormTitle: '',
      fileFormVisible: false,
      carTypeDictList: [],
      carVehicleDictList: [],
      escapedTypeDictList: [],
      isSfDictList: [],
      carColorDictList: [],
      dataSourceDictList: [],
      cardirectionDictList: [],
      plateColorDictList: [],
      runTypeDictList: [],
      /** 表单是否编辑 */
      datFromDisabled: false,
      /** 遮罩层 */
      loading: true,
      /** 弹出层标题 */
      title: "",
      /** 是否显示弹出层 */
      open: false,
      /** 查询参数 */
      queryParams: {
        pageNum: 1,
        pageSize: 10,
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
        checkStatus: null,
        orgId: null,
        orgName: null,
        isWhite: null,
        whiteRemark: null,
        roadCode: null,
        roadName: null,
        sectionCode: null,
        sectionName: null,
        trackJosn: null,
        backCol1: null,
        backCol2: null,
        status: null,
        sort: null,
        epsId: null,
        tenantId: null,
        applyTime1: '',
        applyTime2: '',
        carNoQuery: null
      },
      uploadData: {
        accept: '.xlsx,.xls,.pdf,.doc,.docx,.png,.jpg,.jpeg,.zip,.jar,.rar',
        uploadBtnShow: false,
        isView: true,
        ids: '',
        limit: 5,
      },
      // 处理信息
      /** 表单参数 */
      fetchList: {
        rightTool: false,
        list: [],
        isMultiple: true,
        typeIndex: true,
        tableHeader: [
          { label: '所属路段', name: 'sectionName', show: true, width: 100, overflowTool: true },
          {
            label: '车牌颜色', name: 'plateColor', show: true, formatter: (row, col) => {
              return this.getTableDic(this.plateColorDictList, row.plateColor);
            }
          },
          { label: '车牌号', name: 'carNo', show: true, width: 100, overflowTool: true },
          {
            label: '车型', name: 'carType', show: true, formatter: (row, col) => {
              return this.getTableDic(this.carTypeDictList, row.carType);
            }
          },
          {
            label: '车种', name: 'carVehicle', show: true, formatter: (row, col) => {
              return this.getTableDic(this.carVehicleDictList, row.carVehicle);
            }
          },
          { label: '轴数', name: 'carNum', show: true, overflowTool: true },
          {
            label: '通行标识', name: 'passType', show: true, formatter: (row, col) => {
              return this.getTableDic(this.runTypeDictList, row.passType);
            }
          },
          {
            label: '起始门架及时间', name: 'gantrytStation', show: true, overflowTool: true, width: 140, formatter: (row, col) => {
              let str = '';
              if (row.gantrytStation) {
                str += row.gantrytStation + " "
              }
              if (row.gantryTime) {
                str += row.gantryTime + " "
              }
              return str;
            }
          },
          {
            label: '终止门架及时间', name: 'outGantrytStation', show: true, overflowTool: true, width: 140, formatter: (row, col) => {
              let str = '';
              if (row.outGantrytStation) {
                str += row.outGantrytStation + " "
              }
              if (row.outGantrytStation) {
                str += row.outGantrytStation + " "
              }
              return str;
            }
          },

          { label: '异常通行门架次数', name: 'escapedNum', show: true, overflowTool: true, width: 135 },
          {
            label: '逃费类型', name: 'escapedType', show: true, width: 130, overflowTool: true, formatter: (row, col) => {
              return this.getTableDicMore(this.escapedTypeDictList, row.escapedType ? row.escapedType.split(',') : []);
            }
          },
          {
            label: '是否可疑车辆', name: 'isExcept', show: true, width: 120, formatter: (row, col) => {
              return this.getTableDic(this.isSfDictList, row.isExcept);
            }
          },
          {
            label: '是否核实', name: 'checkStatus', show: true, formatter: (row, col) => {
              return this.getTableDic(this.isSfDictList, row.checkStatus);
            }
          },
          /*   {
              label: '是否追缴', name: 'isWhite', show: true, width: 120, formatter: (row, col) => {
                return this.getTableDic(this.isSfDictList, row.status);
              }
            }, */
          { label: '备注', name: 'remark', show: true, width: 120, overflowTool: true },
          { label: '录入时间', name: 'createTime', show: true, overflowTool: true, width: 170 },
        ],
        listQuery: {
          page: 1,
          pageSize: 100
        },

        total: 0,

        operates: {
          show: false,
          fixed: "right",
          width: '275px',
          list: [
          ]
        },
        title: {
          show: false,
          list: [
          ]
        }
      },
    };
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
        console.log(d,'起点',[d.startLonDec,d.stratLatDec],'终点',[d.endLonDec,d.endLatDec])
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
    });
  },
  methods: {
    addImgs() {
      this.isImg = !this.isImg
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
    init({ flag, id }) {
      this.flag = flag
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
    // 地图显示隐藏
    getMapItem(row) {
      this.polyMarkerList = []
      if (['start_point', 'end_point'].includes(row.type)) return
      this.isMaxTan = true
      console.log(row, 'getMapItem')
      this.stateFrom = {
        id: row.pointUuid || row.id,
        stateType: row.stateType,
        captureTime: row.captureTime,
        devCode: row.devCode,
        devName: row.devName,
        imagesArry: row.imagesArry ? row.imagesArry.split(',') : [],
      }
    },
    // 修改时回显数据
    getData(id) {
      getCarinfo(id).then(response => {
        this.form = response.data;
        // 回显附件
        this.uploadData.ids = this.form.fileIds || '';
        this.form.escapedType = this.form.escapedType ? this.form.escapedType.split(',') : [];
        this.handleTabsClick();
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
        "carNum": this.form.carNum
      };
      if (this.$refs[this.activeName]) {
        this.$refs[this.activeName].openTable(paras);
      } else {
        this.$nextTick(() => {
          this.$refs[this.activeName].openTable(paras);
        })
      }
    },
    openTable(paraData) {
      this.paras = paraData;
      this.getList();
    },
    // 查看历史轨迹
    chakan(item) {
      this.historicalShow = true
      if (item.trailList.length) {
        this.trailList = item.trailList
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
      }
    },
    /** 查询可疑车辆列表 */
    getList() {
      this.loading = true;
      this.queryParams.carNo = this.paras.carNo;
      let query = { ...this.queryParams }
      query.pageNum = this.fetchList.listQuery.page
      query.pageSize = this.fetchList.listQuery.pageSize
      listSuspiciousFileCarNo(query).then(response => {
        this.fetchList.list = response.rows;
        this.fetchList.list.map(item => {
          item.uploadData = {
            accept: '.xlsx,.xls,.pdf,.doc,.docx,.png,.jpg,.jpeg,.zip,.jar,.rar',
            uploadBtnShow: false,
            isView: true,
            ids: item.exceptFileIds || '',
            limit: 5,
          }
          item.fetchListInfo = {
            list: item.checkList,
            isMultiple: false,
            typeIndex: true,
            tableHeader: [
              {
                label: '逃费类型', name: 'escapedType', show: true, formatter: (row, col) => {
                  return this.getTableDic(this.escapedTypeDictList, row.escapedType);
                }
              },
              { label: '收费金额（元）', name: 'chargeAmount', show: true },
              { label: '应缴金额（元）', name: 'totalAmount', show: true },
              { label: '差额（元）', name: 'difAmount', show: true },
            ],
          }
        })
        this.fetchList.total = response.total;
        // this.fetchListInfo.list = response.rows.
        this.loading = false;


      });
    },
    /** 每页数 */
    handleSizeChange(val) {
      this.fetchList.listQuery.pageSize = val
      this.doQuery()
    },
    /** 当前页 */
    handleCurrentChange(val) {
      this.fetchList.listQuery.page = val
      this.getList()
    },
    /** 重置按钮操作 */
    resetQuery() {
      this.queryParams = resetForm(this.queryParams);
      this.doQuery();
    },
    /** 多选框选中数据 */
    handleSelectionChange(selection) {
      this.selection = selection;
    },
    /** 新增按钮操作 */
    handleAdd() {
      this.open = true;
      this.datFromDisabled = false
      this.title = "添加可疑车辆";
      this.$nextTick(() => {
        this.$refs.dialogForm.init({ "flag": 'add', "id": '' })
      })
    },
    /** 修改按钮操作 */
    handleUpdate(row) {
      this.open = true;
      this.datFromDisabled = false
      this.title = "修改可疑车辆"
      const id = row.id
      this.$nextTick(() => {
        this.$refs.dialogForm.init({ "flag": 'edit', "id": id })
      })
    },
    /** 查看按钮操作 */
    handleView(row) {
      this.open = true;
      this.datFromDisabled = true
      this.title = "查看可疑车辆"
      const id = row.id
      this.$nextTick(() => {
        this.$refs.dialogForm.init({ "flag": 'view', "id": id })
      })
    },
    /** 删除按钮操作 */
    handleDelete(row) {
      const ids = row.id || this.ids;
      this.$confirm('是否确认删除该数据吗?', "警告", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning"
      }).then(() => {
        this.delFn(row.id);
      }).catch(() => {
        this.msgInfo("已取消删除");
      });
    },
    delFn(id) {
      delSuspicious(id).then(() => {
        this.doQuery();
        this.msgSuccess("删除成功");
      });
    },
    /** 导出按钮操作 */
    handleExportAbnormalPassage(id, fileName) {
      console.log(fileName)
      let surl = "/manager/suspicious/exportAbnormalPassage";
      let queryParams = { carSuspiciousId: id };
      doExport(surl, queryParams, fileName)
    },
    /** 导出按钮操作 */
    handleExport() {
      const queryParams = this.queryParams;
      this.$confirm('是否确认导出所有可疑车辆数据项?', "警告", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning"
      }).then(() => {
        this.exportFn();
      }).catch(() => {
        this.msgInfo("已取消导出操作");
      });
    },
    exportFn() {
      this.queryParams.carNo = this.paras.carNo;
      const queryParams = this.queryParams;
      let surl = "/manager/suspicious/export";
      let fileName = "可疑车辆.xlsx";
      doExport(surl, queryParams, fileName)
    },
    /** 表单提交 */
    submitForm() {
      this.$refs.dialogForm.submitFormValidate()
    },
    /** 接口请求成功回调 */
    resSuccess() {
      this.open = false
      this.fetchList.listQuery.page = 1
      this.getList()
    },
    /** 查询 */
    doQuery() {
      this.fetchList.listQuery.page = 1;
      this.getList();
    },
    fileView(row, flag) {
      if (row.fileIds) {
        this.fileFormVisible = true
        this.fileFormTitle = '查看附件'
        this.$nextTick(() => {
          this.$refs.fileFormRef.init(flag, row.fileIds)
        })
      }
    },
    /** 修改按钮操作 */
    handleCheck(row) {
      this.zjOpen = true;
      this.zjDatFromDisabled = false;
      this.zjTitle = "核实";
      const id = row.id
      this.$nextTick(() => {
        this.$refs.dialogformZjRef.init({ "flag": 'check', "id": id })
      })
    },
    // 表单提交
    zjSubmitForm() {
      this.$refs.dialogformZjRef.submitFormValidate()
    },
    zjResSuccess() {
      this.zjOpen = false;
      this.getList();
    }
  }
};
</script>
<style lang="scss" scoped>
.app-form {
  padding: 10px;
  box-sizing: border-box;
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
    border-bottom: 1px solid #ddd;
    line-height: 30px;
    margin-bottom: 10px;
    cursor: pointer;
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
.app-form .el-form-item {
  margin-right: 20px;
  margin-bottom: 10px;
}
.evidence_hander_text {
  margin-top: 20px;
  padding-left: 20px;
  font-family: Microsoft YaHei;
  font-weight: bold;
  font-size: 16px;
  color: #000;
  margin-bottom: 20px;
}
.evidence_box_wu {
  width: 100%;
  height: 100px;
  text-align: center;
  line-height: 100px;
  font-size: 18px;
  color: #333333;
}
.evidence_box {
  padding: 20px;
  box-sizing: border-box;
  background: #ffffff;
  border-radius: 2px;
  border: 1px solid #dddddd;
  margin-bottom: 20px;
  .evidence_hander {
    font-family: Microsoft YaHei;
    font-weight: bold;
    font-size: 16px;
    color: #333333;
    margin-right: 10px;
  }
  .evidence_list {
    display: flex;
    flex-direction: row;
    align-items: center;
    margin: 20px 0;
    .evidence_list_item {
      width: 25%;
      display: flex;
      flex-direction: row;
    }
    .evidence_list_left {
      width: 132px;
      font-family: Microsoft YaHei;
      text-align: right;
      font-weight: 400;
      font-size: 14px;
      color: #666666;
      margin-right: 10px;
    }
    .evidence_list_right {
      flex: 1;
      text-align: left;
      font-family: Microsoft YaHei;
      font-weight: 400;
      font-size: 14px;
      color: #333333;
    }
  }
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
