<template>
  <div class="Pop-ups-form">
    <el-form @submit.native.prevent ref="form" :model="form" :rules="rules" label-width="120px" id="form" class="app-form" label-position="left" >
      <div class="Pop-ups-form-data">
      <RowLayout>

        <ColLayout :span="12">
          <el-form-item label="节点顺序" prop="nodeOrder">
            <el-input v-model="form.nodeOrder" placeholder="请输入节点顺序" type="number" />
          </el-form-item>
        </ColLayout>
        <ColLayout :span="12">
          <el-form-item label="节点KEY" prop="nodeKey">
            <el-input v-model="form.nodeKey" placeholder="请输入节点KEY" ColLayout />
          </el-form-item>
        </ColLayout>
      </RowLayout>

        <RowLayout>
        <ColLayout :span="12">
          <el-form-item label="节点名称" prop="nodeName">
            <el-input v-model="form.nodeName" placeholder="请输入节点名称" ColLayout />
          </el-form-item>
        </ColLayout>

        <ColLayout :span="12">
          <el-form-item label="驳回到第几步" prop="returnNum">
            <el-input v-model="form.returnNum" placeholder="请输入驳回到第几步" type="number" ColLayout />
          </el-form-item>
        </ColLayout>
        </RowLayout>

        <RowLayout>
        <ColLayout :span="12">
          <el-form-item label="流程类型" prop="configType">
            <el-select v-model="form.configType" placeholder="请选择" ColLayout>
              <el-option v-for="(item,index) in flowTypeList" :key="index" :label="item.dictLabel" :value="item.dictValue"></el-option>
            </el-select>
          </el-form-item>
        </ColLayout>
        <ColLayout :span="12">
          <el-form-item label="审核人员" prop="configName" v-if="form.configType == '1'">
            <el-input v-model="form.configName" placeholder="请选择" ColLayout @focus="openPesonnel">
              <el-button slot="append" icon="el-icon-search" @click="openPesonnel"></el-button>
            </el-input>
          </el-form-item>
          <el-form-item label="审核角色" prop="configName" v-if="form.configType == '2'">
            <el-input v-model="form.configName" placeholder="请选择" ColLayout @focus="openRole">
              <el-button slot="append" icon="el-icon-search" @click="openRole"></el-button>
            </el-input>
          </el-form-item>
        </ColLayout>


      </RowLayout>
      </div>
    </el-form>

    <pesonnel :show="pesonnelShow" @beforClose="pesonnelShow=false" @getSelectionData="getSelectionData" />
    <roleDialog v-if="roleShow" @cancel="roleShow =false" @getRoleData="getRoleData" />
  </div>
</template>

<script>
import pesonnel from '@/components/dialog/pesonnel-radio'
import roleDialog from '@/components/dialog/role-radio'
import { getFlowtemplate, addFlowtemplate, updateFlowtemplate } from "@/api/flow/flowtemplate";
import { selectRolelist } from "@/api/system/role";

import RowLayout from '@/layout/components/Cell/Row.vue'
import ColLayout from '@/layout/components/Cell/Col.vue'

export default {
  components: {
    pesonnel, roleDialog, RowLayout, ColLayout
  },
  created() {

  },
  mounted() {
  },
  data() {
    var configName = (rule, value, callback) => {
      if (!value) {
        if (this.form.configType == '1') {
          return callback(new Error('审核人员不能为空'));
        }
        return callback(new Error('审核角色不能为空'));
      } else {
        callback()
      }

    };
    return {
      pesonnelShow: false,
      roleShow: false,
      flowTypeList: [],

      roleOptions: [],
      subLoading: '',
      form: {
        flowOid: null,
        flowType: null,
        nodeOrder: null,
        nodeKey: null,
        nodeName: null,
        nextNodeOid: null,
        previousNodeOid: null,
        returnNum: null,
        returnNodeOid: null,
        configCondtion: null,
        configType: null,
        configId: '',
        configName: '',
      },
      // 表单校验
      rules: {
        flowOid: [
          { required: true, message: '流程OID不能为空', trigger: "blur" }
        ],
        flowType: [
          { required: true, message: '当前流程类型不能为空', trigger: "change" }
        ],
        nodeOrder: [
          { required: true, message: '节点顺序不能为空', trigger: "blur" }
        ],
        nodeKey: [
          { required: true, message: '节点KEY不能为空', trigger: "blur" }
        ],
        nodeName: [
          { required: true, message: '节点名称不能为空', trigger: "blur" }
        ],
        nextNodeOid: [
          { required: true, message: '下一节点OID不能为空', trigger: "blur" }
        ],
        previousNodeOid: [
          { required: true, message: '上一节点OID不能为空', trigger: "blur" }
        ],
        returnNum: [
          { required: true, message: '驳回到第几步不能为空', trigger: "blur" }
        ],
        returnNodeOid: [
          { required: true, message: '驳回节点OID不能为空', trigger: "blur" }
        ],
        configCondtion: [
          { required: true, message: '节点配置条件不能为空', trigger: "blur" }
        ],
        configType: [
          { required: true, message: '当前流程类型不能为空', trigger: "change" }
        ],

        configName: [
          { required: true, validator: configName, trigger: "blur" }
        ],

      },
    }
  },
  methods: {
    init(flag, id, flowOid) {
      this.getDict()
      this.searchRole()

      this.editOrAdd(flag, id, flowOid)

    },
    getDict() {
      this.getDicts('flow_type')
        .then(res => {
          this.getDictSuccess(res)
        })
        .catch(err => {

        })
    },
    getDictSuccess(res) {
      if (res.code === 200) {
        this.flowTypeList = res.data
      }
    },
    // 查询角色
    searchRole() {
      selectRolelist().then(response => {
        this.roleOptions = response.data;
      })
    },
    /** 提交按钮 */
    submitForm() {
      let formVa = this.$refs["form"]
      formVa.validate((valid) => {
        if (valid) {
          if (this.subLoading) {
            return false
          }
          this.subLoading = this.$loading({
            lock: true,
            text: 'Loading',
            spinner: 'el-icon-loading',
            target: document.getElementById('form'),
            background: 'rgba(255, 255, 255, 0.5)'
          });

          if (this.form.id != null) {
            updateFlowtemplate(this.form).then(response => {
              this.msgSuccess("修改成功");
              this.$emit('resSuccess')
            });
          } else {
            addFlowtemplate(this.form).then(response => {
              this.msgSuccess("新增成功");
              this.$emit('resSuccess')
            });
          }
        }
      });
    },
    editOrAdd(flag, id, flowOid) {
      switch (flag) {
        case 'add':
          this.form.flowOid = flowOid
          break;
        case 'edit':
          this.getData(id)
          break;
      }
    },
    // 修改时回显数据
    getData(id) {
      getFlowtemplate(id).then(response => {
        this.form = response.data;
      })
    },
    openPesonnel() {
      this.pesonnelShow = true
    },
    openRole() {
      this.roleShow = true
    },
    getSelectionData(obj) {
      console.log('人员弹窗选中的单条数据', obj)
      this.form.configName = obj.nickName
      this.form.configId = obj.userId
      this.pesonnelShow = false
      this.$refs.form.validateField('configName', (a, b) => {
        console.log(a, b)
      })
    },
    getRoleData(obj) {
      console.log('角色弹窗选中的单挑条数据', obj)
      this.form.configName = obj.roleName
      this.form.configId = obj.roleId
      this.roleShow = false
      this.$refs.form.validateField('configName')
    }

  },
}
</script>

<style lang='scss'>
</style>
