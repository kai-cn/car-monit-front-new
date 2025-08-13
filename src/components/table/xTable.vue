<template>
  <div class="xtable" :class="xTableClass">
    <!-- 表格标题 -->
    <template v-if="title.show">
      <div class="table-header">
        <template v-if="title.list && title.list.length">
          <div class="table-title-slot" :class="title.align">
            <template v-for="(item, t) in title.list">
              <template v-if="item.render">
                <titleDom :render="item.render" :method="item.method" :key="t"></titleDom>
              </template>
              <template v-else>
                <template v-if="!item.show"> </template>
                <template v-else>
                  <template v-if="item.formatter">
                    <el-button v-if="item.hasPermi" plain v-hasPermi="item.hasPermi" :type="item.type || 'primary'" :size="item.size || 'small'" :disabled="item.disabled" :icon="item.icon" :key="t"
                      @click.native.prevent="item.method">
                      <template v-if="item.svg">
                        <svg-icon :icon-class="item.svg"></svg-icon>
                      </template>
                      {{ item.label }}
                    </el-button>

                    <el-button v-else-if="item.formatter()" plain :type="item.type || 'primary'" :size="item.size || 'small'" :disabled="item.disabled" :icon="item.icon" :key="t"
                      @click.native.prevent="item.method">
                      <template v-if="item.svg">
                        <svg-icon :icon-class="item.svg"></svg-icon>
                      </template>
                      {{ item.label }}
                    </el-button>
                  </template>
                  <template v-else>
                    <el-button v-if="item.hasPermi" plain :size="item.size || 'small'" v-hasPermi="item.hasPermi" :type="item.type || 'primary'" :disabled="item.disabled" :icon="item.icon" :key="t"
                      @click.native.prevent="item.method">
                      <template v-if="item.svg">
                        <svg-icon :icon-class="item.svg"></svg-icon>
                      </template>
                      {{ item.label }}
                    </el-button>
                    <el-button v-else plain :type="item.type || 'primary'" :size="item.size || 'small'" :icon="item.icon" :key="t" :disabled="item.disabled" @click.native.prevent="item.method">
                      <template v-if="item.svg">
                        <svg-icon :icon-class="item.svg"></svg-icon>
                      </template>
                      {{ item.label }}
                    </el-button>
                  </template>
                </template>
              </template>
            </template>
          </div>
        </template>
        <div class="fun-box" v-if="rightTool">
          <template v-if="rightTool === 'slot'">
            <slot name="rightTool"></slot>
          </template>
          <div v-else>
            <el-button @click="refresh">刷新</el-button>
          </div>
        </div>
      </div>
    </template>
    <!-- 表格标题 end -->
    <!-- 表格数据 -->
    <template v-if="show">
      <div class="flex-scroll flex-column zistyle">
        <el-table stripe :data="list" ref="xTable" :key="xtableKey" :show-summary="showSummary.show" :sum-text="showSummary.text" :summary-method="showSummary.method" :border="border"
          style="width: 100%; max-height: 100%; margin-bottom: 20px" highlight-current-row header-cell-class-name="default-bg" @selection-change="handleSelectionChange" @cell-click="handleCellClick"
          @row-click="handleRowClick" @sort-change="sortChange" :row-key="treeTable.key" :height="height" :tree-props="treeTable.treeProps" :default-expand-all="treeTable.defaultExpandAll"
          :expand-row-keys="treeTable.expandRowKeys" :cell-style="cellStyle">
          <template v-if="isMultiple">
            <el-table-column :selectable="(row, index) => !row.disabled" v-if="isMultiple" :fixed="fixedMultiple" :resizable="resizable" type="selection" width="45" align="left"></el-table-column>
          </template>
          <template v-else-if="radio">
            <el-table-column label="" width="35" align="left" :resizable="resizable">
              <template v-slot="scope">
                <el-radio v-model="radioVal" style="color: #fff !important" :label="scope.row[radio]" @change.native="radioCurrentChange($event, scope.row)">
                </el-radio>
              </template>
            </el-table-column>
          </template>
          <el-table-column v-if="typeIndex" type="index" :fixed="tableHeaders[0].fixed" :index="indexMethod" align="left" :resizable="resizable" width="55" label="序号"></el-table-column>
          <template v-for="(col, c) in tableHeaders">
            <el-table-column :resizable="resizable" v-if="col.show !== false" :prop="col.slot ? null : col.name || col.label" :key="c" :label="col.label" :min-width="col.minWidth"
              :align="col.align || align" :type="col.type" :sortable="col.sortable" :show-overflow-tooltip="col.overflowTool" :width="col.width" :fixed="col.fixed">
              <template v-slot="scope">
                <template v-if="col.children">
                  <template v-for="(ch, o) in col.children">
                    <el-table-column :key="o" :label="ch.label" :prop="ch.name" :min-width="ch.minWidth" :width="ch.width" align="left">
                      <template v-slot="scope" v-if="ch.popover && ch.popover.show">
                        <el-popover placement="top-start" :title="ch.popover.title || ''" :width="ch.popover.width || 200" trigger="hover" :content="ch.popover.content || ''">
                          <div v-if="ch.popover.formatter" v-html="ch.popover.formatter(scope.row)"></div>
                          <div slot="reference">
                            {{ scope.row[ch.name] }}
                          </div>
                        </el-popover>
                      </template>
                    </el-table-column>
                  </template>
                </template>
                <template v-else-if="col.render">
                  <expand-dom :column="col" :row="scope.row" :render="col.render">
                  </expand-dom>
                </template>
                <template v-else-if="col.formatter && col.method">
                  <div @click.native.prevent="col.method(scope.row,scope.$index)" v-html="col.formatter(scope.row, col)"></div>
                </template>
                <template v-else-if="col.type === 'switch'">
                  <el-switch v-model="scope.row[col.name]" :active-color="col.switchOption.activeColor || '#13ce66'" :inactive-color="col.switchOption.inactiveColor || '#ff4949'"
                    :active-value="col.switchOption.activeValue || true" :inactive-value="col.switchOption.inactiveValue || false" :active-text="col.switchOption.activeText || ''"
                    :inactive-text="col.switchOption.inactiveText || ''" @click.native.stop="(e)=>col.switchOption.click(scope.row, e)"
                    @change.native.stop="(v)=>col.switchOption.change(scope.row, v)">
                  </el-switch>
                </template>
                <template v-else-if="col.formatter">
                  <span v-html="col.formatter(scope.row, col)"></span>
                </template>
                <template v-else-if="col.method">
                  <el-button :type="col.type || 'text'" :size="col.size || 'medium'" @click.native.prevent="col.method(scope.row,scope.$index)">{{ scope.row[col.name] }}</el-button>
                </template>
                <template v-else-if="col.btnList">
                  <template v-for="(i, f) in col.btnList">
                    <el-button plain :key="c + 'iskeymiddle' + f" v-if="i.filter(scope.row, scope.$index, f)" :type="i.type || 'text'" :size="i.size || 'mini'" @click.native.prevent="
                      i.method(scope.row, scope.$index, f)
                    ">
                      {{ i.label }}
                    </el-button>
                  </template>
                </template>
                <template v-else>
                  <span>{{ scope.row[col.name] }}</span>
                </template>
              </template>
            </el-table-column>
          </template>
          <!-- 按钮操作组 -->
          <el-table-column :resizable="true" v-if="operates.show && operates.list.length" label="操作" align="center" :fixed="operates.fixed" :width="operates.width">
            <template v-slot="scope">
              <template v-for="(btn, key) in operates.list">
                <template v-if="btn.filter !== undefined">
                  <el-button :type="btn.type || 'text'" :class="btn.class" :size="btn.size || 'medium'" :icon="btn.icon" :disabled="btn.disabled" :plain="btn.plain" @click.native.prevent="
                        btn.method(scope.$index, scope.row)
                      " :key="key" v-if="btn.filter(scope.row)">
                    <template v-if="btn.svg">
                      <svg-icon :icon-class="btn.svg"></svg-icon>
                    </template>
                    {{ btn.label }}
                  </el-button>
                </template>
                <template v-else-if="btn.filter == undefined">
                  <el-button :type="btn.type || 'text'" :class="btn.class" :size="btn.size || 'medium'" :icon="btn.icon" :disabled="btn.disabled" :plain="btn.plain" @click.native.prevent="
                        btn.method(scope.$index, scope.row)
                      " :key="key">
                    <template v-if="btn.svg">
                      <svg-icon :icon-class="btn.svg"></svg-icon>
                    </template>
                    {{ btn.label }}
                  </el-button>
                </template>
              </template>
              <template v-if="
                    isDropDown.show &&
                    isDropDown.list.length > 0 &&
                    isDropDown.filter(scope.row)
                  ">
                <el-dropdown style="margin-left: 10px">
                  <span class="el-dropdown-link">
                    更多<i class="el-icon-arrow-down el-icon--right"></i>
                  </span>
                  <el-dropdown-menu slot="dropdown">
                    <template v-for="(btn, key) in isDropDown.list">
                      <template v-if="btn.filter">
                        <el-dropdown-item v-if="btn.filter(scope.row)" :disabled="btn.disabled" :key="key" :class="btn.class" @click.native.prevent="
                              btn.method(scope.$index, scope.row)
                            ">
                          {{ btn.label }}
                        </el-dropdown-item>
                      </template>
                      <template v-else>
                        <el-dropdown-item :disabled="btn.disabled" :key="key" :class="btn.class" @click.native.prevent="
                              btn.method(scope.$index, scope.row)
                            ">{{ btn.label }}</el-dropdown-item>
                      </template>
                    </template>
                  </el-dropdown-menu>
                </el-dropdown>
              </template>

            </template>
          </el-table-column>
          <!-- 按钮操作组 end-->
        </el-table>
      </div>
    </template>
    <!-- 表格数据 end-->
    <!-- 分页 -->
    <template v-if="total">
      <el-pagination @size-change="handleSizeChange" background :total="total" :current-page="listQuery.page" :page-sizes="[10, 20, 30, 40, 200]" :page-size="listQuery.pageSize" :pager-count="5"
        layout="->,total,sizes,prev,pager,next,jumper" @current-change="handleCurrentChange" class="pagination">
        <!-- <slot>
          <span class="pagination__count">{{pageCount}}</span>
        </slot> -->
      </el-pagination>
    </template>
    <!-- 分页 end -->

    <!-- 显隐抽屉 -->
    <el-drawer title="列显隐" :visible.sync="drawer">
      <el-transfer :data="tableHeaderCopy" v-model="transferValue" :props="{
          key: 'transferKey',
          label: 'label',
        }" :titles="['隐藏', '显示']" @change="transferChange"></el-transfer>
    </el-drawer>
  </div>
</template>

<script>
export default {
  props: {
    tableType: {
      type: String,
      default: "form", // search or form
    },
    height: {
      type: String,
    },
    cellStyle: {
      //表格内容单元格样式
      type: Object,
    },
    rightTool: {
      // 是否显示右边 显隐按钮组 如果值为slot 则使用slot插槽
      type: [Boolean, String],
      default: true,
    },
    row: {},
    // 是否底部开启合计
    showSummary: {
      type: Object,
      default() {
        return {
          show: false,
          text: "合计",
          method: (data) => { },
        };
      },
    },
    // 如果是 treeTabee的话...
    treeTable: {
      type: Object,
      default() {
        return {
          key: "id", // 列表数据必须有id 当然也可换成其他id
          defaultExpandAll: false, // 是否默认展开全部
          expandRowKeys: [], // 用来展开行的数组 传对应id即可
          treeProps: {
            children: "children",
            hasChildren: "hasChildren",
          },
        };
      },
    },

    show: {
      type: Boolean,
      default: true,
    },
    border: {
      //表格边框
      type: Boolean,
      default: true,
    },
    list: {
      type: Array,
      default() {
        return [];
      },
    }, // 表格数据
    align: {
      type: String,
      default: "left",
    }, // 对齐方式
    isMultiple: {
      type: Boolean,
      default: false,
    },
    fixedMultiple: {
      type: [Boolean, String],
      default: false,
    }, // 是否多选
    typeIndex: {},
    radio: {}, // 单选唯一标示符
    tableHeader: {
      type: Array,
      default() {
        return [];
      },
    }, // 表头
    listQuery: {
      type: Object,
      default() {
        return {
          page: 1,
          pageSize: 10,
        };
      },
    }, // 分页参数
    total: {
      type: Number,
    }, // 总数
    operates: {
      type: Object,
      default() {
        return {
          show: false,
          width: 150,
          fixed: false,
          list: [],
        };
      },
    },
    // 是否开启更多
    isDropDown: {
      type: Object,
      default() {
        return {
          show: false,
          filter: function () { },
          list: [],
        };
      },
    },
    // 列操作按钮
    title: {
      type: Object,
      default() {
        return {
          show: true,
          align: "left",
          label: "",
          list: [],
        };
      },
    }, // 表格标题
  },
  data() {
    return {
      xTableClass: "",
      xtableKey: Math.floor(Math.random(10) * 10000) + new Date().getTime(),
      resizable: true,
      radioVal: null,
      drawer: false,
      tableHeaders: [],
      tableHeaderCopy: [], // 备份表头
      transferValue: [], // 显示列
    };
  },
  created() {
    this.setTableType()
    let arr = this.tableHeader;
    let arrb = [];
    arr.forEach((item, index) => {
      arrb.push({
        transferKey: index,
        disabled: item.disabled ? item.disabled : false,
        ...item,
      });
      if (!item.show) {
      } else {
        // 显示列
        this.transferValue.push(index);
      }
    });
    this.tableHeaderCopy = arrb;
    this.tableHeaders = arrb;
  },
  components: {
    titleDom: {
      functional: true,
      props: {
        render: Function,
        method: Function,
      },
      render: (h, ctx) => {
        return ctx.props.render(h, ctx.props);
      },
    },
  },
  computed: {
    pageCount() {
      let count = this.total;
      return `共${count}条`;
    },
  },
  watch: {
    transferValue: {
      handler: function () {
        this.$nextTick(() => {
          this.$refs.xTable.doLayout();
        });
      },
      deep: true,
    },
    tableType: {
      handler: function () {
        this.setTableType();
      },
      deep: true,
    },
  },
  methods: {
    setTableType() {
      let o = {
        search: () => {
          this.xTableClass = "searchInTable";
        },
        form: () => {
          this.xTableClass = "formInTable";
        },
        home: () => {
          this.xTableClass = "homeTable";
        },
      };
      o[this.tableType]();
    },
    indexMethod(index) {
      return (this.listQuery.page - 1) * this.listQuery.pageSize + index + 1;
    },
    // 清除选中的radio
    clearRadio() {
      this.radioVal = "";
    },
    sortChange(a) {
      console.log(a, "排序");
      this.$emit("sortChange", a);
    },
    doLayoutXTable() {
      this.$refs.xTable.doLayout();
    },
    refreshXTableKey() {
      this.xtableKey =
        Math.floor(Math.random(10) * 10000) + new Date().getTime();
    },
    refresh() {
      this.$emit("handleRefresh");
    },
    // 显隐数据变化执行
    transferChange(a, b, c) {
      let arr = this.tableHeaderCopy;
      this.tableHeaders = arr.filter((item) => {
        for (let i = 0; i < a.length; i++) {
          if (a[i] === item.transferKey) {
            item.show = true;
            return item;
          }
        }
      });
    },
    // 显隐
    showHidden() {
      this.drawer = true;
    },
    toggleSelection(rows) {
      rows.forEach((row) => {
        setTimeout(() => {
          this.$refs.xTable.toggleRowSelection(row);
        }, 1000);
      });
    },
    // 单行选中
    radioCurrentChange(e, val) {
      if (val) {
        this.radioVal = val[this.radio];
      } else {
        this.radioVal = null;
      }
      this.$emit("radioCurrentChange", val);
    },
    // 切换页码
    handleCurrentChange(index) {
      this.listQuery.page = index;
      this.$emit("handleCurrentChange", index);
    },
    handleSizeChange(size) {
      this.listQuery.pageSize = size;
      this.$emit("handleSizeChange", size);
    },
    // 多行选中
    handleSelectionChange(val) {
      this.$emit("handleSelectionChange", val);
    },
    // 点击选择某个单元格
    handleCellClick(row, column, cell, event) {
      // console.log(row, column, cell, event)
      this.$emit("handlecellClick", row, column);
    },
    // 点击选择某行
    handleRowClick(row, column, cell, event) {
      if (!row.disabled) {
        this.$refs.xTable.toggleRowSelection(row);
        this.radioVal = row[this.radio];
        this.$emit("handleRowClick", row, column);
      }
    },

    // 斑马线
    // tabRowClassName({ row, rowIndex }) {
    //   let index = rowIndex + 1;
    //   if (index % 2 == 0) {
    //     return 'warning-row'
    //   }
    // }
  },
};
</script>

<style lang="scss">
.xtable {
  .el-table .warning-row {
    background: #fff3ec;
  }

  .table-header {
    width: 100%;
    margin: 20px 0;
    position: relative;
    &::after {
      content: '';
      display: block;
      clear: both;
    }
    .table-title-slot {
      float: left;
      &.right {
        float: right;
      }
    }
    .fun-box {
      float: right;
    }
  }
  .el-dropdown {
    cursor: pointer;
  }
  .el-table--medium th {
    padding: 10px 0;
  }
  .el-table--medium td {
    padding: 5px 0;
  }
  .el-table--striped .el-table__body tr.el-table__row--striped.current-row td,
  .el-table__body tr.current-row > td {
    // background-color: #ffec8b;
  }

  .el-table--enable-row-hover .el-table__body tr:hover > td {
    background-color: #f5f7f9;
  }
  .pagination {
    // padding-top: 15px;
  }
  .zistyle {
    // box-shadow: 0px 0px 10px rgb(0 0 0 / 18%);
    // margin: 0 3px;
  }
  &.searchInTable {
    background: #fff;
  }
}
.homeTable.xtable {
  .el-table {
    td.el-table__cell {
      padding: 4px 0 !important;
    }
  }
}
</style>
