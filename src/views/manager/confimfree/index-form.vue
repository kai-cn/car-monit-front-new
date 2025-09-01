<template>
    <div>
        <el-form ref="form" :model="form" :rules="rules" label-width="auto" id="form" @submit.native.prevent >
          <template v-if="!datFromDisabled">
            <el-row :gutter="20">
                                <!-- <el-col :span="12">
                                    <el-form-item label="车辆id" prop="carId">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.carId" placeholder="请输入车辆id" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="车牌号" prop="carNo">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.carNo" placeholder="请输入车牌号" />
                                    </el-form-item>
                                </el-col> -->
                                <el-col :span="12">
                                    <el-form-item label="车型" prop="carType">
                                            <el-select  style="width:100%;"   :disabled="datFromDisabled" v-model="form.carType" :clearable="true" filterable placeholder="请选择车型">
                                                <el-option v-for="(item, index) in $column.dictTypeCamelCaseDictList" :key="index" :label="item.dictLabel" :value="item.dictValue">
                                                </el-option>
                                            </el-select>
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="车种" prop="carVehicle">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.carVehicle" placeholder="请输入车种" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="司机名称" prop="linkName">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.linkName" placeholder="请输入司机名称" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="联系方式" prop="linkPhone">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.linkPhone" placeholder="请输入联系方式" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="录入单位id" prop="orgId">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.orgId" placeholder="请输入录入单位id" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="录入单位" prop="orgName">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.orgName" placeholder="请输入录入单位" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="24">
                                    <el-form-item label="录入人员ids" prop="userIds">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.userIds" type="textarea" :autosize="{minRows:2}" placeholder="请输入录入人员ids" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="24">
                                    <el-form-item label="录入人员" prop="userNames">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.userNames" type="textarea" :autosize="{minRows:2}" placeholder="请输入录入人员" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="拆分金额" prop="amount">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.amount" placeholder="请输入拆分金额" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="24">
                                    <el-form-item label="异常流水ids" prop="exceptIds">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.exceptIds" type="textarea" :autosize="{minRows:2}" placeholder="请输入异常流水ids" />
                                    </el-form-item>
                                </el-col>
                                <!-- <el-col :span="12">
                                    <el-form-item label="备用字段1" prop="backCol1">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.backCol1" placeholder="请输入备用字段1" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="备用字段2" prop="backCol2">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.backCol2" placeholder="请输入备用字段2" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="24">
                                    <el-form-item label="备注" prop="remark">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.remark" type="textarea" :autosize="{minRows:2}" placeholder="请输入备注" />
                                    </el-form-item>
                                </el-col> -->
            </el-row>
          </template>
            <template v-else>
                <el-descriptions :column="2" border :label-style="{width:'200px'}">
                    <el-descriptions-item >
                        <template slot="label">
                            车辆id
                        </template>
                        <span>{{ form.carId }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            车牌号
                        </template>
                        <span>{{ form.carNo }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            车型
                        </template>
                        <span>{{ form.carType }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            车种
                        </template>
                        <span>{{ form.carVehicle }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            司机名称
                        </template>
                        <span>{{ form.linkName }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            联系方式
                        </template>
                        <span>{{ form.linkPhone }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            录入单位id
                        </template>
                        <span>{{ form.orgId }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            录入单位
                        </template>
                        <span>{{ form.orgName }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            录入人员ids
                        </template>
                        <span>{{ form.userIds }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            录入人员
                        </template>
                        <span>{{ form.userNames }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            拆分金额
                        </template>
                        <span>{{ form.amount }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            异常流水ids
                        </template>
                        <span>{{ form.exceptIds }}</span>
                    </el-descriptions-item>
                    <!-- <el-descriptions-item >
                        <template slot="label">
                            备用字段1
                        </template>
                        <span>{{ form.backCol1 }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            备用字段2
                        </template>
                        <span>{{ form.backCol2 }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            备注
                        </template>
                        <span>{{ form.remark }}</span>
                    </el-descriptions-item> -->
                </el-descriptions>
            </template>
        </el-form>

    </div>
</template>

<script>
    import { getConfimfree, addConfimfree, updateConfimfree } from "@/api/manager/confimfree";
    import { dialogLoading } from '@/mixins/dialogLoading.js'

    export default {
        mixins: [dialogLoading],
        components: {
        },
        created() {
        },
        mounted() {
        },
        data() {
            return {
                flag: '',
                                carTypeList:[],
                datFromDisabled: false,
                form: {
                                id: null,
                                carId: null,
                                carNo: null,
                                carType: null,
                                carVehicle: null,
                                linkName: null,
                                linkPhone: null,
                                orgId: null,
                                orgName: null,
                                userIds: null,
                                userNames: null,
                                amount: null,
                                exceptIds: null,
                                backCol1: null,
                                backCol2: null,
                                remark: null,
                                status: null,
                },
                // 表单校验
                rules: {
                                carId: [
                                { required: true, message: '车辆id不能为空', trigger: "blur" }
                            ],
                                carNo: [
                                { required: true, message: '车牌号不能为空', trigger: "blur" }
                            ],
                                carType: [
                                { required: true, message: '车型不能为空', trigger: "change" }
                            ],
                                carVehicle: [
                                { required: true, message: '车种不能为空', trigger: "blur" }
                            ],
                                linkName: [
                                { required: true, message: '司机名称不能为空', trigger: "blur" }
                            ],
                                linkPhone: [
                                { required: true, message: '联系方式不能为空', trigger: "blur" }
                            ],
                                orgId: [
                                { required: true, message: '录入单位id不能为空', trigger: "blur" }
                            ],
                                orgName: [
                                { required: true, message: '录入单位不能为空', trigger: "blur" }
                            ],
                                userIds: [
                                { required: true, message: '录入人员ids不能为空', trigger: "blur" }
                            ],
                                userNames: [
                                { required: true, message: '录入人员不能为空', trigger: "blur" }
                            ],
                                amount: [
                                { required: true, message: '拆分金额不能为空', trigger: "blur" }
                            ],
                                exceptIds: [
                                { required: true, message: '异常流水ids不能为空', trigger: "blur" }
                            ],
                                backCol1: [
                                { required: true, message: '备用字段1不能为空', trigger: "blur" }
                            ],
                                backCol2: [
                                { required: true, message: '备用字段2不能为空', trigger: "blur" }
                            ],
                                remark: [
                                { required: true, message: '备注不能为空', trigger: "blur" }
                            ],
                                status: [
                                { required: true, message: '状态（0正常1停用）不能为空', trigger: "blur" }
                            ],
                                tenantId: [
                                { required: true, message: '租户单位ID不能为空', trigger: "blur" }
                            ],
                },
            }
        },
        methods: {
            init({flag, id}) {
                this.flag = flag
                let o = {
                    'add': () => {
                        this.datFromDisabled = false
                    },
                    'edit': () => {
                        this.datFromDisabled = false
                        this.getData(id)
                    },
                    'view': () => {
                        this.datFromDisabled = true
                        this.getData(id)
                    }
                }
                o[flag]()
            },
            /** 提交按钮 */
            submitFormValidate() {
                this['$refs'].form.validate((valid) => {
                    if (valid) {
                        if (!this.openDialogLoading('form')) {
                            return false
                        }
                        this.submitForm()
                    }
                });
            },
            // 提交方法 此时提交的参数应都处理完毕
            submitForm() {
                if (this.form.id) {
                    updateConfimfree(this.form).then(response => {
                        this.msgSuccess("修改成功");
                        this.$emit('resSuccess')
                    }).catch(err => {
                        this.closeDialogLoading()
                    });
                } else {
                    addConfimfree(this.form).then(response => {
                        this.msgSuccess("新增成功");
                        this.$emit('resSuccess')
                    }).catch(err => {
                        this.closeDialogLoading()
                    });
                }
            },
            // 修改时回显数据
            getData(id) {
                getConfimfree(id).then(response => {
                    this.form = response.data;
                })
            }
        },
    }
</script>

<style lang='scss'>
</style>
