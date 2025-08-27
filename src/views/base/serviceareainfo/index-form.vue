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
                                    <el-form-item label="服务区编码" prop="fwqbm">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.fwqbm" placeholder="请输入服务区编码" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="服务区名称" prop="fwqmc">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.fwqmc" placeholder="请输入服务区名称" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="纬度" prop="wd">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.wd" placeholder="请输入纬度" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="方向名称" prop="fxmc">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.fxmc" placeholder="请输入方向名称" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="方向代码" prop="fxdm">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.fxdm" placeholder="请输入方向代码" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="经度" prop="jd">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.jd" placeholder="请输入经度" />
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
                                    <el-form-item label="所处桩号(K格式)" prop="sczhkgs">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.sczhkgs" placeholder="请输入所处桩号(K格式)" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="所处桩号(数值格式)" prop="sczhszgs">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.sczhszgs" placeholder="请输入所处桩号(数值格式)" />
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
                                    <el-form-item label="行政区划名称" prop="xzqhmc">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.xzqhmc" placeholder="请输入行政区划名称" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="营业日期" prop="yyrq">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.yyrq" placeholder="请输入营业日期" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="车位数" prop="cws">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.cws" placeholder="请输入车位数" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="是否设置了卡口" prop="sfszlkk">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.sfszlkk" placeholder="请输入是否设置了卡口" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="充电桩数" prop="cdzs">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.cdzs" placeholder="请输入充电桩数" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="是否餐饮服务" prop="sfcyfw">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.sfcyfw" placeholder="请输入是否餐饮服务" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="是否提供住宿服务" prop="sftgzsfw">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.sftgzsfw" placeholder="请输入是否提供住宿服务" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="是否提供汽修服务" prop="sftgqxfw">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.sftgqxfw" placeholder="请输入是否提供汽修服务" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="是否提供超市服务" prop="sftgcsfw">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.sftgcsfw" placeholder="请输入是否提供超市服务" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="是否提供加油服务" prop="sftgjyfw">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.sftgjyfw" placeholder="请输入是否提供加油服务" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="面积(平方米)" prop="mj">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.mj" placeholder="请输入面积(平方米)" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="是否提供厕所服务" prop="sftgcshfw">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.sftgcshfw" placeholder="请输入是否提供厕所服务" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="行政区划代码" prop="xzqhdm">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.xzqhdm" placeholder="请输入行政区划代码" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="使用年限" prop="synx">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.synx" placeholder="请输入使用年限" />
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
                            服务区编码
                        </template>
                        <span>{{ form.fwqbm }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            服务区名称
                        </template>
                        <span>{{ form.fwqmc }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            纬度
                        </template>
                        <span>{{ form.wd }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            方向名称
                        </template>
                        <span>{{ form.fxmc }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            方向代码
                        </template>
                        <span>{{ form.fxdm }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            经度
                        </template>
                        <span>{{ form.jd }}</span>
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
                        <span>{{ form.sczhkgs }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            所处桩号(数值格式)
                        </template>
                        <span>{{ form.sczhszgs }}</span>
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
                            行政区划名称
                        </template>
                        <span>{{ form.xzqhmc }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            营业日期
                        </template>
                        <span>{{ form.yyrq }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            车位数
                        </template>
                        <span>{{ form.cws }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            是否设置了卡口
                        </template>
                        <span>{{ form.sfszlkk }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            充电桩数
                        </template>
                        <span>{{ form.cdzs }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            是否餐饮服务
                        </template>
                        <span>{{ form.sfcyfw }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            是否提供住宿服务
                        </template>
                        <span>{{ form.sftgzsfw }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            是否提供汽修服务
                        </template>
                        <span>{{ form.sftgqxfw }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            是否提供超市服务
                        </template>
                        <span>{{ form.sftgcsfw }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            是否提供加油服务
                        </template>
                        <span>{{ form.sftgjyfw }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            面积(平方米)
                        </template>
                        <span>{{ form.mj }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            是否提供厕所服务
                        </template>
                        <span>{{ form.sftgcshfw }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            行政区划代码
                        </template>
                        <span>{{ form.xzqhdm }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            使用年限
                        </template>
                        <span>{{ form.synx }}</span>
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
    import { getServiceareainfo, addServiceareainfo, updateServiceareainfo } from "@/api/base/serviceareainfo";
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
                },
                // 表单校验
                rules: {
                                agentPk: [
                                { required: true, message: '代理主键不能为空', trigger: "blur" }
                            ],
                                yxtzj: [
                                { required: true, message: '源系统主键不能为空', trigger: "blur" }
                            ],
                                fwqbm: [
                                { required: true, message: '服务区编码不能为空', trigger: "blur" }
                            ],
                                fwqmc: [
                                { required: true, message: '服务区名称不能为空', trigger: "blur" }
                            ],
                                wd: [
                                { required: true, message: '纬度不能为空', trigger: "blur" }
                            ],
                                fxmc: [
                                { required: true, message: '方向名称不能为空', trigger: "blur" }
                            ],
                                fxdm: [
                                { required: true, message: '方向代码不能为空', trigger: "blur" }
                            ],
                                jd: [
                                { required: true, message: '经度不能为空', trigger: "blur" }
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
                                sczhkgs: [
                                { required: true, message: '所处桩号(K格式)不能为空', trigger: "blur" }
                            ],
                                sczhszgs: [
                                { required: true, message: '所处桩号(数值格式)不能为空', trigger: "blur" }
                            ],
                                ssglzxbm: [
                                { required: true, message: '所属管理中心编码不能为空', trigger: "blur" }
                            ],
                                ssglzxmc: [
                                { required: true, message: '所属管理中心名称不能为空', trigger: "blur" }
                            ],
                                xzqhmc: [
                                { required: true, message: '行政区划名称不能为空', trigger: "blur" }
                            ],
                                yyrq: [
                                { required: true, message: '营业日期不能为空', trigger: "blur" }
                            ],
                                cws: [
                                { required: true, message: '车位数不能为空', trigger: "blur" }
                            ],
                                sfszlkk: [
                                { required: true, message: '是否设置了卡口不能为空', trigger: "blur" }
                            ],
                                cdzs: [
                                { required: true, message: '充电桩数不能为空', trigger: "blur" }
                            ],
                                sfcyfw: [
                                { required: true, message: '是否餐饮服务不能为空', trigger: "blur" }
                            ],
                                sftgzsfw: [
                                { required: true, message: '是否提供住宿服务不能为空', trigger: "blur" }
                            ],
                                sftgqxfw: [
                                { required: true, message: '是否提供汽修服务不能为空', trigger: "blur" }
                            ],
                                sftgcsfw: [
                                { required: true, message: '是否提供超市服务不能为空', trigger: "blur" }
                            ],
                                sftgjyfw: [
                                { required: true, message: '是否提供加油服务不能为空', trigger: "blur" }
                            ],
                                mj: [
                                { required: true, message: '面积(平方米)不能为空', trigger: "blur" }
                            ],
                                sftgcshfw: [
                                { required: true, message: '是否提供厕所服务不能为空', trigger: "blur" }
                            ],
                                xzqhdm: [
                                { required: true, message: '行政区划代码不能为空', trigger: "blur" }
                            ],
                                synx: [
                                { required: true, message: '使用年限不能为空', trigger: "blur" }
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
                    updateServiceareainfo(this.form).then(response => {
                        this.msgSuccess("修改成功");
                        this.$emit('resSuccess')
                    }).catch(err => {
                        this.closeDialogLoading()
                    });
                } else {
                    addServiceareainfo(this.form).then(response => {
                        this.msgSuccess("新增成功");
                        this.$emit('resSuccess')
                    }).catch(err => {
                        this.closeDialogLoading()
                    });
                }
            },
            // 修改时回显数据
            getData(id) {
                getServiceareainfo(id).then(response => {
                    this.form = response.data;
                })
            }
        },
    }
</script>

<style lang='scss'>
</style>
