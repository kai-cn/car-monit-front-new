<template>
    <div class="app-container">
        <el-form :model="queryParams" ref="queryForm" :inline="true" label-width="auto" class="app-form" @submit.native.prevent >
            <RowLayout>
              <ColLayout isDefaultSearchLayout>
                <el-form-item label="门架名称" prop="gantryName">
                  <el-input  class="searchWidthFixed" v-model="queryParams.gantryName" placeholder="请输入门架名称" clearable
                             size="small" @keyup.enter.native="getList"/>
                </el-form-item>
              </ColLayout>
            <ColLayout isDefaultSearchLayout>
            <el-form-item label="所属路线编码" prop="roadCode">
                <el-input  class="searchWidthFixed" v-model="queryParams.roadCode" placeholder="请输入所属路线编码" clearable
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
            </RowLayout>
        </el-form>


        <xTable v-bind="fetchList" v-loading="loading" @handleCurrentChange="handleCurrentChange"
                @handleSizeChange="handleSizeChange" @handleSelectionChange="handleSelectionChange"/>
        <!-- 添加或修改门架信息对话框 -->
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

    import {listGantry, delGantry, exportGantry} from "@/api/base/gantry";
    import dialogForm from './index-form'
    import {resetForm} from "@/utils/srx.js";
    import xTable from "@/components/table/xTable";
    import RowLayout from "@/layout/components/Cell/Row.vue";
    import ColLayout from "@/layout/components/Cell/Col.vue";

    export default {
        name: "GantryIndex",
        components: {
            xTable, dialogForm, RowLayout, ColLayout
        },
        data() {
            return {
              gantryDirectionList:[],
              isVirtualList:[],
              boundaryGantryTypeList:[],
              gantryTypeList:[],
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
                    gantryCode: null,
                    gantryName: null,
                    roadCode: null,
                    sectionCode: null,
                    tollCode: null,
                    orgCode: null,
                    hexCode: null,
                    direction: null,
                    pileNo: null,
                    lon: null,
                    lat: null,
                    isVirtual: null,
                    mileage: null,
                    boundaryGantryType: null,
                    gantryType: null,
                    cityCode: null,
                    districtName: null,
                    belongGroup: null,
                    gantryCodeMerge: null,
                    gantryNameAlias: null,
                },
                /** 表单参数 */
                fetchList: {
                    rightTool: false,
                    list: [],
                    isMultiple: true,
                    typeIndex: true,
                    tableHeader: [
                       { label: '门架编号（分离）',name: 'gantryCode',show: true,  width: 180,overflowTool: true},
                       { label: '门架名称',name: 'gantryName',show: true,  width: 200, overflowTool: true},
                        { label: '城市编码',name: 'cityCode',show: true, overflowTool: true},
                        { label: '行政区名称',name: 'districtName',show: true, width:150, overflowTool: true},
                       { label: '路线编码',name: 'roadCode',show: true, width: 120, overflowTool: true},
                       { label: '方向',name: 'direction',show: true, overflowTool: true,
                         formatter: (row, col) => {
                           return this.getTableDic(this.gantryDirectionList, row.direction);
                         }
                       },
                       { label: '桩号',name: 'pileNo',show: true, width: 120, overflowTool: true},
                       { label: '经度',name: 'lon',show: true, width: 120,overflowTool: true},
                       { label: '纬度',name: 'lat',show: true, width: 120,overflowTool: true},
                       { label: '是否虚门架',name: 'isVirtual',show: true, width: 120, overflowTool: true,
                         formatter: (row, col) => {
                           return this.getTableDic(this.isVirtualList, row.isVirtual);
                         }},
                       { label: '里程',name: 'mileage',show: true, overflowTool: true},
                       { label: '边界门架类型',name: 'boundaryGantryType',show: true,  width: 120, overflowTool: true,
                         formatter: (row, col) => {
                           return this.getTableDic(this.boundaryGantryTypeList, row.boundaryGantryType);
                         }},
                       { label: '门架类型',name: 'gantryType',show: true, overflowTool: true,
                         formatter: (row, col) => {
                           return this.getTableDic(this.gantryTypeList, row.gantryType);
                         }},
                       { label: '备注',name: 'remark',show: true, overflowTool: true},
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
                                hasPermi: ['base:gantry:query'],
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
                            //     hasPermi: ['base:gantry:add'],
                            //     method: () => {
                            //         this.handleAdd();
                            //     }
                            // },
                        ]
                    }
                },
            };
        },
        created() {
          this.getDictMore("gantry_direction,is_virtual,boundary_gantry_type,gantry_type").then((response) => {
            this.gantryDirectionList = response.data.gantry_direction
            this.isVirtualList = response.data.is_virtual
            this.boundaryGantryTypeList = response.data.boundary_gantry_type
            this.gantryTypeList = response.data.gantry_type
          });
            this.getList();
        },
        methods: {
            /** 查询门架信息列表 */
            getList() {
                this.loading = true;
                let query = {...this.queryParams}
                query.pageNum = this.fetchList.listQuery.page
                query.pageSize = this.fetchList.listQuery.pageSize
                listGantry(query).then(response => {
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
                this.title = "添加门架信息";
                this.$nextTick(() => {
                    this.$refs.dialogForm.init({"flag": 'add', "id": ''})
                })
            },
            /** 修改按钮操作 */
            handleUpdate(row) {
                this.open = true;
                this.datFromDisabled = false
                this.title = "修改门架信息"
                const id = row.id
                this.$nextTick(() => {
                    this.$refs.dialogForm.init({"flag": 'edit', "id": id})
                })
            },
            /** 查看按钮操作 */
            handleView(row) {
                this.open = true;
                this.datFromDisabled = true
                this.title = "查看门架信息"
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
                delGantry(id).then(() => {
                    this.doQuery();
                    this.msgSuccess("删除成功");
                });
            },
            /** 导出按钮操作 */
            handleExport() {
                const queryParams = this.queryParams;
                this.$confirm('是否确认导出所有门架信息数据项?', "警告", {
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
                exportGantry(this.queryParams).then((response) => {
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
