<template>
  <el-dropdown @command="handleCommand">
    <el-input
      v-model="orgId"
      style="width: 100%;"
      :disabled="datFromDisabled"
      placeholder="请输入录入单位"
      readonly>
    </el-input>
    <el-dropdown-menu slot="dropdown">
      <el-tree :data="deptOptions" :props="defaultProps" :expand-on-click-node="false" :filter-node-method="filterNode" ref="tree" default-expand-all @node-click="handleNodeClick" />
    </el-dropdown-menu>
  </el-dropdown>
</template>
 
<script>
export default {
  props:{
    deptOptions:{
      type: Array,
      default() {
        return [];
      },
    },
    datFromDisabled:{
        type:Boolean,
    },
    orgId:{
        type: String,
        default: "",
    }
  },
  data() {
    return {
     orgId:'',
      data: [
        { id: 1, label: '节点1', children: [{ id: 2, label: '子节点1-1' }] },
        { id: 3, label: '节点2' }
      ],
      defaultProps: {
        children: 'children',
        label: 'label'
      }
    };
  },
  methods: {
    // 筛选节点
    filterNode(value, data) {
      if (!value) return true;
      return data.label.indexOf(value) !== -1;
    },
    // 节点单击事件
    handleNodeClick(data) {
      this.orgId = data.id;
      this.$emit('getOrgId',data.id)
    },
    handleCommand(command) {
      console.log(command); // 处理命令，例如选中节点后的操作
    },
    handleNodeClick(data) {
      this.orgId = data.label; // 更新输入框显示的值
    }
  }
};
</script>
<style lang='scss'>
 .el-dropdown{
    width: 100%;
    position: relative;
 }
</style>