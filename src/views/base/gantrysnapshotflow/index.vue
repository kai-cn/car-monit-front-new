<template>
    <div class="app-container">
        <el-form :model="queryParams" ref="queryForm" :inline="true" label-width="auto" class="app-form" @submit.native.prevent >
            <RowLayout>
                        <!-- <ColLayout isDefaultSearchLayout>
                        <el-form-item label="数据类型" prop="dataSource">
                            <el-input  class="searchWidthFixed" v-model="queryParams.dataSource" placeholder="请输入数据类型" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="设备编号" prop="deviceId">
                            <el-input  class="searchWidthFixed" v-model="queryParams.deviceId" placeholder="请输入设备编号" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="门架编号" prop="gantryCode">
                            <el-input  class="searchWidthFixed" v-model="queryParams.gantryCode" placeholder="请输入门架编号" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="所属路线编码" prop="roadCode">
                            <el-input  class="searchWidthFixed" v-model="queryParams.roadCode" placeholder="请输入所属路线编码" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="所属路线名称" prop="roadName">
                            <el-input  class="searchWidthFixed" v-model="queryParams.roadName" placeholder="请输入所属路线名称" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="所属路段编码" prop="sectionCode">
                            <el-input  class="searchWidthFixed" v-model="queryParams.sectionCode" placeholder="请输入所属路段编码" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="所属路段名称" prop="sectionName">
                            <el-input  class="searchWidthFixed" v-model="queryParams.sectionName" placeholder="请输入所属路段名称" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="所属收费站编码" prop="tollCode">
                            <el-input  class="searchWidthFixed" v-model="queryParams.tollCode" placeholder="请输入所属收费站编码" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="所属收费站名称" prop="tollName">
                            <el-input  class="searchWidthFixed" v-model="queryParams.tollName" placeholder="请输入所属收费站名称" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="所属管理中心机构编码" prop="orgCode">
                            <el-input  class="searchWidthFixed" v-model="queryParams.orgCode" placeholder="请输入所属管理中心机构编码" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="所属管理中心机构名称" prop="orgName">
                            <el-input  class="searchWidthFixed" v-model="queryParams.orgName" placeholder="请输入所属管理中心机构名称" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="门架二进制编号" prop="hexCode">
                            <el-input  class="searchWidthFixed" v-model="queryParams.hexCode" placeholder="请输入门架二进制编号" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="方向" prop="direction">
                            <el-input  class="searchWidthFixed" v-model="queryParams.direction" placeholder="请输入方向" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="桩号" prop="pileno">
                            <el-input  class="searchWidthFixed" v-model="queryParams.pileno" placeholder="请输入桩号" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="经度" prop="lon">
                            <el-input  class="searchWidthFixed" v-model="queryParams.lon" placeholder="请输入经度" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="纬度" prop="lat">
                            <el-input  class="searchWidthFixed" v-model="queryParams.lat" placeholder="请输入纬度" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="设备IP" prop="deviceIp">
                            <el-input  class="searchWidthFixed" v-model="queryParams.deviceIp" placeholder="请输入设备IP" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="站点ID" prop="siteId">
                            <el-input  class="searchWidthFixed" v-model="queryParams.siteId" placeholder="请输入站点ID" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="车道编号" prop="laneId">
                            <el-input  class="searchWidthFixed" v-model="queryParams.laneId" placeholder="请输入车道编号" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="抓拍时间Unix格式" prop="snapshotTimeUnix">
                            <el-input  class="searchWidthFixed" v-model="queryParams.snapshotTimeUnix" placeholder="请输入抓拍时间Unix格式" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                    <ColLayout isDefaultSearchLayout>
                        <el-form-item label="抓拍时间" prop="snapshotTime">
                            <el-date-picker  class="searchWidthFixed"  clearable size="small" v-model="queryParams.snapshotTime"
                                            type="date" value-format="yyyy-MM-dd" placeholder="选择抓拍时间" placement="bottom-start" >
                            </el-date-picker>
                        </el-form-item>
                    </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="接收时间Unix格式" prop="receivedTimeUnix">
                            <el-input  class="searchWidthFixed" v-model="queryParams.receivedTimeUnix" placeholder="请输入接收时间Unix格式" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="接收时间" prop="receivedTime">
                            <el-input  class="searchWidthFixed" v-model="queryParams.receivedTime" placeholder="请输入接收时间" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="车牌号" prop="plateNumber">
                            <el-input  class="searchWidthFixed" v-model="queryParams.plateNumber" placeholder="请输入车牌号" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="车牌颜色" prop="plateColor">
                            <el-input  class="searchWidthFixed" v-model="queryParams.plateColor" placeholder="请输入车牌颜色" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="车牌颜色编码" prop="plateColorCode">
                            <el-input  class="searchWidthFixed" v-model="queryParams.plateColorCode" placeholder="请输入车牌颜色编码" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="车牌类型编码" prop="plateTypeCode">
                            <el-input  class="searchWidthFixed" v-model="queryParams.plateTypeCode" placeholder="请输入车牌类型编码" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="车牌置信度" prop="plateConfidence">
                            <el-input  class="searchWidthFixed" v-model="queryParams.plateConfidence" placeholder="请输入车牌置信度" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="车辆品牌" prop="carBrand">
                            <el-input  class="searchWidthFixed" v-model="queryParams.carBrand" placeholder="请输入车辆品牌" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="车辆颜色" prop="carColor">
                            <el-input  class="searchWidthFixed" v-model="queryParams.carColor" placeholder="请输入车辆颜色" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="车辆颜色编码" prop="carColorCode">
                            <el-input  class="searchWidthFixed" v-model="queryParams.carColorCode" placeholder="请输入车辆颜色编码" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="车辆类型编码" prop="carTypeCode">
                            <el-input  class="searchWidthFixed" v-model="queryParams.carTypeCode" placeholder="请输入车辆类型编码" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="行驶方向" prop="carDirection">
                            <el-input  class="searchWidthFixed" v-model="queryParams.carDirection" placeholder="请输入行驶方向" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                    <ColLayout isDefaultSearchLayout>
                        <el-form-item label="加载时间" prop="loadTime">
                            <el-date-picker  class="searchWidthFixed"  clearable size="small" v-model="queryParams.loadTime"
                                            type="date" value-format="yyyy-MM-dd" placeholder="选择加载时间" placement="bottom-start" >
                            </el-date-picker>
                        </el-form-item>
                    </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="分类分级" prop="gradeLevel">
                            <el-input  class="searchWidthFixed" v-model="queryParams.gradeLevel" placeholder="请输入分类分级" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="备用字段1" prop="backCol1">
                            <el-input  class="searchWidthFixed" v-model="queryParams.backCol1" placeholder="请输入备用字段1" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="备用字段2" prop="backCol2">
                            <el-input  class="searchWidthFixed" v-model="queryParams.backCol2" placeholder="请输入备用字段2" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="排序" prop="sort">
                            <el-input  class="searchWidthFixed" v-model="queryParams.sort" placeholder="请输入排序" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="创建人所在单位或科室" prop="epsId">
                            <el-input  class="searchWidthFixed" v-model="queryParams.epsId" placeholder="请输入创建人所在单位或科室" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="租户单位ID" prop="tenantId">
                            <el-input  class="searchWidthFixed" v-model="queryParams.tenantId" placeholder="请输入租户单位ID" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout> -->
            <ColLayout isDefaultSearchLayout>
            <el-form-item>
                <el-button type="primary" icon="el-icon-search" size="mini" @click="doQuery">搜索</el-button>
                <el-button icon="el-icon-refresh" size="mini" @click="resetQuery">重置</el-button>
            </el-form-item>
            </ColLayout>
            </RowLayout>
        </el-form>


        <xTable v-bind="fetchList" v-loading="loading" @handleCurrentChange="handleCurrentChange"
                @handleSizeChange="handleSizeChange" @handleSelectionChange="handleSelectionChange"/>
        <!-- 添加或修改门架抓拍流水对话框 -->
        <el-dialog :title="title" :visible.sync="open" width="1000px" append-to-body :close-on-click-modal="false">
            <dialogForm v-if="open" ref="dialogForm" @resSuccess="resSuccess"/>
            <div slot="footer" class="dialog-footer">
                <el-button type="primary" @click="submitForm" v-if="!datFromDisabled">确 定</el-button>
                <el-button @click="open = false">取 消</el-button>
            </div>
        </el-dialog>
    </div>
</template>

<script>

    import {listGantrysnapshotflow, delGantrysnapshotflow, exportGantrysnapshotflow} from "@/api/base/gantrysnapshotflow";
    import dialogForm from './index-form'
    import {resetForm} from "@/utils/srx.js";
    import xTable from "@/components/table/xTable";
    import RowLayout from "@/layout/components/Cell/Row.vue";
    import ColLayout from "@/layout/components/Cell/Col.vue";

    export default {
        name: "GantrysnapshotflowIndex",
        components: {
            xTable, dialogForm, RowLayout, ColLayout
        },
        data() {
            return {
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
                                status: null,
                                sort: null,
                                epsId: null,
                                tenantId: null,
                },
                /** 表单参数 */
                fetchList: {
                    rightTool: false,
                    list: [],
                    isMultiple: true,
                    typeIndex: true,
                    tableHeader: [
                       { label: '主键',name: 'bigId',show: true, overflowTool: true},
                       { label: '数据类型',name: 'dataSource',show: true, overflowTool: true},
                       { label: '设备类型',name: 'cameraType',show: true, overflowTool: true},
                       { label: '设备编号',name: 'deviceId',show: true, overflowTool: true},
                       { label: '门架编号（分离）',name: 'gantryCode',show: true, overflowTool: true},
                       { label: '所属路线编码',name: 'roadCode',show: true, overflowTool: true},
                       { label: '所属路线名称',name: 'roadName',show: true, overflowTool: true},
                       { label: '所属路段编码',name: 'sectionCode',show: true, overflowTool: true},
                       { label: '所属路段名称',name: 'sectionName',show: true, overflowTool: true},
                       { label: '所属收费站编码',name: 'tollCode',show: true, overflowTool: true},
                       { label: '所属收费站名称',name: 'tollName',show: true, overflowTool: true},
                       { label: '所属管理中心机构编码',name: 'orgCode',show: true, overflowTool: true},
                       { label: '所属管理中心机构名称',name: 'orgName',show: true, overflowTool: true},
                       { label: '门架二进制编号',name: 'hexCode',show: true, overflowTool: true},
                       { label: '方向（0: 上行，1: 下行）',name: 'direction',show: true, overflowTool: true},
                       { label: '桩号',name: 'pileno',show: true, overflowTool: true},
                       { label: '经度',name: 'lon',show: true, overflowTool: true},
                       { label: '纬度',name: 'lat',show: true, overflowTool: true},
                       { label: '设备IP',name: 'deviceIp',show: true, overflowTool: true},
                       { label: '站点ID',name: 'siteId',show: true, overflowTool: true},
                       { label: '车道编号',name: 'laneId',show: true, overflowTool: true},
                       { label: '抓拍时间Unix格式',name: 'snapshotTimeUnix',show: true, overflowTool: true},
                       { label: '抓拍时间',name: 'snapshotTime',show: true, overflowTool: true},
                       { label: '接收时间Unix格式',name: 'receivedTimeUnix',show: true, overflowTool: true},
                       { label: '接收时间',name: 'receivedTime',show: true, overflowTool: true},
                       { label: '车牌号',name: 'plateNumber',show: true, overflowTool: true},
                       { label: '车牌颜色',name: 'plateColor',show: true, overflowTool: true},
                       { label: '车牌颜色编码',name: 'plateColorCode',show: true, overflowTool: true},
                       { label: '车牌类型',name: 'plateType',show: true, overflowTool: true},
                       { label: '车牌类型编码',name: 'plateTypeCode',show: true, overflowTool: true},
                       { label: '车牌置信度',name: 'plateConfidence',show: true, overflowTool: true},
                       { label: '车辆品牌',name: 'carBrand',show: true, overflowTool: true},
                       { label: '车辆颜色',name: 'carColor',show: true, overflowTool: true},
                       { label: '车辆颜色编码',name: 'carColorCode',show: true, overflowTool: true},
                       { label: '车辆类型',name: 'carType',show: true, overflowTool: true},
                       { label: '车辆类型编码',name: 'carTypeCode',show: true, overflowTool: true},
                       { label: '行驶方向',name: 'carDirection',show: true, overflowTool: true},
                       { label: '图片路径',name: 'snapPicturePath',show: true, overflowTool: true},
                       { label: '加载时间',name: 'loadTime',show: true, overflowTool: true},
                       { label: '分类分级',name: 'gradeLevel',show: true, overflowTool: true},
                    //    { label: '备用字段1',name: 'backCol1',show: true, overflowTool: true},
                    //    { label: '备用字段2',name: 'backCol2',show: true, overflowTool: true},
                    //    { label: '备注',name: 'remark',show: true, overflowTool: true},
                    //    { label: '状态（0正常1停用）',name: 'status',show: true, overflowTool: true},
                    //    { label: '租户单位ID',name: 'tenantId',show: true, overflowTool: true},
                    ],
                    listQuery: {
                        page: 1,
                        pageSize: 10
                    },
                    total: 0,
                    operates: {
                        show: true,
                        fixed: "right",
                        width: '220px',
                        list: [
                            {
                                label: '查看',
                                type: 'text',
                                icon: 'el-icon-view',
                                size: 'mini',
                                filter: (row) => {
                                    return true
                                },
                                hasPermi: ['base:gantrysnapshotflow:query'],
                                method: (index, row) => {
                                    this.handleView(row)
                                }
                            },
                            {
                                label: '修改',
                                type: 'text',
                                icon: 'el-icon-edit',
                                size: 'mini',
                                filter: (row) => {
                                    return true
                                },
                                hasPermi: ['base:gantrysnapshotflow:edit'],
                                method: (index, row) => {
                                    this.handleUpdate(row)
                                }
                            },
                            {
                                label: '删除',
                                type: 'text',
                                icon: 'el-icon-delete',
                                size: 'mini',
                                filter: (row) => {
                                    return true
                                },
                                hasPermi: ['base:gantrysnapshotflow:remove'],
                                method: (index, row) => {
                                    this.handleDelete(row)
                                }
                            }
                        ]
                    },
                    title: {
                        show: true,
                        list: [
                            {
                                show: true,
                                label: "新增",
                                type: "primary",
                                icon: "el-icon-plus",
                                size: "mini",
                                hasPermi: ['base:gantrysnapshotflow:add'],
                                method: () => {
                                    this.handleAdd();
                                }
                            },
                            // {
                            //     show: true,
                            //     label: "导出",
                            //     type: "warning",
                            //     icon: "el-icon-download",
                            //     size: "mini",
                            //     hasPermi: ['base:gantrysnapshotflow:export'],
                            //     method: () => {
                            //         this.handleExport();
                            //     }
                            // },
                        ]
                    }
                },
            };
        },
        created() {
            this.getList();
        },
        methods: {
            /** 查询门架抓拍流水列表 */
            getList() {
                this.loading = true;
                let query = {...this.queryParams}
                query.pageNum = this.fetchList.listQuery.page
                query.pageSize = this.fetchList.listQuery.pageSize
                listGantrysnapshotflow(query).then(response => {
                    this.fetchList.list = response.rows;
                    this.fetchList.total = response.total;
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
                this.title = "添加门架抓拍流水";
                this.$nextTick(() => {
                    this.$refs.dialogForm.init({"flag": 'add', "id": ''})
                })
            },
            /** 修改按钮操作 */
            handleUpdate(row) {
                this.open = true;
                this.datFromDisabled = false
                this.title = "修改门架抓拍流水"
                const id = row.id
                this.$nextTick(() => {
                    this.$refs.dialogForm.init({"flag": 'edit', "id": id})
                })
            },
            /** 查看按钮操作 */
            handleView(row) {
                this.open = true;
                this.datFromDisabled = true
                this.title = "查看门架抓拍流水"
                const id = row.id
                this.$nextTick(() => {
                    this.$refs.dialogForm.init({"flag": 'view', "id": id})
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
                delGantrysnapshotflow(id).then(() => {
                    this.doQuery();
                    this.msgSuccess("删除成功");
                });
            },
            /** 导出按钮操作 */
            handleExport() {
                const queryParams = this.queryParams;
                this.$confirm('是否确认导出所有门架抓拍流水数据项?', "警告", {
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
                exportGantrysnapshotflow(this.queryParams).then((response) => {
                    this.download(response.msg);
                });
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
        }
    };
</script>
