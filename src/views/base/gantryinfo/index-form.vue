<template>
    <div>
        <el-form ref="form" :model="form" :rules="rules" label-width="auto" id="form" @submit.native.prevent >
          <template v-if="!datFromDisabled">
            <el-row :gutter="20">
                                <el-col :span="12">
                                    <el-form-item label="门架编号（分离）" prop="gantryCode">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.gantryCode" placeholder="请输入门架编号（分离）" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="24">
                                    <el-form-item label="门架名称" prop="gantryName">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.gantryName" type="textarea" :autosize="{minRows:2}" placeholder="请输入门架名称" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="所属路线编码" prop="roadCode">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.roadCode" placeholder="请输入所属路线编码" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="所属路段编码" prop="sectionCode">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.sectionCode" placeholder="请输入所属路段编码" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="所属收费站编码" prop="tollCode">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.tollCode" placeholder="请输入所属收费站编码" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="24">
                                    <el-form-item label="所属管理中心机构编码" prop="orgCode">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.orgCode" type="textarea" :autosize="{minRows:2}" placeholder="请输入所属管理中心机构编码" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="门架二进制编号" prop="hexCode">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.hexCode" placeholder="请输入门架二进制编号" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="方向（0: 上行，1: 下行）" prop="direction">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.direction" placeholder="请输入方向（0: 上行，1: 下行）" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="桩号" prop="pileNo">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.pileNo" placeholder="请输入桩号" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="24">
                                    <el-form-item label="经度" prop="lon">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.lon" type="textarea" :autosize="{minRows:2}" placeholder="请输入经度" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="24">
                                    <el-form-item label="纬度" prop="lat">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.lat" type="textarea" :autosize="{minRows:2}" placeholder="请输入纬度" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="24">
                                    <el-form-item label="备注" prop="remark">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.remark" type="textarea" :autosize="{minRows:2}" placeholder="请输入备注" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="是否虚门架（0：否，1：是）" prop="isVirtual">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.isVirtual" placeholder="请输入是否虚门架（0：否，1：是）" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="24">
                                    <el-form-item label="里程" prop="mileage">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.mileage" type="textarea" :autosize="{minRows:2}" placeholder="请输入里程" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="边界门架类型（0：边界入口门架，1：边界出口门架）" prop="boundaryGantryType">
                                            <el-select  style="width:100%;"   :disabled="datFromDisabled" v-model="form.boundaryGantryType" :clearable="true" filterable placeholder="请选择边界门架类型（0：边界入口门架，1：边界出口门架）">
                                                <el-option v-for="(item, index) in $column.dictTypeCamelCaseDictList" :key="index" :label="item.dictLabel" :value="item.dictValue">
                                                </el-option>
                                            </el-select>
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="门架类型（0：收费门架，1：交调门架）" prop="gantryType">
                                            <el-select  style="width:100%;"   :disabled="datFromDisabled" v-model="form.gantryType" :clearable="true" filterable placeholder="请选择门架类型（0：收费门架，1：交调门架）">
                                                <el-option v-for="(item, index) in $column.dictTypeCamelCaseDictList" :key="index" :label="item.dictLabel" :value="item.dictValue">
                                                </el-option>
                                            </el-select>
                                    </el-form-item>
                                </el-col>
                                <el-col :span="24">
                                    <el-form-item label="城市编码" prop="cityCode">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.cityCode" type="textarea" :autosize="{minRows:2}" placeholder="请输入城市编码" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="24">
                                    <el-form-item label="行政区名称" prop="districtName">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.districtName" type="textarea" :autosize="{minRows:2}" placeholder="请输入行政区名称" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="是否属于集团，0：否；1：是" prop="belongGroup">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.belongGroup" placeholder="请输入是否属于集团，0：否；1：是" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="门架编号" prop="gantryCodeMerge">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.gantryCodeMerge" placeholder="请输入门架编号" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="24">
                                    <el-form-item label="门架别名" prop="gantryNameAlias">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.gantryNameAlias" type="textarea" :autosize="{minRows:2}" placeholder="请输入门架别名" />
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
                            门架编号（分离）
                        </template>
                        <span>{{ form.gantryCode }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            门架名称
                        </template>
                        <span>{{ form.gantryName }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            所属路线编码
                        </template>
                        <span>{{ form.roadCode }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            所属路段编码
                        </template>
                        <span>{{ form.sectionCode }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            所属收费站编码
                        </template>
                        <span>{{ form.tollCode }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            所属管理中心机构编码
                        </template>
                        <span>{{ form.orgCode }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            门架二进制编号
                        </template>
                        <span>{{ form.hexCode }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            方向（0: 上行，1: 下行）
                        </template>
                        <span>{{ form.direction }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            桩号
                        </template>
                        <span>{{ form.pileNo }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            经度
                        </template>
                        <span>{{ form.lon }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            纬度
                        </template>
                        <span>{{ form.lat }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            备注
                        </template>
                        <span>{{ form.remark }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            是否虚门架（0：否，1：是）
                        </template>
                        <span>{{ form.isVirtual }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            里程
                        </template>
                        <span>{{ form.mileage }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            边界门架类型（0：边界入口门架，1：边界出口门架）
                        </template>
                        <span>{{ form.boundaryGantryType }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            门架类型（0：收费门架，1：交调门架）
                        </template>
                        <span>{{ form.gantryType }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            城市编码
                        </template>
                        <span>{{ form.cityCode }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            行政区名称
                        </template>
                        <span>{{ form.districtName }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            是否属于集团，0：否；1：是
                        </template>
                        <span>{{ form.belongGroup }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            门架编号
                        </template>
                        <span>{{ form.gantryCodeMerge }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            门架别名
                        </template>
                        <span>{{ form.gantryNameAlias }}</span>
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
    import { getGantryinfo, addGantryinfo, updateGantryinfo } from "@/api/base/gantryinfo";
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
                                boundaryGantryTypeList:[],
                                gantryTypeList:[],
                datFromDisabled: false,
                form: {
                                id: null,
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
                                remark: null,
                                isVirtual: null,
                                mileage: null,
                                boundaryGantryType: null,
                                gantryType: null,
                                cityCode: null,
                                districtName: null,
                                belongGroup: null,
                                gantryCodeMerge: null,
                                gantryNameAlias: null,
                                backCol1: null,
                                backCol2: null,
                                remark2: null,
                                status: null,
                },
                // 表单校验
                rules: {
                                gantryCode: [
                                { required: true, message: '门架编号（分离）不能为空', trigger: "blur" }
                            ],
                                gantryName: [
                                { required: true, message: '门架名称不能为空', trigger: "blur" }
                            ],
                                roadCode: [
                                { required: true, message: '所属路线编码不能为空', trigger: "blur" }
                            ],
                                sectionCode: [
                                { required: true, message: '所属路段编码不能为空', trigger: "blur" }
                            ],
                                tollCode: [
                                { required: true, message: '所属收费站编码不能为空', trigger: "blur" }
                            ],
                                orgCode: [
                                { required: true, message: '所属管理中心机构编码不能为空', trigger: "blur" }
                            ],
                                hexCode: [
                                { required: true, message: '门架二进制编号不能为空', trigger: "blur" }
                            ],
                                direction: [
                                { required: true, message: '方向（0: 上行，1: 下行）不能为空', trigger: "blur" }
                            ],
                                pileNo: [
                                { required: true, message: '桩号不能为空', trigger: "blur" }
                            ],
                                lon: [
                                { required: true, message: '经度不能为空', trigger: "blur" }
                            ],
                                lat: [
                                { required: true, message: '纬度不能为空', trigger: "blur" }
                            ],
                                remark: [
                                { required: true, message: '备注不能为空', trigger: "blur" }
                            ],
                                isVirtual: [
                                { required: true, message: '是否虚门架（0：否，1：是）不能为空', trigger: "blur" }
                            ],
                                mileage: [
                                { required: true, message: '里程不能为空', trigger: "blur" }
                            ],
                                boundaryGantryType: [
                                { required: true, message: '边界门架类型（0：边界入口门架，1：边界出口门架）不能为空', trigger: "change" }
                            ],
                                gantryType: [
                                { required: true, message: '门架类型（0：收费门架，1：交调门架）不能为空', trigger: "change" }
                            ],
                                cityCode: [
                                { required: true, message: '城市编码不能为空', trigger: "blur" }
                            ],
                                districtName: [
                                { required: true, message: '行政区名称不能为空', trigger: "blur" }
                            ],
                                belongGroup: [
                                { required: true, message: '是否属于集团，0：否；1：是不能为空', trigger: "blur" }
                            ],
                                gantryCodeMerge: [
                                { required: true, message: '门架编号不能为空', trigger: "blur" }
                            ],
                                gantryNameAlias: [
                                { required: true, message: '门架别名不能为空', trigger: "blur" }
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
                    updateGantryinfo(this.form).then(response => {
                        this.msgSuccess("修改成功");
                        this.$emit('resSuccess')
                    }).catch(err => {
                        this.closeDialogLoading()
                    });
                } else {
                    addGantryinfo(this.form).then(response => {
                        this.msgSuccess("新增成功");
                        this.$emit('resSuccess')
                    }).catch(err => {
                        this.closeDialogLoading()
                    });
                }
            },
            // 修改时回显数据
            getData(id) {
                getGantryinfo(id).then(response => {
                    this.form = response.data;
                })
            }
        },
    }
</script>

<style lang='scss'>
</style>
