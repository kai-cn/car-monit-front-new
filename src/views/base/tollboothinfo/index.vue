<template>
    <div class="app-container">
        <el-form :model="queryParams" ref="queryForm" :inline="true" label-width="auto" class="app-form" @submit.native.prevent >
            <RowLayout>
                        <!-- <ColLayout isDefaultSearchLayout>
                        <el-form-item label="源系统主键" prop="yxtzj">
                            <el-input  class="searchWidthFixed" v-model="queryParams.yxtzj" placeholder="请输入源系统主键" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="收费所编码" prop="sfsbm">
                            <el-input  class="searchWidthFixed" v-model="queryParams.sfsbm" placeholder="请输入收费所编码" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="收费所名称" prop="sfsmc">
                            <el-input  class="searchWidthFixed" v-model="queryParams.sfsmc" placeholder="请输入收费所名称" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="经度" prop="jd">
                            <el-input  class="searchWidthFixed" v-model="queryParams.jd" placeholder="请输入经度" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="纬度" prop="wd">
                            <el-input  class="searchWidthFixed" v-model="queryParams.wd" placeholder="请输入纬度" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="所属路线编号" prop="sslxbh">
                            <el-input  class="searchWidthFixed" v-model="queryParams.sslxbh" placeholder="请输入所属路线编号" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="所属路线名称" prop="sslxmc">
                            <el-input  class="searchWidthFixed" v-model="queryParams.sslxmc" placeholder="请输入所属路线名称" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="所属路段编号" prop="ssldbh">
                            <el-input  class="searchWidthFixed" v-model="queryParams.ssldbh" placeholder="请输入所属路段编号" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="所属路段名称" prop="ssldmc">
                            <el-input  class="searchWidthFixed" v-model="queryParams.ssldmc" placeholder="请输入所属路段名称" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="所处桩号(K格式)" prop="sczhK">
                            <el-input  class="searchWidthFixed" v-model="queryParams.sczhK" placeholder="请输入所处桩号(K格式)" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="所处桩号(数值格式)" prop="sczhN">
                            <el-input  class="searchWidthFixed" v-model="queryParams.sczhN" placeholder="请输入所处桩号(数值格式)" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="所属管理中心编码" prop="ssglzxbm">
                            <el-input  class="searchWidthFixed" v-model="queryParams.ssglzxbm" placeholder="请输入所属管理中心编码" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="所属管理中心名称" prop="ssglzxmc">
                            <el-input  class="searchWidthFixed" v-model="queryParams.ssglzxmc" placeholder="请输入所属管理中心名称" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="来源系统" prop="lyxt">
                            <el-input  class="searchWidthFixed" v-model="queryParams.lyxt" placeholder="请输入来源系统" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="加载日期" prop="loadTime">
                            <el-input  class="searchWidthFixed" v-model="queryParams.loadTime" placeholder="请输入加载日期" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="全字段MD5" prop="allColPk">
                            <el-input  class="searchWidthFixed" v-model="queryParams.allColPk" placeholder="请输入全字段MD5" clearable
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
        <!-- 添加或修改收费所基础信息对话框 -->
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

    import {listTollboothinfo, delTollboothinfo, exportTollboothinfo} from "@/api/base/tollboothinfo";
    import dialogForm from './index-form'
    import {resetForm} from "@/utils/srx.js";
    import xTable from "@/components/table/xTable";
    import RowLayout from "@/layout/components/Cell/Row.vue";
    import ColLayout from "@/layout/components/Cell/Col.vue";

    export default {
        name: "TollboothinfoIndex",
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
                                yxtzj: null,
                                sfsbm: null,
                                sfsmc: null,
                                jd: null,
                                wd: null,
                                sslxbh: null,
                                sslxmc: null,
                                ssldbh: null,
                                ssldmc: null,
                                sczhK: null,
                                sczhN: null,
                                ssglzxbm: null,
                                ssglzxmc: null,
                                lyxt: null,
                                loadTime: null,
                                allColPk: null,
                                backCol1: null,
                                backCol2: null,
                                remark2: null,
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
                       { label: '代理主键',name: 'agentPk',show: true, overflowTool: true},
                       { label: '源系统主键',name: 'yxtzj',show: true, overflowTool: true},
                       { label: '收费所编码',name: 'sfsbm',show: true, overflowTool: true},
                       { label: '收费所名称',name: 'sfsmc',show: true, overflowTool: true},
                       { label: '经度',name: 'jd',show: true, overflowTool: true},
                       { label: '纬度',name: 'wd',show: true, overflowTool: true},
                       { label: '所属路线编号',name: 'sslxbh',show: true, overflowTool: true},
                       { label: '所属路线名称',name: 'sslxmc',show: true, overflowTool: true},
                       { label: '所属路段编号',name: 'ssldbh',show: true, overflowTool: true},
                       { label: '所属路段名称',name: 'ssldmc',show: true, overflowTool: true},
                       { label: '所处桩号(K格式)',name: 'sczhK',show: true, overflowTool: true},
                       { label: '所处桩号(数值格式)',name: 'sczhN',show: true, overflowTool: true},
                       { label: '所属管理中心编码',name: 'ssglzxbm',show: true, overflowTool: true},
                       { label: '所属管理中心名称',name: 'ssglzxmc',show: true, overflowTool: true},
                       { label: '来源系统',name: 'lyxt',show: true, overflowTool: true},
                       { label: '加载日期',name: 'loadTime',show: true, overflowTool: true},
                       { label: '全字段MD5',name: 'allColPk',show: true, overflowTool: true},
                    //    { label: '备用字段1',name: 'backCol1',show: true, overflowTool: true},
                    //    { label: '备用字段2',name: 'backCol2',show: true, overflowTool: true},
                    //    { label: '备注',name: 'remark2',show: true, overflowTool: true},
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
                                hasPermi: ['base:tollboothinfo:query'],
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
                                hasPermi: ['base:tollboothinfo:edit'],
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
                                hasPermi: ['base:tollboothinfo:remove'],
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
                                hasPermi: ['base:tollboothinfo:add'],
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
                            //     hasPermi: ['base:tollboothinfo:export'],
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
            /** 查询收费所基础信息列表 */
            getList() {
                this.loading = true;
                let query = {...this.queryParams}
                query.pageNum = this.fetchList.listQuery.page
                query.pageSize = this.fetchList.listQuery.pageSize
                listTollboothinfo(query).then(response => {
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
                this.title = "添加收费所基础信息";
                this.$nextTick(() => {
                    this.$refs.dialogForm.init({"flag": 'add', "id": ''})
                })
            },
            /** 修改按钮操作 */
            handleUpdate(row) {
                this.open = true;
                this.datFromDisabled = false
                this.title = "修改收费所基础信息"
                const id = row.id
                this.$nextTick(() => {
                    this.$refs.dialogForm.init({"flag": 'edit', "id": id})
                })
            },
            /** 查看按钮操作 */
            handleView(row) {
                this.open = true;
                this.datFromDisabled = true
                this.title = "查看收费所基础信息"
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
                delTollboothinfo(id).then(() => {
                    this.doQuery();
                    this.msgSuccess("删除成功");
                });
            },
            /** 导出按钮操作 */
            handleExport() {
                const queryParams = this.queryParams;
                this.$confirm('是否确认导出所有收费所基础信息数据项?', "警告", {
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
                exportTollboothinfo(this.queryParams).then((response) => {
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
