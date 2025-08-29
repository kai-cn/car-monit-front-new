<template>
    <div class="app-container">
        <el-form :model="queryParams" ref="queryForm" :inline="true" label-width="auto" class="app-form" @submit.native.prevent >
            <RowLayout>
                        <!-- <ColLayout isDefaultSearchLayout>
                        <el-form-item label="数据类型" prop="datasource">
                            <el-input  class="searchWidthFixed" v-model="queryParams.datasource" placeholder="请输入数据类型" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="设备编号" prop="deviceid">
                            <el-input  class="searchWidthFixed" v-model="queryParams.deviceid" placeholder="请输入设备编号" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="门架编号" prop="gantrycode">
                            <el-input  class="searchWidthFixed" v-model="queryParams.gantrycode" placeholder="请输入门架编号" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="门架名称" prop="gantryname">
                            <el-input  class="searchWidthFixed" v-model="queryParams.gantryname" placeholder="请输入门架名称" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="所属路线编码" prop="roadcode">
                            <el-input  class="searchWidthFixed" v-model="queryParams.roadcode" placeholder="请输入所属路线编码" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="所属路线名称" prop="roadname">
                            <el-input  class="searchWidthFixed" v-model="queryParams.roadname" placeholder="请输入所属路线名称" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="所属路段编码" prop="sectioncode">
                            <el-input  class="searchWidthFixed" v-model="queryParams.sectioncode" placeholder="请输入所属路段编码" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="所属路段名称" prop="sectionname">
                            <el-input  class="searchWidthFixed" v-model="queryParams.sectionname" placeholder="请输入所属路段名称" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="所属收费站编码" prop="tollcode">
                            <el-input  class="searchWidthFixed" v-model="queryParams.tollcode" placeholder="请输入所属收费站编码" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="所属收费站名称" prop="tollname">
                            <el-input  class="searchWidthFixed" v-model="queryParams.tollname" placeholder="请输入所属收费站名称" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="所属管理中心机构编码" prop="orgcode">
                            <el-input  class="searchWidthFixed" v-model="queryParams.orgcode" placeholder="请输入所属管理中心机构编码" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="所属管理中心机构名称" prop="orgname">
                            <el-input  class="searchWidthFixed" v-model="queryParams.orgname" placeholder="请输入所属管理中心机构名称" clearable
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
                        <el-form-item label="门架二进制编号" prop="hexcode">
                            <el-input  class="searchWidthFixed" v-model="queryParams.hexcode" placeholder="请输入门架二进制编号" clearable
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
                        <el-form-item label="设备IP" prop="deviceip">
                            <el-input  class="searchWidthFixed" v-model="queryParams.deviceip" placeholder="请输入设备IP" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="站点ID" prop="siteid">
                            <el-input  class="searchWidthFixed" v-model="queryParams.siteid" placeholder="请输入站点ID" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="车道编号" prop="laneid">
                            <el-input  class="searchWidthFixed" v-model="queryParams.laneid" placeholder="请输入车道编号" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="抓拍时间Unix格式" prop="snapshottimeunix">
                            <el-input  class="searchWidthFixed" v-model="queryParams.snapshottimeunix" placeholder="请输入抓拍时间Unix格式" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                    <ColLayout isDefaultSearchLayout>
                        <el-form-item label="${comment}" prop="snapshottime">
                            <el-date-picker  class="searchWidthFixed"  clearable size="small" v-model="queryParams.snapshottime"
                                            type="date" value-format="yyyy-MM-dd" placeholder="选择${comment}" placement="bottom-start" >
                            </el-date-picker>
                        </el-form-item>
                    </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="接收时间Unix格式" prop="receivedtimeunix">
                            <el-input  class="searchWidthFixed" v-model="queryParams.receivedtimeunix" placeholder="请输入接收时间Unix格式" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                    <ColLayout isDefaultSearchLayout>
                        <el-form-item label="接收时间" prop="receivedtime">
                            <el-date-picker  class="searchWidthFixed"  clearable size="small" v-model="queryParams.receivedtime"
                                            type="date" value-format="yyyy-MM-dd" placeholder="选择接收时间" placement="bottom-start" >
                            </el-date-picker>
                        </el-form-item>
                    </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="车牌号" prop="platenumber">
                            <el-input  class="searchWidthFixed" v-model="queryParams.platenumber" placeholder="请输入车牌号" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="车牌颜色" prop="platecolor">
                            <el-input  class="searchWidthFixed" v-model="queryParams.platecolor" placeholder="请输入车牌颜色" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="车牌颜色编码" prop="platecolorcode">
                            <el-input  class="searchWidthFixed" v-model="queryParams.platecolorcode" placeholder="请输入车牌颜色编码" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="车牌类型编码" prop="platetypecode">
                            <el-input  class="searchWidthFixed" v-model="queryParams.platetypecode" placeholder="请输入车牌类型编码" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="车牌置信度" prop="plateconfidence">
                            <el-input  class="searchWidthFixed" v-model="queryParams.plateconfidence" placeholder="请输入车牌置信度" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="车辆品牌" prop="carbrand">
                            <el-input  class="searchWidthFixed" v-model="queryParams.carbrand" placeholder="请输入车辆品牌" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="车辆颜色" prop="carcolor">
                            <el-input  class="searchWidthFixed" v-model="queryParams.carcolor" placeholder="请输入车辆颜色" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="车辆颜色编码" prop="carcolorcode">
                            <el-input  class="searchWidthFixed" v-model="queryParams.carcolorcode" placeholder="请输入车辆颜色编码" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="车辆类型编码" prop="cartypecode">
                            <el-input  class="searchWidthFixed" v-model="queryParams.cartypecode" placeholder="请输入车辆类型编码" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="行驶方向" prop="cardirection">
                            <el-input  class="searchWidthFixed" v-model="queryParams.cardirection" placeholder="请输入行驶方向" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                    <ColLayout isDefaultSearchLayout>
                        <el-form-item label="加载时间" prop="loadtime">
                            <el-date-picker  class="searchWidthFixed"  clearable size="small" v-model="queryParams.loadtime"
                                            type="date" value-format="yyyy-MM-dd" placeholder="选择加载时间" placement="bottom-start" >
                            </el-date-picker>
                        </el-form-item>
                    </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="分类分级" prop="gradelevel">
                            <el-input  class="searchWidthFixed" v-model="queryParams.gradelevel" placeholder="请输入分类分级" clearable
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

    import {listSnapshotflow, delSnapshotflow, exportSnapshotflow} from "@/api/base/snapshotflow";
    import dialogForm from './index-form'
    import {resetForm} from "@/utils/srx.js";
    import xTable from "@/components/table/xTable";
    import RowLayout from "@/layout/components/Cell/Row.vue";
    import ColLayout from "@/layout/components/Cell/Col.vue";

    export default {
        name: "SnapshotflowIndex",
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
                /** 表单参数 */
                fetchList: {
                    rightTool: false,
                    list: [],
                    isMultiple: true,
                    typeIndex: true,
                    tableHeader: [
                       { label: '主键',name: 'bigId',show: true, overflowTool: true},
                       { label: '数据类型',name: 'datasource',show: true, overflowTool: true},
                       { label: '设备类型',name: 'cameratype',show: true, overflowTool: true},
                       { label: '设备编号',name: 'deviceid',show: true, overflowTool: true},
                       { label: '门架编号（分离）',name: 'gantrycode',show: true, overflowTool: true},
                       { label: '门架名称',name: 'gantryname',show: true, overflowTool: true},
                       { label: '所属路线编码',name: 'roadcode',show: true, overflowTool: true},
                       { label: '所属路线名称',name: 'roadname',show: true, overflowTool: true},
                       { label: '所属路段编码',name: 'sectioncode',show: true, overflowTool: true},
                       { label: '所属路段名称',name: 'sectionname',show: true, overflowTool: true},
                       { label: '所属收费站编码',name: 'tollcode',show: true, overflowTool: true},
                       { label: '所属收费站名称',name: 'tollname',show: true, overflowTool: true},
                       { label: '所属管理中心机构编码',name: 'orgcode',show: true, overflowTool: true},
                       { label: '所属管理中心机构名称',name: 'orgname',show: true, overflowTool: true},
                       { label: '方向（0: 上行，1: 下行）',name: 'direction',show: true, overflowTool: true},
                       { label: '门架二进制编号',name: 'hexcode',show: true, overflowTool: true},
                       { label: '桩号',name: 'pileno',show: true, overflowTool: true},
                       { label: '经度',name: 'lon',show: true, overflowTool: true},
                       { label: '纬度',name: 'lat',show: true, overflowTool: true},
                       { label: '设备IP',name: 'deviceip',show: true, overflowTool: true},
                       { label: '站点ID',name: 'siteid',show: true, overflowTool: true},
                       { label: '车道编号',name: 'laneid',show: true, overflowTool: true},
                       { label: '抓拍时间Unix格式',name: 'snapshottimeunix',show: true, overflowTool: true},
                       { label: '$column.columnComment',name: 'snapshottime',show: true, overflowTool: true},
                       { label: '接收时间Unix格式',name: 'receivedtimeunix',show: true, overflowTool: true},
                       { label: '接收时间',name: 'receivedtime',show: true, overflowTool: true},
                       { label: '车牌号',name: 'platenumber',show: true, overflowTool: true},
                       { label: '车牌颜色',name: 'platecolor',show: true, overflowTool: true},
                       { label: '车牌颜色编码',name: 'platecolorcode',show: true, overflowTool: true},
                       { label: '车牌类型',name: 'platetype',show: true, overflowTool: true},
                       { label: '车牌类型编码',name: 'platetypecode',show: true, overflowTool: true},
                       { label: '车牌置信度',name: 'plateconfidence',show: true, overflowTool: true},
                       { label: '车辆品牌',name: 'carbrand',show: true, overflowTool: true},
                       { label: '车辆颜色',name: 'carcolor',show: true, overflowTool: true},
                       { label: '车辆颜色编码',name: 'carcolorcode',show: true, overflowTool: true},
                       { label: '车辆类型',name: 'cartype',show: true, overflowTool: true},
                       { label: '车辆类型编码',name: 'cartypecode',show: true, overflowTool: true},
                       { label: '行驶方向',name: 'cardirection',show: true, overflowTool: true},
                       { label: '图片路径',name: 'snappicturepath',show: true, overflowTool: true},
                       { label: '加载时间',name: 'loadtime',show: true, overflowTool: true},
                       { label: '分类分级',name: 'gradelevel',show: true, overflowTool: true},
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
                                hasPermi: ['base:snapshotflow:query'],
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
                                hasPermi: ['base:snapshotflow:edit'],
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
                                hasPermi: ['base:snapshotflow:remove'],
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
                                hasPermi: ['base:snapshotflow:add'],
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
                            //     hasPermi: ['base:snapshotflow:export'],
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
                listSnapshotflow(query).then(response => {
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
                delSnapshotflow(id).then(() => {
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
                exportSnapshotflow(this.queryParams).then((response) => {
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
