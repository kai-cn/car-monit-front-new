<template>
  <div>
    <el-dialog title="单位选择" :visible.sync="open" width="500px" append-to-body :close-on-click-modal="false">
      <el-tree :data="treeData" :props="defaultProps" :filter-node-method="filterNode" ref="tree" node-key="id" highlight-current default-expand-all @node-click="handleNodeClick" />
      <div slot="footer" class="dialog-footer">
        <el-button type="primary" @click="define">确 定</el-button>
        <el-button @click="cancel">取 消</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import { treeselectNew } from "@/api/system/dept";
export default {
  components: {

  },
  created() {
    this.open = true
    this.getTreeSelect()
  },
  mounted() {
  },
  data() {
    return {
      currentNode: '',
      open: true,
      treeData: [],
      defaultProps: {
        children: 'children',
        label: 'label'
      },
    }
  },
  methods: {
    getTreeSelect() {
      treeselectNew({ flag: 'isUint' }).then(response => {
        this.treeData = response.data;
      });
    },
    filterNode(value, data) {
      if (!value) return true
      return data.label.indexOf(value) !== -1
    },
    handleNodeClick(data) {
      this.currentNode = data
    },
    define() {
      if (this.currentNode.id) {
        let deptObj = { deptId: this.currentNode.id, deptName: this.currentNode.label }
        this.$emit('getDeptData', deptObj)
        this.$emit('cancel')
      } else {
        this.msgWarning('请选中一条数据')
      }
    },
    cancel() {
      this.$emit('cancel')
    }
  },
}
</script>

<style lang='scss'>
</style>
