<template>
    <div>
        <el-form ref="form" :model="form" :rules="rules" label-width="auto" id="form" @submit.native.prevent >
          <template v-if="!datFromDisabled">
            <el-row :gutter="20">
                                <el-col :span="12">
                                    <el-form-item label="用户ID" prop="userId">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.userId" placeholder="请输入用户ID" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="用户名称" prop="userName">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.userName" placeholder="请输入用户名称" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="用户IP" prop="userIp">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.userIp" placeholder="请输入用户IP" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="模块菜单" prop="modelType">
                                            <el-select  style="width:100%;"   :disabled="datFromDisabled" v-model="form.modelType" :clearable="true" filterable placeholder="请选择模块菜单">
                                                <el-option v-for="(item, index) in modelTypeDictList" :key="index" :label="item.dictLabel" :value="item.dictValue">
                                                </el-option>
                                            </el-select>
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="模块功能" prop="menuPoint">
                                            <el-select  style="width:100%;"   :disabled="datFromDisabled" v-model="form.menuPoint" :clearable="true" filterable placeholder="请选择模块功能">
                                                <el-option v-for="(item, index) in menuPointDictList" :key="index" :label="item.dictLabel" :value="item.dictValue">
                                                </el-option>
                                            </el-select>
                                    </el-form-item>
                                </el-col>
                                <el-col :span="24">
                                    <el-form-item label="查询条件" prop="queryCondition">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.queryCondition" type="textarea" :autosize="{minRows:2}" placeholder="请输入查询条件" />
                                    </el-form-item>
                                </el-col>
                                <el-col :span="24">
                                    <el-form-item label="备注" prop="remark">
                                            <el-input  style="width:100%;"   :disabled="datFromDisabled" v-model="form.remark" type="textarea" :autosize="{minRows:2}" placeholder="请输入备注" />
                                    </el-form-item>
                                </el-col>
            </el-row>
          </template>
            <template v-else>
                <el-descriptions :column="2" border :label-style="{width:'200px'}">
                    <el-descriptions-item >
                        <template slot="label">
                            用户ID
                        </template>
                        <span>{{ form.userId }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            用户名称
                        </template>
                        <span>{{ form.userName }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            用户IP
                        </template>
                        <span>{{ form.userIp }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            模块菜单
                        </template>
                        <span>{{ getDictLabel(modelTypeDictList, form.modelType) }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            模块功能
                        </template>
                        <span>{{ getDictLabel(menuPointDictList, form.menuPoint) }}</span>
                    </el-descriptions-item>
                    <el-descriptions-item >
                        <template slot="label">
                            查询条件
                        </template>
                        <span>{{ form.queryCondition }}</span>
                    </el-descriptions-item>
                </el-descriptions>
            </template>
        </el-form>

    </div>
</template>

<script>
    import { getQuerylog, addQuerylog, updateQuerylog } from "@/api/manager/querylog";
    import { dialogLoading } from '@/mixins/dialogLoading.js'

    export default {
        mixins: [dialogLoading],
        components: {
        },
        created() {
            // 预加载字典，后续查看时直接使用缓存，避免字典未返回导致显示编码
            this.loadDicts();
        },
        mounted() {
        },
        data() {
            return {
                flag: '',
                            modelTypeDictList: [],
                            menuPointDictList: [],
                                modelTypeList:[],
                                menuPointList:[],
                dictPromise: null,
                datFromDisabled: false,
                form: {
                                id: null,
                                userId: null,
                                userName: null,
                                userIp: null,
                                modelType: null,
                                menuPoint: null,
                                queryCondition: null,
                                backCol1: null,
                                backCol2: null,
                                remark: null,
                                status: null,
                },
                // 表单校验
                rules: {
                                userId: [
                                { required: true, message: '用户ID不能为空', trigger: "blur" }
                            ],
                                userName: [
                                { required: true, message: '用户名称不能为空', trigger: "blur" }
                            ],
                                userIp: [
                                { required: true, message: '用户IP不能为空', trigger: "blur" }
                            ],
                                modelType: [
                                { required: true, message: '模块菜单不能为空', trigger: "change" }
                            ],
                                menuPoint: [
                                { required: true, message: '模块功能不能为空', trigger: "change" }
                            ],
                              
                },
            }
        },
        methods: {
            init({flag, id}) {
                this.flag = flag
                // 确保字典加载完成后再进行查看/编辑，避免字典未就绪显示编码值
                this.loadDicts().then(() => {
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
                })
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
                    updateQuerylog(this.form).then(response => {
                        this.msgSuccess("修改成功");
                        this.$emit('resSuccess')
                    }).catch(err => {
                        this.closeDialogLoading()
                    });
                } else {
                    addQuerylog(this.form).then(response => {
                        this.msgSuccess("新增成功");
                        this.$emit('resSuccess')
                    }).catch(err => {
                        this.closeDialogLoading()
                    });
                }
            },
            // 修改时回显数据
            getData(id) {
                return getQuerylog(id).then(response => {
                    this.form = response.data;
                })
            },
            // 仅加载一次字典，重复调用直接复用 Promise
            loadDicts() {
                if (this.dictPromise) {
                    return this.dictPromise
                }
                this.dictPromise = this.getDictMore("model_type,menu_point").then((response) => {
                    this.modelTypeDictList = response.data.model_type
                    this.menuPointDictList = response.data.menu_point
                })
                return this.dictPromise
            },
            getDictLabel(dictList, value) {
                const item = Array.isArray(dictList) ? dictList.find(d => d.dictValue == value) : null;
                return item ? item.dictLabel : value;
            }
        },
    }
</script>

<style lang='scss'>
</style>
