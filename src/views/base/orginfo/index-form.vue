<template>
    <div>
        <el-form ref="form" :model="form" :rules="rules" label-width="auto" id="form" @submit.native.prevent >
          <template v-if="!datFromDisabled">
            <el-row :gutter="20">
                                <el-col :span="12">
                                    <el-form-item label="主键" prop="bigId">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.bigId" placeholder="请输入主键" />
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
                                <el-col :span="24">
                                    <el-form-item label="机构简称" prop="orgShortName">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.orgShortName" type="textarea" :autosize="{minRows:2}" placeholder="请输入机构简称" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="上级机构ID" prop="orgParentId">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.orgParentId" placeholder="请输入上级机构ID" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="层级代码" prop="orgLevelCode">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.orgLevelCode" placeholder="请输入层级代码" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="是否虚机构 1：虚机构，0：非需机构" prop="orgIsVirtual">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.orgIsVirtual" placeholder="请输入是否虚机构 1：虚机构，0：非需机构" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="是否是养护类（1：是，0否）" prop="orgMaintenance">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.orgMaintenance" placeholder="请输入是否是养护类（1：是，0否）" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="机构顺序" prop="orgSequence">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.orgSequence" placeholder="请输入机构顺序" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="是否管理单位，主要指是否是路段管理单位(1：是,0：否)" prop="orgIsManager">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.orgIsManager" placeholder="请输入是否管理单位，主要指是否是路段管理单位(1：是,0：否)" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="是否删除 1：是 0：否" prop="orgIsDeleted">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.orgIsDeleted" placeholder="请输入是否删除 1：是 0：否" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="机构分类： 01集团 02公司 03管理中心 10部门 11所 12服务区 13养护区 14站 15项目办 16信息中心 17项目部  99其它" prop="orgCategory">
                                            <el-date-picker  style="width:100%;"   :disabled="datFromDisabled" v-model="form.orgCategory" type="date" value-format="yyyy-MM-dd" placement="bottom-start" placeholder="机构分类： 01集团 02公司 03管理中心 10部门 11所 12服务区 13养护区 14站 15项目办 16信息中心 17项目部  99其它">
                                            </el-date-picker>
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="是否授权机构 1：是 0：否" prop="orgIsAuthorized">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.orgIsAuthorized" placeholder="请输入是否授权机构 1：是 0：否" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="24">
                                    <el-form-item label="机构地址" prop="orgAddress">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.orgAddress" type="textarea" :autosize="{minRows:2}" placeholder="请输入机构地址" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="是自营养护单位" prop="orgIsYhAutarky">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.orgIsYhAutarky" placeholder="请输入是自营养护单位" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="加载时间" prop="loadTime">
                                            <el-date-picker  style="width:100%;"   :disabled="datFromDisabled" v-model="form.loadTime" type="date" value-format="yyyy-MM-dd" placement="bottom-start" placeholder="加载时间">
                                            </el-date-picker>
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="分类分级" prop="gradeLevel">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.gradeLevel" placeholder="请输入分类分级" />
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
                            主键
                        </template>
                        <span>{{ form.bigId }}</span>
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
                            机构简称
                        </template>
                        <span>{{ form.orgShortName }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            上级机构ID
                        </template>
                        <span>{{ form.orgParentId }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            层级代码
                        </template>
                        <span>{{ form.orgLevelCode }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            是否虚机构 1：虚机构，0：非需机构
                        </template>
                        <span>{{ form.orgIsVirtual }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            是否是养护类（1：是，0否）
                        </template>
                        <span>{{ form.orgMaintenance }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            机构顺序
                        </template>
                        <span>{{ form.orgSequence }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            是否管理单位，主要指是否是路段管理单位(1：是,0：否)
                        </template>
                        <span>{{ form.orgIsManager }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            是否删除 1：是 0：否
                        </template>
                        <span>{{ form.orgIsDeleted }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            机构分类： 01集团 02公司 03管理中心 10部门 11所 12服务区 13养护区 14站 15项目办 16信息中心 17项目部  99其它
                        </template>
                        <span>{{ form.orgCategory }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            是否授权机构 1：是 0：否
                        </template>
                        <span>{{ form.orgIsAuthorized }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            机构地址
                        </template>
                        <span>{{ form.orgAddress }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            是自营养护单位
                        </template>
                        <span>{{ form.orgIsYhAutarky }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            加载时间
                        </template>
                        <span>{{ form.loadTime }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            分类分级
                        </template>
                        <span>{{ form.gradeLevel }}</span>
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
    import { getOrginfo, addOrginfo, updateOrginfo } from "@/api/base/orginfo";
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
                                bigId: null,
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
                                remark: null,
                                status: null,
                },
                // 表单校验
                rules: {
                                bigId: [
                                { required: true, message: '主键不能为空', trigger: "blur" }
                            ],
                                orgCode: [
                                { required: true, message: '机构代码不能为空', trigger: "blur" }
                            ],
                                orgName: [
                                { required: true, message: '机构名称不能为空', trigger: "blur" }
                            ],
                                orgShortName: [
                                { required: true, message: '机构简称不能为空', trigger: "blur" }
                            ],
                                orgParentId: [
                                { required: true, message: '上级机构ID不能为空', trigger: "blur" }
                            ],
                                orgLevelCode: [
                                { required: true, message: '层级代码不能为空', trigger: "blur" }
                            ],
                                orgIsVirtual: [
                                { required: true, message: '是否虚机构 1：虚机构，0：非需机构不能为空', trigger: "blur" }
                            ],
                                orgMaintenance: [
                                { required: true, message: '是否是养护类（1：是，0否）不能为空', trigger: "blur" }
                            ],
                                orgSequence: [
                                { required: true, message: '机构顺序不能为空', trigger: "blur" }
                            ],
                                orgIsManager: [
                                { required: true, message: '是否管理单位，主要指是否是路段管理单位(1：是,0：否)不能为空', trigger: "blur" }
                            ],
                                orgIsDeleted: [
                                { required: true, message: '是否删除 1：是 0：否不能为空', trigger: "blur" }
                            ],
                                orgCategory: [
                                { required: true, message: '机构分类： 01集团 02公司 03管理中心 10部门 11所 12服务区 13养护区 14站 15项目办 16信息中心 17项目部  99其它不能为空', trigger: "blur" }
                            ],
                                orgIsAuthorized: [
                                { required: true, message: '是否授权机构 1：是 0：否不能为空', trigger: "blur" }
                            ],
                                orgAddress: [
                                { required: true, message: '机构地址不能为空', trigger: "blur" }
                            ],
                                orgIsYhAutarky: [
                                { required: true, message: '是自营养护单位不能为空', trigger: "blur" }
                            ],
                                loadTime: [
                                { required: true, message: '加载时间不能为空', trigger: "blur" }
                            ],
                                gradeLevel: [
                                { required: true, message: '分类分级不能为空', trigger: "blur" }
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
                    updateOrginfo(this.form).then(response => {
                        this.msgSuccess("修改成功");
                        this.$emit('resSuccess')
                    }).catch(err => {
                        this.closeDialogLoading()
                    });
                } else {
                    addOrginfo(this.form).then(response => {
                        this.msgSuccess("新增成功");
                        this.$emit('resSuccess')
                    }).catch(err => {
                        this.closeDialogLoading()
                    });
                }
            },
            // 修改时回显数据
            getData(id) {
                getOrginfo(id).then(response => {
                    this.form = response.data;
                })
            }
        },
    }
</script>

<style lang='scss'>
</style>
