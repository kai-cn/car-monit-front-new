<template>
    <div>
        <el-form ref="form" :model="form" :rules="rules" label-width="auto" id="form" @submit.native.prevent >
          <template v-if="!datFromDisabled">
            <el-row :gutter="20">
                                <el-col :span="12">
                                    <el-form-item label="路线编号" prop="roadCode">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.roadCode" placeholder="请输入路线编号" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="收费站业务唯一编码" prop="idCard">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.idCard" placeholder="请输入收费站业务唯一编码" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="收费站编号（内部）" prop="tollCode">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.tollCode" placeholder="请输入收费站编号（内部）" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="24">
                                    <el-form-item label="收费站名称（内部）" prop="tollName">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.tollName" type="textarea" :autosize="{minRows:2}" placeholder="请输入收费站名称（内部）" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="桩号" prop="pileNo">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.pileNo" placeholder="请输入桩号" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="24">
                                    <el-form-item label="所属机构名称" prop="orgName">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.orgName" type="textarea" :autosize="{minRows:2}" placeholder="请输入所属机构名称" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="收费站HEX编码" prop="hexCode">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.hexCode" placeholder="请输入收费站HEX编码" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="国网编号（内部）" prop="stateCode">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.stateCode" placeholder="请输入国网编号（内部）" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="机构编码" prop="orgCode">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.orgCode" placeholder="请输入机构编码" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="经度" prop="longitude">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.longitude" placeholder="请输入经度" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="纬度" prop="latitude">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.latitude" placeholder="请输入纬度" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="开通日期" prop="openDate">
                                            <el-date-picker  style="width:100%;"   :disabled="datFromDisabled" v-model="form.openDate" type="date" value-format="yyyy-MM-dd" placement="bottom-start" placeholder="开通日期">
                                            </el-date-picker>
                                    </el-form-item>
                                </el-col>
                                <el-col :span="24">
                                    <el-form-item label="收费站别名" prop="tollAliasName">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.tollAliasName" type="textarea" :autosize="{minRows:2}" placeholder="请输入收费站别名" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="24">
                                    <el-form-item label="入口治超监控资源，多个以英文逗号分割" prop="inMonitorResource">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.inMonitorResource" type="textarea" :autosize="{minRows:2}" placeholder="请输入入口治超监控资源，多个以英文逗号分割" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="24">
                                    <el-form-item label="车道抓拍监控资源，多个以英文逗号分割" prop="laneMonitorResource">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.laneMonitorResource" type="textarea" :autosize="{minRows:2}" placeholder="请输入车道抓拍监控资源，多个以英文逗号分割" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="24">
                                    <el-form-item label="广场监控资源，多个以英文逗号分割" prop="squareMonitorResource">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.squareMonitorResource" type="textarea" :autosize="{minRows:2}" placeholder="请输入广场监控资源，多个以英文逗号分割" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="24">
                                    <el-form-item label="动环监控资源，多个以英文逗号分割" prop="dynamicMonitorResource">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.dynamicMonitorResource" type="textarea" :autosize="{minRows:2}" placeholder="请输入动环监控资源，多个以英文逗号分割" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="收费站编号" prop="tollCodeMerge">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.tollCodeMerge" placeholder="请输入收费站编号" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="国网编号" prop="stateCodeMerge">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.stateCodeMerge" placeholder="请输入国网编号" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="24">
                                    <el-form-item label="收费站名称" prop="tollNameMerge">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.tollNameMerge" type="textarea" :autosize="{minRows:2}" placeholder="请输入收费站名称" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="24">
                                    <el-form-item label="所属路段编码" prop="sectionCode">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.sectionCode" type="textarea" :autosize="{minRows:2}" placeholder="请输入所属路段编码" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="收费站对应机构编码" prop="tollOrgCode">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.tollOrgCode" placeholder="请输入收费站对应机构编码" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="流水是否接入" prop="isAccess">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.isAccess" placeholder="请输入流水是否接入" />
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
                            路线编号
                        </template>
                        <span>{{ form.roadCode }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            收费站业务唯一编码
                        </template>
                        <span>{{ form.idCard }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            收费站编号（内部）
                        </template>
                        <span>{{ form.tollCode }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            收费站名称（内部）
                        </template>
                        <span>{{ form.tollName }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            桩号
                        </template>
                        <span>{{ form.pileNo }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            所属机构名称
                        </template>
                        <span>{{ form.orgName }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            收费站HEX编码
                        </template>
                        <span>{{ form.hexCode }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            国网编号（内部）
                        </template>
                        <span>{{ form.stateCode }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            机构编码
                        </template>
                        <span>{{ form.orgCode }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            经度
                        </template>
                        <span>{{ form.longitude }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            纬度
                        </template>
                        <span>{{ form.latitude }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            开通日期
                        </template>
                        <span>{{ form.openDate }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            收费站别名
                        </template>
                        <span>{{ form.tollAliasName }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            入口治超监控资源，多个以英文逗号分割
                        </template>
                        <span>{{ form.inMonitorResource }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            车道抓拍监控资源，多个以英文逗号分割
                        </template>
                        <span>{{ form.laneMonitorResource }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            广场监控资源，多个以英文逗号分割
                        </template>
                        <span>{{ form.squareMonitorResource }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            动环监控资源，多个以英文逗号分割
                        </template>
                        <span>{{ form.dynamicMonitorResource }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            收费站编号
                        </template>
                        <span>{{ form.tollCodeMerge }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            国网编号
                        </template>
                        <span>{{ form.stateCodeMerge }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            收费站名称
                        </template>
                        <span>{{ form.tollNameMerge }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            所属路段编码
                        </template>
                        <span>{{ form.sectionCode }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            收费站对应机构编码
                        </template>
                        <span>{{ form.tollOrgCode }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            流水是否接入
                        </template>
                        <span>{{ form.isAccess }}</span>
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
    import { getTollstationinfo, addTollstationinfo, updateTollstationinfo } from "@/api/base/tollstationinfo";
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
                                idCard: null,
                                tollCode: null,
                                tollName: null,
                                pileNo: null,
                                orgName: null,
                                hexCode: null,
                                stateCode: null,
                                orgCode: null,
                                longitude: null,
                                latitude: null,
                                openDate: null,
                                tollAliasName: null,
                                inMonitorResource: null,
                                laneMonitorResource: null,
                                squareMonitorResource: null,
                                dynamicMonitorResource: null,
                                tollCodeMerge: null,
                                stateCodeMerge: null,
                                tollNameMerge: null,
                                sectionCode: null,
                                tollOrgCode: null,
                                isAccess: null,
                                backCol1: null,
                                backCol2: null,
                                remark: null,
                                status: null,
                },
                // 表单校验
                rules: {
                                roadCode: [
                                { required: true, message: '路线编号不能为空', trigger: "blur" }
                            ],
                                idCard: [
                                { required: true, message: '收费站业务唯一编码不能为空', trigger: "blur" }
                            ],
                                tollCode: [
                                { required: true, message: '收费站编号（内部）不能为空', trigger: "blur" }
                            ],
                                tollName: [
                                { required: true, message: '收费站名称（内部）不能为空', trigger: "blur" }
                            ],
                                pileNo: [
                                { required: true, message: '桩号不能为空', trigger: "blur" }
                            ],
                                orgName: [
                                { required: true, message: '所属机构名称不能为空', trigger: "blur" }
                            ],
                                hexCode: [
                                { required: true, message: '收费站HEX编码不能为空', trigger: "blur" }
                            ],
                                stateCode: [
                                { required: true, message: '国网编号（内部）不能为空', trigger: "blur" }
                            ],
                                orgCode: [
                                { required: true, message: '机构编码不能为空', trigger: "blur" }
                            ],
                                longitude: [
                                { required: true, message: '经度不能为空', trigger: "blur" }
                            ],
                                latitude: [
                                { required: true, message: '纬度不能为空', trigger: "blur" }
                            ],
                                openDate: [
                                { required: true, message: '开通日期不能为空', trigger: "blur" }
                            ],
                                tollAliasName: [
                                { required: true, message: '收费站别名不能为空', trigger: "blur" }
                            ],
                                inMonitorResource: [
                                { required: true, message: '入口治超监控资源，多个以英文逗号分割不能为空', trigger: "blur" }
                            ],
                                laneMonitorResource: [
                                { required: true, message: '车道抓拍监控资源，多个以英文逗号分割不能为空', trigger: "blur" }
                            ],
                                squareMonitorResource: [
                                { required: true, message: '广场监控资源，多个以英文逗号分割不能为空', trigger: "blur" }
                            ],
                                dynamicMonitorResource: [
                                { required: true, message: '动环监控资源，多个以英文逗号分割不能为空', trigger: "blur" }
                            ],
                                tollCodeMerge: [
                                { required: true, message: '收费站编号不能为空', trigger: "blur" }
                            ],
                                stateCodeMerge: [
                                { required: true, message: '国网编号不能为空', trigger: "blur" }
                            ],
                                tollNameMerge: [
                                { required: true, message: '收费站名称不能为空', trigger: "blur" }
                            ],
                                sectionCode: [
                                { required: true, message: '所属路段编码不能为空', trigger: "blur" }
                            ],
                                tollOrgCode: [
                                { required: true, message: '收费站对应机构编码不能为空', trigger: "blur" }
                            ],
                                isAccess: [
                                { required: true, message: '流水是否接入不能为空', trigger: "blur" }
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
                    updateTollstationinfo(this.form).then(response => {
                        this.msgSuccess("修改成功");
                        this.$emit('resSuccess')
                    }).catch(err => {
                        this.closeDialogLoading()
                    });
                } else {
                    addTollstationinfo(this.form).then(response => {
                        this.msgSuccess("新增成功");
                        this.$emit('resSuccess')
                    }).catch(err => {
                        this.closeDialogLoading()
                    });
                }
            },
            // 修改时回显数据
            getData(id) {
                getTollstationinfo(id).then(response => {
                    this.form = response.data;
                })
            }
        },
    }
</script>

<style lang='scss'>
</style>
