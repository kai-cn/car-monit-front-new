<template>
    <div>
        <el-form ref="form" :model="form" :rules="rules" label-width="auto" id="form" @submit.native.prevent >
          <template v-if="!datFromDisabled">
            <el-row :gutter="20">
                                <el-col :span="12">
                                    <el-form-item label="代理主键" prop="agentPk">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.agentPk" placeholder="请输入代理主键" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="源系统主键" prop="yxtzj">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.yxtzj" placeholder="请输入源系统主键" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="收费所编码" prop="sfsbm">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.sfsbm" placeholder="请输入收费所编码" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="收费所名称" prop="sfsmc">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.sfsmc" placeholder="请输入收费所名称" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="经度" prop="jd">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.jd" placeholder="请输入经度" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="纬度" prop="wd">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.wd" placeholder="请输入纬度" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="所属路线编号" prop="sslxbh">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.sslxbh" placeholder="请输入所属路线编号" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="所属路线名称" prop="sslxmc">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.sslxmc" placeholder="请输入所属路线名称" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="所属路段编号" prop="ssldbh">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.ssldbh" placeholder="请输入所属路段编号" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="所属路段名称" prop="ssldmc">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.ssldmc" placeholder="请输入所属路段名称" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="所处桩号(K格式)" prop="sczhK">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.sczhK" placeholder="请输入所处桩号(K格式)" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="所处桩号(数值格式)" prop="sczhN">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.sczhN" placeholder="请输入所处桩号(数值格式)" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="所属管理中心编码" prop="ssglzxbm">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.ssglzxbm" placeholder="请输入所属管理中心编码" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="所属管理中心名称" prop="ssglzxmc">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.ssglzxmc" placeholder="请输入所属管理中心名称" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="来源系统" prop="lyxt">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.lyxt" placeholder="请输入来源系统" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="加载日期" prop="loadTime">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.loadTime" placeholder="请输入加载日期" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="全字段MD5" prop="allColPk">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.allColPk" placeholder="请输入全字段MD5" />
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
                                    <el-form-item label="备注" prop="remark2">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.remark2" type="textarea" :autosize="{minRows:2}" placeholder="请输入备注" />
                                    </el-form-item>
                                </el-col> -->
            </el-row>
          </template>
            <template v-else>
                <el-descriptions :column="2" border :label-style="{width:'200px'}">
                    <el-descriptions-item >
                        <template slot="label">
                            代理主键
                        </template>
                        <span>{{ form.agentPk }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            源系统主键
                        </template>
                        <span>{{ form.yxtzj }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            收费所编码
                        </template>
                        <span>{{ form.sfsbm }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            收费所名称
                        </template>
                        <span>{{ form.sfsmc }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            经度
                        </template>
                        <span>{{ form.jd }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            纬度
                        </template>
                        <span>{{ form.wd }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            所属路线编号
                        </template>
                        <span>{{ form.sslxbh }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            所属路线名称
                        </template>
                        <span>{{ form.sslxmc }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            所属路段编号
                        </template>
                        <span>{{ form.ssldbh }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            所属路段名称
                        </template>
                        <span>{{ form.ssldmc }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            所处桩号(K格式)
                        </template>
                        <span>{{ form.sczhK }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            所处桩号(数值格式)
                        </template>
                        <span>{{ form.sczhN }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            所属管理中心编码
                        </template>
                        <span>{{ form.ssglzxbm }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            所属管理中心名称
                        </template>
                        <span>{{ form.ssglzxmc }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            来源系统
                        </template>
                        <span>{{ form.lyxt }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            加载日期
                        </template>
                        <span>{{ form.loadTime }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            全字段MD5
                        </template>
                        <span>{{ form.allColPk }}</span>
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
                        <span>{{ form.remark2 }}</span>
                    </el-descriptions-item> -->
                </el-descriptions>
            </template>
        </el-form>

    </div>
</template>

<script>
    import { getTollboothinfo, addTollboothinfo, updateTollboothinfo } from "@/api/base/tollboothinfo";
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
                                agentPk: null,
                                yxtzj: null,
                                sfsbm: null,
                                sfsmc: null,
                                jd: null,
                                wd: null,
                                sslxbh: null,
                                sslxmc: null,
                                ssldbh: null,
                                ssldmc: null,
                                sczhK: null,
                                sczhN: null,
                                ssglzxbm: null,
                                ssglzxmc: null,
                                lyxt: null,
                                loadTime: null,
                                allColPk: null,
                                backCol1: null,
                                backCol2: null,
                                remark2: null,
                                status: null,
                },
                // 表单校验
                rules: {
                                agentPk: [
                                { required: true, message: '代理主键不能为空', trigger: "blur" }
                            ],
                                yxtzj: [
                                { required: true, message: '源系统主键不能为空', trigger: "blur" }
                            ],
                                sfsbm: [
                                { required: true, message: '收费所编码不能为空', trigger: "blur" }
                            ],
                                sfsmc: [
                                { required: true, message: '收费所名称不能为空', trigger: "blur" }
                            ],
                                jd: [
                                { required: true, message: '经度不能为空', trigger: "blur" }
                            ],
                                wd: [
                                { required: true, message: '纬度不能为空', trigger: "blur" }
                            ],
                                sslxbh: [
                                { required: true, message: '所属路线编号不能为空', trigger: "blur" }
                            ],
                                sslxmc: [
                                { required: true, message: '所属路线名称不能为空', trigger: "blur" }
                            ],
                                ssldbh: [
                                { required: true, message: '所属路段编号不能为空', trigger: "blur" }
                            ],
                                ssldmc: [
                                { required: true, message: '所属路段名称不能为空', trigger: "blur" }
                            ],
                                sczhK: [
                                { required: true, message: '所处桩号(K格式)不能为空', trigger: "blur" }
                            ],
                                sczhN: [
                                { required: true, message: '所处桩号(数值格式)不能为空', trigger: "blur" }
                            ],
                                ssglzxbm: [
                                { required: true, message: '所属管理中心编码不能为空', trigger: "blur" }
                            ],
                                ssglzxmc: [
                                { required: true, message: '所属管理中心名称不能为空', trigger: "blur" }
                            ],
                                lyxt: [
                                { required: true, message: '来源系统不能为空', trigger: "blur" }
                            ],
                                loadTime: [
                                { required: true, message: '加载日期不能为空', trigger: "blur" }
                            ],
                                allColPk: [
                                { required: true, message: '全字段MD5不能为空', trigger: "blur" }
                            ],
                                backCol1: [
                                { required: true, message: '备用字段1不能为空', trigger: "blur" }
                            ],
                                backCol2: [
                                { required: true, message: '备用字段2不能为空', trigger: "blur" }
                            ],
                                remark2: [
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
                    updateTollboothinfo(this.form).then(response => {
                        this.msgSuccess("修改成功");
                        this.$emit('resSuccess')
                    }).catch(err => {
                        this.closeDialogLoading()
                    });
                } else {
                    addTollboothinfo(this.form).then(response => {
                        this.msgSuccess("新增成功");
                        this.$emit('resSuccess')
                    }).catch(err => {
                        this.closeDialogLoading()
                    });
                }
            },
            // 修改时回显数据
            getData(id) {
                getTollboothinfo(id).then(response => {
                    this.form = response.data;
                })
            }
        },
    }
</script>

<style lang='scss'>
</style>
