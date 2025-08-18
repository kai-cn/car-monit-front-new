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
              <el-select style="width:100%;" :disabled="datFromDisabled" v-model="form.carType" :clearable="true" filterable placeholder="请选择车型">
                <el-option v-for="(item, index) in carTypeDictList" :key="index" :label="item.dictLabel" :value="item.dictValue">
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="车种" prop="carVehicle">
              <el-select style="width:100%;" :disabled="datFromDisabled" v-model="form.carVehicle" :clearable="true" filterable placeholder="请选择车种">
                <el-option v-for="(item, index) in carVehicleDictList" :key="index" :label="item.dictLabel" :value="item.dictValue">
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
            <el-form-item label="逃费类型（字典：1少轴2屏蔽3货车客标4有入无出5绿通换挂）" prop="escapedType">
              <el-select style="width:100%;" :disabled="datFromDisabled" v-model="form.escapedType" :clearable="true" filterable placeholder="请选择逃费类型（字典：1少轴2屏蔽3货车客标4有入无出5绿通换挂）">
                <el-option v-for="(item, index) in escapedTypeDictList" :key="index" :label="item.dictLabel" :value="item.dictValue">
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="逃费类型名称" prop="escapedTypeName">
              <el-input style="width:100%;" :disabled="datFromDisabled" v-model="form.escapedTypeName" placeholder="请输入逃费类型名称" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="逃费金额（元）" prop="escapedAmount">
              <el-input style="width:100%;" :disabled="datFromDisabled" v-model="form.escapedAmount" placeholder="请输入逃费金额（元）" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="逃费次数(反改)" prop="escapedNum">
              <el-input style="width:100%;" :disabled="datFromDisabled" v-model="form.escapedNum" placeholder="请输入逃费次数(反改)" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="累计追缴金额（元）" prop="returnAmount">
              <el-input style="width:100%;" :disabled="datFromDisabled" v-model="form.returnAmount" placeholder="请输入累计追缴金额（元）" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="是否在白名单（0否1是）" prop="isWhite">
              <el-select style="width:100%;" :disabled="datFromDisabled" v-model="form.isWhite" :clearable="true" filterable placeholder="请选择是否在白名单（0否1是）">
                <el-option v-for="(item, index) in isSfDictList" :key="index" :label="item.dictLabel" :value="item.dictValue">
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="白名单原因" prop="whiteRemark">
              <el-input style="width:100%;" :disabled="datFromDisabled" v-model="form.whiteRemark" type="textarea" :autosize="{minRows:2}" placeholder="请输入白名单原因" />
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="图片(附件ids)" prop="fileIds">
              <el-input style="width:100%;" :disabled="datFromDisabled" v-model="form.fileIds" type="textarea" :autosize="{minRows:2}" placeholder="请输入图片(附件ids)" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="车辆品牌" prop="brand">
              <el-input style="width:100%;" :disabled="datFromDisabled" v-model="form.brand" placeholder="请输入车辆品牌" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="车牌颜色（字典：1白色2黑色）" prop="plateColor">
              <el-select style="width:100%;" :disabled="datFromDisabled" v-model="form.plateColor" :clearable="true" filterable placeholder="请选择车牌颜色（字典：1白色2黑色）">
                <el-option v-for="(item, index) in carColorDictList" :key="index" :label="item.dictLabel" :value="item.dictValue">
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="车牌类型" prop="plateType">
              <el-select style="width:100%;" :disabled="datFromDisabled" v-model="form.plateType" :clearable="true" filterable placeholder="请选择车牌类型">
                <el-option v-for="(item, index) in plateTypeList" :key="index" :label="item.dictLabel" :value="item.dictValue">
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="车辆颜色（字典：1白色2黑色）" prop="carColor">
              <el-select style="width:100%;" :disabled="datFromDisabled" v-model="form.carColor" :clearable="true" filterable placeholder="请选择车辆颜色（字典：1白色2黑色）">
                <el-option v-for="(item, index) in carColorDictList" :key="index" :label="item.dictLabel" :value="item.dictValue">
                </el-option>
              </el-select>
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
                <el-option v-for="(item, index) in nextPassTypeList" :key="index" :label="item.dictLabel" :value="item.dictValue">
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="最后通行地址" prop="lastPassAddress">
              <el-input style="width:100%;" :disabled="datFromDisabled" v-model="form.lastPassAddress" placeholder="请输入最后通行地址" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="最后通行经度" prop="lastPassLongitude">
              <el-input style="width:100%;" :disabled="datFromDisabled" v-model="form.lastPassLongitude" placeholder="请输入最后通行经度" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="最后通行维度" prop="lastPassLatitude">
              <el-input style="width:100%;" :disabled="datFromDisabled" v-model="form.lastPassLatitude" placeholder="请输入最后通行维度" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="行驶方向(1上行2下行3未知)" prop="lastPassCardirection">
              <el-select style="width:100%;" :disabled="datFromDisabled" v-model="form.lastPassCardirection" :clearable="true" filterable placeholder="请选择行驶方向(1上行2下行3未知)">
                <el-option v-for="(item, index) in cardirectionDictList" :key="index" :label="item.dictLabel" :value="item.dictValue">
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="管理中心路段id" prop="roadSectionId">
              <el-input style="width:100%;" :disabled="datFromDisabled" v-model="form.roadSectionId" placeholder="请输入管理中心路段id" />
            </el-form-item>
          </el-col>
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
                <el-option v-for="(item, index) in nextPassTypeList" :key="index" :label="item.dictLabel" :value="item.dictValue">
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
          <el-col :span="12">
            <el-form-item label="管理中心id" prop="orgId">
              <el-input style="width:100%;" :disabled="datFromDisabled" v-model="form.orgId" placeholder="请输入管理中心id" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="管理中心名称" prop="orgName">
              <el-input style="width:100%;" :disabled="datFromDisabled" v-model="form.orgName" placeholder="请输入管理中心名称" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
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
          </el-col>
        </el-row>
      </template>
      <template v-else>
        <el-descriptions :column="2" border :label-style="{width:'200px'}">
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
            <span>{{ form.carType }}</span>
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              车种
            </template>
            <span>{{ form.carVehicle }}</span>
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              轴数
            </template>
            <span>{{ form.carNum }}</span>
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              逃费类型（字典：1少轴2屏蔽3货车客标4有入无出5绿通换挂）
            </template>
            <span>{{ form.escapedType }}</span>
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              逃费类型名称
            </template>
            <span>{{ form.escapedTypeName }}</span>
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              逃费金额（元）
            </template>
            <span>{{ form.escapedAmount }}</span>
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              逃费次数(反改)
            </template>
            <span>{{ form.escapedNum }}</span>
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              累计追缴金额（元）
            </template>
            <span>{{ form.returnAmount }}</span>
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              是否在白名单（0否1是）
            </template>
            <span>{{ form.isWhite }}</span>
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              白名单原因
            </template>
            <span>{{ form.whiteRemark }}</span>
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              图片(附件ids)
            </template>
            <span>{{ form.fileIds }}</span>
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              车辆品牌
            </template>
            <span>{{ form.brand }}</span>
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              车牌颜色（字典：1白色2黑色）
            </template>
            <span>{{ form.plateColor }}</span>
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              车牌类型
            </template>
            <span>{{ form.plateType }}</span>
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              车辆颜色（字典：1白色2黑色）
            </template>
            <span>{{ form.carColor }}</span>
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
              行驶方向(1上行2下行3未知)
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
import { getCarinfo, addCarinfo, updateCarinfo } from "@/api/manager/carinfo";
import { dialogLoading } from '@/mixins/dialogLoading.js'

export default {
  mixins: [dialogLoading],
  components: {
  },
  created() {
    this.getDictMore("car_type,car_vehicle,escaped_type,is_sf,car_color,car_color,data_source,cardirection, plate_type, pass_type").then((response) => {
      this.carTypeDictList = response.data.car_type
      this.carVehicleDictList = response.data.car_vehicle
      this.escapedTypeDictList = response.data.escaped_type
      this.isSfDictList = response.data.is_sf
      this.carColorDictList = response.data.car_color
      this.carColorDictList = response.data.car_color
      this.dataSourceDictList = response.data.data_source
      this.cardirectionDictList = response.data.cardirection
      this.plateTypeList = response.data.plate_type
      this.nextPassTypeList = response.data.pass_type
      this.lastPassTypeList = response.data.pass_type
    });
  },
  mounted() {
  },
  data() {
    return {
      flag: '',
      carTypeDictList: [],
      carVehicleDictList: [],
      escapedTypeDictList: [],
      isSfDictList: [],
      carColorDictList: [],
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
      datFromDisabled: false,
      form: {
        id: null,
        carNo: null,
        carType: null,
        carVehicle: null,
        carNum: null,
        escapedType: null,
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
          { required: true, message: '逃费类型（字典：1少轴2屏蔽3货车客标4有入无出5绿通换挂）不能为空', trigger: "change" }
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
          { required: true, message: '是否在白名单（0否1是）不能为空', trigger: "change" }
        ],
        whiteRemark: [
          { required: true, message: '白名单原因不能为空', trigger: "blur" }
        ],
        fileIds: [
          { required: true, message: '图片(附件ids)不能为空', trigger: "blur" }
        ],
        brand: [
          { required: true, message: '车辆品牌不能为空', trigger: "blur" }
        ],
        plateColor: [
          { required: true, message: '车牌颜色（字典：1白色2黑色）不能为空', trigger: "change" }
        ],
        plateType: [
          { required: true, message: '车牌类型不能为空', trigger: "change" }
        ],
        carColor: [
          { required: true, message: '车辆颜色（字典：1白色2黑色）不能为空', trigger: "change" }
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
          { required: true, message: '行驶方向(1上行2下行3未知)不能为空', trigger: "change" }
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
        updateCarinfo(this.form).then(response => {
          this.msgSuccess("修改成功");
          this.$emit('resSuccess')
        }).catch(err => {
          this.closeDialogLoading()
        });
      } else {
        addCarinfo(this.form).then(response => {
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
      })
    }
  },
}
</script>

<style lang='scss'>
</style>
