<template>
  <div>
    <el-form ref="form" :model="form" :rules="rules" label-width="auto" id="form" @submit.native.prevent>
      <template v-if="!datFromDisabled">
        <el-row :gutter="20">
          <el-col :span="24">
            <!-- <el-form-item label="预警对象" prop="noticeRangeAnme">
              <el-input style="width: 100%" :disabled="datFromDisabled" readonly v-model="form.noticeRangeAnme" placeholder="请选择">
                <el-button slot="append" :disabled="datFromDisabled" icon="el-icon-search" @click="selectFwq()"></el-button>
              </el-input>
            </el-form-item> -->

            <el-form-item label="预警对象" prop="code">
              <div class="items-center">
                <el-select style="width: 240px" size="small" multiple collapse-tags v-model="form.sectionCode" clearable filterable @change="getLuduan" placeholder="请选择" class="date-select">
                  <el-option v-for="item in luduanTypeList" :key="item.sectionCode" :label="item.sectionName" :value="item.sectionCode">
                  </el-option>
                </el-select>
                <div style="margin: 0 5px">-</div>
                <el-select style="width: 120px" size="small" v-model="form.type" filterable @change="getTollGantryFwqList" placeholder="请选择" class="date-select">
                  <el-option v-for="item in mapTypeList" :key="item.id" :label="item.title" :value="item.id">
                  </el-option>
                </el-select>
                <div style="margin: 0 5px">-</div>
                <el-select size="small" style="width: 300px" multiple v-model="form.code" clearable collapse-tags filterable placeholder="请选择" class="date-select">
                  <el-option v-for="item in mapTypeItemList" :key="item.code" :label="item.name" :value="item.code">
                  </el-option>
                </el-select>
              </div>
            </el-form-item>
          </el-col>

          <el-col :span="12">
            <el-form-item label="通知方式" prop="noticeType">
              <el-select style="width: 100%" :disabled="datFromDisabled" v-model="form.noticeType" :clearable="true" filterable placeholder="请选择通知方式">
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
              <div class="tag-box items-center">
                <el-tag style="margin-right: 5px" size="small" v-for="item of fzrTags" :key="item.id" closable @close="handleTagClose(item.id)">{{ item.label }}</el-tag>
              </div>
            </el-form-item>
          </el-col>

          <el-col :span="24">
            <el-form-item label="备注">
              <el-input style="width: 100%" :disabled="datFromDisabled" v-model="form.remark" type="textarea" :autosize="{ minRows: 2 }" placeholder="请输入备注" />
            </el-form-item>
          </el-col>
        </el-row>
      </template>
      <template v-else>
        <el-descriptions :column="1" border :label-style="{ width: '200px' }">
          <el-descriptions-item>
            <template slot="label"> 预警对象 </template>
            <span>{{ form.noticeRangeAnme }}</span>
          </el-descriptions-item>

          <el-descriptions-item>
            <template slot="label"> 通知方式 </template>
            <span>{{
              this.getTableDic(this.noticeTypeDictList, form.noticeType)
            }}</span>
          </el-descriptions-item>

          <el-descriptions-item>
            <template slot="label"> 通知人员 </template>
            <span>{{ form.noticeUserName }}</span>
          </el-descriptions-item>

          <el-descriptions-item>
            <template slot="label"> 备注 </template>
            <span>{{ form.remark }}</span>
          </el-descriptions-item>
        </el-descriptions>
      </template>
    </el-form>

    <!--选选择收费站-->
    <fwqDialog :show="fwqShow" @beforClose="fwqShow = false" @getFwqData="getFwqData" />

    <userListCheckbox v-bind="userCheckboxListShow" @beforClose="UserCheckbeforClose" @getSelectionData="getUserCheckboxSelectionData" />
  </div>
</template>

<script>
import {
  getWarningrule,
  addWarningrule,
  updateWarningrule,
} from "@/api/manager/warningrule";
import { dialogLoading } from "@/mixins/dialogLoading.js";
import fwqDialog from "@/components/dialog/fwq-checkbox.vue";
import userListCheckbox from "@/components/dialog/user-list-checkbox";
import { sectionList, tollGantryFwqList } from "@/api/bigscreen";
export default {
  mixins: [dialogLoading],
  components: {
    fwqDialog,
    userListCheckbox,
  },
  computed: {
    /**
     * label and id
     */
    fzrTags() {
      const keys = Object.keys(this.noticeUserList);
      if (keys.length > 0) {
        return keys.map((key) => ({
          id: key,
          label: this.noticeUserList[key],
        }));
      }
      return [];
    },
  },
  created() {
    this.getDictMore("notice_type").then((response) => {
      this.noticeTypeDictList = response.data.notice_type;
    });
    sectionList({}).then((res) => {
      if (res.code == 200) {
        this.luduanTypeList = res.data;
      }
    });
    this.getTollGantryFwqList()
  },
  mounted() { },
  data() {
    return {
      luduanTypeList: [],
      mapTypeList: [
        { id: 1, title: '收费站' },
        { id: 2, title: '门架' },
        { id: 3, title: '服务区' },
      ],
      mapTypeItemList: [],
      userCheckboxListShow: {
        show: false,
      },
      fwqShow: false,
      flag: "",
      noticeTypeDictList: [],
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
        type: 3,
        code: [],
        sectionCode: [],
        codeName: null,
      },
      noticeUserList: {},
      // 表单校验
      rules: {
        ruleName: [
          { required: true, message: "规则名称不能为空", trigger: "blur" },
        ],
        noticeRangeId: [
          {
            required: true,
            message: "预警范围id(包含的路段范围)不能为空",
            trigger: "blur",
          },
        ],
        noticeRangeAnme: [
          { required: true, message: "预警对象不能为空", trigger: "blur" },
        ],
        code: [
          { required: true, message: "预警对象不能为空", trigger: "blur" }
        ],
        notice: [{ required: true, message: "通知不能为空", trigger: "blur" }],
        noticeType: [
          { required: true, message: "通知方式不能为空", trigger: "change" },
        ],
        noticeUserId: [
          { required: true, message: "通知人员id不能为空", trigger: "blur" },
        ],
        noticeUserName: [
          { required: true, message: "通知人员不能为空", trigger: "blur" },
        ],
        orgId: [
          { required: true, message: "所属站/所不能为空", trigger: "blur" },
        ],
        orgName: [
          { required: true, message: "所属站/所不能为空", trigger: "blur" },
        ],
        backCol1: [
          { required: true, message: "备用字段1不能为空", trigger: "blur" },
        ],
        backCol2: [
          { required: true, message: "备用字段2不能为空", trigger: "blur" },
        ],
        remark: [{ required: true, message: "备注不能为空", trigger: "blur" }],
        status: [
          {
            required: true,
            message: "状态（0正常1停用）不能为空",
            trigger: "blur",
          },
        ],
        tenantId: [
          { required: true, message: "租户单位ID不能为空", trigger: "blur" },
        ],
      },
    };
  },

  methods: {
    //获取收费站门架服务区列表
    getTollGantryFwqList() {
      this.form.code = [];
      tollGantryFwqList({
        type: this.form.type,
        sectionCode: this.form.sectionCode.join(",")
      }).then((res) => {
        if (res.code == 200) {
          this.mapTypeItemList = res.data;
        }
      });
    },
    //获取收费站门架服务区列表
    getTollGantryFwqListNew() {
      this.form.code = [];
      tollGantryFwqList({
        type: this.form.type,
        sectionCode: this.form.sectionCode.join(",")
      }).then((res) => {
        if (res.code == 200) {
          this.mapTypeItemList = res.data;
          this.form.code = this.form.noticeRangeId ? this.form.noticeRangeId.split(',') : [];
        }
      });
    },
    // 获取路段数据
    getLuduan() {
      this.form.type = 3;
      this.form.code = [];
      this.mapTypeItemList = [];
      this.getTollGantryFwqList()
    },
    init({ flag, id }) {
      this.flag = flag;
      let o = {
        add: () => {
          this.datFromDisabled = false;
        },
        edit: () => {
          this.datFromDisabled = false;
          this.getData(id);
        },
        view: () => {
          this.datFromDisabled = true;
          this.getData(id);
        },
      };
      o[flag]();
    },
    /** 提交按钮 */
    submitFormValidate() {
      // 清空之前的数据
      this.form.noticeUserId = "";
      this.form.noticeUserName = "";

      // 从 noticeUserList 对象中提取数据
      const userIds = [];
      const userNames = [];

      Object.keys(this.noticeUserList).forEach((key) => {
        userIds.push(key);
        userNames.push(this.noticeUserList[key]);
      });

      this.form.noticeUserId = userIds.join(",");
      this.form.noticeUserName = userNames.join(",");
      this["$refs"].form.validate((valid) => {
        if (valid) {
          if (!this.openDialogLoading("form")) {
            return false;
          }
          this.submitForm();
        }
      });
    },
    // 提交方法 此时提交的参数应都处理完毕
    submitForm() {
      let paras = { ...this.form };
      if (paras.sectionCode && paras.sectionCode.length > 0) {
        paras.orgId = paras.sectionCode.join(",");
      } else {
        paras.orgId = '';
      }

      if (paras.code && paras.code.length > 0) {
        let codeNameTemp = []
        for (let i = 0; i < paras.code.length; i++) {
          codeNameTemp.push(this.getTableDicCustom(this.mapTypeItemList, paras.code[i], "name", "code"))
        }
        paras.noticeRangeId = paras.code.join(",");
        paras.noticeRangeAnme = codeNameTemp.join(",");
      } else {
        paras.noticeRangeId = '';
        paras.noticeRangeAnme = '';
      }
      paras.backCol1 = this.form.type


      if (this.form.id) {
        updateWarningrule(paras)
          .then((response) => {
            this.msgSuccess("修改成功");
            this.$emit("resSuccess");
          })
          .catch((err) => {
            this.closeDialogLoading();
          });
      } else {
        addWarningrule(paras)
          .then((response) => {
            this.msgSuccess("新增成功");
            this.$emit("resSuccess");
          })
          .catch((err) => {
            this.closeDialogLoading();
          });
      }
    },
    // 修改时回显数据
    getData(id) {
      getWarningrule(id).then((response) => {
        this.form = response.data;
        if (this.form.noticeUserId != null && this.form.noticeUserName != null) {
          const idArr = this.form.noticeUserId.split(",");
          const nameArr = this.form.noticeUserName.split(",");
          if (idArr.length > 0 && nameArr.length > 0) {
            for (let i = 0; i < idArr.length; i++) {
              this.$set(this.noticeUserList, idArr[i], nameArr[i]);
            }
          }
        }
        this.form.sectionCode = this.form.noticeRangeId ? this.form.orgId.split(',') : [];
        if (this.form.backCol1) {
          this.form.type = parseInt(this.form.backCol1);
        }
        this.getTollGantryFwqListNew();
      });
    },
    // 请选择服务区
    selectFwq() {
      this.fwqShow = true;
    },
    getFwqData(select) {
      let tempIds = '';
      let tempNames = '';
      if (this.form.noticeRangeId) {
        tempIds = this.form.noticeRangeId
        tempNames = this.form.noticeRangeAnme;
      }
      for (let i = 0; i < select.length; i++) {
        let fwqbm = select[i].fwqbm;
        let fwqmc = select[i].fwqmc;
        if (tempIds.indexOf(fwqbm) > -1) {
        } else {
          tempIds += fwqbm + ","
          tempNames += fwqmc + ","
        }
      }

      this.form.noticeRangeId = tempIds;
      this.form.noticeRangeAnme = tempNames;

      //this.form.noticeRangeId = select.map((item) => item.fwqbm).join(",");
      //this.form.noticeRangeAnme = select.map((item) => item.fwqmc).join(",");


      this.fwqShow = false;
    },
    // 关闭人员选择(多选)
    UserCheckbeforClose() {
      this.userCheckboxListShow.show = false;
    },
    // 获取选中的人员数据（多选）
    getUserCheckboxSelection() {
      this.userCheckboxListShow.show = true;
    },
    getUserCheckboxSelectionData(itemArr) {
      this.userCheckboxListShow.show = false;
      itemArr.forEach((item) => {
        // 使用对象赋值
        this.$set(this.noticeUserList, item.userId, item.nickName);
      });
    },
    /**
     * 删除负责人
     * @param id 负责人id
     */
    handleTagClose(id) {
      this.$delete(this.noticeUserList, id);
    },
  },
};
</script>

<style lang="scss">
.tag-box {
  width: calc(100% - 57px);
  height: 100%;
  position: absolute;
  left: 0;
  top: 0;
  box-sizing: border-box;
  padding-left: 15px;
  padding-right: 15px;
  overflow: auto;
}
</style>
