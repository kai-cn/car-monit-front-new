<template>
    <div class="app-container">
        <el-form :model="queryParams" ref="queryForm" :inline="true" label-width="auto" class="app-form" @submit.native.prevent >
            <RowLayout>
                        <!-- <ColLayout isDefaultSearchLayout>
                        <el-form-item label="车轴数" prop="axlecount">
                            <el-input  class="searchWidthFixed" v-model="queryParams.axlecount" placeholder="请输入车轴数" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="优惠金额" prop="discountfee">
                            <el-input  class="searchWidthFixed" v-model="queryParams.discountfee" placeholder="请输入优惠金额" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="单片式OBU/CPC卡电量百分比" prop="electricalpercentage">
                            <el-input  class="searchWidthFixed" v-model="queryParams.electricalpercentage" placeholder="请输入单片式OBU/CPC卡电量百分比" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="入站车轴数" prop="enaxlecount">
                            <el-input  class="searchWidthFixed" v-model="queryParams.enaxlecount" placeholder="请输入入站车轴数" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                    <ColLayout isDefaultSearchLayout>
                        <el-form-item label="进站时间" prop="entime">
                            <el-date-picker  class="searchWidthFixed"  clearable size="small" v-model="queryParams.entime"
                                            type="date" value-format="yyyy-MM-dd" placeholder="选择进站时间" placement="bottom-start" >
                            </el-date-picker>
                        </el-form-item>
                    </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="入口车种" prop="envehicleclass">
                            <el-input  class="searchWidthFixed" v-model="queryParams.envehicleclass" placeholder="请输入入口车种" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="入口称重" prop="enweight">
                            <el-input  class="searchWidthFixed" v-model="queryParams.enweight" placeholder="请输入入口称重" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                    <ColLayout isDefaultSearchLayout>
                        <el-form-item label="出站时间" prop="extime">
                            <el-date-picker  class="searchWidthFixed"  clearable size="small" v-model="queryParams.extime"
                                            type="date" value-format="yyyy-MM-dd" placeholder="选择出站时间" placement="bottom-start" >
                            </el-date-picker>
                        </el-form-item>
                    </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="出口车种" prop="exvehicleclass">
                            <el-input  class="searchWidthFixed" v-model="queryParams.exvehicleclass" placeholder="请输入出口车种" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="费用" prop="fee">
                            <el-input  class="searchWidthFixed" v-model="queryParams.fee" placeholder="请输入费用" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="出口称重" prop="exweight">
                            <el-input  class="searchWidthFixed" v-model="queryParams.exweight" placeholder="请输入出口称重" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="收费里程" prop="feemileage">
                            <el-input  class="searchWidthFixed" v-model="queryParams.feemileage" placeholder="请输入收费里程" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="交易金额占比" prop="feerate">
                            <el-input  class="searchWidthFixed" v-model="queryParams.feerate" placeholder="请输入交易金额占比" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="标签无卡累计次数" prop="nocardcount">
                            <el-input  class="searchWidthFixed" v-model="queryParams.nocardcount" placeholder="请输入标签无卡累计次数" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="0BU 总累计交易金额" prop="obutotalamount">
                            <el-input  class="searchWidthFixed" v-model="queryParams.obutotalamount" placeholder="请输入0BU 总累计交易金额" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="OBU累计优惠后通行费金额" prop="obutotaldiscountamount">
                            <el-input  class="searchWidthFixed" v-model="queryParams.obutotaldiscountamount" placeholder="请输入OBU累计优惠后通行费金额" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="应收金额" prop="payfee">
                            <el-input  class="searchWidthFixed" v-model="queryParams.payfee" placeholder="请输入应收金额" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="${comment}" prop="provfee">
                            <el-input  class="searchWidthFixed" v-model="queryParams.provfee" placeholder="请输入${comment}" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="本省交易成功次数" prop="provtranscount">
                            <el-input  class="searchWidthFixed" v-model="queryParams.provtranscount" placeholder="请输入本省交易成功次数" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="通行省份个数" prop="provincecount">
                            <el-input  class="searchWidthFixed" v-model="queryParams.provincecount" placeholder="请输入通行省份个数" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                    <ColLayout isDefaultSearchLayout>
                        <el-form-item label="接收时间" prop="receivetime">
                            <el-date-picker  class="searchWidthFixed"  clearable size="small" v-model="queryParams.receivetime"
                                            type="date" value-format="yyyy-MM-dd" placeholder="选择接收时间" placement="bottom-start" >
                            </el-date-picker>
                        </el-form-item>
                    </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="最短收费金额" prop="shortfee">
                            <el-input  class="searchWidthFixed" v-model="queryParams.shortfee" placeholder="请输入最短收费金额" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="最短路径里程数" prop="shortfeemileage">
                            <el-input  class="searchWidthFixed" v-model="queryParams.shortfeemileage" placeholder="请输入最短路径里程数" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="卡面扣费金额" prop="transfee">
                            <el-input  class="searchWidthFixed" v-model="queryParams.transfee" placeholder="请输入卡面扣费金额" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                    <ColLayout isDefaultSearchLayout>
                        <el-form-item label="加载时间" prop="loadTime">
                            <el-date-picker  class="searchWidthFixed"  clearable size="small" v-model="queryParams.loadTime"
                                            type="date" value-format="yyyy-MM-dd" placeholder="选择加载时间" placement="bottom-start" >
                            </el-date-picker>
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
        <!-- 添加或修改收费站出口流水对话框 -->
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

    import {listFeestationexit, delFeestationexit, exportFeestationexit} from "@/api/base/feestationexit";
    import dialogForm from './index-form'
    import {resetForm} from "@/utils/srx.js";
    import xTable from "@/components/table/xTable";
    import RowLayout from "@/layout/components/Cell/Row.vue";
    import ColLayout from "@/layout/components/Cell/Col.vue";

    export default {
        name: "FeestationexitIndex",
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
                                actualfeeclass: null,
                                axlecount: null,
                                discountfee: null,
                                electricalpercentage: null,
                                enaxlecount: null,
                                entime: null,
                                entolllanehex: null,
                                entolllaneid: null,
                                entollstationid: null,
                                entollstationname: null,
                                envehicleclass: null,
                                envehicleid: null,
                                envehicletype: null,
                                enweight: null,
                                entryoperatorid: null,
                                extime: null,
                                extolllaneid: null,
                                extollstationid: null,
                                extollstationname: null,
                                exvehicleclass: null,
                                exvehicleid: null,
                                exvehicletype: null,
                                fee: null,
                                exweight: null,
                                feeboardplay: null,
                                feemileage: null,
                                identification: null,
                                feerate: null,
                                identifyvehicleid: null,
                                lanetype: null,
                                mediano: null,
                                mediatype: null,
                                nocardcount: null,
                                obuid: null,
                                obusign: null,
                                obutotalamount: null,
                                obutotaldiscountamount: null,
                                params: null,
                                operid: null,
                                passid: null,
                                paycardid: null,
                                payfee: null,
                                paytype: null,
                                provfee: null,
                                provtranscount: null,
                                provincecount: null,
                                shift: null,
                                receivetime: null,
                                shortfee: null,
                                shortfeemileage: null,
                                signstatus: null,
                                spcrateversion: null,
                                tac: null,
                                specialtype: null,
                                splitprovince: null,
                                terminalno: null,
                                terminaltransno: null,
                                transfee: null,
                                transpaytype: null,
                                transtype: null,
                                loadTime: null,
                                vehiclesign: null,
                                gradeLevel: null,
                                vehiclesignid: null,
                },
                /** 表单参数 */
                fetchList: {
                    rightTool: false,
                    list: [],
                    isMultiple: true,
                    typeIndex: true,
                    tableHeader: [
                       { label: '主键',name: 'bigId',show: true, overflowTool: true},
                       { label: '实际计费方式',name: 'actualfeeclass',show: true, overflowTool: true},
                       { label: '车轴数',name: 'axlecount',show: true, overflowTool: true},
                       { label: '优惠金额',name: 'discountfee',show: true, overflowTool: true},
                       { label: '单片式OBU/CPC卡电量百分比',name: 'electricalpercentage',show: true, overflowTool: true},
                       { label: '入站车轴数',name: 'enaxlecount',show: true, overflowTool: true},
                       { label: '进站时间',name: 'entime',show: true, overflowTool: true},
                       { label: '入口车道hex',name: 'entolllanehex',show: true, overflowTool: true},
                       { label: '进站收费站车道号',name: 'entolllaneid',show: true, overflowTool: true},
                       { label: '入口收费站编码',name: 'entollstationid',show: true, overflowTool: true},
                       { label: '入口收费站名称',name: 'entollstationname',show: true, overflowTool: true},
                       { label: '入口车种',name: 'envehicleclass',show: true, overflowTool: true},
                       { label: '入口车牌号+车牌类型',name: 'envehicleid',show: true, overflowTool: true},
                       { label: '入口车型',name: 'envehicletype',show: true, overflowTool: true},
                       { label: '入口称重',name: 'enweight',show: true, overflowTool: true},
                       { label: '入口操作人员id',name: 'entryoperatorid',show: true, overflowTool: true},
                       { label: '出站时间',name: 'extime',show: true, overflowTool: true},
                       { label: '出口车道号编码',name: 'extolllaneid',show: true, overflowTool: true},
                       { label: '出口收费站编码',name: 'extollstationid',show: true, overflowTool: true},
                       { label: '出口收费站名称',name: 'extollstationname',show: true, overflowTool: true},
                       { label: '出口车种',name: 'exvehicleclass',show: true, overflowTool: true},
                       { label: '出口车牌号+车牌类型',name: 'exvehicleid',show: true, overflowTool: true},
                       { label: '出口车型',name: 'exvehicletype',show: true, overflowTool: true},
                       { label: '费用',name: 'fee',show: true, overflowTool: true},
                       { label: '出口称重',name: 'exweight',show: true, overflowTool: true},
                       { label: '费显显示信息',name: 'feeboardplay',show: true, overflowTool: true},
                       { label: '收费里程',name: 'feemileage',show: true, overflowTool: true},
                       { label: '开票标识',name: 'identification',show: true, overflowTool: true},
                       { label: '交易金额占比',name: 'feerate',show: true, overflowTool: true},
                       { label: '车牌号+车牌类型',name: 'identifyvehicleid',show: true, overflowTool: true},
                       { label: '车道类型',name: 'lanetype',show: true, overflowTool: true},
                       { label: '介质编码',name: 'mediano',show: true, overflowTool: true},
                       { label: '通行介质类型',name: 'mediatype',show: true, overflowTool: true},
                       { label: '标签无卡累计次数',name: 'nocardcount',show: true, overflowTool: true},
                       { label: 'OBU序号编码',name: 'obuid',show: true, overflowTool: true},
                       { label: 'OBU 单/双片标识',name: 'obusign',show: true, overflowTool: true},
                       { label: '0BU 总累计交易金额',name: 'obutotalamount',show: true, overflowTool: true},
                       { label: 'OBU累计优惠后通行费金额',name: 'obutotaldiscountamount',show: true, overflowTool: true},
                       { label: '参数',name: 'params',show: true, overflowTool: true},
                       { label: '操作id',name: 'operid',show: true, overflowTool: true},
                       { label: '通行id',name: 'passid',show: true, overflowTool: true},
                       { label: '支付id',name: 'paycardid',show: true, overflowTool: true},
                       { label: '应收金额',name: 'payfee',show: true, overflowTool: true},
                       { label: '支付类型',name: 'paytype',show: true, overflowTool: true},
                       { label: '$column.columnComment',name: 'provfee',show: true, overflowTool: true},
                       { label: '本省交易成功次数',name: 'provtranscount',show: true, overflowTool: true},
                       { label: '通行省份个数',name: 'provincecount',show: true, overflowTool: true},
                       { label: '工班号',name: 'shift',show: true, overflowTool: true},
                       { label: '接收时间',name: 'receivetime',show: true, overflowTool: true},
                       { label: '最短收费金额',name: 'shortfee',show: true, overflowTool: true},
                       { label: '最短路径里程数',name: 'shortfeemileage',show: true, overflowTool: true},
                       { label: '标记状态',name: 'signstatus',show: true, overflowTool: true},
                       { label: '全网最小费额费率版本号',name: 'spcrateversion',show: true, overflowTool: true},
                       { label: 'TAC码',name: 'tac',show: true, overflowTool: true},
                       { label: '特殊类型',name: 'specialtype',show: true, overflowTool: true},
                       { label: '多条省内交易信息',name: 'splitprovince',show: true, overflowTool: true},
                       { label: '终端机编号',name: 'terminalno',show: true, overflowTool: true},
                       { label: 'PSAM卡脱机交易序列号',name: 'terminaltransno',show: true, overflowTool: true},
                       { label: '卡面扣费金额',name: 'transfee',show: true, overflowTool: true},
                       { label: '交易支付类型',name: 'transpaytype',show: true, overflowTool: true},
                       { label: '交易类型标识',name: 'transtype',show: true, overflowTool: true},
                       { label: '加载时间',name: 'loadTime',show: true, overflowTool: true},
                       { label: '车辆状态标识',name: 'vehiclesign',show: true, overflowTool: true},
                       { label: '分类分级',name: 'gradeLevel',show: true, overflowTool: true},
                       { label: '车牌识别流水号',name: 'vehiclesignid',show: true, overflowTool: true},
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
                                hasPermi: ['base:feestationexit:query'],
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
                                hasPermi: ['base:feestationexit:edit'],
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
                                hasPermi: ['base:feestationexit:remove'],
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
                                hasPermi: ['base:feestationexit:add'],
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
                            //     hasPermi: ['base:feestationexit:export'],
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
            /** 查询收费站出口流水列表 */
            getList() {
                this.loading = true;
                let query = {...this.queryParams}
                query.pageNum = this.fetchList.listQuery.page
                query.pageSize = this.fetchList.listQuery.pageSize
                listFeestationexit(query).then(response => {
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
                this.title = "添加收费站出口流水";
                this.$nextTick(() => {
                    this.$refs.dialogForm.init({"flag": 'add', "id": ''})
                })
            },
            /** 修改按钮操作 */
            handleUpdate(row) {
                this.open = true;
                this.datFromDisabled = false
                this.title = "修改收费站出口流水"
                const id = row.id
                this.$nextTick(() => {
                    this.$refs.dialogForm.init({"flag": 'edit', "id": id})
                })
            },
            /** 查看按钮操作 */
            handleView(row) {
                this.open = true;
                this.datFromDisabled = true
                this.title = "查看收费站出口流水"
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
                delFeestationexit(id).then(() => {
                    this.doQuery();
                    this.msgSuccess("删除成功");
                });
            },
            /** 导出按钮操作 */
            handleExport() {
                const queryParams = this.queryParams;
                this.$confirm('是否确认导出所有收费站出口流水数据项?', "警告", {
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
                exportFeestationexit(this.queryParams).then((response) => {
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
