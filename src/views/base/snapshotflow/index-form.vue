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
                                    <el-form-item label="数据类型" prop="datasource">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.datasource" placeholder="请输入数据类型" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="设备类型" prop="cameratype">
                                            <el-select  style="width:100%;"   :disabled="datFromDisabled" v-model="form.cameratype" :clearable="true" filterable placeholder="请选择设备类型">
                                                <el-option v-for="(item, index) in $column.dictTypeCamelCaseDictList" :key="index" :label="item.dictLabel" :value="item.dictValue">
                                                </el-option>
                                            </el-select>
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="设备编号" prop="deviceid">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.deviceid" placeholder="请输入设备编号" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="门架编号（分离）" prop="gantrycode">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.gantrycode" placeholder="请输入门架编号（分离）" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="门架名称" prop="gantryname">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.gantryname" placeholder="请输入门架名称" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="所属路线编码" prop="roadcode">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.roadcode" placeholder="请输入所属路线编码" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="所属路线名称" prop="roadname">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.roadname" placeholder="请输入所属路线名称" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="所属路段编码" prop="sectioncode">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.sectioncode" placeholder="请输入所属路段编码" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="所属路段名称" prop="sectionname">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.sectionname" placeholder="请输入所属路段名称" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="所属收费站编码" prop="tollcode">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.tollcode" placeholder="请输入所属收费站编码" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="所属收费站名称" prop="tollname">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.tollname" placeholder="请输入所属收费站名称" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="所属管理中心机构编码" prop="orgcode">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.orgcode" placeholder="请输入所属管理中心机构编码" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="所属管理中心机构名称" prop="orgname">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.orgname" placeholder="请输入所属管理中心机构名称" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="方向（0: 上行，1: 下行）" prop="direction">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.direction" placeholder="请输入方向（0: 上行，1: 下行）" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="门架二进制编号" prop="hexcode">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.hexcode" placeholder="请输入门架二进制编号" />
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
                                    <el-form-item label="设备IP" prop="deviceip">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.deviceip" placeholder="请输入设备IP" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="站点ID" prop="siteid">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.siteid" placeholder="请输入站点ID" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="车道编号" prop="laneid">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.laneid" placeholder="请输入车道编号" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="抓拍时间Unix格式" prop="snapshottimeunix">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.snapshottimeunix" placeholder="请输入抓拍时间Unix格式" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="${column.columnComment}" prop="snapshottime">
                                            <el-date-picker  style="width:100%;"   :disabled="datFromDisabled" v-model="form.snapshottime" type="date" value-format="yyyy-MM-dd" placement="bottom-start" placeholder="${column.columnComment}">
                                            </el-date-picker>
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="接收时间Unix格式" prop="receivedtimeunix">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.receivedtimeunix" placeholder="请输入接收时间Unix格式" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="接收时间" prop="receivedtime">
                                            <el-date-picker  style="width:100%;"   :disabled="datFromDisabled" v-model="form.receivedtime" type="date" value-format="yyyy-MM-dd" placement="bottom-start" placeholder="接收时间">
                                            </el-date-picker>
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="车牌号" prop="platenumber">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.platenumber" placeholder="请输入车牌号" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="车牌颜色" prop="platecolor">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.platecolor" placeholder="请输入车牌颜色" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="车牌颜色编码" prop="platecolorcode">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.platecolorcode" placeholder="请输入车牌颜色编码" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="车牌类型" prop="platetype">
                                            <el-select  style="width:100%;"   :disabled="datFromDisabled" v-model="form.platetype" :clearable="true" filterable placeholder="请选择车牌类型">
                                                <el-option v-for="(item, index) in $column.dictTypeCamelCaseDictList" :key="index" :label="item.dictLabel" :value="item.dictValue">
                                                </el-option>
                                            </el-select>
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="车牌类型编码" prop="platetypecode">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.platetypecode" placeholder="请输入车牌类型编码" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="车牌置信度" prop="plateconfidence">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.plateconfidence" placeholder="请输入车牌置信度" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="车辆品牌" prop="carbrand">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.carbrand" placeholder="请输入车辆品牌" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="车辆颜色" prop="carcolor">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.carcolor" placeholder="请输入车辆颜色" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="车辆颜色编码" prop="carcolorcode">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.carcolorcode" placeholder="请输入车辆颜色编码" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="车辆类型" prop="cartype">
                                            <el-select  style="width:100%;"   :disabled="datFromDisabled" v-model="form.cartype" :clearable="true" filterable placeholder="请选择车辆类型">
                                                <el-option v-for="(item, index) in $column.dictTypeCamelCaseDictList" :key="index" :label="item.dictLabel" :value="item.dictValue">
                                                </el-option>
                                            </el-select>
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="车辆类型编码" prop="cartypecode">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.cartypecode" placeholder="请输入车辆类型编码" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="行驶方向" prop="cardirection">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.cardirection" placeholder="请输入行驶方向" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="24">
                                    <el-form-item label="图片路径" prop="snappicturepath">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.snappicturepath" type="textarea" :autosize="{minRows:2}" placeholder="请输入图片路径" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="加载时间" prop="loadtime">
                                            <el-date-picker  style="width:100%;"   :disabled="datFromDisabled" v-model="form.loadtime" type="date" value-format="yyyy-MM-dd" placement="bottom-start" placeholder="加载时间">
                                            </el-date-picker>
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="分类分级" prop="gradelevel">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.gradelevel" placeholder="请输入分类分级" />
                                    </el-form-item>
                                </el-col>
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
                        <span>{{ form.datasource }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            设备类型
                        </template>
                        <span>{{ form.cameratype }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            设备编号
                        </template>
                        <span>{{ form.deviceid }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            门架编号（分离）
                        </template>
                        <span>{{ form.gantrycode }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            门架名称
                        </template>
                        <span>{{ form.gantryname }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            所属路线编码
                        </template>
                        <span>{{ form.roadcode }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            所属路线名称
                        </template>
                        <span>{{ form.roadname }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            所属路段编码
                        </template>
                        <span>{{ form.sectioncode }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            所属路段名称
                        </template>
                        <span>{{ form.sectionname }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            所属收费站编码
                        </template>
                        <span>{{ form.tollcode }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            所属收费站名称
                        </template>
                        <span>{{ form.tollname }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            所属管理中心机构编码
                        </template>
                        <span>{{ form.orgcode }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            所属管理中心机构名称
                        </template>
                        <span>{{ form.orgname }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            方向（0: 上行，1: 下行）
                        </template>
                        <span>{{ form.direction }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            门架二进制编号
                        </template>
                        <span>{{ form.hexcode }}</span>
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
                        <span>{{ form.deviceip }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            站点ID
                        </template>
                        <span>{{ form.siteid }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            车道编号
                        </template>
                        <span>{{ form.laneid }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            抓拍时间Unix格式
                        </template>
                        <span>{{ form.snapshottimeunix }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            ${column.columnComment}
                        </template>
                        <span>{{ form.snapshottime }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            接收时间Unix格式
                        </template>
                        <span>{{ form.receivedtimeunix }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            接收时间
                        </template>
                        <span>{{ form.receivedtime }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            车牌号
                        </template>
                        <span>{{ form.platenumber }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            车牌颜色
                        </template>
                        <span>{{ form.platecolor }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            车牌颜色编码
                        </template>
                        <span>{{ form.platecolorcode }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            车牌类型
                        </template>
                        <span>{{ form.platetype }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            车牌类型编码
                        </template>
                        <span>{{ form.platetypecode }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            车牌置信度
                        </template>
                        <span>{{ form.plateconfidence }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            车辆品牌
                        </template>
                        <span>{{ form.carbrand }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            车辆颜色
                        </template>
                        <span>{{ form.carcolor }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            车辆颜色编码
                        </template>
                        <span>{{ form.carcolorcode }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            车辆类型
                        </template>
                        <span>{{ form.cartype }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            车辆类型编码
                        </template>
                        <span>{{ form.cartypecode }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            行驶方向
                        </template>
                        <span>{{ form.cardirection }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            图片路径
                        </template>
                        <span>{{ form.snappicturepath }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            加载时间
                        </template>
                        <span>{{ form.loadtime }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            分类分级
                        </template>
                        <span>{{ form.gradelevel }}</span>
                    </el-descriptions-item>
                </el-descriptions>
            </template>
        </el-form>

    </div>
</template>

<script>
    import { getSnapshotflow, addSnapshotflow, updateSnapshotflow } from "@/api/base/snapshotflow";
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
                                cameratypeList:[],
                                platetypeList:[],
                                cartypeList:[],
                datFromDisabled: false,
                form: {
                                bigId: null,
                                datasource: null,
                                cameratype: null,
                                deviceid: null,
                                gantrycode: null,
                                gantryname: null,
                                roadcode: null,
                                roadname: null,
                                sectioncode: null,
                                sectionname: null,
                                tollcode: null,
                                tollname: null,
                                orgcode: null,
                                orgname: null,
                                direction: null,
                                hexcode: null,
                                pileno: null,
                                lon: null,
                                lat: null,
                                deviceip: null,
                                siteid: null,
                                laneid: null,
                                snapshottimeunix: null,
                                snapshottime: null,
                                receivedtimeunix: null,
                                receivedtime: null,
                                platenumber: null,
                                platecolor: null,
                                platecolorcode: null,
                                platetype: null,
                                platetypecode: null,
                                plateconfidence: null,
                                carbrand: null,
                                carcolor: null,
                                carcolorcode: null,
                                cartype: null,
                                cartypecode: null,
                                cardirection: null,
                                snappicturepath: null,
                                loadtime: null,
                                gradelevel: null,
                },
                // 表单校验
                rules: {
                                bigId: [
                                { required: true, message: '主键不能为空', trigger: "blur" }
                            ],
                                datasource: [
                                { required: true, message: '数据类型不能为空', trigger: "blur" }
                            ],
                                cameratype: [
                                { required: true, message: '设备类型不能为空', trigger: "change" }
                            ],
                                deviceid: [
                                { required: true, message: '设备编号不能为空', trigger: "blur" }
                            ],
                                gantrycode: [
                                { required: true, message: '门架编号（分离）不能为空', trigger: "blur" }
                            ],
                                gantryname: [
                                { required: true, message: '门架名称不能为空', trigger: "blur" }
                            ],
                                roadcode: [
                                { required: true, message: '所属路线编码不能为空', trigger: "blur" }
                            ],
                                roadname: [
                                { required: true, message: '所属路线名称不能为空', trigger: "blur" }
                            ],
                                sectioncode: [
                                { required: true, message: '所属路段编码不能为空', trigger: "blur" }
                            ],
                                sectionname: [
                                { required: true, message: '所属路段名称不能为空', trigger: "blur" }
                            ],
                                tollcode: [
                                { required: true, message: '所属收费站编码不能为空', trigger: "blur" }
                            ],
                                tollname: [
                                { required: true, message: '所属收费站名称不能为空', trigger: "blur" }
                            ],
                                orgcode: [
                                { required: true, message: '所属管理中心机构编码不能为空', trigger: "blur" }
                            ],
                                orgname: [
                                { required: true, message: '所属管理中心机构名称不能为空', trigger: "blur" }
                            ],
                                direction: [
                                { required: true, message: '方向（0: 上行，1: 下行）不能为空', trigger: "blur" }
                            ],
                                hexcode: [
                                { required: true, message: '门架二进制编号不能为空', trigger: "blur" }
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
                                deviceip: [
                                { required: true, message: '设备IP不能为空', trigger: "blur" }
                            ],
                                siteid: [
                                { required: true, message: '站点ID不能为空', trigger: "blur" }
                            ],
                                laneid: [
                                { required: true, message: '车道编号不能为空', trigger: "blur" }
                            ],
                                snapshottimeunix: [
                                { required: true, message: '抓拍时间Unix格式不能为空', trigger: "blur" }
                            ],
                                snapshottime: [
                                { required: true, message: '${column.columnComment}不能为空', trigger: "blur" }
                            ],
                                receivedtimeunix: [
                                { required: true, message: '接收时间Unix格式不能为空', trigger: "blur" }
                            ],
                                receivedtime: [
                                { required: true, message: '接收时间不能为空', trigger: "blur" }
                            ],
                                platenumber: [
                                { required: true, message: '车牌号不能为空', trigger: "blur" }
                            ],
                                platecolor: [
                                { required: true, message: '车牌颜色不能为空', trigger: "blur" }
                            ],
                                platecolorcode: [
                                { required: true, message: '车牌颜色编码不能为空', trigger: "blur" }
                            ],
                                platetype: [
                                { required: true, message: '车牌类型不能为空', trigger: "change" }
                            ],
                                platetypecode: [
                                { required: true, message: '车牌类型编码不能为空', trigger: "blur" }
                            ],
                                plateconfidence: [
                                { required: true, message: '车牌置信度不能为空', trigger: "blur" }
                            ],
                                carbrand: [
                                { required: true, message: '车辆品牌不能为空', trigger: "blur" }
                            ],
                                carcolor: [
                                { required: true, message: '车辆颜色不能为空', trigger: "blur" }
                            ],
                                carcolorcode: [
                                { required: true, message: '车辆颜色编码不能为空', trigger: "blur" }
                            ],
                                cartype: [
                                { required: true, message: '车辆类型不能为空', trigger: "change" }
                            ],
                                cartypecode: [
                                { required: true, message: '车辆类型编码不能为空', trigger: "blur" }
                            ],
                                cardirection: [
                                { required: true, message: '行驶方向不能为空', trigger: "blur" }
                            ],
                                snappicturepath: [
                                { required: true, message: '图片路径不能为空', trigger: "blur" }
                            ],
                                loadtime: [
                                { required: true, message: '加载时间不能为空', trigger: "blur" }
                            ],
                                gradelevel: [
                                { required: true, message: '分类分级不能为空', trigger: "blur" }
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
                    updateSnapshotflow(this.form).then(response => {
                        this.msgSuccess("修改成功");
                        this.$emit('resSuccess')
                    }).catch(err => {
                        this.closeDialogLoading()
                    });
                } else {
                    addSnapshotflow(this.form).then(response => {
                        this.msgSuccess("新增成功");
                        this.$emit('resSuccess')
                    }).catch(err => {
                        this.closeDialogLoading()
                    });
                }
            },
            // 修改时回显数据
            getData(id) {
                getSnapshotflow(id).then(response => {
                    this.form = response.data;
                })
            }
        },
    }
</script>

<style lang='scss'>
</style>
