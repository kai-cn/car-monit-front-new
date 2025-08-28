<template>
    <div class="app-container">
        <el-form :model="queryParams" ref="queryForm" :inline="true" label-width="auto" class="app-form" @submit.native.prevent >
            <RowLayout>
                        <!-- <ColLayout isDefaultSearchLayout>
                        <el-form-item label="路线编号" prop="roadCode">
                            <el-input  class="searchWidthFixed" v-model="queryParams.roadCode" placeholder="请输入路线编号" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="收费站业务唯一编码" prop="idCard">
                            <el-input  class="searchWidthFixed" v-model="queryParams.idCard" placeholder="请输入收费站业务唯一编码" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="收费站编号" prop="tollCode">
                            <el-input  class="searchWidthFixed" v-model="queryParams.tollCode" placeholder="请输入收费站编号" clearable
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
                        <el-form-item label="收费站HEX编码" prop="hexCode">
                            <el-input  class="searchWidthFixed" v-model="queryParams.hexCode" placeholder="请输入收费站HEX编码" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="国网编号" prop="stateCode">
                            <el-input  class="searchWidthFixed" v-model="queryParams.stateCode" placeholder="请输入国网编号" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="机构编码" prop="orgCode">
                            <el-input  class="searchWidthFixed" v-model="queryParams.orgCode" placeholder="请输入机构编码" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="经度" prop="longitude">
                            <el-input  class="searchWidthFixed" v-model="queryParams.longitude" placeholder="请输入经度" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="纬度" prop="latitude">
                            <el-input  class="searchWidthFixed" v-model="queryParams.latitude" placeholder="请输入纬度" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                    <ColLayout isDefaultSearchLayout>
                        <el-form-item label="开通日期" prop="openDate">
                            <el-date-picker  class="searchWidthFixed"  clearable size="small" v-model="queryParams.openDate"
                                            type="date" value-format="yyyy-MM-dd" placeholder="选择开通日期" placement="bottom-start" >
                            </el-date-picker>
                        </el-form-item>
                    </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="收费站编号" prop="tollCodeMerge">
                            <el-input  class="searchWidthFixed" v-model="queryParams.tollCodeMerge" placeholder="请输入收费站编号" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="国网编号" prop="stateCodeMerge">
                            <el-input  class="searchWidthFixed" v-model="queryParams.stateCodeMerge" placeholder="请输入国网编号" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="收费站对应机构编码" prop="tollOrgCode">
                            <el-input  class="searchWidthFixed" v-model="queryParams.tollOrgCode" placeholder="请输入收费站对应机构编码" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="流水是否接入" prop="isAccess">
                            <el-input  class="searchWidthFixed" v-model="queryParams.isAccess" placeholder="请输入流水是否接入" clearable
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
        <!-- 添加或修改收费站基础信息对话框 -->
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

    import {listTollstationinfo, delTollstationinfo, exportTollstationinfo} from "@/api/base/tollstationinfo";
    import dialogForm from './index-form'
    import {resetForm} from "@/utils/srx.js";
    import xTable from "@/components/table/xTable";
    import RowLayout from "@/layout/components/Cell/Row.vue";
    import ColLayout from "@/layout/components/Cell/Col.vue";

    export default {
        name: "TollstationinfoIndex",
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
                                roadCode: null,
                                idCard: null,
                                tollCode: null,
                                tollName: null,
                                pileNo: null,
                                orgName: null,
                                hexCode: null,
                                stateCode: null,
                                orgCode: null,
                                longitude: null,
                                latitude: null,
                                openDate: null,
                                tollAliasName: null,
                                inMonitorResource: null,
                                laneMonitorResource: null,
                                squareMonitorResource: null,
                                dynamicMonitorResource: null,
                                tollCodeMerge: null,
                                stateCodeMerge: null,
                                tollNameMerge: null,
                                sectionCode: null,
                                tollOrgCode: null,
                                isAccess: null,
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
                       { label: '路线编号',name: 'roadCode',show: true, overflowTool: true},
                       { label: '收费站业务唯一编码',name: 'idCard',show: true, overflowTool: true},
                       { label: '收费站编号（内部）',name: 'tollCode',show: true, overflowTool: true},
                       { label: '收费站名称（内部）',name: 'tollName',show: true, overflowTool: true},
                       { label: '桩号',name: 'pileNo',show: true, overflowTool: true},
                       { label: '所属机构名称',name: 'orgName',show: true, overflowTool: true},
                       { label: '收费站HEX编码',name: 'hexCode',show: true, overflowTool: true},
                       { label: '国网编号（内部）',name: 'stateCode',show: true, overflowTool: true},
                       { label: '机构编码',name: 'orgCode',show: true, overflowTool: true},
                       { label: '经度',name: 'longitude',show: true, overflowTool: true},
                       { label: '纬度',name: 'latitude',show: true, overflowTool: true},
                       { label: '开通日期',name: 'openDate',show: true, overflowTool: true},
                       { label: '收费站别名',name: 'tollAliasName',show: true, overflowTool: true},
                       { label: '入口治超监控资源，多个以英文逗号分割',name: 'inMonitorResource',show: true, overflowTool: true},
                       { label: '车道抓拍监控资源，多个以英文逗号分割',name: 'laneMonitorResource',show: true, overflowTool: true},
                       { label: '广场监控资源，多个以英文逗号分割',name: 'squareMonitorResource',show: true, overflowTool: true},
                       { label: '动环监控资源，多个以英文逗号分割',name: 'dynamicMonitorResource',show: true, overflowTool: true},
                       { label: '收费站编号',name: 'tollCodeMerge',show: true, overflowTool: true},
                       { label: '国网编号',name: 'stateCodeMerge',show: true, overflowTool: true},
                       { label: '收费站名称',name: 'tollNameMerge',show: true, overflowTool: true},
                       { label: '所属路段编码',name: 'sectionCode',show: true, overflowTool: true},
                       { label: '收费站对应机构编码',name: 'tollOrgCode',show: true, overflowTool: true},
                       { label: '流水是否接入',name: 'isAccess',show: true, overflowTool: true},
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
                                hasPermi: ['base:tollstationinfo:query'],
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
                                hasPermi: ['base:tollstationinfo:edit'],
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
                                hasPermi: ['base:tollstationinfo:remove'],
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
                                hasPermi: ['base:tollstationinfo:add'],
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
                            //     hasPermi: ['base:tollstationinfo:export'],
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
            /** 查询收费站基础信息列表 */
            getList() {
                this.loading = true;
                let query = {...this.queryParams}
                query.pageNum = this.fetchList.listQuery.page
                query.pageSize = this.fetchList.listQuery.pageSize
                listTollstationinfo(query).then(response => {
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
                this.title = "添加收费站基础信息";
                this.$nextTick(() => {
                    this.$refs.dialogForm.init({"flag": 'add', "id": ''})
                })
            },
            /** 修改按钮操作 */
            handleUpdate(row) {
                this.open = true;
                this.datFromDisabled = false
                this.title = "修改收费站基础信息"
                const id = row.id
                this.$nextTick(() => {
                    this.$refs.dialogForm.init({"flag": 'edit', "id": id})
                })
            },
            /** 查看按钮操作 */
            handleView(row) {
                this.open = true;
                this.datFromDisabled = true
                this.title = "查看收费站基础信息"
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
                delTollstationinfo(id).then(() => {
                    this.doQuery();
                    this.msgSuccess("删除成功");
                });
            },
            /** 导出按钮操作 */
            handleExport() {
                const queryParams = this.queryParams;
                this.$confirm('是否确认导出所有收费站基础信息数据项?', "警告", {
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
                exportTollstationinfo(this.queryParams).then((response) => {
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
