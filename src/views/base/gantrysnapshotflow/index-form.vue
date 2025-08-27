<template>
    <div>
        <el-form ref="form" :model="form" :rules="rules" label-width="auto" id="form" @submit.native.prevent >
          <template v-if="!datFromDisabled">
            <el-row :gutter="20">
                                <el-col :span="12">
                                    <el-form-item label="主键" prop="bigId">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.bigId" placeholder="请输入主键" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="数据类型" prop="dataSource">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.dataSource" placeholder="请输入数据类型" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="设备类型" prop="cameraType">
                                            <el-select  style="width:100%;"   :disabled="datFromDisabled" v-model="form.cameraType" :clearable="true" filterable placeholder="请选择设备类型">
                                                <el-option v-for="(item, index) in $column.dictTypeCamelCaseDictList" :key="index" :label="item.dictLabel" :value="item.dictValue">
                                                </el-option>
                                            </el-select>
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="设备编号" prop="deviceId">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.deviceId" placeholder="请输入设备编号" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="门架编号（分离）" prop="gantryCode">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.gantryCode" placeholder="请输入门架编号（分离）" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="所属路线编码" prop="roadCode">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.roadCode" placeholder="请输入所属路线编码" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="所属路线名称" prop="roadName">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.roadName" placeholder="请输入所属路线名称" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="所属路段编码" prop="sectionCode">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.sectionCode" placeholder="请输入所属路段编码" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="所属路段名称" prop="sectionName">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.sectionName" placeholder="请输入所属路段名称" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="所属收费站编码" prop="tollCode">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.tollCode" placeholder="请输入所属收费站编码" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="所属收费站名称" prop="tollName">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.tollName" placeholder="请输入所属收费站名称" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="所属管理中心机构编码" prop="orgCode">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.orgCode" placeholder="请输入所属管理中心机构编码" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="所属管理中心机构名称" prop="orgName">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.orgName" placeholder="请输入所属管理中心机构名称" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="门架二进制编号" prop="hexCode">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.hexCode" placeholder="请输入门架二进制编号" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="方向（0: 上行，1: 下行）" prop="direction">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.direction" placeholder="请输入方向（0: 上行，1: 下行）" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="桩号" prop="pileno">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.pileno" placeholder="请输入桩号" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="经度" prop="lon">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.lon" placeholder="请输入经度" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="纬度" prop="lat">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.lat" placeholder="请输入纬度" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="设备IP" prop="deviceIp">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.deviceIp" placeholder="请输入设备IP" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="站点ID" prop="siteId">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.siteId" placeholder="请输入站点ID" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="车道编号" prop="laneId">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.laneId" placeholder="请输入车道编号" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="抓拍时间Unix格式" prop="snapshotTimeUnix">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.snapshotTimeUnix" placeholder="请输入抓拍时间Unix格式" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="抓拍时间" prop="snapshotTime">
                                            <el-date-picker  style="width:100%;"   :disabled="datFromDisabled" v-model="form.snapshotTime" type="date" value-format="yyyy-MM-dd" placement="bottom-start" placeholder="抓拍时间">
                                            </el-date-picker>
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="接收时间Unix格式" prop="receivedTimeUnix">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.receivedTimeUnix" placeholder="请输入接收时间Unix格式" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="接收时间" prop="receivedTime">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.receivedTime" placeholder="请输入接收时间" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="车牌号" prop="plateNumber">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.plateNumber" placeholder="请输入车牌号" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="车牌颜色" prop="plateColor">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.plateColor" placeholder="请输入车牌颜色" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="车牌颜色编码" prop="plateColorCode">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.plateColorCode" placeholder="请输入车牌颜色编码" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="车牌类型" prop="plateType">
                                            <el-select  style="width:100%;"   :disabled="datFromDisabled" v-model="form.plateType" :clearable="true" filterable placeholder="请选择车牌类型">
                                                <el-option v-for="(item, index) in $column.dictTypeCamelCaseDictList" :key="index" :label="item.dictLabel" :value="item.dictValue">
                                                </el-option>
                                            </el-select>
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="车牌类型编码" prop="plateTypeCode">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.plateTypeCode" placeholder="请输入车牌类型编码" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="车牌置信度" prop="plateConfidence">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.plateConfidence" placeholder="请输入车牌置信度" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="车辆品牌" prop="carBrand">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.carBrand" placeholder="请输入车辆品牌" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="车辆颜色" prop="carColor">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.carColor" placeholder="请输入车辆颜色" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="车辆颜色编码" prop="carColorCode">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.carColorCode" placeholder="请输入车辆颜色编码" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="车辆类型" prop="carType">
                                            <el-select  style="width:100%;"   :disabled="datFromDisabled" v-model="form.carType" :clearable="true" filterable placeholder="请选择车辆类型">
                                                <el-option v-for="(item, index) in $column.dictTypeCamelCaseDictList" :key="index" :label="item.dictLabel" :value="item.dictValue">
                                                </el-option>
                                            </el-select>
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="车辆类型编码" prop="carTypeCode">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.carTypeCode" placeholder="请输入车辆类型编码" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="行驶方向" prop="carDirection">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.carDirection" placeholder="请输入行驶方向" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="24">
                                    <el-form-item label="图片路径" prop="snapPicturePath">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.snapPicturePath" type="textarea" :autosize="{minRows:2}" placeholder="请输入图片路径" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="加载时间" prop="loadTime">
                                            <el-date-picker  style="width:100%;"   :disabled="datFromDisabled" v-model="form.loadTime" type="date" value-format="yyyy-MM-dd" placement="bottom-start" placeholder="加载时间">
                                            </el-date-picker>
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="分类分级" prop="gradeLevel">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.gradeLevel" placeholder="请输入分类分级" />
                                    </el-form-item>
                                </el-col>
                                <!-- <el-col :span="12">
                                    <el-form-item label="备用字段1" prop="backCol1">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.backCol1" placeholder="请输入备用字段1" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="备用字段2" prop="backCol2">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.backCol2" placeholder="请输入备用字段2" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="24">
                                    <el-form-item label="备注" prop="remark">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.remark" type="textarea" :autosize="{minRows:2}" placeholder="请输入备注" />
                                    </el-form-item>
                                </el-col> -->
            </el-row>
          </template>
            <template v-else>
                <el-descriptions :column="2" border :label-style="{width:'200px'}">
                    <el-descriptions-item >
                        <template slot="label">
                            主键
                        </template>
                        <span>{{ form.bigId }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            数据类型
                        </template>
                        <span>{{ form.dataSource }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            设备类型
                        </template>
                        <span>{{ form.cameraType }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            设备编号
                        </template>
                        <span>{{ form.deviceId }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            门架编号（分离）
                        </template>
                        <span>{{ form.gantryCode }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            所属路线编码
                        </template>
                        <span>{{ form.roadCode }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            所属路线名称
                        </template>
                        <span>{{ form.roadName }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            所属路段编码
                        </template>
                        <span>{{ form.sectionCode }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            所属路段名称
                        </template>
                        <span>{{ form.sectionName }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            所属收费站编码
                        </template>
                        <span>{{ form.tollCode }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            所属收费站名称
                        </template>
                        <span>{{ form.tollName }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            所属管理中心机构编码
                        </template>
                        <span>{{ form.orgCode }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            所属管理中心机构名称
                        </template>
                        <span>{{ form.orgName }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            门架二进制编号
                        </template>
                        <span>{{ form.hexCode }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            方向（0: 上行，1: 下行）
                        </template>
                        <span>{{ form.direction }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            桩号
                        </template>
                        <span>{{ form.pileno }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            经度
                        </template>
                        <span>{{ form.lon }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            纬度
                        </template>
                        <span>{{ form.lat }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            设备IP
                        </template>
                        <span>{{ form.deviceIp }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            站点ID
                        </template>
                        <span>{{ form.siteId }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            车道编号
                        </template>
                        <span>{{ form.laneId }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            抓拍时间Unix格式
                        </template>
                        <span>{{ form.snapshotTimeUnix }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            抓拍时间
                        </template>
                        <span>{{ form.snapshotTime }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            接收时间Unix格式
                        </template>
                        <span>{{ form.receivedTimeUnix }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            接收时间
                        </template>
                        <span>{{ form.receivedTime }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            车牌号
                        </template>
                        <span>{{ form.plateNumber }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            车牌颜色
                        </template>
                        <span>{{ form.plateColor }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            车牌颜色编码
                        </template>
                        <span>{{ form.plateColorCode }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            车牌类型
                        </template>
                        <span>{{ form.plateType }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            车牌类型编码
                        </template>
                        <span>{{ form.plateTypeCode }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            车牌置信度
                        </template>
                        <span>{{ form.plateConfidence }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            车辆品牌
                        </template>
                        <span>{{ form.carBrand }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            车辆颜色
                        </template>
                        <span>{{ form.carColor }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            车辆颜色编码
                        </template>
                        <span>{{ form.carColorCode }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            车辆类型
                        </template>
                        <span>{{ form.carType }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            车辆类型编码
                        </template>
                        <span>{{ form.carTypeCode }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            行驶方向
                        </template>
                        <span>{{ form.carDirection }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            图片路径
                        </template>
                        <span>{{ form.snapPicturePath }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            加载时间
                        </template>
                        <span>{{ form.loadTime }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            分类分级
                        </template>
                        <span>{{ form.gradeLevel }}</span>
                    </el-descriptions-item>
                    <!-- <el-descriptions-item >
                        <template slot="label">
                            备用字段1
                        </template>
                        <span>{{ form.backCol1 }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            备用字段2
                        </template>
                        <span>{{ form.backCol2 }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            备注
                        </template>
                        <span>{{ form.remark }}</span>
                    </el-descriptions-item> -->
                </el-descriptions>
            </template>
        </el-form>

    </div>
</template>

<script>
    import { getGantrysnapshotflow, addGantrysnapshotflow, updateGantrysnapshotflow } from "@/api/base/gantrysnapshotflow";
    import { dialogLoading } from '@/mixins/dialogLoading.js'

    export default {
        mixins: [dialogLoading],
        components: {
        },
        created() {
        },
        mounted() {
        },
        data() {
            return {
                flag: '',
                                cameraTypeList:[],
                                plateTypeList:[],
                                carTypeList:[],
                datFromDisabled: false,
                form: {
                                bigId: null,
                                dataSource: null,
                                cameraType: null,
                                deviceId: null,
                                gantryCode: null,
                                roadCode: null,
                                roadName: null,
                                sectionCode: null,
                                sectionName: null,
                                tollCode: null,
                                tollName: null,
                                orgCode: null,
                                orgName: null,
                                hexCode: null,
                                direction: null,
                                pileno: null,
                                lon: null,
                                lat: null,
                                deviceIp: null,
                                siteId: null,
                                laneId: null,
                                snapshotTimeUnix: null,
                                snapshotTime: null,
                                receivedTimeUnix: null,
                                receivedTime: null,
                                plateNumber: null,
                                plateColor: null,
                                plateColorCode: null,
                                plateType: null,
                                plateTypeCode: null,
                                plateConfidence: null,
                                carBrand: null,
                                carColor: null,
                                carColorCode: null,
                                carType: null,
                                carTypeCode: null,
                                carDirection: null,
                                snapPicturePath: null,
                                loadTime: null,
                                gradeLevel: null,
                                backCol1: null,
                                backCol2: null,
                                remark: null,
                                status: null,
                },
                // 表单校验
                rules: {
                                bigId: [
                                { required: true, message: '主键不能为空', trigger: "blur" }
                            ],
                                dataSource: [
                                { required: true, message: '数据类型不能为空', trigger: "blur" }
                            ],
                                cameraType: [
                                { required: true, message: '设备类型不能为空', trigger: "change" }
                            ],
                                deviceId: [
                                { required: true, message: '设备编号不能为空', trigger: "blur" }
                            ],
                                gantryCode: [
                                { required: true, message: '门架编号（分离）不能为空', trigger: "blur" }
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
                                tollCode: [
                                { required: true, message: '所属收费站编码不能为空', trigger: "blur" }
                            ],
                                tollName: [
                                { required: true, message: '所属收费站名称不能为空', trigger: "blur" }
                            ],
                                orgCode: [
                                { required: true, message: '所属管理中心机构编码不能为空', trigger: "blur" }
                            ],
                                orgName: [
                                { required: true, message: '所属管理中心机构名称不能为空', trigger: "blur" }
                            ],
                                hexCode: [
                                { required: true, message: '门架二进制编号不能为空', trigger: "blur" }
                            ],
                                direction: [
                                { required: true, message: '方向（0: 上行，1: 下行）不能为空', trigger: "blur" }
                            ],
                                pileno: [
                                { required: true, message: '桩号不能为空', trigger: "blur" }
                            ],
                                lon: [
                                { required: true, message: '经度不能为空', trigger: "blur" }
                            ],
                                lat: [
                                { required: true, message: '纬度不能为空', trigger: "blur" }
                            ],
                                deviceIp: [
                                { required: true, message: '设备IP不能为空', trigger: "blur" }
                            ],
                                siteId: [
                                { required: true, message: '站点ID不能为空', trigger: "blur" }
                            ],
                                laneId: [
                                { required: true, message: '车道编号不能为空', trigger: "blur" }
                            ],
                                snapshotTimeUnix: [
                                { required: true, message: '抓拍时间Unix格式不能为空', trigger: "blur" }
                            ],
                                snapshotTime: [
                                { required: true, message: '抓拍时间不能为空', trigger: "blur" }
                            ],
                                receivedTimeUnix: [
                                { required: true, message: '接收时间Unix格式不能为空', trigger: "blur" }
                            ],
                                receivedTime: [
                                { required: true, message: '接收时间不能为空', trigger: "blur" }
                            ],
                                plateNumber: [
                                { required: true, message: '车牌号不能为空', trigger: "blur" }
                            ],
                                plateColor: [
                                { required: true, message: '车牌颜色不能为空', trigger: "blur" }
                            ],
                                plateColorCode: [
                                { required: true, message: '车牌颜色编码不能为空', trigger: "blur" }
                            ],
                                plateType: [
                                { required: true, message: '车牌类型不能为空', trigger: "change" }
                            ],
                                plateTypeCode: [
                                { required: true, message: '车牌类型编码不能为空', trigger: "blur" }
                            ],
                                plateConfidence: [
                                { required: true, message: '车牌置信度不能为空', trigger: "blur" }
                            ],
                                carBrand: [
                                { required: true, message: '车辆品牌不能为空', trigger: "blur" }
                            ],
                                carColor: [
                                { required: true, message: '车辆颜色不能为空', trigger: "blur" }
                            ],
                                carColorCode: [
                                { required: true, message: '车辆颜色编码不能为空', trigger: "blur" }
                            ],
                                carType: [
                                { required: true, message: '车辆类型不能为空', trigger: "change" }
                            ],
                                carTypeCode: [
                                { required: true, message: '车辆类型编码不能为空', trigger: "blur" }
                            ],
                                carDirection: [
                                { required: true, message: '行驶方向不能为空', trigger: "blur" }
                            ],
                                snapPicturePath: [
                                { required: true, message: '图片路径不能为空', trigger: "blur" }
                            ],
                                loadTime: [
                                { required: true, message: '加载时间不能为空', trigger: "blur" }
                            ],
                                gradeLevel: [
                                { required: true, message: '分类分级不能为空', trigger: "blur" }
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
            init({flag, id}) {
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
                    updateGantrysnapshotflow(this.form).then(response => {
                        this.msgSuccess("修改成功");
                        this.$emit('resSuccess')
                    }).catch(err => {
                        this.closeDialogLoading()
                    });
                } else {
                    addGantrysnapshotflow(this.form).then(response => {
                        this.msgSuccess("新增成功");
                        this.$emit('resSuccess')
                    }).catch(err => {
                        this.closeDialogLoading()
                    });
                }
            },
            // 修改时回显数据
            getData(id) {
                getGantrysnapshotflow(id).then(response => {
                    this.form = response.data;
                })
            }
        },
    }
</script>

<style lang='scss'>
</style>
