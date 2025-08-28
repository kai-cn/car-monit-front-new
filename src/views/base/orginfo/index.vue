<template>
    <div class="app-container">
        <el-form :model="queryParams" ref="queryForm" :inline="true" label-width="auto" class="app-form" @submit.native.prevent >
            <RowLayout>
                        <!-- <ColLayout isDefaultSearchLayout>
                        <el-form-item label="机构代码" prop="orgCode">
                            <el-input  class="searchWidthFixed" v-model="queryParams.orgCode" placeholder="请输入机构代码" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="上级机构ID" prop="orgParentId">
                            <el-input  class="searchWidthFixed" v-model="queryParams.orgParentId" placeholder="请输入上级机构ID" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="层级代码" prop="orgLevelCode">
                            <el-input  class="searchWidthFixed" v-model="queryParams.orgLevelCode" placeholder="请输入层级代码" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="是否虚机构 1：虚机构，0：非需机构" prop="orgIsVirtual">
                            <el-input  class="searchWidthFixed" v-model="queryParams.orgIsVirtual" placeholder="请输入是否虚机构 1：虚机构，0：非需机构" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="是否是养护类" prop="orgMaintenance">
                            <el-input  class="searchWidthFixed" v-model="queryParams.orgMaintenance" placeholder="请输入是否是养护类" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="机构顺序" prop="orgSequence">
                            <el-input  class="searchWidthFixed" v-model="queryParams.orgSequence" placeholder="请输入机构顺序" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="是否管理单位，主要指是否是路段管理单位(1：是,0：否)" prop="orgIsManager">
                            <el-input  class="searchWidthFixed" v-model="queryParams.orgIsManager" placeholder="请输入是否管理单位，主要指是否是路段管理单位(1：是,0：否)" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="是否删除 1：是 0：否" prop="orgIsDeleted">
                            <el-input  class="searchWidthFixed" v-model="queryParams.orgIsDeleted" placeholder="请输入是否删除 1：是 0：否" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                    <ColLayout isDefaultSearchLayout>
                        <el-form-item label="机构分类： 01集团 02公司 03管理中心 10部门 11所 12服务区 13养护区 14站 15项目办 16信息中心 17项目部  99其它" prop="orgCategory">
                            <el-date-picker  class="searchWidthFixed"  clearable size="small" v-model="queryParams.orgCategory"
                                            type="date" value-format="yyyy-MM-dd" placeholder="选择机构分类： 01集团 02公司 03管理中心 10部门 11所 12服务区 13养护区 14站 15项目办 16信息中心 17项目部  99其它" placement="bottom-start" >
                            </el-date-picker>
                        </el-form-item>
                    </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="是否授权机构 1：是 0：否" prop="orgIsAuthorized">
                            <el-input  class="searchWidthFixed" v-model="queryParams.orgIsAuthorized" placeholder="请输入是否授权机构 1：是 0：否" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="是自营养护单位" prop="orgIsYhAutarky">
                            <el-input  class="searchWidthFixed" v-model="queryParams.orgIsYhAutarky" placeholder="请输入是自营养护单位" clearable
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
        <!-- 添加或修改机构信息对话框 -->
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

    import {listOrginfo, delOrginfo, exportOrginfo} from "@/api/base/orginfo";
    import dialogForm from './index-form'
    import {resetForm} from "@/utils/srx.js";
    import xTable from "@/components/table/xTable";
    import RowLayout from "@/layout/components/Cell/Row.vue";
    import ColLayout from "@/layout/components/Cell/Col.vue";

    export default {
        name: "OrginfoIndex",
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
                                orgCode: null,
                                orgName: null,
                                orgShortName: null,
                                orgParentId: null,
                                orgLevelCode: null,
                                orgIsVirtual: null,
                                orgMaintenance: null,
                                orgSequence: null,
                                orgIsManager: null,
                                orgIsDeleted: null,
                                orgCategory: null,
                                orgIsAuthorized: null,
                                orgAddress: null,
                                orgIsYhAutarky: null,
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
                       { label: '机构代码',name: 'orgCode',show: true, overflowTool: true},
                       { label: '机构名称',name: 'orgName',show: true, overflowTool: true},
                       { label: '机构简称',name: 'orgShortName',show: true, overflowTool: true},
                       { label: '上级机构ID',name: 'orgParentId',show: true, overflowTool: true},
                       { label: '层级代码',name: 'orgLevelCode',show: true, overflowTool: true},
                       { label: '是否虚机构 1：虚机构，0：非需机构',name: 'orgIsVirtual',show: true, overflowTool: true},
                       { label: '是否是养护类（1：是，0否）',name: 'orgMaintenance',show: true, overflowTool: true},
                       { label: '机构顺序',name: 'orgSequence',show: true, overflowTool: true},
                       { label: '是否管理单位，主要指是否是路段管理单位(1：是,0：否)',name: 'orgIsManager',show: true, overflowTool: true},
                       { label: '是否删除 1：是 0：否',name: 'orgIsDeleted',show: true, overflowTool: true},
                       { label: '机构分类： 01集团 02公司 03管理中心 10部门 11所 12服务区 13养护区 14站 15项目办 16信息中心 17项目部  99其它',name: 'orgCategory',show: true, overflowTool: true},
                       { label: '是否授权机构 1：是 0：否',name: 'orgIsAuthorized',show: true, overflowTool: true},
                       { label: '机构地址',name: 'orgAddress',show: true, overflowTool: true},
                       { label: '是自营养护单位',name: 'orgIsYhAutarky',show: true, overflowTool: true},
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
                                hasPermi: ['base:orginfo:query'],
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
                                hasPermi: ['base:orginfo:edit'],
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
                                hasPermi: ['base:orginfo:remove'],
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
                                hasPermi: ['base:orginfo:add'],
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
                            //     hasPermi: ['base:orginfo:export'],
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
            /** 查询机构信息列表 */
            getList() {
                this.loading = true;
                let query = {...this.queryParams}
                query.pageNum = this.fetchList.listQuery.page
                query.pageSize = this.fetchList.listQuery.pageSize
                listOrginfo(query).then(response => {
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
                this.title = "添加机构信息";
                this.$nextTick(() => {
                    this.$refs.dialogForm.init({"flag": 'add', "id": ''})
                })
            },
            /** 修改按钮操作 */
            handleUpdate(row) {
                this.open = true;
                this.datFromDisabled = false
                this.title = "修改机构信息"
                const id = row.id
                this.$nextTick(() => {
                    this.$refs.dialogForm.init({"flag": 'edit', "id": id})
                })
            },
            /** 查看按钮操作 */
            handleView(row) {
                this.open = true;
                this.datFromDisabled = true
                this.title = "查看机构信息"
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
                delOrginfo(id).then(() => {
                    this.doQuery();
                    this.msgSuccess("删除成功");
                });
            },
            /** 导出按钮操作 */
            handleExport() {
                const queryParams = this.queryParams;
                this.$confirm('是否确认导出所有机构信息数据项?', "警告", {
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
                exportOrginfo(this.queryParams).then((response) => {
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
