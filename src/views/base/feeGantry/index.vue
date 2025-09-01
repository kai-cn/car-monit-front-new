<template>
    <div class="app-container">
        <el-form :model="queryParams" ref="queryForm" :inline="true" label-width="auto" class="app-form" @submit.native.prevent >
            <RowLayout>
                <ColLayout isDefaultSearchLayout>
                    <el-form-item label="入站时间" prop="entime">
                        <el-date-picker  class="searchWidthFixed"  clearable size="small" v-model="queryParams.entime"
                                        type="date" value-format="yyyy-MM-dd" placeholder="选择入站时间" placement="bottom-start" >
                        </el-date-picker>
                    </el-form-item>
                </ColLayout>
                    <ColLayout isDefaultSearchLayout>
                    <el-form-item label="入口收费站名称" prop="entollstationname">
                        <el-input  class="searchWidthFixed" v-model="queryParams.entollstationname" placeholder="请输入入口收费站名称" clearable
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
                    <el-form-item label="出口收费站名称" prop="extollstationname">
                        <el-input  class="searchWidthFixed" v-model="queryParams.extollstationname" placeholder="请输入出口收费站名称" clearable
                                  size="small" @keyup.enter.native="getList"/>
                    </el-form-item>
                  </ColLayout>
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
        <!-- 添加或修改交易流水对话框 -->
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

    import {listFeeGantry, delFeeGantry, exportFeeGantry} from "@/api/base/feeGantry";
    import dialogForm from './index-form'
    import {resetForm} from "@/utils/srx.js";
    import xTable from "@/components/table/xTable";
    import RowLayout from "@/layout/components/Cell/Row.vue";
    import ColLayout from "@/layout/components/Cell/Col.vue";

    export default {
        name: "FeeGantryIndex",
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
                                createtime: null,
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
                                envehicleidcolor: null,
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
                                exweight: null,
                                exitid: null,
                                fee: null,
                                feeboardplay: null,
                                feemileage: null,
                                feerate: null,
                                fusiondesc: null,
                                fusionflag: null,
                                identification: null,
                                identifyvehicleid: null,
                                identifyvehicleidcolor: null,
                                lanetype: null,
                                mediano: null,
                                mediatype: null,
                                nocardcount: null,
                                obuid: null,
                                obusign: null,
                                obutotalamount: null,
                                obutotaldiscountamount: null,
                                operid: null,
                                params: null,
                                passid: null,
                                paycardid: null,
                                payfee: null,
                                paytype: null,
                                provfee: null,
                                provtranscount: null,
                                provincecount: null,
                                receivetime: null,
                                shift: null,
                                shortfee: null,
                                shortfeemileage: null,
                                signstatus: null,
                                spcrateversion: null,
                                specialtype: null,
                                splitprovince: null,
                                tac: null,
                                terminalno: null,
                                terminaltransno: null,
                                transfee: null,
                                transpaytype: null,
                                transtype: null,
                                vehiclesign: null,
                                vehiclesignid: null,
                                vid: null,
                                loadTime: null,
                                gradeLevel: null,
                },
                /** 表单参数 */
                fetchList: {
                    rightTool: false,
                    list: [],
                    isMultiple: true,
                    typeIndex: true,
                    tableHeader: [
                       { label: '车轴数',name: 'axlecount',show: true, overflowTool: true},
                       { label: '创建时间',name: 'createtime',show: true, overflowTool: true},
                       { label: '优惠金额',name: 'discountfee',show: true, overflowTool: true},
                       { label: '入口车轴数',name: 'enaxlecount',show: true, overflowTool: true},
                       { label: '入站时间',name: 'entime',show: true, overflowTool: true},
                       { label: '入口收费站名称',name: 'entollstationname',show: true, overflowTool: true},
                       { label: '入口车种',name: 'envehicleclass',show: true, overflowTool: true},
                       { label: '入口车牌号+车牌类型',name: 'envehicleid',show: true, overflowTool: true},
                       { label: '入口车牌号+颜色',name: 'envehicleidcolor',show: true, overflowTool: true},
                       { label: '入口车型',name: 'envehicletype',show: true, overflowTool: true},
                       { label: '入口称重',name: 'enweight',show: true, overflowTool: true},
                       { label: '出站时间',name: 'extime',show: true, overflowTool: true},
                       { label: '出口收费站名称',name: 'extollstationname',show: true, overflowTool: true},
                       { label: '出口车种',name: 'exvehicleclass',show: true, overflowTool: true},
                       { label: '出口车牌号+车牌类型',name: 'exvehicleid',show: true, overflowTool: true},
                       { label: '出口车型',name: 'exvehicletype',show: true, overflowTool: true},
                       { label: '出口称重',name: 'exweight',show: true, overflowTool: true},
                       { label: '费用',name: 'fee',show: true, overflowTool: true},
                       { label: '收费里程',name: 'feemileage',show: true, overflowTool: true},
                       { label: '交易金额占比',name: 'feerate',show: true, overflowTool: true},
                       { label: '融合描述',name: 'fusiondesc',show: true, overflowTool: true},
                       { label: '出口识别车牌号+车牌类型',name: 'identifyvehicleid',show: true, overflowTool: true},
                       { label: '出口识别车牌号+颜色',name: 'identifyvehicleidcolor',show: true, overflowTool: true},
                       { label: '出口车道类型',name: 'lanetype',show: true, overflowTool: true},
                       { label: '应收总额',name: 'payfee',show: true, overflowTool: true},
                       { label: '支付类型',name: 'paytype',show: true, overflowTool: true},
                    ],
                    listQuery: {
                        page: 1,
                        pageSize: 10
                    },
                    total: 0,
                    title: {
                        show: true,
                        list: [
                            {
                                show: true,
                                label: "导出",
                                type: "warning",
                                icon: "el-icon-download",
                                size: "mini",
                                hasPermi: ['base:feeGantry:export'],
                                method: () => {
                                    this.handleExport();
                                }
                            },
                        ]
                    }
                },
            };
        },
        created() {
            this.getList();
        },
        methods: {
            /** 查询交易流水列表 */
            getList() {
                this.loading = true;
                let query = {...this.queryParams}
                query.pageNum = this.fetchList.listQuery.page
                query.pageSize = this.fetchList.listQuery.pageSize
                listFeeGantry(query).then(response => {
                  console.log(response.rows);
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
                this.title = "添加交易流水";
                this.$nextTick(() => {
                    this.$refs.dialogForm.init({"flag": 'add', "id": ''})
                })
            },
            /** 修改按钮操作 */
            handleUpdate(row) {
                this.open = true;
                this.datFromDisabled = false
                this.title = "修改交易流水"
                const id = row.id
                this.$nextTick(() => {
                    this.$refs.dialogForm.init({"flag": 'edit', "id": id})
                })
            },
            /** 查看按钮操作 */
            handleView(row) {
                this.open = true;
                this.datFromDisabled = true
                this.title = "查看交易流水"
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
                delFeeGantry(id).then(() => {
                    this.doQuery();
                    this.msgSuccess("删除成功");
                });
            },
            /** 导出按钮操作 */
            handleExport() {
                const queryParams = this.queryParams;
                this.$confirm('是否确认导出所有交易流水数据项?', "警告", {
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
                exportFeeGantry(this.queryParams).then((response) => {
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
