<template>
  <section>
    <el-card>
      <el-tabs v-model="activeName">
        <el-tab-pane label="基本信息" name="basic">
          <basic-info-form ref="basicInfo" :info="info" />
        </el-tab-pane>
        <el-tab-pane label="字段信息" name="cloum">
          <el-table
            ref="dragTable"
            :data="cloumns"
            row-key="columnId"
            :max-height="tableHeight"
          >
            <el-table-column
              label="序号"
              type="index"
              min-width="5%"
              class-name="allowDrag"
            />
            <el-table-column
              label="字段列名"
              prop="columnName"
              min-width="10%"
              :show-overflow-tooltip="true"
            />
            <el-table-column label="字段描述" min-width="10%">
              <template slot-scope="scope">
                <el-input v-model="scope.row.columnComment"></el-input>
              </template>
            </el-table-column>
            <el-table-column
              label="物理类型"
              prop="columnType"
              min-width="9%"
              :show-overflow-tooltip="true"
            />
            <el-table-column label="Java类型" min-width="11%">
              <template slot-scope="scope">
                <el-select v-model="scope.row.javaType">
                  <el-option label="Long" value="Long" />
                  <el-option label="String" value="String" />
                  <el-option label="Integer" value="Integer" />
                  <el-option label="Double" value="Double" />
                  <el-option label="BigDecimal" value="BigDecimal" />
                  <el-option label="Date" value="Date" />
                </el-select>
              </template>
            </el-table-column>
            <el-table-column label="java属性" min-width="10%">
              <template slot-scope="scope">
                <el-input v-model="scope.row.javaField"></el-input>
              </template>
            </el-table-column>

            <el-table-column label="插入" min-width="4%">
              <template slot-scope="scope">
                <el-checkbox
                  true-label="1"
                  v-model="scope.row.isInsert"
                ></el-checkbox>
              </template>
            </el-table-column>
            <el-table-column label="编辑" min-width="4%">
              <template slot-scope="scope">
                <el-checkbox
                  true-label="1"
                  v-model="scope.row.isEdit"
                ></el-checkbox>
              </template>
            </el-table-column>
            <el-table-column label="列表" min-width="4%">
              <template slot-scope="scope">
                <el-checkbox
                  true-label="1"
                  v-model="scope.row.isList"
                ></el-checkbox>
              </template>
            </el-table-column>
            <el-table-column label="查询" min-width="4%">
              <template slot-scope="scope">
                <el-checkbox
                  true-label="1"
                  v-model="scope.row.isQuery"
                ></el-checkbox>
              </template>
            </el-table-column>
            <el-table-column label="查询方式" min-width="10%">
              <template slot-scope="scope">
                <el-select v-model="scope.row.queryType">
                  <el-option label="=" value="EQ" />
                  <el-option label="!=" value="NE" />
                  <el-option label=">" value="GT" />
                  <el-option label=">=" value="GTE" />
                  <el-option label="<" value="LT" />
                  <el-option label="<=" value="LTE" />
                  <el-option label="LIKE" value="LIKE" />
                  <el-option label="BETWEEN" value="BETWEEN" />
                </el-select>
              </template>
            </el-table-column>
            <el-table-column label="必填" min-width="4%">
              <template slot-scope="scope">
                <el-checkbox
                  true-label="1"
                  v-model="scope.row.isRequired"
                ></el-checkbox>
              </template>
            </el-table-column>
            <el-table-column label="显示类型" min-width="12%">
              <template slot-scope="scope">
                <el-select v-model="scope.row.htmlType">
                  <template v-if="scope.row.columnType == 'time'">
                    <el-option label="时间选择器" value="time" />
                  </template>
                  <template v-if="scope.row.columnType == 'date'">
                    <el-option label="日期选择器" value="date" />
                  </template>
                  <template v-if="scope.row.columnType == 'datetime'">
                    <el-option label="日期时间选择器" value="datetime" />
                  </template>
                  <template v-else>
                    <el-option label="文本框" value="input" />
                    <el-option label="文本域" value="textarea" />
                    <el-option label="下拉框" value="select" />
                    <el-option label="单选框" value="radio" />
                    <el-option label="复选框" value="checkbox" />
                    <!-- <el-option label="日期控件" value="datetime" /> -->
                    <!-- 将日期类型拆分 -->
                    <el-option label="时间选择器" value="time" />
                    <el-option label="日期选择器" value="date" />
                    <el-option label="日期时间选择器" value="datetime" />
                    <!-- 结束 -->
                    <!-- <el-option label="图片上传" value="imageUpload" /> -->
                    <el-option label="文件上传" value="fileUpload" />
                    <el-option label="富文本控件" value="editor" />
                  </template>
                </el-select>
              </template>
            </el-table-column>
            <el-table-column label="字典类型" min-width="12%">
              <template slot-scope="scope">
                <el-select
                  v-model="scope.row.dictType"
                  clearable
                  filterable
                  placeholder="请选择"
                >
                  <el-option
                    v-for="dict in dictOptions"
                    :key="dict.dictType"
                    :label="dict.dictName"
                    :value="dict.dictType"
                  >
                    <span style="float: left">{{ dict.dictName }}</span>
                    <span
                      style="float: right; color: #8492a6; font-size: 13px"
                      >{{ dict.dictType }}</span
                    >
                  </el-option>
                </el-select>
              </template>
            </el-table-column>
            <!-- 弹窗 -->
            <el-table-column label="关联表" min-width="12%">
              <template slot-scope="scope">
                <span class="select-text" @click="showDialog(scope.row)">
                  {{
                    getFiledId(scope.row.linkTableId, tableOptions) || "未关联"
                  }}<i class="el-icon-arrow-down el-icon--right"></i>
                </span>
              </template>
            </el-table-column>
          </el-table>
        </el-tab-pane>
        <el-tab-pane label="生成信息" name="genInfo">
          <gen-info-form
            ref="genInfo"
            :info="info"
            :tables="tables"
            :menus="menus"
          />
        </el-tab-pane>
        <el-tab-pane label="字段配置" name="field">
          <field-form ref="fieldForm" :info="info"></field-form>
        </el-tab-pane>
      </el-tabs>
      <el-form @submit.native.prevent label-width="100px">
        <el-form-item
          style="text-align: center; margin-left: -100px; margin-top: 10px"
        >
          <el-button type="primary" @click="submitForm()">提交</el-button>
          <el-button @click="close()">返回</el-button>
        </el-form-item>
      </el-form>
    </el-card>
    <!-- 弹窗 -->
    <el-dialog
      append-to-body
      :before-close="closeDialog"
      title="选择关联表格"
      :visible.sync="dialogVisible"
    >
      <el-form label-width="100px" :model="relevanceForm">
        <el-form-item label="关联表格">
          <el-select
            v-model="relevanceForm.linkTableId"
            placeholder="请选择关联表格"
            clearable
            filterable
            style="width: 300px"
          >
            <el-option
              v-for="(item, index) in tableOptions"
              :key="index"
              :label="item.tableName"
              :value="item.tableId"
              :disabled="setDisSelect(item.tableId, [{tableId}],'tableId')"
            ></el-option>
          </el-select>
        </el-form-item>
        <div v-if="relevanceForm.linkTableId">
          <el-form-item label="可选">
            <el-radio v-model="relevanceForm.singleSelection" :label="1"
              >单选</el-radio
            >
            <el-radio
              v-model="relevanceForm.singleSelection"
              :label="0"
              >多选</el-radio
            >
          </el-form-item>
          <el-form-item label="搜索项">
            <el-button
              size="small"
              type="primary"
              @click="showSelDialog('dialogSearchColumn')"
              >选择字段</el-button
            >
            <div class="tags">
              <el-tag
                v-for="(item, key) in dialogSearchColumn"
                :key="key"
                closable
                type="warning"
                @close="closeTag('dialogSearchColumn', item.columnId)"
              >
                {{ item.columnName }}
              </el-tag>
            </div>
          </el-form-item>
          <el-form-item label="列表项">
            <el-button
              size="small"
              type="primary"
              @click="showSelDialog('dialogListColumn')"
              >选择字段</el-button
            >
            <div class="tags">
              <el-tag
                v-for="(item, key) in dialogListColumn"
                :key="key"
                closable
                type="warning"
                @close="closeTag('dialogListColumn', item.columnId)"
              >
                {{ item.columnName }}
              </el-tag>
            </div>
          </el-form-item>
          <el-form-item label="映射关系">
            <div style="margin-bottom: 20px">
              <el-button size="small" type="primary" @click="addFiledMap"
                >添加字段</el-button
              >
              <el-alert
                style="margin-top:20px;line-height:18px;height:36px;"
                size="small"
                title="别名字段为当前字段所映射字段用于展示到前台的名称,自定义当前表字段将无法设置别名"
                type="warning">
              </el-alert>
            </div>
            
            <el-table stripe :data="fieldMapList" style="width: 100%">
              <el-table-column label="本表字段" width="160">
                <template slot-scope="scope">
                  <el-select
                    filterable
                    :disabled="!!scope.row.aid&&scope.$index < 1"
                    v-model="scope.row.aid"
                    placeholder="选择本表字段"
                    allow-create
                    remote
                    :remote-method="getTheOptions"
                    default-first-option
                  >
                    <el-option
                      v-for="(item, index) in theOptiions"
                      :key="index"
                      :label="item.columnName"
                      :value="item.columnId"
                      :disabled="setDisSelect(item.columnId, fieldMapList)"
                    ></el-option>
                  </el-select>
                </template>
              </el-table-column>
              <el-table-column label="关联表字段" width="160">
                <template slot-scope="scope">
                  <el-select
                    filterable
                    v-model="scope.row.bid"
                    placeholder="关联表字段"
                    remote
                    :remote-method="getFiledOptions"
                  >
                    <el-option
                      v-for="(item, index) in bOptions"
                      :key="index"
                      :label="item.columnName"
                      :value="item.columnId"
                    ></el-option>
                  </el-select>
                </template>
              </el-table-column>
              <el-table-column label="别名" width="150">
                <template slot-scope="scope">
                  <span v-if="typeof scope.row.aid == 'string'">无法设置别名</span>
                  <el-input
                    v-model="scope.row.alias"
                    placeholder="请输入别名"
                    v-else-if="scope.row.aid"
                  >
                  </el-input>
                  
                  
                </template>
              </el-table-column>
              <el-table-column label="注释" width="150">
                <template slot-scope="scope">
                  <el-input
                    v-model="scope.row.alias"
                    placeholder="请输入注释"
                    v-if="typeof scope.row.aid == 'string'"
                  >
                  </el-input>
                  <span v-else>-</span>
                </template>
              </el-table-column>
              <el-table-column label="操作">
                <template slot-scope="scope">
                  <el-button
                    v-if="scope.$index > 0"
                    size="mini"
                    type="danger"
                    @click="handleDelete(scope.$index, scope.row)"
                    >删除</el-button
                  >
                </template>
              </el-table-column>
            </el-table>
          </el-form-item>
        </div>

        <!-- 提交按钮 -->
        <el-form-item
          style="text-align: right; margin-left: -100px; margin-top: 10px"
        >
          <el-button @click="closeDialog()">取消</el-button>
          <el-button type="primary" @click="subDialogForm()">确定</el-button>
        </el-form-item>
      </el-form>
    </el-dialog>
    <select-dialog ref="selectDialog" @confirm="selFileds"></select-dialog>
  </section>
</template>
<script>
import {
  getGenTable,
  updateGenTable,
  genAllList,
  genGetColumnList,
  getAllColumnList
} from "@/api/tool/gen";
import { optionselect as getDictOptionselect } from "@/api/system/dict/type";
import { listMenu as getMenuTreeselect } from "@/api/system/menu";
import basicInfoForm from "./basicInfoForm";
import genInfoForm from "./genInfoForm";
import fieldForm from "./fieldForm.vue";
import Sortable from "sortablejs";
import { handleTree } from "@/utils/ruoyi.js";
import selectDialog from "./selectDialog.vue";

export default {
  name: "GenEdit",
  components: {
    basicInfoForm,
    genInfoForm,
    fieldForm,
    selectDialog,
  },
  data() {
    return {
      // 选中选项卡的 name
      activeName: "cloum",
      // 表格的高度
      tableHeight: document.documentElement.scrollHeight - 245 + "px",
      // 表信息
      tables: [],
      // 表列信息
      cloumns: [],
      theOptiions:[],
      // 字典信息
      dictOptions: [],
      // 菜单信息
      menus: [],
      // 表详细信息
      info: {},
      // 弹窗内选择关联信息
      relevanceForm: {
        // 关联表id
        linkTableId: "",
        // 是否生成 单选 Dialog, 0 => 不生成, 1 => 生成
        singleSelection: 1,
        // 是否生成 多选 Dialog, 0 => 不生成, 1 => 生成
        multipleSelections: 0,
        // dialog 搜索字段ids, 多个使用逗号拼接
        dialogSearchColumn: new Map(),
        // dialog 列表字段ids, 多个使用逗号拼接
        dialogListColumn: new Map(),
        columnName: "", // 唯一标识
        // 映射关系 最后以， 分割 key:value的字符串
        fieldMapString: "",
      },
      tableName: "",
      dialogSearchColumn: [],
      dialogListColumn: [],
      /**
       * 映射关系
       * @param {aid:string;bid:string} > aid 本表字段  bid 关联表字段
       */
      fieldMapList: [],
      bOptions: [],
      // 是否显示弹窗
      dialogVisible: false,
      // 选择关联表
      tableOptions: [],
      tableId:''
    };
  },
  watch: {
    "relevanceForm.linkTableId": function (newVal, oldVal) {
      this.getFiledOptions()
      if(oldVal&&newVal){
        this.resetForm();
        this.fieldMapList = [{aid:this.fieldMapList[0].aid,bid:'',alias:''}]
      }
    },
  },
  created() {
    const tableId = this.$route.params && this.$route.params.tableId;
    if (tableId) {
      this.tableId = tableId
      // 获取表详细信息
      getGenTable(tableId).then((res) => {
        this.theOptiions = this.cloumns = res.data.rows;
        this.info = res.data.info;
        this.tables = res.data.tables;
      });
      /** 查询字典下拉列表 */
      getDictOptionselect().then((response) => {
        this.dictOptions = response.data;
      });
      /** 查询菜单下拉列表 */
      getMenuTreeselect().then((response) => {
        this.menus = this.handleTree(response.data, "menuId");
      });
    }
  },
  methods: {
    handleTree,
    /** 提交按钮 */
    submitForm() {
      const basicForm = this.$refs.basicInfo.$refs.basicInfoForm;
      const genForm = this.$refs.genInfo.$refs.genInfoForm;
      const fieldForm = this.$refs.genInfo.$refs.fieldForm;

      Promise.all([basicForm, genForm].map(this.getFormPromise)).then((res) => {
        const validateResult = res.every((item) => !!item);
        if (validateResult) {
          const genTable = Object.assign({}, basicForm.model, genForm.model);
          genTable.columns = this.cloumns;
          genTable.params = {
            treeCode: genTable.treeCode,
            treeName: genTable.treeName,
            treeParentCode: genTable.treeParentCode,
            parentMenuId: genTable.parentMenuId,
          };
          // console.log(genTable);
          updateGenTable(genTable).then((res) => {
            this.msgSuccess(res.msg);
            if (res.code === 200) {
              this.close();
            }
          });
        } else {
          this.msgError("表单校验未通过，请重新检查提交内容");
        }
      });
    },
    // 选择字段弹窗
    showSelDialog(name) {
      // fieldMap
      this.tableName = name;
      this.$refs["selectDialog"].showDialog(this.relevanceForm.linkTableId);
    },
    // 获取当前表名称
    getFiledId(id, list) {
      if (id && list.length) {
        let obj = list.find((t) => t.tableId == id);
        return obj ? obj.tableName : "";
      }
    },
    getTheOptions(query){
      this.theOptiions = query?[{columnName:query,columnId:query}].concat(this.cloumns):this.cloumns
    },
    // 获取关联表字段
    getFiledOptions(query){
      getAllColumnList({tableId: this.relevanceForm.linkTableId,columnName: query}).then(res => {
        this.bOptions = res.data;
      })
    },
    // 设置禁用表选项
    setDisSelect(id, data, key = 'aid') {
      let obj = data.find((t) => t[key] == id);
      return !!obj;
    },
    /**
     * 获取当前字段配置
     * 使用 columnId 当 mapKey
     * 使用 项 当 value
     *
     *  @param { <columnId:string;columnName:string;>[] } arr
     * */
    selFileds(arr) {
      for (let i = 0; i < arr.length; i++) {
        if (!this.relevanceForm[this.tableName].has(arr[i].columnId)) {
          this.relevanceForm[this.tableName].set(arr[i].columnId, arr[i]);
        }
      }
      this.refreshArr(this.tableName);
    },
    /**
     * 点击el-tag x  触发根据mapKey删除对应值
     * @param { mapName } 当前操作的map
     * @param { string } mapKey 对应的key
     *
     */
    closeTag(mapName, mapKey) {
      this.relevanceForm[mapName].delete(mapKey);
      this.refreshArr(mapName);
    },
    refreshArr(mapName) {
      this[mapName] = [...this.relevanceForm[mapName]].map((item) => item[1]);
    },
    getFormPromise(form) {
      return new Promise((resolve) => {
        form.validate((res) => {
          resolve(res);
        });
      });
    },
    /** 关闭按钮 */
    close() {
      this.$store.dispatch("tagsView/delView", this.$route);
      this.$router.push({ path: "/tool/gen", query: { t: Date.now() } });
    },
    /* 显示弹窗 */
    showDialog(row) {
      this.relevanceForm.linkTableId = "";
      let array = [{ aid: row.columnId, bid: "",alias:'' }];
      let arr1 = new Map(),
        arr2 = new Map();
        let _this = this;
      if (row.linkTableId) {
        if (row.dialogSearchColumnIds && !row.dialogSearchColumn&&row.dialogSearchColumnNames) {
          let arr = row.dialogSearchColumnNames.split(",");
          row.dialogSearchColumnIds.split(",").forEach((t, i) => {
            arr1.set(Number(t), {
              columnId: Number(t),
              columnName: arr[i],
            });
          });
        } else if (row.dialogSearchColumn) {
          arr1 = row.dialogSearchColumn;
        }
        if (row.dialogListColumnIds && !row.dialogListColumn&& row.dialogListColumnNames) {
          let arr = row.dialogListColumnNames.split(",");
          row.dialogListColumnIds.split(",").map((t, i) => {
            arr2.set(Number(t), {
              columnId: Number(t),
              columnName: arr[i],
            });
          });
        } else if (row.dialogListColumn) {
          arr2 = row.dialogListColumn;
        }
        _this.$set(_this, "relevanceForm", {
          linkTableId: row.linkTableId,
          // 是否生成 单选 Dialog, 0 => 不生成, 1 => 生成
          singleSelection: Number(row.singleSelection),
          // dialog 搜索字段ids, 多个使用逗号拼接
          dialogSearchColumn: arr1,
          // dialog 列表字段ids, 多个使用逗号拼接
          dialogListColumn: arr2,
          columnName: row.columnName,
        });
        if (row.fieldMapString.indexOf('{') == -1) {
          array = row.fieldMapString.split(",").map((t) => {
            let arr = t.split(":");
            return {
              aid: Number(arr[0]),
              bid: Number(arr[1]),
            };
          });
        } else if(row.fieldMapString) {
          console.log(row.fieldMapString);
          array = JSON.parse(row.fieldMapString).map((t) => {
            return {
              aid: t.currentTableFileId || t.customFieldName || '',
              bid: t.linkTableFieldId,
              alias:t.tableFileAlias || t.customFileComment
            };
          });
          console.log(array);
        }
      } else {
        _this.relevanceForm.columnName = row.columnName;
      }
      _this.dialogSearchColumn = [...arr1].map((item) => item[1]);
      _this.dialogListColumn = [...arr2].map((item) => item[1]);
      _this.$set(_this, "fieldMapList", array);

      _this.dialogVisible = true;
      // console.log(_this);
    },
    // 获取表数据
    getToolList() {
      genAllList().then((res) => {
        this.tableOptions = res.data;
      });
    },
    /* 弹窗内信息提交 */
    subDialogForm() {
      this.cloumns = this.cloumns.map((t) => {
        // console.log(this.relevanceForm.dialogListColumn);
        if (t.columnName == this.relevanceForm.columnName) {
          return {
            ...t,
            ...this.relevanceForm,
            multipleSelections: this.relevanceForm.singleSelection ? 0 : 1,
            dialogSearchColumnIds: this.dialogSearchColumn
              .map((item) => item.columnId)
              .join(),
            dialogListColumnIds: this.dialogListColumn
              .map((item) => item.columnId)
              .join(","),
            dialogListColumn: this.relevanceForm.dialogListColumn,
            dialogSearchColumn: this.relevanceForm.dialogSearchColumn,
            fieldMapString: JSON.stringify(this.fieldMapList
              .map((t) => {
                if(typeof t.aid == 'string'){// 自定义
                  return {
                    fieldType: 20,
                    linkTableFieldId: t.bid,
                    customFieldName: t.aid,
                    customFileComment:t.alias
                  }
                } else {
                  return {
                    fieldType: 10,
                    currentTableFileId:t.aid,
                    linkTableFieldId: t.bid,
                    tableFileAlias: t.alias
                  }
                }
              }))
          };
        } else {
          return t;
        }
      });
      console.log(this.cloumns);
      this.dialogVisible = false;
    },
    // 新增映射字段
    addFiledMap() {
      this.fieldMapList.push({ aid: "", bid: "",alias:'' });
    },
    // 删除映射字段
    handleDelete(i, row) {
      this.fieldMapList.splice(i, 1);
    },
    // 关闭弹窗
    closeDialog() {
      this.dialogVisible = false;
      this.relevanceForm.linkTableId = "";
      this.resetForm();
    },
    // 重置选择字段弹窗表单
    resetForm() {
      this.relevanceForm.singleSelection = 1;
      this.relevanceForm.multipleSelections = 0;
      this.relevanceForm.dialogSearchColumn = new Map();
      this.relevanceForm.dialogListColumn = new Map();
      this.dialogSearchColumn = [];
      this.dialogListColumn = [];
    },
  },
  mounted() {
    this.resetForm();
    this.getToolList();
    const el = this.$refs.dragTable.$el.querySelectorAll(
      ".el-table__body-wrapper > table > tbody"
    )[0];
    const sortable = Sortable.create(el, {
      handle: ".allowDrag",
      onEnd: (evt) => {
        const targetRow = this.cloumns.splice(evt.oldIndex, 1)[0];
        this.cloumns.splice(evt.newIndex, 0, targetRow);
        for (let index in this.cloumns) {
          this.cloumns[index].sort = parseInt(index) + 1;
        }
      },
    });
  },
};
</script>

<style lang="scss" scoped>
.select-text {
  cursor: pointer;
  &:hover {
    color: #3F71E4;
  }
}
.tags {
  .el-tag {
    margin-right: 10px;
  }
}
</style>
