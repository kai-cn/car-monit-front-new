<template>
  <div>
    <!-- 供代码生成关联表使用-单选 -->

    <el-dialog append-to-body :close-on-click-modal="false" :title="title" :visible.sync="show" width="1000px" :before-close="beforeClose" @opened="open">
      
      <el-form v-if="searchBoxShow" @submit.native.prevent  ref="componentsDialogQueryForm" :inline="true" label-width="auto">
        <el-form-item v-for="(item, key) in queryParamsPropCopy" :label="item.label" :prop="item.name" :key="key">
          <template v-if="item.type === 'time'">
            <el-time-picker class="fixedItemWidth" clearable value-format="HH:ss:mm" format="HH:ss:mm" v-model="queryParams[item.name]" :picker-options="{ selectableRange: '00:00:00 - 23:59:59' }"
              size="small" @change="handleQuery" :placeholder="item.placeholder || ''" placement="bottom-start">
            </el-time-picker>
          </template>
          <template v-else-if="item.type === 'date'">
            <el-date-picker v-model="queryParams[item.name]" class="fixedItemWidth" type="date" size="small" clearable value-format="yyyy-MM-dd" format="yyyy-MM-dd" @change="handleQuery"
              :placeholder="item.placeholder || ''" placement="bottom-start">
            </el-date-picker>
          </template>
          <template v-else-if="item.type === 'dateTime'">
            <el-date-picker v-model="queryParams[item.name]" class="fixedItemWidth" type="datetime" size="small" clearable value-format="yyyy-MM-dd HH:ss:mm" format="yyyy-MM-dd HH:ss:mm"
              @change="handleQuery" :placeholder="item.placeholder || ''" placement="bottom-start">
            </el-date-picker>
          </template>
          <template v-else-if="item.type === 'select'">
            <el-select v-model="queryParams[item.name]" class="fixedItemWidth" size="small" clearable @change="handleQuery" :placeholder="item.placeholder || ''">
              <el-option v-for="(it, k) in transformDict(item.dictName)" :label="it.dictLabel" :value="it.dictValue" :key="k"></el-option>
            </el-select>
          </template>
          <template v-else>
            <el-input v-model="queryParams[item.name]" class="fixedItemWidth" :placeholder="item.placeholder || ''" clearable size="small" @keyup.enter.native="handleQuery" />
          </template>
        </el-form-item>

        <el-form-item>
          <el-button type="primary" icon="el-icon-search" size="mini" @click="handleQuery">搜索</el-button>
          <el-button icon="el-icon-refresh" size="mini" @click="resetQuery">重置</el-button>
        </el-form-item>
      </el-form>
      <xTable ref="compDialogRadioXTableRef" v-bind="fetchList" v-loading="loading" @handleCurrentChange="handleCurrentChange" @handleSizeChange="handleSizeChange"
        @handleRowClick="handleRowClick" />
      <div slot="footer" class="dialog-footer">
        <el-button type="primary" @click="submitForm">确 定</el-button>
        <el-button @click="beforeClose">取 消</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import request from "@/utils/request";
import xTable from "@/components/table/xTable";
import { getTableDic } from "@/utils/index.js"
export default {
  name: "componentsDialogCheckbox",
  components: { xTable },
  props: {
    // 单选唯一标识符
    radioMark:{
        type:String,
        default:'id',
        require:true
    },
    title: {
      type: String,
      default: "选择",
    },
    /**
     * @defaultValue type {input|textarea|time|date|dateTime|select}
     * @param {label:string;name:string;placeholder:string;type:type;dictName:string}[]
     */
    queryParamsProp: {
      type: Array,
      default: function () {
        return [{ label: "主键", name: "id", placeholder: "", type: "", dictName: "" }];
      },
    },
    req: {
      type: Object,
      require: true,
      default: function () {
        return {
          url: "/",
          method: "get",
        };
      },
    },
    tableHeader: {
      type: Array,
      default: function () {
        return [
          {
            label: "主键",
            name: "id",
            width: 100,
            overflowTool: true,
          },
        ];
      },
    },
    show: {
      type: Boolean,
      require: true,
      default: false,
    },
  },

  data() {
    return {
      queryParamsPropCopy: [],
      tableHeaderCopy: [],
      /**
       * 所有字典存放处
       * @param {[key]:string;value:<dictLabel:string;dictValue:string;>[]}
       */
      AllDict: {},
      searchBoxShow: true,
      // 遮罩层
      loading: false,
      // 选中对象
      selectionObj:{},
      defaultProps: {
        children: "children",
        label: "label",
      },
      // 查询参数
      queryParams: {},
      fetchList: {
        rightTool: false,
        list: [],
        isMultiple: false,
        radio: '',
        typeIndex: true,
        tableHeader: [],
        listQuery: {
          page: 1,
          pageSize: 10,
        },
        total: 0,
        operates: {
          show: false,
        },
        title: {
          show: false,
        },
      },
    };
  },

  created() {
    this.queryParamsPropCopy = Array.from(this.queryParamsProp)
    this.tableHeaderCopy = Array.from(this.tableHeader)

    this.initDict();
    this.initDataParams();
    this.initTable()
  },
  mounted() { },
  methods: {
    open() {
      this.resetQuery();
    },
    /**
     * 根据 queryParamsPropCopy tableHeaderCopy 便利出所有带字典的字段并且通请求接口返回字典到 AllDict
     */
    initDict() {
      let arr = [].concat(this.queryParamsPropCopy, this.tableHeaderCopy)
      let s = new Set()
      for (let i = 0; i < arr.length; i++) {
        if (arr[i].type === 'select') {
          s.add(arr[i].dictName)
        }
      }
      if (s.size > 0) {
        this.getDictMore([...s].join(',')).then((res) => {
          if (res.code === 200) {
            this.AllDict = res.data
          }
        });
      }
    },
    /**
     * 初始化搜索条件查询字段
     */
    initDataParams() {
      let arr =  this.queryParamsPropCopy;
      if (arr.length > 0) {
        this.searchBoxShow = true;
        let _this = this;
        for (let i = 0; i < arr.length; i++) {
          let key = arr[i].name;
          _this.$set(_this.queryParams, key, null);
        }
      } else {
        this.searchBoxShow = false;
      }
    },
    initTable(){
        this.fetchList.radio = this.radioMark
        this.initDataTableHeader()
    },
    /**
     * 初始化表头
     */
    initDataTableHeader() {
      let arr = this.tableHeaderCopy;
      if (arr.length > 0) {
        this.fetchList.tableHeader = arr.map((item) => {
          item.show = true;
          if (item?.type === "select") {
            item.formatter = (row) => {
              return getTableDic(this.AllDict[item.dictName], row[item.name]);
            }
          }
          return item;
        });
      }
    },
    getList() {
      let url = this.req.url;
      let method = this.req.method;
      this.loading = true;
      let query = Object.assign(
        { ...this.queryParams },
        {
          pageNum: this.fetchList.listQuery.page,
          pageSize: this.fetchList.listQuery.pageSize,
        }
      );
      request({
        url,
        method,
        params: query,
      }).then((response) => {
        this.fetchList.list = response.rows;
        this.fetchList.total = response.total;
        this.loading = false;
      });
    },
    /** 搜索按钮操作 */
    handleQuery() {
      this.fetchList.listQuery.page = 1;
      this.getList();
    },
    /** 重置按钮操作 */
    resetQuery() {
      this.resetForm("componentsDialogQueryForm");
      this.handleQuery();
    },
    // 选框选中数据
    handleRowClick(obj) {
      this.selectionObj = obj;
    },
    // 每页数
    handleSizeChange(val) {
      this.fetchList.listQuery.pageSize = val;
      this.handleQuery();
    },
    // 当前页
    handleCurrentChange(val) {
      this.fetchList.listQuery.page = val;
      this.getList();
    },
    /**
     * 根据字典key从 AllDict 返回对应的字典数组
     * @param { string } k 字典key名称
     */
    transformDict(k) {
      if (k in this.AllDict) {
        return this.AllDict[k];
      }
      return [];
    },
    /** 提交按钮 */
    submitForm() {
      if (Object.keys(this.selectionObj).length > 0) {
        this.$emit("getSelectData", this.selectionObj);
      } else {
        this.msgWarning("请选择一条!");
      }
    },
    beforeClose() {
        this.$emit("beforeClose");
        
    },
  },
};
</script>
<style scoped>
::v-deep .fixedItemWidth {
  width: 220px;
}
</style>
