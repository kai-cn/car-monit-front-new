<template>
    <div class="app-container">
        <el-form :model="queryParams" ref="queryForm" :inline="true" label-width="auto" class="app-form" @submit.native.prevent >
            <RowLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="用户ID" prop="userId">
                            <el-input  class="searchWidthFixed" v-model="queryParams.userId" placeholder="请输入用户ID" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="用户名称" prop="userName">
                            <el-input  class="searchWidthFixed" v-model="queryParams.userName" placeholder="请输入用户名称" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="用户IP" prop="userIp">
                            <el-input  class="searchWidthFixed" v-model="queryParams.userIp" placeholder="请输入用户IP" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                    <ColLayout isDefaultSearchLayout>
                        <el-form-item label="模块菜单" prop="modelType">
                            <el-select  class="searchWidthFixed" v-model="queryParams.modelType" placeholder="请选择模块菜单" clearable
                                       size="small">
                                <el-option v-for="(item, key) in modelTypeDictList" :key="key"
                                           :label="item.dictLabel" :value="item.dictValue"/>
                            </el-select>
                        </el-form-item>
                    </ColLayout>
                    <ColLayout isDefaultSearchLayout>
                        <el-form-item label="模块功能" prop="menuPoint">
                            <el-select  class="searchWidthFixed" v-model="queryParams.menuPoint" placeholder="请选择模块功能" clearable
                                       size="small">
                                <el-option v-for="(item, key) in menuPointDictList" :key="key"
                                           :label="item.dictLabel" :value="item.dictValue"/>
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

    <xTable v-bind="fetchList" v-loading="loading" @handleCurrentChange="handleCurrentChange" @handleSizeChange="handleSizeChange" @handleSelectionChange="handleSelectionChange">
      <template #rightTool>
        <el-button type="warning" icon="el-icon-download" size="mini" v-hasPermi="['manager:querylog:export']" @click="handleExport()">导出</el-button>
      </template>
    </xTable>

        <!-- 添加或修改查询日志对话框 -->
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

import {listQuerylog, delQuerylog, exportQuerylog} from "@/api/manager/querylog";
import dialogForm from './index-form'
import {resetForm} from "@/utils/srx.js";
import xTable from "@/components/table/xTable";
import RowLayout from "@/layout/components/Cell/Row.vue";
import ColLayout from "@/layout/components/Cell/Col.vue";
import { doExport } from '@/utils/ruoyi.js'

    export default {
        name: "QuerylogIndex",
        components: {
            xTable, dialogForm, RowLayout, ColLayout
        },
        data() {
            return {
     modelTypeDictList: [],     menuPointDictList: [],                /** 表单是否编辑 */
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
                                userId: null,
                                userName: null,
                                userIp: null,
                                modelType: null,
                                menuPoint: null,
                },
                /** 表单参数 */
                fetchList: {
                    rightTool: true,
                    list: [],
                    isMultiple: true,
                    typeIndex: true,
                    tableHeader: [
                       { label: '用户名称',name: 'userName',show: true, overflowTool: true},
                       { label: '用户IP',name: 'userIp',show: true, overflowTool: true},
                       {
                           label: '模块菜单',name: 'modelType',show: true,formatter: (row, col) => {
                               return this.getTableDic(this.modelTypeDictList, row.modelType);
                           }
                       },
                       {
                           label: '模块功能',name: 'menuPoint',show: true,formatter: (row, col) => {
                               return this.getTableDic(this.menuPointDictList, row.menuPoint);
                           }
                       },
                       { label: '查询条件',name: 'queryCondition',show: true, overflowTool: true},
                        { label: '创建时间',name: 'createTime',show: true, overflowTool: true},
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
                                hasPermi: ['manager:querylog:query'],
                                method: (index, row) => {
                                    this.handleView(row)
                                }
                            },
                            // {
                            //     label: '修改',
                            //     type: 'text',
                            //     icon: 'el-icon-edit',
                            //     size: 'mini',
                            //     filter: (row) => {
                            //         return true
                            //     },
                            //     hasPermi: ['manager:querylog:edit'],
                            //     method: (index, row) => {
                            //         this.handleUpdate(row)
                            //     }
                            // },
                            // {
                            //     label: '删除',
                            //     type: 'text',
                            //     icon: 'el-icon-delete',
                            //     size: 'mini',
                            //     filter: (row) => {
                            //         return true
                            //     },
                            //     hasPermi: ['manager:querylog:remove'],
                            //     method: (index, row) => {
                            //         this.handleDelete(row)
                            //     }
                            // }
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
                            //     hasPermi: ['query:querylog:add'],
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
                            //     hasPermi: ['query:querylog:export'],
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
                this.getDictMore("model_type,menu_point").then((response) => {
                        this.modelTypeDictList = response.data.model_type
                        this.menuPointDictList = response.data.menu_point
                });
            this.getList();
        },
        activated() {
            // 页面被激活（如切换标签页重新点击）时刷新列表
            this.getList();
        },
        methods: {
            /** 查询查询日志列表 */
            getList() {
                this.loading = true;
                let query = {...this.queryParams}
                query.pageNum = this.fetchList.listQuery.page
                query.pageSize = this.fetchList.listQuery.pageSize
                listQuerylog(query).then(response => {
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
                this.title = "添加查询日志";
                this.$nextTick(() => {
                    this.$refs.dialogForm.init({"flag": 'add', "id": ''})
                })
            },
            /** 修改按钮操作 */
            handleUpdate(row) {
                this.open = true;
                this.datFromDisabled = false
                this.title = "修改查询日志"
                const id = row.id
                this.$nextTick(() => {
                    this.$refs.dialogForm.init({"flag": 'edit', "id": id})
                })
            },
            /** 查看按钮操作 */
            handleView(row) {
                this.open = true;
                this.datFromDisabled = true
                this.title = "查看查询日志"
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
                delQuerylog(id).then(() => {
                    this.doQuery();
                    this.msgSuccess("删除成功");
                });
            },
    /** 导出按钮操作 */
    handleExport() {
      const queryParams = this.queryParams;
      this.$confirm('确认要导出吗?', "警告", {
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
      const queryParams = this.queryParams;
      let surl = "/manager/querylog/export";
      let fileName = "查询日志.xlsx";
      doExport(surl, queryParams, fileName)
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
