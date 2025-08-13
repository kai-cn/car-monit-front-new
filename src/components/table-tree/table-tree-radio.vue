<template>
  <div class="table-tree">
    <div>
      <el-input v-model="name" placeholder="请输入部门名称" clearable size="small" prefix-icon="el-icon-search" style="margin-bottom: 20px" />
    </div>
    <div class="tree-box">
      <div style="min-width: max-content;">
        <el-tree :data="list" :props="defaultProps" :expand-on-click-node="false" :filter-node-method="filterNode" ref="tree" default-expand-all @node-click="handleNodeClick" />
      </div>
    </div>
  </div>
</template>

<script>

export default {
  name: 'tableTreeRadio',
  emits: ['change'],
  props: {
    fetchApi: {
      type: Function,
    },
    defaultProps: {
      type: Object,
      default: () => {
        return {
          children: "children",
          label: "label"
        }
      }
    },
    value: {
      type: [String, Number],
    },
    valueKey: {
      type: String,
      default: 'id'
    },
  },
  model: {
    prop: 'value',
    event: 'change'
  },
  data() {
    return {
      list: undefined,
      name: ''
    }
  },
  watch: {
    name(val) {
      this.$refs.tree.filter(val);
    }
  },
  methods: {
    // 筛选节点
    filterNode(value, data) {
      if (!value) return true;
      return data.label.indexOf(value) !== -1;
    },
    // 节点单击事件
    handleNodeClick(data) {
      this.$emit('change', data[this.valueKey])
    },
    getList() {
      if (this.fetchApi) {
        this.fetchApi().then(response => {
          this.list = response.data;
        });
      }
    }
  },
  created() {
    this.getList();
  }
}
</script>

<style scoped lang="scss">
.table-tree {
  padding-right: 15px;
  box-sizing: border-box;
  height: 100%;
  width: 100%;
  overflow: hidden;
  display: flex;
  flex-direction: column;

  .tree-box {
    flex: 1;
    overflow: auto;
  }
}
</style>
