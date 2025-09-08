<template>
    <div class="app-container">
        <el-form :model="queryParams" ref="queryForm" :inline="true" label-width="auto" class="app-form" @submit.native.prevent >
            <RowLayout>
                 <ColLayout isDefaultSearchLayout>
                <el-form-item label="路线编码" prop="roadCode">
                    <el-input  class="searchWidthFixed" v-model="queryParams.roadCode" placeholder="请输入路线编码" clearable
                              size="small" @keyup.enter.native="getList"/>
                </el-form-item>
                </ColLayout>
                <ColLayout isDefaultSearchLayout>
                <el-form-item label="路线名称" prop="roadName">
                    <el-input  class="searchWidthFixed" v-model="queryParams.roadName" placeholder="请输入路线名称" clearable
                              size="small" @keyup.enter.native="getList"/>
                </el-form-item>
                </ColLayout>
                <ColLayout isDefaultSearchLayout>
                <el-form-item label="路段名称" prop="sectionName">
                    <el-input  class="searchWidthFixed" v-model="queryParams.sectionName" placeholder="请输入路段名称" clearable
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
        <!-- 添加或修改路段信息对话框 -->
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

    import {listSection, delSection, exportSection} from "@/api/base/section";
    import dialogForm from './index-form'
    import {resetForm} from "@/utils/srx.js";
    import xTable from "@/components/table/xTable";
    import RowLayout from "@/layout/components/Cell/Row.vue";
    import ColLayout from "@/layout/components/Cell/Col.vue";

    export default {
        name: "SectionIndex",
        components: {
            xTable, dialogForm, RowLayout, ColLayout
        },
        data() {
            return {
                orgCategoryList:[],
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
                    roadName: null,
                    sectionCode: null,
                    sectionName: null,
                    startPileNo: null,
                    endPileNo: null,
                    orgCode: null,
                    orgName: null,
                    orgLevelCode: null,
                    orgCategory: null,
                    mileage: null,
                    openDate: null,
                },
                /** 表单参数 */
                fetchList: {
                    rightTool: false,
                    list: [],
                    isMultiple: true,
                    typeIndex: true,
                    tableHeader: [
                       { label: '路线编码',name: 'roadCode',show: true, overflowTool: true},
                       { label: '路线名称',name: 'roadName',show: true, overflowTool: true},
                       { label: '路段名称',name: 'sectionName',show: true, overflowTool: true},
                       { label: '起点桩号',name: 'startPileNo',show: true, overflowTool: true},
                       { label: '终点桩号',name: 'endPileNo',show: true, overflowTool: true},
                       { label: '机构名称',name: 'orgName',show: true, overflowTool: true},
                       { label: '机构分类',name: 'orgCategory',show: true, overflowTool: true,
                         formatter: (row, col) => {
                           return this.getTableDic(this.orgCategoryList, row.orgCategory);
                         }},
                       { label: '里程',name: 'mileage',show: true, overflowTool: true},
                       { label: '通车日期',name: 'openDate',show: true, overflowTool: true},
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
                                hasPermi: ['base:section:query'],
                                method: (index, row) => {
                                    this.handleView(row)
                                }
                            },
                        ]
                    },
                    title: {
                        show: true,
                        list: [
                            // {
                            //     show: true,
                            //     label: "新增",
                            //     type: "primary",
                            //     icon: "el-icon-plus",
                            //     size: "mini",
                            //     hasPermi: ['base:section:add'],
                            //     method: () => {
                            //         this.handleAdd();
                            //     }
                            // },
                            // {
                            //     show: true,
                            //     label: "导出",
                            //     type: "warning",
                            //     icon: "el-icon-download",
                            //     size: "mini",
                            //     hasPermi: ['base:section:export'],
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
            this.getDictMore("org_category").then((response) => {
              this.orgCategoryList = response.data.org_category
            });
            this.getList();
        },
        methods: {
            /** 查询路段信息列表 */
            getList() {
                this.loading = true;
                let query = {...this.queryParams}
                query.pageNum = this.fetchList.listQuery.page
                query.pageSize = this.fetchList.listQuery.pageSize
                listSection(query).then(response => {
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
                this.title = "添加路段信息";
                this.$nextTick(() => {
                    this.$refs.dialogForm.init({"flag": 'add', "id": ''})
                })
            },
            /** 修改按钮操作 */
            handleUpdate(row) {
                this.open = true;
                this.datFromDisabled = false
                this.title = "修改路段信息"
                const id = row.id
                this.$nextTick(() => {
                    this.$refs.dialogForm.init({"flag": 'edit', "id": id})
                })
            },
            /** 查看按钮操作 */
            handleView(row) {
                this.open = true;
                this.datFromDisabled = true
                this.title = "查看路段信息"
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
                delSection(id).then(() => {
                    this.doQuery();
                    this.msgSuccess("删除成功");
                });
            },
            /** 导出按钮操作 */
            handleExport() {
                const queryParams = this.queryParams;
                this.$confirm('是否确认导出所有路段信息数据项?', "警告", {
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
                exportSection(this.queryParams).then((response) => {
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
