<template>
  <div>
    <el-form ref="form" :model="form" :rules="rules" label-width="auto" id="form" @submit.native.prevent>
      <template v-if="!datFromDisabled">
        <el-row :gutter="20">

          <el-col :span="24">
            <el-form-item label="预警对象" prop="noticeRangeAnme">

              <el-input style="width:100%;" :disabled="datFromDisabled" readonly v-model="form.noticeRangeAnme" placeholder="请选择">
                <el-button slot="append" :disabled="datFromDisabled" icon="el-icon-search" @click="selectFwq()"></el-button>
              </el-input>

            </el-form-item>
          </el-col>

          <el-col :span="12">
            <el-form-item label="通知方式" prop="noticeType">
              <el-select style="width:100%;" :disabled="datFromDisabled" v-model="form.noticeType" :clearable="true" filterable placeholder="请选择通知方式">
                <el-option v-for="(item, index) in noticeTypeDictList" :key="index" :label="item.dictLabel" :value="item.dictValue">
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>

          <el-col :span="24">
            <el-form-item label="通知人员" prop="noticeUserName">

              <el-input :value="fzrTags.length ? ' ' : ''" placeholder="请选择人员" readonly>
                <el-button slot="append" icon="el-icon-search" @click="getUserCheckboxSelection()"></el-button>
              </el-input>
              <div class="tag-box">
                <el-scrollbar wrap-class="scrollbar-wrapper" style="height:100%;">
                  <el-tag style="margin-right: 5px;" size="small" v-for="item of fzrTags" :key="item.id" closable @close="handleTagClose(item.id)">{{ item.label }}</el-tag>
                </el-scrollbar>
              </div>

            </el-form-item>
          </el-col>

          <el-col :span="24">
            <el-form-item label="备注">
              <el-input style="width:100%;" :disabled="datFromDisabled" v-model="form.remark" type="textarea" :autosize="{minRows:2}" placeholder="请输入备注" />
            </el-form-item>
          </el-col>
        </el-row>
      </template>
      <template v-else>
        <el-descriptions :column="1" border :label-style="{width:'200px'}">

          <el-descriptions-item>
            <template slot="label">
              预警对象
            </template>
            <span>{{ form.noticeRangeAnme }}</span>
          </el-descriptions-item>

          <el-descriptions-item>
            <template slot="label">
              通知方式
            </template>
            <span>{{ this.getTableDic(this.noticeTypeDictList, form.noticeType)}}</span>
          </el-descriptions-item>

          <el-descriptions-item>
            <template slot="label">
              通知人员
            </template>
            <span>{{ form.noticeUserName }}</span>
          </el-descriptions-item>

          <el-descriptions-item>
            <template slot="label">
              备注
            </template>
            <span>{{ form.remark }}</span>
          </el-descriptions-item>
        </el-descriptions>
      </template>
    </el-form>

    <!--选选择收费站-->
    <fwqDialog :show="fwqShow" @beforClose="fwqShow=false" @getFwqData="getFwqData" />

    <userListCheckbox v-bind="userCheckboxListShow" @beforClose="UserCheckbeforClose" @getSelectionData="getUserCheckboxSelectionData" />

  </div>
</template>

<script>
import { getWarningrule, addWarningrule, updateWarningrule } from "@/api/manager/warningrule";
import { dialogLoading } from '@/mixins/dialogLoading.js'
import fwqDialog from "@/components/dialog/fwq-radio";
import userListCheckbox from '@/components/dialog/user-list-checkbox'

export default {
  mixins: [dialogLoading],
  components: {
    fwqDialog, userListCheckbox
  },
  computed: {
    fzrTags() {
      if (this.form.noticeUserId) {
        let fzrArr = this.form.noticeUserId.split(',');
        let fzrNameArr = this.form.noticeUserName.split(',');
        let i = -1
        let arr = fzrArr.map(item => {
          i++;
          return {
            label: fzrNameArr[i],
            id: item
          }
        })
        return arr
      } else {
        return [];
      }

    }
  },
  created() {
    this.getDictMore("notice_type").then((response) => {
      this.noticeTypeDictList = response.data.notice_type
    });
  },
  mounted() {
  },
  data() {
    return {
      userCheckboxListShow: {
        show: false
      },
      fwqShow: false,
      flag: '',
      noticeTypeDictList: [],
      noticeTypeList: [],
      datFromDisabled: false,
      form: {
        id: null,
        ruleName: null,
        noticeRangeId: null,
        noticeRangeAnme: null,
        notice: null,
        noticeType: null,
        noticeUserId: null,
        noticeUserName: null,
        orgId: null,
        orgName: null,
        backCol1: null,
        backCol2: null,
        remark: null,
        status: null,
      },
      // 表单校验
      rules: {
        ruleName: [
          { required: true, message: '规则名称不能为空', trigger: "blur" }
        ],
        noticeRangeId: [
          { required: true, message: '预警范围id(包含的路段范围)不能为空', trigger: "blur" }
        ],
        noticeRangeAnme: [
          { required: true, message: '预警对象不能为空', trigger: "blur" }
        ],
        notice: [
          { required: true, message: '通知不能为空', trigger: "blur" }
        ],
        noticeType: [
          { required: true, message: '通知方式不能为空', trigger: "change" }
        ],
        noticeUserId: [
          { required: true, message: '通知人员id不能为空', trigger: "blur" }
        ],
        noticeUserName: [
          { required: true, message: '通知人员不能为空', trigger: "blur" }
        ],
        orgId: [
          { required: true, message: '所属站/所不能为空', trigger: "blur" }
        ],
        orgName: [
          { required: true, message: '所属站/所不能为空', trigger: "blur" }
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
    init({ flag, id }) {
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
        updateWarningrule(this.form).then(response => {
          this.msgSuccess("修改成功");
          this.$emit('resSuccess')
        }).catch(err => {
          this.closeDialogLoading()
        });
      } else {
        addWarningrule(this.form).then(response => {
          this.msgSuccess("新增成功");
          this.$emit('resSuccess')
        }).catch(err => {
          this.closeDialogLoading()
        });
      }
    },
    // 修改时回显数据
    getData(id) {
      getWarningrule(id).then(response => {
        this.form = response.data;
      })
    },
    // 请选择服务区
    selectFwq() {
      this.fwqShow = true
    },
    getFwqData(row) {
      this.form.noticeRangeId = row.fwqbm
      this.form.noticeRangeAnme = row.fwqmc
      this.fwqShow = false
    },
    // 关闭人员选择(多选)
    UserCheckbeforClose() {
      this.userCheckboxListShow.show = false
    },
    // 获取选中的人员数据（多选）
    getUserCheckboxSelection() {
      this.userCheckboxListShow.show = true
    },
    getUserCheckboxSelectionData(array) {
      // console.log(array)
      this.userCheckboxListShow.show = false
      var userIdFzr = '';
      var userIdFzrName = '';
      // 去重过滤相同负责人
      const that = this
      let newArray = array.filter(item => !that.fzrTags.find(fzr => +fzr.id === item.userId))
      if (this.form.userIdFzr) {
        userIdFzr = this.form.userIdFzr + ',';
        userIdFzrName = this.form.userIdFzrName + ',';
      }
      for (let i = 0; i < newArray.length; i++) {
        userIdFzr += newArray[i].userId + ','
        userIdFzrName += newArray[i].nickName + ','
      }

      if (userIdFzr.length > 0) {
        userIdFzr = userIdFzr.substring(0, userIdFzr.length - 1)
        userIdFzrName = userIdFzrName.substring(0, userIdFzrName.length - 1)
      }

      this.form.noticeUserId = userIdFzr
      this.form.noticeUserName = userIdFzrName
    },
    /**
      * 删除负责人
      * @param id 负责人id
      */
    handleTagClose(id) {
      let fzrTags = this.fzrTags.filter(item => item.id !== id)
      this.form.noticeUserId = fzrTags.map(item => item.id).join(',')
      this.form.noticeUserName = fzrTags.map(item => item.label).join(',')
    },
  },

}
</script>

<style lang='scss'>
.tag-box {
  width: calc(100% - 57px);
  height: 100%;
  position: absolute;
  left: 0;
  top: 0;
  box-sizing: border-box;
  padding-left: 15px;
  padding-right: 15px;
  white-space: nowrap;
}
</style>
