<template>
    <div class="app-container">
        <el-form :model="queryParams" ref="queryForm" :inline="true" label-width="auto" class="app-form" @submit.native.prevent >
            <RowLayout>
             <ColLayout isDefaultSearchLayout>
              <el-form-item label="机构名称" prop="orgName">
                  <el-input  class="searchWidthFixed" v-model="queryParams.orgName" placeholder="请输入机构名称" clearable
                            size="small" @keyup.enter.native="getList"/>
              </el-form-item>
            </ColLayout>
            <ColLayout isDefaultSearchLayout>
                <el-form-item label="机构分类" prop="orgCategory">
                    <el-select class="searchWidthFixed" v-model="queryParams.orgCategory" placeholder="请选择机构分类" clearable size="small">
                      <el-option v-for="(item, key) in orgCategoryList" :key="key" :label="item.dictLabel" :value="item.dictValue" />
                    </el-select>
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

    import {listOrg, delOrg, exportOrg} from "@/api/base/org";
    import dialogForm from './index-form'
    import {resetForm} from "@/utils/srx.js";
    import xTable from "@/components/table/xTable";
    import RowLayout from "@/layout/components/Cell/Row.vue";
    import ColLayout from "@/layout/components/Cell/Col.vue";

    export default {
        name: "OrgIndex",
        components: {
            xTable, dialogForm, RowLayout, ColLayout
        },
        data() {
            return {
                orgIsVirtualList:[],
                orgMaintenanceList:[],
                orgIsManagerList:[],
                orgCategoryList:[],
                orgIsAuthorizedList:[],
                orgIsYhAutarkyList:[],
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
                },
                /** 表单参数 */
                fetchList: {
                    rightTool: false,
                    list: [],
                    isMultiple: true,
                    typeIndex: true,
                    tableHeader: [
                       { label: '机构名称',name: 'orgName',show: true, width: '150', overflowTool: true},
                       { label: '机构简称',name: 'orgShortName',show: true,width: '120', overflowTool: true},
                       { label: '虚机构',name: 'orgIsVirtual',show: true, overflowTool: true,
                         formatter: (row, col) => {
                           return this.getTableDic(this.orgIsVirtualList, row.orgIsVirtual);
                         }
                       },
                       { label: '养护类',name: 'orgMaintenance',show: true, overflowTool: true,
                         formatter: (row, col) => {
                           return this.getTableDic(this.orgMaintenanceList, row.orgMaintenance);
                         }
                       },
                       { label: '管理单位',name: 'orgIsManager',show: true, overflowTool: true,
                         formatter: (row, col) => {
                           return this.getTableDic(this.orgIsManagerList, row.orgIsManager);
                         }
                       },
                       { label: '机构分类',name: 'orgCategory',show: true, overflowTool: true,
                         formatter: (row, col) => {
                           return this.getTableDic(this.orgCategoryList, row.orgCategory);
                         }
                       },
                       { label: '授权机构',name: 'orgIsAuthorized',show: true, overflowTool: true,
                         formatter: (row, col) => {
                           return this.getTableDic(this.orgIsAuthorizedList, row.orgIsAuthorized);
                         }
                       },
                       { label: '机构地址',name: 'orgAddress',show: true, width: '200', overflowTool: true},
                       { label: '营养护单位',name: 'orgIsYhAutarky',show: true, width: '100',overflowTool: true,
                         formatter: (row, col) => {
                           return this.getTableDic(this.orgIsYhAutarkyList, row.orgIsYhAutarky);
                         }
                         },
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
                                hasPermi: ['base:org:query'],
                                method: (index, row) => {
                                    this.handleView(row)
                                }
                            }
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
                            //     hasPermi: ['base:org:add'],
                            //     method: () => {
                            //         this.handleAdd();
                            //     }
                            // }
                        ]
                    }
                },
            };
        },
        created() {
          this.getDictMore("org_is_virtual,org_maintenance,org_is_manager,org_category,org_is_authorized,org_is_yhAutarky").then((response) => {
            this.orgIsVirtualList = response.data.org_is_virtual
            this.orgMaintenanceList = response.data.org_maintenance
            this.orgIsManagerList = response.data.org_is_manager
            this.orgCategoryList = response.data.org_category
            this.orgIsAuthorizedList = response.data.org_is_authorized
            this.orgIsYhAutarkyList = response.data.org_is_yhAutarky
          });
            this.getList();
        },
        methods: {
            /** 查询机构信息列表 */
            getList() {
                this.loading = true;
                let query = {...this.queryParams}
                query.pageNum = this.fetchList.listQuery.page
                query.pageSize = this.fetchList.listQuery.pageSize
                listOrg(query).then(response => {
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
                const id = row.bigId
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
                delOrg(id).then(() => {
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
                exportOrg(this.queryParams).then((response) => {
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
