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
              <el-input style="width:100%;" :disabled="datFromDisabled" v-model="form.carNum" placeholder="请输入轴数"
                type="number" />
            </el-form-item>
          </el-col>
          <!--  <el-col :span="12">
            <el-form-item label="逃费类型" prop="escapedType">
              <el-select style="width:100%;" :disabled="datFromDisabled" multiple v-model="form.escapedType" :clearable="true" filterable placeholder="请选择逃费类型">
                <el-option v-for="(item, index) in escapedTypeDictList" :key="index" :label="item.dictLabel" :value="item.dictValue">
                </el-option>
              </el-select>
            </el-form-item>
          </el-col> -->

          <el-col :span="12">
            <el-form-item label="通行标识" prop="passType">
              <el-select style="width:100%;" :disabled="datFromDisabled" v-model="form.passType" :clearable="true"
                filterable placeholder="请选择通行标识">
                <el-option v-for="(item, index) in runTypeDictList" :key="index" :label="item.dictLabel"
                  :value="item.dictValue">
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>

          <el-col :span="12">
            <el-form-item label="入口站" prop="inStation">
              <el-input style="width:100%;" :disabled="datFromDisabled" readonly v-model="form.inStation"
                placeholder="请输入入口站">
                <el-button slot="append" :disabled="datFromDisabled" icon="el-icon-search"
                  @click="selectSzdntoll('rkz')"></el-button>
              </el-input>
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
            <el-form-item label="出口站" prop="outStation">
              <el-input style="width:100%;" :disabled="datFromDisabled" readonly v-model="form.outStation"
                placeholder="请输入出口站">
                <el-button slot="append" :disabled="datFromDisabled" icon="el-icon-search"
                  @click="selectSzdntoll('ckz')"></el-button>
              </el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="出口时间" prop="outTime">
              <el-date-picker style="width:100%;" :disabled="datFromDisabled" v-model="form.outTime" type="datetime"
                value-format="yyyy-MM-dd HH:mm:ss" placement="bottom-start" placeholder="出口时间">
              </el-date-picker>
            </el-form-item>
          </el-col>

          <el-col :span="12">
            <el-form-item label="起始门架">
              <el-input style="width:100%;" :disabled="datFromDisabled" v-model="form.gantrytStation" readonly
                placeholder="请输入起始门架">
                <el-button slot="append" :disabled="datFromDisabled" icon="el-icon-search"
                  @click="selectGantry('qsmj')"></el-button>
              </el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="起始经过时间" prop="gantryTime">
              <el-date-picker style="width:100%;" :disabled="datFromDisabled" v-model="form.gantryTime" type="datetime"
                value-format="yyyy-MM-dd HH:mm:ss" placement="bottom-start" placeholder="请输入起始经过时间">
              </el-date-picker>
            </el-form-item>
          </el-col>

          <el-col :span="12">
            <el-form-item label="终止门架">
              <el-input style=" width:100%;" :disabled="datFromDisabled" v-model="form.outGantrytStation" readonly
                placeholder="请输入终止门架">
                <el-button slot="append" :disabled="datFromDisabled" icon="el-icon-search"
                  @click="selectGantry('zzmj')"></el-button>
              </el-input>
            </el-form-item>
          </el-col>

          <el-col :span="12">
            <el-form-item label="终止经过时间" prop="outGantryTime">
              <el-date-picker style="width:100%;" :disabled="datFromDisabled" v-model="form.outGantryTime"
                type="datetime" value-format="yyyy-MM-dd HH:mm:ss" placement="bottom-start" placeholder="请输入终止经过时间">
              </el-date-picker>
            </el-form-item>
          </el-col>

          <el-col :span="12">
            <el-form-item label="异常通行门架次数">
              <el-input style="width:100%;" :disabled="datFromDisabled" v-model="form.escapedNum"
                placeholder="请输入异常通行门架次数" type="number" />
            </el-form-item>
          </el-col>

          <el-col :span="12">
            <el-form-item label="所属路段" prop="sectionName">
              <el-input style="width:100%;" :disabled="datFromDisabled" v-model="form.sectionName" readonly
                placeholder="请输入所属路段名称">
                <el-button slot="append" :disabled="datFromDisabled" icon="el-icon-search"
                  @click="selectSection()"></el-button>
              </el-input>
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
            <span>车辆信息</span>
          </div>
          <div class="cheliang_list">
            <div class="cheliang_list_item" style="width: 33%;">
              <div class="cheliang_list_item_left">车牌颜色：</div>
              <div class="cheliang_list_item_right">{{ this.getTableDic(this.plateColorDictList, form.plateColor) }}
              </div>
            </div>
            <div class="cheliang_list_item" style="width: 33%;">
              <div class="cheliang_list_item_left">车牌号：</div>
              <div class="cheliang_list_item_right">{{ form.carNo }}</div>
            </div>
            <div class="cheliang_list_item" style="width: 33%;">
              <div class="cheliang_list_item_left">车型：</div>
              <div class="cheliang_list_item_right">{{ this.getTableDic(this.carTypeDictList, form.carType) }}</div>
            </div>

          </div>
          <div class="cheliang_list">
            <div class="cheliang_list_item" style="width: 33%;">
              <div class="cheliang_list_item_left">车种：</div>
              <div class="cheliang_list_item_right">{{ this.getTableDic(this.carVehicleDictList, form.carVehicle) }}
              </div>
            </div>
            <div class="cheliang_list_item" style="width: 33%;">
              <div class="cheliang_list_item_left">轴数：</div>
              <div class="cheliang_list_item_right">{{ form.carNum }}</div>
            </div>

            <div class="cheliang_list_item" style="width: 33%;">
              <div class="cheliang_list_item_left">通行标识：</div>
              <div class="cheliang_list_item_right">{{ this.getTableDic(this.runTypeDictList, form.passType) }}</div>
            </div>

          </div>
          <div class="cheliang_list">

            <div class="cheliang_list_item" style="width: 33%;">
              <div class="cheliang_list_item_left">逃费类型：</div>
              <div class="cheliang_list_item_right">{{ this.getTableDicMore(this.escapedTypeDictList,
                form.escapedType) }}</div>
            </div>

            <div class="cheliang_list_item" style="width: 33%;">
              <div class="cheliang_list_item_left">是否可疑车俩：</div>
              <div class="cheliang_list_item_right">{{ this.getTableDic(this.isSfDictList, form.isExcept) }}</div>
            </div>
            <div class="cheliang_list_item" style="width: 33%;">
              <div class="cheliang_list_item_left">稽查状态：</div>
              <div class="cheliang_list_item_right">{{ this.getTableDic(this.checkStatusDictList, form.checkStatus) }}
              </div>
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
          <!--    <div class="cheliang_list">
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
        <div class="max_tan_cheliang">
          <div class="cheliang_hander">
            <span>核实信息</span>
          </div>
          <div class="cheliang_list">
            <div class="cheliang_list_item" style="width: 100%;">
              <div class="cheliang_list_item_left">核实结果：</div>
              <div class="cheliang_list_item_right">{{ this.getTableDicCustom(this.checkResultArr,
                form.isExcept, 'label', 'value') }}</div>
            </div>
          </div>

          <div class="cheliang_list">
            <div class="cheliang_list_item" style="width: 100%;">
              <div class="cheliang_list_item_left">备注：</div>
              <div class="cheliang_list_item_right">{{ form.exceptRemark }}</div>
            </div>
          </div>

          <div class="cheliang_list" v-if="form.isExcept === '1'">
            <div class="cheliang_list_item" style="width: 100%;">
              <div class="cheliang_list_item_left">证明材料：</div>
              <div class="cheliang_list_item_right">
                <CustomUpload ref="uploadRef" v-bind="uploadData" />
              </div>
            </div>
          </div>
          <div class="daofei">追缴清单</div>
          <el-row :gutter="24" v-if="form.isExcept === '1'">
            <el-col :span="24">
              <editTable v-bind="fetchList" />
            </el-col>
          </el-row>

        </div>

      </template>
    </el-form>
    <!-- 历史轨迹 -->
    <div class="historical_trajectory" v-show="historicalShow">
      <div class="historical_trajectory_map">
        <div class="icon_pos" @click="historicalShow = false">
          <i class="el-icon-close " style="font-size: 24px;"></i>
        </div>

        <div class="historical_map">
          <!-- <markers :historyList="historyList" :total="total" :pageNum="pageNum" @getCurrentInfo="getCurrent" /> -->
          <mapText :markers="markers" :lineData="lineData" :isWhite="isWhite" @onClickGif="getMapItem" isLineFit
            @onMapClick="polyMarkerList = []" :isPoly="mapIsPoly" @onPolyMarkerClick="onPolyMarkerClick"
            @onClickLine="polyMarkerList = []">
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
          <img class="pof_hander_img" @click="isMaxTan = false" src="../../../assets/images/bigScreen/gbx.png" alt=""
            srcset="">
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
            <passImg ref="passImg" :query="{ stateType:stateFrom.stateType, pointUuid: stateFrom.id, captureTime: stateFrom.captureTime}"></passImg>
          </div>
        </div>
      </div>
    </div>
    <!--选门架-->
    <gantryDialog :show="gantryShow" @beforClose="gantryShow = false" @getGantryData="getGantryData" />

    <!--选择路段-->
    <sectionDialog :show="sectionShow" @beforClose="sectionShow = false" @getSectionData="getSectionData" />

    <!--选选择收费站-->
    <szdntollDialog :show="szdntollShow" @beforClose="szdntollShow = false" @getSzdntollData="getSzdntollData" />

  </div>
</template>

<script>
import { getSuspicious, addSuspicious, updateSuspicious } from "@/api/manager/suspicious";
import { dialogLoading } from '@/mixins/dialogLoading.js'
import CustomUpload from '@/components/upload/customUpload.vue'
import gantryDialog from "@/components/dialog/gantry-radio.vue";
import sectionDialog from "@/components/dialog/section-radio.vue";
import szdntollDialog from "@/components/dialog/szdntoll-radio";
import editTable from '@/components/table/editTable';
import xTable from "@/components/table/xTable";
// import historicalTrajectory from './historicalTrajectory.vue'
import mapText from '../../bigScreen/components/mapText.vue'
// import markers from '@/views/manager/routeinfo/markers.vue'
import carLocus from "@/components/carLocus"
import passImg from "@/components/passImg/passImg.vue";
export default {
  mixins: [dialogLoading],
  components: {
    CustomUpload,
    gantryDialog,
    sectionDialog,
    editTable,
    xTable,
    szdntollDialog,
    mapText,
    carLocus,
    passImg
  },
  created() {
    this.getDictMore("car_type,car_vehicle,escaped_type,is_sf,car_color,data_source,cardirection,plate_color,run_type,check_status").then((response) => {
      this.carTypeDictList = response.data.car_type
      this.carVehicleDictList = response.data.car_vehicle
      this.escapedTypeDictList = response.data.escaped_type
      this.isSfDictList = response.data.is_sf
      this.carColorDictList = response.data.car_color
      this.dataSourceDictList = response.data.data_source
      this.cardirectionDictList = response.data.cardirection
      this.plateColorDictList = response.data.plate_color
      this.runTypeDictList = response.data.run_type
      this.checkStatusDictList = response.data.check_status
    });
  },
  mounted() {
  },
  data() {
    return {
      historicalShow: false,
      olMapMarkers: [],
      isWhite: true,
      mapIsPoly: true,//地图是否聚合
      polyMarkerList: [],
      isMaxTan: false,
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
      pageNum: 1,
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
      suspiciouInde: 1,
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
      carNo: '',
      carTypeDictList: [],
      carVehicleDictList: [],
      escapedTypeDictList: [],
      isSfDictList: [],
      carColorDictList: [],
      dataSourceDictList: [],
      cardirectionDictList: [],
      plateColorDictList: [],
      runTypeDictList: [],
      checkStatusDictList: [],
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
        trailList: [],
      },
      // 处理信息
      fetchList: {
        list: [],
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
      },
      isImg: true,
      zsImg: require('@/assets/images/logo/zs.png'),
      sqImg: require('@/assets/images/logo/sq.png'),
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
        passType: [
          { required: true, message: '通行标识不能为空', trigger: "change" }
        ],
        inStationId: [
          { required: true, message: '入口站id不能为空', trigger: "blur" }
        ],
        inStation: [
          { required: true, message: '入口站不能为空', trigger: "blur" }
        ],
        inTime: [
          { required: true, message: '通行时间不能为空', trigger: "blur" }
        ],
        outStationId: [
          { required: true, message: '出口站id不能为空', trigger: "blur" }
        ],
        outStation: [
          { required: true, message: '出口站不能为空', trigger: "blur" }
        ],
        outTime: [
          { required: true, message: '出口时间不能为空', trigger: "blur" }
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
          { required: true, message: '图片不能为空', trigger: "blur" }
        ],
        outGantryStationId: [
          { required: true, message: '终止门架id不能为空', trigger: "blur" }
        ],
        outGantrytStation: [
          { required: true, message: '终止门架名称不能为空', trigger: "blur" }
        ],
        outGantryTime: [
          { required: true, message: '终止经过时间不能为空', trigger: "blur" }
        ],
        outFileIds: [
          { required: true, message: '终止图片不能为空', trigger: "blur" }
        ],
        escapedType: [
          { required: true, message: '逃费类型不能为空', trigger: "change" }
        ],
        escapedTypeName: [
          { required: true, message: '逃费类型名称不能为空', trigger: "blur" }
        ],
        escapedNum: [
          { required: true, message: '异常通行门架次数不能为空', trigger: "blur" }
        ],
        isExcept: [
          { required: true, message: '是否为可疑车辆不能为空', trigger: "blur" }
        ],
        checkStatus: [
          { required: true, message: '核实状态不能为空', trigger: "blur" }
        ],
        orgId: [
          { required: true, message: '管理中心id不能为空', trigger: "blur" }
        ],
        orgName: [
          { required: true, message: '管理中心名称不能为空', trigger: "blur" }
        ],
        isWhite: [
          { required: true, message: '是否在白名单不能为空', trigger: "blur" }
        ],
        whiteRemark: [
          { required: true, message: '白名单原因不能为空', trigger: "blur" }
        ],
        roadCode: [
          { required: true, message: '所属路线编码不能为空', trigger: "blur" }
        ],
        roadName: [
          { required: true, message: '所属路线名称不能为空', trigger: "blur" }
        ],
        sectionCode: [
          { required: true, message: '所属路段编码不能为空', trigger: "blur" }
        ],
        sectionName: [
          { required: true, message: '所属路段名称不能为空', trigger: "blur" }
        ],
        trackJosn: [
          { required: true, message: '行驶轨迹josn不能为空', trigger: "blur" }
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
          { required: true, message: '状态不能为空', trigger: "blur" }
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
    itemSuspicious(row) {
      this.suspiciouInde = row.id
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
          this.submitForm();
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
        updateSuspicious(paras).then(response => {
          this.msgSuccess("修改成功");
          this.$emit('resSuccess')
        }).catch(err => {
          this.closeDialogLoading()
        });
      } else {
        addSuspicious(paras).then(response => {
          this.msgSuccess("新增成功");
          this.$emit('resSuccess')
        }).catch(err => {
          this.closeDialogLoading()
        });
      }
    },
    // 查看历史轨迹
    chakan() {
      this.historicalShow = true
    },
    // 修改时回显数据
    getData(id) {
      getSuspicious(id).then(response => {
        this.form = response.data;
        this.carNo = response.data.carNo
        this.form.escapedType = this.form.escapedType ? this.form.escapedType.split(',') : [];
        // 回显附件
        this.uploadData.ids = this.form.exceptFileIds || '';
        this.fetchList.list = this.form.checkList;
        this.trailList = response.data.trailList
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
    // 选择门架
    selectGantry(stype) {
      this.selectGantryType = stype;
      this.gantryShow = true
    },
    getGantryData(row) {
      if (this.selectGantryType === 'qsmj') {
        this.form.gantryStationId = row.gantryCode
        this.form.gantrytStation = row.gantryName
      } else if (this.selectGantryType === 'zzmj') {
        this.form.outGantryStationId = row.gantryCode
        this.form.outGantrytStation = row.gantryName
      }
      this.gantryShow = false
    },
    // 选择路段
    selectSection(row) {
      this.sectionShow = true
    },
    getSectionData(row) {
      this.sectionShow = false
      this.form.sectionCode = row.sectionCode
      this.form.sectionName = row.sectionName
    },
    // 选择入站
    selectSzdntoll(stype) {
      this.szdntollType = stype;
      this.szdntollShow = true
    },
    getCurrent(row) {

    },
    getSzdntollData(row) {
      if (this.szdntollType === 'rkz') {
        // 入口站
        this.form.inStationId = row.tollCode
        this.form.inStation = row.tollName
      } else if (this.szdntollType === 'ckz') {
        // 出口站
        this.form.outStationId = row.tollCode
        this.form.outStation = row.tollName
      }
      this.szdntollShow = false
    }

  },
}
</script>

<style lang='scss'>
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
    margin-bottom: 10px;
    border-bottom: 1px solid #ddd;
    cursor: pointer;
  }
}

.max_tan_cheliang {
  padding: 10px 20px;
  box-sizing: border-box;
  background: #ffffff;
  // box-shadow: 0px 2px 10px 0px rgba(153, 153, 153, 0.2);
  border-radius: 2px;

  .cheliang_hander {
    display: flex;
    flex-direction: row;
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

.daofei {
  width: 100%;
  line-height: 40px;
  text-align: center;
  font-size: 16px;
  color: #000;
  font-weight: 900;
}

.suspiciou_hander {
  display: flex;
  flex-direction: row;
  height: 40px;
  line-height: 40px;
  border-bottom: 1px solid #ccc;

  .suspiciou_hander_item {
    line-height: 40px;
    margin-right: 50px;
    box-sizing: border-box;
    font-size: 14px;
    color: #666;
    cursor: pointer;
  }

  .suspiciou_hander_active {
    color: #01a2a8;
    border-bottom: 2px solid #01a2a8;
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
      width: 160px;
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
