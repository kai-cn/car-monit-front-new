<template>
  <div class="editTable">
    <!-- 表格标题 -->
    <template v-if="title.show">
      <div class="table-header">
        <template v-if="title.list && title.list.length">
          <div class="table-title-slot">
            <template v-for="(item, t) in title.list">
              <template v-if="item.render">
                <titleDom :render="item.render" :method="item.method" :key="t"></titleDom>
              </template>
              <template v-else>
                <template v-if="item.filter !== undefined">
                  <el-button v-if="item.filter()" :plain="item.plain || true" :type="item.type || 'primary'" :size="item.size || 'medium'" :icon="item.icon || ''" :key="t" @click.native.prevent="item.method" :disabled="item.disabled || false">
                    {{item.label}}
                  </el-button>
                </template>
                <template v-else>
                  <el-button :plain="item.plain" :type="item.type || 'primary'" :size="item.size || 'medium'" :icon="item.icon || ''" :key="t" @click.native.prevent="item.method" :disabled="item.disabled || false">
                    {{item.label}}
                  </el-button>
                </template>
              </template>
            </template>
          </div>
        </template>
      </div>
    </template>
    <!-- 表格标题 end -->
    <!-- 表格数据 -->
    <template v-if="show">
      <div class="flex-scroll flex-column zistyle">
        <el-table :data="list" ref="editTable" :key="EditTableKey" :stripe="stripe" :show-summary="showSummary.show" :sum-text="showSummary.text" :summary-method="showSummary.method"
          style="width: 100%;max-height:100%;" highlight-current-row header-cell-class-name="default-bg" @selection-change="handleSelectionChange" @cell-click="handleCellClick"
          @row-click="handleRowClick" :height="height">

          <template v-if="isMultiple">
            <el-table-column v-if="isMultiple" :resizable="resizable" type="selection" width="45" align="center"></el-table-column>
          </template>
          <template v-else-if="radio">
            <el-table-column label="" width="45" align="center" :resizable="resizable">
              <template v-slot="scope">
                <el-radio v-model="radioVal" style="color:#fff!important" :label="scope.row[radio]" @change.native="radioCurrentChange($event,scope.row)">
                </el-radio>
              </template>
            </el-table-column>
          </template>
          <el-table-column v-if="typeIndex" type="index" width="55" align="center" :index="indexMethod" :resizable="resizable" label="序号"></el-table-column>
          <template v-for="(col, c) in tableHeader">
            <template v-if="col.show">
              <template v-if="col.editTable">
                <el-table-column :resizable="resizable" v-if="col.type === 'number'" :prop="col.slot? null : col.name || col.label" :key="c" :label="col.label" :min-width="col.minWidth"
                  :align="col.align || align" :type="col.type" :sortable="col.sortable" :show-overflow-tooltip="col.overflowTool" :width="col.width">
                  <template v-slot="scope">
                    <!-- @param{isNegativeNumber 是否允许负数{boolean} 默认不传 不允许负数出现 -->
                    <el-input type="number" v-if="col.isNegativeNumber" @focus="focusFn(scope)" @blur="blurFn(scope)" @input="inputFn(scope)" @change="inputChangeFn(scope,col.name)"
                      v-model="scope.row[col.name]" :placeholder="col.placeholder || ''" />
                    <el-input type="number" v-else @focus="focusFn(scope)" @blur="blurFn(scope)" @input="inputFn(scope)" @keydown.native="inputlimitNumber" @change="inputChangeFn(scope,col.name)"
                      v-model.number="scope.row[col.name]" :placeholder="col.placeholder || ''" />
                  </template>
                </el-table-column>
                <el-table-column :resizable="resizable" v-else-if="col.type === 'textarea'" :prop="col.slot? null : col.name || col.label" :key="c" :label="col.label" :min-width="col.minWidth"
                  :align="col.align || align" :type="col.type" :sortable="col.sortable" :show-overflow-tooltip="col.overflowTool" :width="col.width">
                  <template v-slot="scope">
                    <el-input type="textarea" @focus="focusFn(scope)" @blur="blurFn(scope)" @input="inputFn(scope)" v-model="scope.row[col.name]" :placeholder="col.placeholder || ''" />
                  </template>
                </el-table-column>
                <el-table-column :resizable="resizable" v-else :prop="col.slot? null : col.name || col.label" :key="c" :label="col.label" :min-width="col.minWidth" :align="col.align || align"
                  :type="col.type" :sortable="col.sortable" :show-overflow-tooltip="col.overflowTool" :width="col.width">
                  <template v-slot="scope">
                    <el-input type="text" @focus="focusFn(scope)" @blur="blurFn(scope)" @input="inputFn(scope)" v-model="scope.row[col.name]" :placeholder="col.placeholder || ''" />
                  </template>
                </el-table-column>
              </template>

              <!-- 下拉 -->
              <el-table-column :resizable="resizable" v-else-if="col.selectTable && col.selectTable.show" :prop="col.slot? null : col.name || col.label" :key="c" :label="col.label"
                :min-width="col.minWidth" :align="col.align || align" :type="col.type" :sortable="col.sortable" :show-overflow-tooltip="col.overflowTool" :width="col.width">
                <template v-slot="scope">
                  <el-select v-model="scope.row[col.name]" @change="selectChange(scope)" :filterable="col.selectTable.filterable || false" :placeholder="col.placeholder || ''">
                    <el-option v-for="(dictItem,dictIndex) in col.selectTable.Dict" :key="dictIndex" :label="dictItem.dictLabel" :value="dictItem.dictValue"></el-option>
                  </el-select>
                </template>
              </el-table-column>
              <!-- 树形结构  开始-->
               <el-table-column :resizable="resizable" v-else-if="col.selectTreeselect && col.selectTreeselect.show" :prop="col.slot? null : col.name || col.label" :key="c" :label="col.label"
                :min-width="col.minWidth" :align="col.align || align" :type="col.type" :sortable="col.sortable" :show-overflow-tooltip="col.overflowTool" :width="col.width">
                <template v-slot="scope">
                   <Treeselect appendToBody="true" z-index="9999999" v-model="scope.row[col.name]"  :options="deptOptions" placeholder="请选择处理单位"></Treeselect>
                 
                </template>
              </el-table-column>
              <!--树形结构  结束 -->
              <el-table-column :resizable="resizable" v-else-if="col.dateTable && col.dateTable.show" :prop="col.slot? null : col.name || col.label" :key="c" :label="col.label"
                :min-width="col.minWidth" :align="col.align || align" :type="col.type" :sortable="col.sortable" :show-overflow-tooltip="col.overflowTool" :width="col.width">
                <template v-slot="scope">
                  <el-date-picker style="width:100%;min-width:120px;" v-model="scope.row[col.name]" align="right" type="date" :placeholder="col.placeholder || '选择日期'" :picker-options="pickerOptions"
                    value-format="yyyy-MM-dd">
                  </el-date-picker>

                </template>
              </el-table-column>
              <el-table-column :resizable="resizable" v-else-if="col.switchTable && col.switchTable.show" :prop="col.slot? null : col.name || col.label" :key="c" :label="col.label"
                :min-width="col.minWidth" :align="col.align || align" :type="col.type" :sortable="col.sortable" :show-overflow-tooltip="col.overflowTool" :width="col.width">
                <template v-slot="scope">
                  <el-switch v-model="scope.row[col.name]" @change="switchChange(scope)" :active-text="col.switchTable.activeText" :inactive-text="col.switchTable.inactiveText"
                    :active-color="col.switchTable.activeColor || '#13ce66'" :inactive-color="col.switchTable.inactiveColor || '#ff4949'" :active-value="col.switchTable.activeValue || ''"
                    :inactive-value="col.switchTable.inactiveValue" />

                </template>
              </el-table-column>
              <el-table-column :resizable="resizable" v-else-if="col.textarea && col.textarea.show" :prop="col.slot? null : col.name || col.label" :key="c" :label="col.label" :min-width="col.minWidth"
                :align="col.align || align" :type="col.type" :sortable="col.sortable" :show-overflow-tooltip="col.overflowTool" :width="col.width">
                <template v-slot="scope">
                  <el-input type="textarea" v-model="scope.row[col.name]" :rows="{minRows: 2,maxRows:5}" :placeholder="col.placeholder || ''" />
                </template>
              </el-table-column>
              <el-table-column :resizable="resizable" v-else :prop="col.slot? null : col.name || col.label" :key="c" :label="col.label" :min-width="col.minWidth" :align="col.align || align"
                :type="col.type" :sortable="col.sortable" :show-overflow-tooltip="col.overflowTool" :width="col.width">
                <template v-if="col.children">
                  <el-table-column v-for="(ch,o) in col.children" :key="o" :label="ch.label" :prop="ch.name || ch.label" :min-width="col.minWidth" :width="width" align="center"></el-table-column>
                </template>
                <template v-slot="scope">
                  <template v-if="col.render">
                    <expand-dom :column="col" :row="scope.row" :render="col.render"></expand-dom>
                  </template>
                  <template v-else-if="col.formatter && col.method">
                    <el-button :type="col.type || 'text'" :size="col.size || 'medium'" @click.native.prevent="col.method(scope.row)">{{col.formatter(scope.row, col)}}</el-button>
                  </template>
                  <template v-else>
                    <template v-if="col.formatter">
                      <span v-html="col.formatter(scope.row, col)"></span>
                    </template>
                    <template v-else-if="col.method">
                      <el-button :type="col.type || 'text'" :size="col.size || 'medium'" @click.native.prevent="col.method(scope.row)">{{scope.row[col.name]}}</el-button>
                    </template>
                    <template v-else>
                      <span>{{scope.row[col.name]}}</span>
                    </template>
                  </template>

                </template>
              </el-table-column>
            </template>
          </template>
          <!-- 按钮操作组 -->
          <el-table-column :resizable="true" v-if="operates.show && operates.list.length" label="操作" align="center" :fixed="operates.fixed" :width="operates.width">
            <template v-slot="scope">
              <div>
                <template v-for="(btn, key) in operates.list">
                  <template v-if="btn.filter">
                    <el-button :type="btn.type" :class="btn.class" :size="btn.type || 'medium'" :icon="btn.icon" :disabled="btn.disabled" :plain="btn.plain"
                      @click.native.prevent="btn.method(scope.$index, scope.row)" :key="key" v-if="btn.filter(scope.row)">
                      <template v-if="btn.svg">
                        <svg-icon :icon-class="btn.svg"></svg-icon>
                      </template>
                      {{ btn.label }}
                    </el-button>
                  </template>
                  <template v-else>
                    <el-button :type="btn.type" :class="btn.class" :size="btn.type || 'medium'" :icon="btn.icon" :disabled="btn.disabled" :plain="btn.plain"
                      @click.native.prevent="btn.method(scope.$index, scope.row)" :key="key">
                      <template v-if="btn.svg">
                        <svg-icon :icon-class="btn.svg"></svg-icon>
                      </template>
                      {{ btn.label }}
                    </el-button>
                  </template>
                </template>
                <template v-if="isDropDown.show && isDropDown.list.length > 0 && isDropDown.filter(scope.row)">
                  <el-dropdown>
                    <span class="el-dropdown-link">
                      更多<i class="el-icon-arrow-down el-icon--right"></i>
                    </span>
                    <el-dropdown-menu slot="dropdown">
                      <template v-for="(btn, key) in isDropDown.list">
                        <template v-if="btn.filter">
                          <el-dropdown-item v-if="btn.filter(scope.row)" :disabled="btn.disabled" :key="key" :class="btn.class" @click.native.prevent="btn.method(scope.$index, scope.row,key)">
                            {{ btn.label }}
                          </el-dropdown-item>
                        </template>
                        <template v-else>
                          <el-dropdown-item :disabled="btn.disabled" :key="key" :class="btn.class" @click.native.prevent="btn.method(scope.$index, scope.row,key)">{{ btn.label }}</el-dropdown-item>
                        </template>
                      </template>
                    </el-dropdown-menu>
                  </el-dropdown>
                </template>

              </div>

            </template>

          </el-table-column>
          <!-- 按钮操作组 end-->
        </el-table>
      </div>
    </template>
    <!-- 表格数据 end-->
    <!-- 分页 -->
    <template v-if="total">
      <el-pagination @size-change="handleSizeChange" background :total="total" :current-page="listQuery.page" :page-sizes="[10, 20, 30, 40,200]" :page-size="listQuery.pageSize" :pager-count="5"
        layout="->,total,sizes,prev,pager,next,jumper" @current-change="handleCurrentChange" class="pagination">
        <!-- <slot>
          <span class="pagination__count">{{pageCount}}</span>
        </slot> -->
      </el-pagination>
    </template>
    <!-- 分页 end -->
  </div>
</template>

<script>
import { treeselect } from "@/api/system/dept";
import Treeselect from "@riophae/vue-treeselect";
import "@riophae/vue-treeselect/dist/vue-treeselect.css";
export default {
  props: {
    height: {
      type: String,
      //   default: '100%'
    },
    row: {

    },
    // 是否开启斑马纹
    stripe: {
      type: Boolean,
      default: false
    },
    // 是否底部开启合计
    showSummary: {
      type: Object,
      default() {
        return {
          show: false,
          text: '合计',
          method: (data) => { }
        }
      }
    },
    show: {
      type: Boolean,
      default: true
    },
    list: {
      type: Array,
      default() {
        return []
      }
    }, // 表格数据
    align: {
      type: String,
      default: 'center'
    }, // 对齐方式
    isMultiple: {
      type: Boolean,
      default: false
    }, // 是否多选
    typeIndex: {

    },
    radio: {}, // 单选唯一标示符
    tableHeader: {
      type: Array,
      default() {
        return [
          { label: '', name: '', selectTable: { show: false, Dict: [] } }
        ]
      }
    }, // 表头
    listQuery: {
      type: Object,
      default() {
        return {
          page: 1,
          pageSize: 10
        }
      }
    }, // 分页参数
    total: {
      type: Number
    }, // 总数
    operates: {
      type: Object,
      default() {
        return {
          show: false,
          width: 150,
          fixed: false,
          list: []
        }
      }
    },
    // 是否开启更多
    isDropDown: {
      type: Object,
      default() {
        return {
          show: false,
          filter: function () { },
          list: []
        }
      }
    },
    // 列操作按钮
    title: {
      type: Object,
      default() {
        return {
          show: true,
          align: 'left',
          label: '',
          list: []
        }
      }
    } // 表格标题
  },
  data() {
    return {
      EditTableKey: Math.floor(Math.random(10) * 10000) + new Date().getTime(),
      resizable: true,
      radioVal: null,
      deptOptions: [], // 单位数组
      pickerOptions: {
        // disabledDate(time) {
        //   return time.getTime() > Date.now();
        // },
        shortcuts: [{
          text: '今天',
          onClick(picker) {
            picker.$emit('pick', new Date());
          }
        }, {
          text: '昨天',
          onClick(picker) {
            const date = new Date();
            date.setTime(date.getTime() - 3600 * 1000 * 24);
            picker.$emit('pick', date);
          }
        }, {
          text: '一周前',
          onClick(picker) {
            const date = new Date();
            date.setTime(date.getTime() - 3600 * 1000 * 24 * 7);
            picker.$emit('pick', date);
          }
        }]
      }
    }
  },
  created() {
    // 查询单位
    treeselect().then(response => {
      this.deptOptions = response.data;
    });
  },
  components: {
    Treeselect,
    expandDom: {
      functional: true,
      props: {
        row: Object,
        render: Function,
        index: Number,
        column: {
          type: Object,
          default: null
        }
      },
      render: (h, ctx) => {
        const params = {
          row: ctx.props.row,
          index: ctx.props.index
        }
        if (ctx.props.column) params.column = ctx.props.column
        return ctx.props.render(h, params)
      }
    },
    titleDom: {
      functional: true,
      props: {
        render: Function,
        method: Function
      },
      render: (h, ctx) => {
        return ctx.props.render(h, ctx.props)
      }
    }
  },
  computed: {
    pageCount() {
      let count = this.total
      return `共${count}条`
    }
  },
  methods: {
    refreshTableKey() {
      this.EditTableKey = Math.floor(Math.random(10) * 10000) + new Date().getTime()
    },
    indexMethod(index) {
      return (this.listQuery.page - 1) * this.listQuery.pageSize + index + 1;
    },
    focusFn(scope) {
      this.$emit('focusFn', scope)
    },
    inputFn(scope) {
    //   let { $index, column, row } = scope
      this.$emit('inputFn', scope)
    },
    inputChangeFn(scope, columnName) {
      this.$emit('inputChangeFn', scope)
    },
    inputlimitNumber(e) {
      let key = e.key
      if (key === 'e' || key === '-' || key === '+' || key === 'Shift') {
        e.returnValue = false
        return false
      }
      return true
    },
    blurFn(scope) {
      this.$emit('blurFn', scope)
    },
    selectChange(scope) {
      this.$emit('selectChange', scope)
    },
    switchChange(scope) {
      this.$emit('switchChange', scope)
    },
    toggleSelection(rows) {
      rows.forEach(row => {
        setTimeout(() => {
          this.$refs.editTable.toggleRowSelection(row)
        }, 1000)
      })
    },
    // 单行选中
    radioCurrentChange(e, val) {
      if (val) {
        this.radioVal = val[this.radio]
      } else {
        this.radioVal = null
      }
      this.$emit('radioCurrentChange', val)
    },
    // 切换页码
    handleCurrentChange(index) {
      this.listQuery.page = index
      this.$emit('handleCurrentChange', index)
    },
    handleSizeChange(size) {
      this.listQuery.pageSize = size
      this.$emit('handleSizeChange', size)
    },
    // 多行选中
    handleSelectionChange(val) {
      this.$emit('handleSelectionChange', val)
    },
    // 点击选择某个单元格
    handleCellClick(row, column, cell, event) {
      // console.log(row, column, cell, event)
      this.$emit('handlecellClick', row, column)
    },
    // 点击选择某行
    handleRowClick(row, column, cell, event) {
      this.$refs.editTable.toggleRowSelection(row)
      this.$emit('handleRowClick', row, column)
    }
  }
}
</script>

<style lang="scss">
.deptOptions_box{
  height: 40px;
  width: 100%;
  position: relative;
}
.editTable {
  .thead {
    box-shadow: 0px 1px 0px 0px #dee6ee;
  }
  .table-header {
    margin: 0 0 10px;
  }
  .el-dropdown {
    cursor: pointer;
  }
  th {
    background: #eaedf2;
    color: #2f3136;
    &.gutter {
      display: table-cell !important;
    }
    &.cell {
      padding-top: 1px;
      padding-bottom: 1px;
    }
  }
  .el-button {
    padding: 6px 20px;
    &.el-button--text {
      padding: 6px 6px !important;
    }
  }
  .pagination__count {
    font-weight: 500;
  }
  // 解决复选框错位问题
  .el-table-column--selection .cell {
    padding-left: 14px !important;
    padding-right: 14px !important;
  }
  .zistyle {
    // box-shadow: 0px 0px 10px rgb(0 0 0 / 18%);
    // margin: 0 3px;
  }
}
.Pop-ups-form{
  .Pop-ups-form-data{
    .cell-row-box{
      .editTable{
        tr {
          td{
            padding: 6px 0 !important;
          }
        }
    }
    }
    
  }
}
</style>
