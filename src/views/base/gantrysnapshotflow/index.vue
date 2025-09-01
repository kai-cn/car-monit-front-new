<template>
    <div class="app-container">
        <el-form :model="queryParams" ref="queryForm" :inline="true" label-width="auto" class="app-form" @submit.native.prevent >
            <RowLayout>
              <ColLayout isDefaultSearchLayout>
                <el-form-item label="车牌颜色" prop="plateColor">
                  <el-input  class="searchWidthFixed" v-model="queryParams.plateColor" placeholder="请输入车牌颜色" clearable
                             size="small" @keyup.enter.native="getList"/>
                </el-form-item>
              </ColLayout>
              <ColLayout isDefaultSearchLayout>
                <el-form-item label="车牌号" prop="plateNumber">
                  <el-input  class="searchWidthFixed" v-model="queryParams.plateNumber" placeholder="请输入车牌号" clearable
                             size="small" @keyup.enter.native="getList"/>
                </el-form-item>
              </ColLayout>
              <ColLayout isDefaultSearchLayout>
              <el-form-item label="门架" prop="gantryCode">
                  <el-input  class="searchWidthFixed" v-model="queryParams.gantryName" placeholder="请输入门架" clearable
                            size="small" @keyup.enter.native="getList"/>
              </el-form-item>
              </ColLayout>
              <ColLayout isDefaultSearchLayout>
                  <el-form-item label="抓拍时间" prop="snapshotTime">
                      <el-date-picker  class="searchWidthFixed"  clearable size="small" v-model="queryParams.snapshotTime"
                                      type="date" value-format="yyyy-MM-dd" placeholder="选择抓拍时间" placement="bottom-start" >
                      </el-date-picker>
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
        <!-- 添加或修改门架抓拍流水对话框 -->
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

    import {listGantrysnapshotflow, delGantrysnapshotflow, exportGantrysnapshotflow} from "@/api/base/gantrysnapshotflow";
    import dialogForm from './index-form'
    import {resetForm} from "@/utils/srx.js";
    import xTable from "@/components/table/xTable";
    import RowLayout from "@/layout/components/Cell/Row.vue";
    import ColLayout from "@/layout/components/Cell/Col.vue";

    export default {
        name: "GantrysnapshotflowIndex",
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
                                dataSource: null,
                                cameraType: null,
                                deviceId: null,
                                gantryCode: null,
                                roadCode: null,
                                roadName: null,
                                sectionCode: null,
                                sectionName: null,
                                tollCode: null,
                                tollName: null,
                                orgCode: null,
                                orgName: null,
                                hexCode: null,
                                direction: null,
                                pileno: null,
                                lon: null,
                                lat: null,
                                deviceIp: null,
                                siteId: null,
                                laneId: null,
                                snapshotTimeUnix: null,
                                snapshotTime: null,
                                receivedTimeUnix: null,
                                receivedTime: null,
                                plateNumber: null,
                                plateColor: null,
                                plateColorCode: null,
                                plateType: null,
                                plateTypeCode: null,
                                plateConfidence: null,
                                carBrand: null,
                                carColor: null,
                                carColorCode: null,
                                carType: null,
                                carTypeCode: null,
                                carDirection: null,
                                snapPicturePath: null,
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
                        { label: '车辆品牌',name: 'carBrand',show: true, overflowTool: true},
                        { label: '车辆颜色',name: 'carColor',show: true, overflowTool: true},
                        { label: '车牌号',name: 'plateNumber',show: true, overflowTool: true},
                        { label: '车牌颜色',name: 'plateColor',show: true, overflowTool: true},
                        { label: '车辆类型',name: 'carType',show: true, overflowTool: true},
                       { label: '门架',name: 'gantryName',show: true, overflowTool: true},
                       { label: '方向（0: 上行，1: 下行）',name: 'direction',show: true, overflowTool: true},
                       { label: '桩号',name: 'pileno',show: true, overflowTool: true},
                       { label: '抓拍时间',name: 'snapshotTime',show: true, overflowTool: true},
                       { label: '图片路径',name: 'snapPicturePath',show: true, overflowTool: true,
                         formatter: (row, col) => {
                           if (row.snappicturepath) {
                             return `<a class="el-tag el-tag--success" style="cursor:pointer;margin:5px 2px;">查看附件</a>`;
                           } else {
                             return `<a class="el-tag" style="cursor:default;margin:5px 2px;">暂无附件</a>`;
                           }
                         },
                         method: (row, col) => {
                           if (row.snappicturepath) {
                             this.fileView(row, 'view')
                           }
                         },
                       },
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
                                hasPermi: ['base:gantrysnapshotflow:export'],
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
            /** 查询门架抓拍流水列表 */
            getList() {
                this.loading = true;
                let query = {...this.queryParams}
                query.pageNum = this.fetchList.listQuery.page
                query.pageSize = this.fetchList.listQuery.pageSize
                listGantrysnapshotflow(query).then(response => {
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
                this.title = "添加门架抓拍流水";
                this.$nextTick(() => {
                    this.$refs.dialogForm.init({"flag": 'add', "id": ''})
                })
            },
            /** 修改按钮操作 */
            handleUpdate(row) {
                this.open = true;
                this.datFromDisabled = false
                this.title = "修改门架抓拍流水"
                const id = row.id
                this.$nextTick(() => {
                    this.$refs.dialogForm.init({"flag": 'edit', "id": id})
                })
            },
            /** 查看按钮操作 */
            handleView(row) {
                this.open = true;
                this.datFromDisabled = true
                this.title = "查看门架抓拍流水"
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
                delGantrysnapshotflow(id).then(() => {
                    this.doQuery();
                    this.msgSuccess("删除成功");
                });
            },
            /** 导出按钮操作 */
            handleExport() {
                const queryParams = this.queryParams;
                this.$confirm('是否确认导出所有门架抓拍流水数据项?', "警告", {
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
                exportGantrysnapshotflow(this.queryParams).then((response) => {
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
          fileView(row, flag) {
            if (row.fileIds) {
              this.fileFormVisible = true
              this.fileFormTitle = '查看附件'
              this.$nextTick(() => {
                this.$refs.fileFormRef.init(flag, row.fileIds)
              })
            }
          },
        }
    };
</script>
