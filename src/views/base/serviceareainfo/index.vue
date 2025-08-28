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
                        <el-form-item label="服务区编码" prop="fwqbm">
                            <el-input  class="searchWidthFixed" v-model="queryParams.fwqbm" placeholder="请输入服务区编码" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="服务区名称" prop="fwqmc">
                            <el-input  class="searchWidthFixed" v-model="queryParams.fwqmc" placeholder="请输入服务区名称" clearable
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
                        <el-form-item label="方向名称" prop="fxmc">
                            <el-input  class="searchWidthFixed" v-model="queryParams.fxmc" placeholder="请输入方向名称" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="方向代码" prop="fxdm">
                            <el-input  class="searchWidthFixed" v-model="queryParams.fxdm" placeholder="请输入方向代码" clearable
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
                        <el-form-item label="所处桩号(K格式)" prop="sczhkgs">
                            <el-input  class="searchWidthFixed" v-model="queryParams.sczhkgs" placeholder="请输入所处桩号(K格式)" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="所处桩号(数值格式)" prop="sczhszgs">
                            <el-input  class="searchWidthFixed" v-model="queryParams.sczhszgs" placeholder="请输入所处桩号(数值格式)" clearable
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
                        <el-form-item label="行政区划名称" prop="xzqhmc">
                            <el-input  class="searchWidthFixed" v-model="queryParams.xzqhmc" placeholder="请输入行政区划名称" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="营业日期" prop="yyrq">
                            <el-input  class="searchWidthFixed" v-model="queryParams.yyrq" placeholder="请输入营业日期" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="车位数" prop="cws">
                            <el-input  class="searchWidthFixed" v-model="queryParams.cws" placeholder="请输入车位数" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="是否设置了卡口" prop="sfszlkk">
                            <el-input  class="searchWidthFixed" v-model="queryParams.sfszlkk" placeholder="请输入是否设置了卡口" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="充电桩数" prop="cdzs">
                            <el-input  class="searchWidthFixed" v-model="queryParams.cdzs" placeholder="请输入充电桩数" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="是否餐饮服务" prop="sfcyfw">
                            <el-input  class="searchWidthFixed" v-model="queryParams.sfcyfw" placeholder="请输入是否餐饮服务" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="是否提供住宿服务" prop="sftgzsfw">
                            <el-input  class="searchWidthFixed" v-model="queryParams.sftgzsfw" placeholder="请输入是否提供住宿服务" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="是否提供汽修服务" prop="sftgqxfw">
                            <el-input  class="searchWidthFixed" v-model="queryParams.sftgqxfw" placeholder="请输入是否提供汽修服务" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="是否提供超市服务" prop="sftgcsfw">
                            <el-input  class="searchWidthFixed" v-model="queryParams.sftgcsfw" placeholder="请输入是否提供超市服务" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="是否提供加油服务" prop="sftgjyfw">
                            <el-input  class="searchWidthFixed" v-model="queryParams.sftgjyfw" placeholder="请输入是否提供加油服务" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="面积(平方米)" prop="mj">
                            <el-input  class="searchWidthFixed" v-model="queryParams.mj" placeholder="请输入面积(平方米)" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="是否提供厕所服务" prop="sftgcshfw">
                            <el-input  class="searchWidthFixed" v-model="queryParams.sftgcshfw" placeholder="请输入是否提供厕所服务" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="行政区划代码" prop="xzqhdm">
                            <el-input  class="searchWidthFixed" v-model="queryParams.xzqhdm" placeholder="请输入行政区划代码" clearable
                                      size="small" @keyup.enter.native="getList"/>
                        </el-form-item>
                        </ColLayout>
                        <ColLayout isDefaultSearchLayout>
                        <el-form-item label="使用年限" prop="synx">
                            <el-input  class="searchWidthFixed" v-model="queryParams.synx" placeholder="请输入使用年限" clearable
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
        <!-- 添加或修改服务区基础信息对话框 -->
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

    import {listServiceareainfo, delServiceareainfo, exportServiceareainfo} from "@/api/base/serviceareainfo";
    import dialogForm from './index-form'
    import {resetForm} from "@/utils/srx.js";
    import xTable from "@/components/table/xTable";
    import RowLayout from "@/layout/components/Cell/Row.vue";
    import ColLayout from "@/layout/components/Cell/Col.vue";

    export default {
        name: "ServiceareainfoIndex",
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
                                fwqbm: null,
                                fwqmc: null,
                                wd: null,
                                fxmc: null,
                                fxdm: null,
                                jd: null,
                                sslxbh: null,
                                sslxmc: null,
                                ssldbh: null,
                                ssldmc: null,
                                sczhkgs: null,
                                sczhszgs: null,
                                ssglzxbm: null,
                                ssglzxmc: null,
                                xzqhmc: null,
                                yyrq: null,
                                cws: null,
                                sfszlkk: null,
                                cdzs: null,
                                sfcyfw: null,
                                sftgzsfw: null,
                                sftgqxfw: null,
                                sftgcsfw: null,
                                sftgjyfw: null,
                                mj: null,
                                sftgcshfw: null,
                                xzqhdm: null,
                                synx: null,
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
                       { label: '服务区编码',name: 'fwqbm',show: true, overflowTool: true},
                       { label: '服务区名称',name: 'fwqmc',show: true, overflowTool: true},
                       { label: '纬度',name: 'wd',show: true, overflowTool: true},
                       { label: '方向名称',name: 'fxmc',show: true, overflowTool: true},
                       { label: '方向代码',name: 'fxdm',show: true, overflowTool: true},
                       { label: '经度',name: 'jd',show: true, overflowTool: true},
                       { label: '所属路线编号',name: 'sslxbh',show: true, overflowTool: true},
                       { label: '所属路线名称',name: 'sslxmc',show: true, overflowTool: true},
                       { label: '所属路段编号',name: 'ssldbh',show: true, overflowTool: true},
                       { label: '所属路段名称',name: 'ssldmc',show: true, overflowTool: true},
                       { label: '所处桩号(K格式)',name: 'sczhkgs',show: true, overflowTool: true},
                       { label: '所处桩号(数值格式)',name: 'sczhszgs',show: true, overflowTool: true},
                       { label: '所属管理中心编码',name: 'ssglzxbm',show: true, overflowTool: true},
                       { label: '所属管理中心名称',name: 'ssglzxmc',show: true, overflowTool: true},
                       { label: '行政区划名称',name: 'xzqhmc',show: true, overflowTool: true},
                       { label: '营业日期',name: 'yyrq',show: true, overflowTool: true},
                       { label: '车位数',name: 'cws',show: true, overflowTool: true},
                       { label: '是否设置了卡口',name: 'sfszlkk',show: true, overflowTool: true},
                       { label: '充电桩数',name: 'cdzs',show: true, overflowTool: true},
                       { label: '是否餐饮服务',name: 'sfcyfw',show: true, overflowTool: true},
                       { label: '是否提供住宿服务',name: 'sftgzsfw',show: true, overflowTool: true},
                       { label: '是否提供汽修服务',name: 'sftgqxfw',show: true, overflowTool: true},
                       { label: '是否提供超市服务',name: 'sftgcsfw',show: true, overflowTool: true},
                       { label: '是否提供加油服务',name: 'sftgjyfw',show: true, overflowTool: true},
                       { label: '面积(平方米)',name: 'mj',show: true, overflowTool: true},
                       { label: '是否提供厕所服务',name: 'sftgcshfw',show: true, overflowTool: true},
                       { label: '行政区划代码',name: 'xzqhdm',show: true, overflowTool: true},
                       { label: '使用年限',name: 'synx',show: true, overflowTool: true},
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
                                hasPermi: ['base:serviceareainfo:query'],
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
                                hasPermi: ['base:serviceareainfo:edit'],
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
                                hasPermi: ['base:serviceareainfo:remove'],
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
                                hasPermi: ['base:serviceareainfo:add'],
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
                            //     hasPermi: ['base:serviceareainfo:export'],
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
            /** 查询服务区基础信息列表 */
            getList() {
                this.loading = true;
                let query = {...this.queryParams}
                query.pageNum = this.fetchList.listQuery.page
                query.pageSize = this.fetchList.listQuery.pageSize
                listServiceareainfo(query).then(response => {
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
                this.title = "添加服务区基础信息";
                this.$nextTick(() => {
                    this.$refs.dialogForm.init({"flag": 'add', "id": ''})
                })
            },
            /** 修改按钮操作 */
            handleUpdate(row) {
                this.open = true;
                this.datFromDisabled = false
                this.title = "修改服务区基础信息"
                const id = row.id
                this.$nextTick(() => {
                    this.$refs.dialogForm.init({"flag": 'edit', "id": id})
                })
            },
            /** 查看按钮操作 */
            handleView(row) {
                this.open = true;
                this.datFromDisabled = true
                this.title = "查看服务区基础信息"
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
                delServiceareainfo(id).then(() => {
                    this.doQuery();
                    this.msgSuccess("删除成功");
                });
            },
            /** 导出按钮操作 */
            handleExport() {
                const queryParams = this.queryParams;
                this.$confirm('是否确认导出所有服务区基础信息数据项?', "警告", {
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
                exportServiceareainfo(this.queryParams).then((response) => {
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
