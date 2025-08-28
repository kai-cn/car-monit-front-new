<template>
    <div>
        <el-form ref="form" :model="form" :rules="rules" label-width="auto" id="form" @submit.native.prevent >
          <template v-if="!datFromDisabled">
            <el-row :gutter="20">
                                <el-col :span="24">
                                    <el-form-item label="路线编码" prop="roadCode">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.roadCode" type="textarea" :autosize="{minRows:2}" placeholder="请输入路线编码" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="24">
                                    <el-form-item label="路线名称" prop="roadName">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.roadName" type="textarea" :autosize="{minRows:2}" placeholder="请输入路线名称" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="24">
                                    <el-form-item label="路段编码" prop="sectionCode">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.sectionCode" type="textarea" :autosize="{minRows:2}" placeholder="请输入路段编码" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="24">
                                    <el-form-item label="路段名称" prop="sectionName">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.sectionName" type="textarea" :autosize="{minRows:2}" placeholder="请输入路段名称" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="起点桩号" prop="startPileNo">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.startPileNo" placeholder="请输入起点桩号" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="终点桩号" prop="endPileNo">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.endPileNo" placeholder="请输入终点桩号" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="机构代码" prop="orgCode">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.orgCode" placeholder="请输入机构代码" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="24">
                                    <el-form-item label="机构名称" prop="orgName">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.orgName" type="textarea" :autosize="{minRows:2}" placeholder="请输入机构名称" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="层级代码" prop="orgLevelCode">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.orgLevelCode" placeholder="请输入层级代码" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="机构分类" prop="orgCategory">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.orgCategory" placeholder="请输入机构分类" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="里程" prop="mileage">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.mileage" placeholder="请输入里程" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="通车日期" prop="openDate">
                                            <el-date-picker  style="width:100%;"   :disabled="datFromDisabled" v-model="form.openDate" type="date" value-format="yyyy-MM-dd" placement="bottom-start" placeholder="通车日期">
                                            </el-date-picker>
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
                            路线编码
                        </template>
                        <span>{{ form.roadCode }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            路线名称
                        </template>
                        <span>{{ form.roadName }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            路段编码
                        </template>
                        <span>{{ form.sectionCode }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            路段名称
                        </template>
                        <span>{{ form.sectionName }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            起点桩号
                        </template>
                        <span>{{ form.startPileNo }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            终点桩号
                        </template>
                        <span>{{ form.endPileNo }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            机构代码
                        </template>
                        <span>{{ form.orgCode }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            机构名称
                        </template>
                        <span>{{ form.orgName }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            层级代码
                        </template>
                        <span>{{ form.orgLevelCode }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            机构分类
                        </template>
                        <span>{{ form.orgCategory }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            里程
                        </template>
                        <span>{{ form.mileage }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            通车日期
                        </template>
                        <span>{{ form.openDate }}</span>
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
    import { getSectioninfo, addSectioninfo, updateSectioninfo } from "@/api/base/sectioninfo";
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
                datFromDisabled: false,
                form: {
                                id: null,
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
                                backCol1: null,
                                backCol2: null,
                                remark: null,
                                status: null,
                },
                // 表单校验
                rules: {
                                roadCode: [
                                { required: true, message: '路线编码不能为空', trigger: "blur" }
                            ],
                                roadName: [
                                { required: true, message: '路线名称不能为空', trigger: "blur" }
                            ],
                                sectionCode: [
                                { required: true, message: '路段编码不能为空', trigger: "blur" }
                            ],
                                sectionName: [
                                { required: true, message: '路段名称不能为空', trigger: "blur" }
                            ],
                                startPileNo: [
                                { required: true, message: '起点桩号不能为空', trigger: "blur" }
                            ],
                                endPileNo: [
                                { required: true, message: '终点桩号不能为空', trigger: "blur" }
                            ],
                                orgCode: [
                                { required: true, message: '机构代码不能为空', trigger: "blur" }
                            ],
                                orgName: [
                                { required: true, message: '机构名称不能为空', trigger: "blur" }
                            ],
                                orgLevelCode: [
                                { required: true, message: '层级代码不能为空', trigger: "blur" }
                            ],
                                orgCategory: [
                                { required: true, message: '机构分类不能为空', trigger: "blur" }
                            ],
                                mileage: [
                                { required: true, message: '里程不能为空', trigger: "blur" }
                            ],
                                openDate: [
                                { required: true, message: '通车日期不能为空', trigger: "blur" }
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
                    updateSectioninfo(this.form).then(response => {
                        this.msgSuccess("修改成功");
                        this.$emit('resSuccess')
                    }).catch(err => {
                        this.closeDialogLoading()
                    });
                } else {
                    addSectioninfo(this.form).then(response => {
                        this.msgSuccess("新增成功");
                        this.$emit('resSuccess')
                    }).catch(err => {
                        this.closeDialogLoading()
                    });
                }
            },
            // 修改时回显数据
            getData(id) {
                getSectioninfo(id).then(response => {
                    this.form = response.data;
                })
            }
        },
    }
</script>

<style lang='scss'>
</style>
