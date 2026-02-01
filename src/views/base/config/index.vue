<template>
    <div class="app-container">
        <el-form :model="queryParams" ref="queryForm" :inline="true" label-width="auto" class="app-form" @submit.native.prevent >
            <!-- <RowLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="进入门架编号" prop="gantryCodeIn">
                            <el-input  class="searchWidthFixed" v-model="queryParams.gantryCodeIn" placeholder="请输入进入门架编号" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="进入门架名称" prop="gantryNameIn">
                            <el-input  class="searchWidthFixed" v-model="queryParams.gantryNameIn" placeholder="请输入进入门架名称" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="出去门架编号" prop="gantryCodeOut">
                            <el-input  class="searchWidthFixed" v-model="queryParams.gantryCodeOut" placeholder="请输入出去门架编号" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="出去门架名称" prop="gantryNameOut">
                            <el-input  class="searchWidthFixed" v-model="queryParams.gantryNameOut" placeholder="请输入出去门架名称" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="判定时间间隔" prop="timeSpan">
                            <el-input  class="searchWidthFixed" v-model="queryParams.timeSpan" placeholder="请输入判定时间间隔" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="判定进入的服务区编码" prop="fwqbm">
                            <el-input  class="searchWidthFixed" v-model="queryParams.fwqbm" placeholder="请输入判定进入的服务区编码" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="判定进入的服务区名称" prop="fwqmc">
                            <el-input  class="searchWidthFixed" v-model="queryParams.fwqmc" placeholder="请输入判定进入的服务区名称" clearable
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
                        <el-form-item label="维度" prop="lat">
                            <el-input  class="searchWidthFixed" v-model="queryParams.lat" placeholder="请输入维度" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="路线编码" prop="roadCode">
                            <el-input  class="searchWidthFixed" v-model="queryParams.roadCode" placeholder="请输入路线编码" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="路段编码" prop="sectionCode">
                            <el-input  class="searchWidthFixed" v-model="queryParams.sectionCode" placeholder="请输入路段编码" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="桩号" prop="pileNo">
                            <el-input  class="searchWidthFixed" v-model="queryParams.pileNo" placeholder="请输入桩号" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
            <ColLayout isDefaultSearchLayout>
            <el-form-item>
                <el-button type="primary" icon="el-icon-search" size="mini" @click="doQuery">搜索</el-button>
                <el-button icon="el-icon-refresh" size="mini" @click="resetQuery">重置</el-button>
            </el-form-item>
            </ColLayout>
            </RowLayout> -->
        </el-form>


        <xTable v-bind="fetchList" v-loading="loading" @handleCurrentChange="handleCurrentChange"
                @handleSizeChange="handleSizeChange" @handleSelectionChange="handleSelectionChange"/>
        <!-- 添加或修改服务区判定规则对话框 -->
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

    import {listConfig, delConfig, exportConfig} from "@/api/base/config";
    import dialogForm from './index-form'
    import {resetForm} from "@/utils/srx.js";
    import xTable from "@/components/table/xTable";
    import RowLayout from "@/layout/components/Cell/Row.vue";
    import ColLayout from "@/layout/components/Cell/Col.vue";

    export default {
        name: "ConfigIndex",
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
                                gantryCodeIn: null,
                                gantryNameIn: null,
                                gantryCodeOut: null,
                                gantryNameOut: null,
                                timeSpan: null,
                                fwqbm: null,
                                fwqmc: null,
                                lon: null,
                                lat: null,
                                roadCode: null,
                                sectionCode: null,
                                pileNo: null,
                },
                /** 表单参数 */
                fetchList: {
                    rightTool: false,
                    list: [],
                    isMultiple: true,
                    typeIndex: true,
                    tableHeader: [
                       { label: '进入门架编号',name: 'gantryCodeIn',show: true, overflowTool: true},
                       { label: '进入门架名称',name: 'gantryNameIn',show: true, overflowTool: true},
                       { label: '出去门架编号',name: 'gantryCodeOut',show: true, overflowTool: true},
                       { label: '出去门架名称',name: 'gantryNameOut',show: true, overflowTool: true},
                       { label: '判定时间间隔（分钟）',name: 'timeSpan',show: true, overflowTool: true},
                       { label: '判定进入的服务区编码',name: 'fwqbm',show: true, overflowTool: true},
                       { label: '判定进入的服务区名称',name: 'fwqmc',show: true, overflowTool: true},
                       { label: '经度',name: 'lon',show: true, overflowTool: true},
                       { label: '维度',name: 'lat',show: true, overflowTool: true},
                       { label: '路线编码',name: 'roadCode',show: true, overflowTool: true},
                       { label: '路段编码',name: 'sectionCode',show: true, overflowTool: true},
                       { label: '桩号',name: 'pileNo',show: true, overflowTool: true},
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
                                hasPermi: ['base:config:query'],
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
                                hasPermi: ['base:config:edit'],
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
                                hasPermi: ['base:config:remove'],
                                method: (index, row) => {
                                    this.handleDelete(row)
                                }
                            }
                        ]
                    },
                    title: {
                        show: false,
                        list: [
                            {
                                show: true,
                                label: "新增",
                                type: "primary",
                                icon: "el-icon-plus",
                                size: "mini",
                                hasPermi: ['base:config:add'],
                                method: () => {
                                    this.handleAdd();
                                }
                            },
                            {
                                show: true,
                                label: "导出",
                                type: "warning",
                                icon: "el-icon-download",
                                size: "mini",
                                hasPermi: ['base:config:export'],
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
            /** 查询服务区判定规则列表 */
            getList() {
                this.loading = true;
                let query = {...this.queryParams}
                query.pageNum = this.fetchList.listQuery.page
                query.pageSize = this.fetchList.listQuery.pageSize
                listConfig(query).then(response => {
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
                this.title = "添加服务区判定规则";
                this.$nextTick(() => {
                    this.$refs.dialogForm.init({"flag": 'add', "id": ''})
                })
            },
            /** 修改按钮操作 */
            handleUpdate(row) {
                this.open = true;
                this.datFromDisabled = false
                this.title = "修改服务区判定规则"
                const id = row.id
                this.$nextTick(() => {
                    this.$refs.dialogForm.init({"flag": 'edit', "id": id})
                })
            },
            /** 查看按钮操作 */
            handleView(row) {
                this.open = true;
                this.datFromDisabled = true
                this.title = "查看服务区判定规则"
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
                delConfig(id).then(() => {
                    this.doQuery();
                    this.msgSuccess("删除成功");
                });
            },
            /** 导出按钮操作 */
            handleExport() {
                const queryParams = this.queryParams;
                this.$confirm('是否确认导出所有服务区判定规则数据项?', "警告", {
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
                exportConfig(this.queryParams).then((response) => {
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
