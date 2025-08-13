<template>
  <div class="app-container">
    <el-form
      @submit.native.prevent
      :model="queryParams"
      ref="queryForm"
      v-show="showSearch"
      :inline="true"
      class="app-form"
    >
      <el-form-item label="租户名称" prop="tenantId">
        <el-input
          v-model="queryParams.tenantId"
          placeholder="请输入租户名称"
          clearable
          size="small"
          style="width: 240px"
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <div>
        <el-button
          type="primary"
          icon="el-icon-search"
          size="mini"
          @click="handleQuery"
          class="search"
          >搜索</el-button
        >
        <el-button icon="el-icon-refresh" size="mini" @click="resetQuery"
          >重置</el-button
        >
      </div>
    </el-form>

    <el-row :gutter="10" class="mb8 button-right">
      <el-col :span="1.5">
        <el-button
          type="primary"
          plain
          icon="el-icon-plus"
          size="mini"
          @click="handleAdd"
          v-hasPermi="['system:tenant:add']"
          >新增</el-button
        >
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="danger"
          plain
          icon="el-icon-delete"
          size="mini"
          :disabled="multiple"
          @click="handleDelete"
          v-hasPermi="['system:tenant:remove']"
          >删除</el-button
        >
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="warning"
          plain
          icon="el-icon-download"
          size="mini"
          @click="handleExport"
          v-hasPermi="['system:tenant:export']"
          >导出</el-button
        >
      </el-col>
      <right-toolbar
        :showSearch.sync="showSearch"
        @queryTable="getList"
      ></right-toolbar>
    </el-row>

    <el-table
      v-loading="loading"
      :data="roleList"
      @selection-change="handleSelectionChange"
      class="app-form"
      style="margin-bottom: 0; padding: 0"
    >
      <el-table-column type="selection" width="55" align="center" />
      <el-table-column
        label="租户名称"
        prop="tenantName"
        :show-overflow-tooltip="true"
        width="150"
      />
      <el-table-column
        label="创建时间"
        align="center"
        prop="createTime"
        width="180"
      >
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.createTime) }}</span>
        </template>
      </el-table-column>
      <el-table-column
        label="操作"
        align="center"
        class-name="small-padding fixed-width"
      >
        <template slot-scope="scope">
          <el-button
            size="mini"
            type="text"
            icon="el-icon-edit"
            @click="handleUpdate(scope.row)"
            v-hasPermi="['system:role:edit']"
            >修改</el-button
          >
          <el-button
            size="mini"
            type="text"
            icon="el-icon-delete"
            @click="handleDelete(scope.row)"
            v-hasPermi="['system:role:remove']"
            >删除</el-button
          >
        </template>
      </el-table-column>
    </el-table>

    <Pagination
      v-show="total > 0"
      :total="total"
      :page.sync="queryParams.pageNum"
      :limit.sync="queryParams.pageSize"
      @pagination="getList"
    />

    <!-- 添加或修改租户配置对话框 -->
    <el-dialog
      :title="title"
      :visible.sync="open"
      width="500px"
      append-to-body
      class="Pop-ups-form"
    >
      <el-form
        @submit.native.prevent
        ref="form"
        :model="form"
        :rules="rules"
        label-width="80px"
        class="Pop-ups-form-data"
      >
        <el-form-item label="租户名称" prop="tenantName">
          <el-autocomplete
            class="inline-input"
            v-model="form.tenantName"
            :fetch-suggestions="querySearch"
            placeholder="请输入租户名称"
            @select="handleSelect"
          ></el-autocomplete>
        </el-form-item>
        <el-form-item label="菜单权限">
          <el-checkbox
            v-model="menuExpand"
            @change="handleCheckedTreeExpand($event, 'menu')"
            >展开/折叠</el-checkbox
          >
          <el-checkbox
            v-model="menuNodeAll"
            @change="handleCheckedTreeNodeAll($event, 'menu')"
            >全选/全不选</el-checkbox
          >
          <el-checkbox v-model="menuCheckStrictly">父子联动</el-checkbox>
          <el-tree
            class="tree-border"
            :data="menuOptions"
            show-checkbox
            ref="menu"
            node-key="id"
            :check-strictly="!menuCheckStrictly"
            empty-text="加载中，请稍后"
            :props="defaultProps"
          ></el-tree>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button type="primary" @click="submitForm">确 定</el-button>
        <el-button @click="cancel">取 消</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import { parseTime } from "@/utils/ruoyi.js";
import {
  listConfig,
  getConfig,
  delConfig,
  addConfig,
  exportConfig,
  updateConfig,
  getCompanyList,
} from "@/api/system/tenant_process_config";
import { treeProcess } from "@/api/system/process.js";
import { handleTree } from "@/utils/ruoyi.js";
import {
  treeselect as deptTreeselect,
  roleDeptTreeselect,
} from "@/api/system/dept";
import Pagination from "@/components/Pagination";
import rightToolbar from "@/components/RightToolbar";
export default {
  name: "Role",
  components: { Pagination, rightToolbar },
  data() {
    return {
      // 遮罩层
      loading: true,
      // 选中数组
      ids: [],
      // 非单个禁用
      single: true,
      // 非多个禁用
      multiple: true,
      // 显示搜索条件
      showSearch: true,
      // 总条数
      total: 0,
      // 租户表格数据
      roleList: [],
      // 弹出层标题
      title: "",
      // 是否显示弹出层
      open: false,
      // 是否显示弹出层（数据权限）
      openDataScope: false,
      menuExpand: false,
      menuNodeAll: false,
      // 菜单列表
      menuOptions: [],
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 20,
        tenantId: undefined,
        tenantName: "",
      },
      // 表单参数
      form: {
        tenantName: "",
        tenantId: "",
      },
      menuCheckStrictly: true, //是否父子联动
      defaultProps: {
        label: "processName",
        children: "childrenProcess",
        parentId: "parentProcessId",
      },
      // 表单校验
      rules: {
        tenantName: [
          { required: true, message: "租户名称不能为空", trigger: "change" },
        ],
      },
      lessee: [], //租户列表
    };
  },
  created() {
    this.getList();
  },
  methods: {
    parseTime,
    handleTree,
    /** 查询租户列表 */
    getList() {
      this.loading = true;
      listConfig().then((response) => {
        this.roleList = response.rows;
        this.total = response.total;
        this.loading = false;
      });
    },
    querySearch(queryString, cb) {
      var lessee = this.lessee;
      var results = queryString
        ? lessee.filter(this.createFilter(queryString))
        : lessee;
      // 调用 callback 返回建议列表的数据
      cb(results);
    },
    createFilter(queryString) {
      return (restaurant) => {
        return (
          restaurant.deptName
            .toLowerCase()
            .indexOf(queryString.toLowerCase()) === 0
        );
      };
    },
    handleSelect(item) {
      this.form.tenantId = item.tenantId;
    },
    /** 查询菜单树结构 */
    getMenuTreeselect() {
      getCompanyList().then((res) => {
        this.lessee = res.data.map((t) => {
          return {
            ...t,
            value: t.deptName,
          };
        });
      });
      treeProcess().then((res) => {
        this.menuOptions = this.handleTree(res.data, "id");
      });
    },
    /** 查询部门树结构 */
    getDeptTreeselect() {
      deptTreeselect().then((response) => {
        this.deptOptions = response.data;
      });
    },
    // 所有菜单节点数据
    getMenuAllCheckedKeys() {
      // 目前被选中的菜单节点
      let checkedKeys = this.$refs.menu.getCheckedNodes();
      // 半选中的菜单节点
      let halfCheckedKeys = this.$refs.menu.getHalfCheckedNodes();
      checkedKeys.unshift.apply(checkedKeys, halfCheckedKeys);
      return checkedKeys;
    },
    // 取消按钮
    cancel() {
      this.open = false;
      this.reset();
    },
    // 表单重置
    reset() {
      if (this.$refs.menu != undefined) {
        this.$refs.menu.setCheckedKeys([]);
      }
      (this.menuExpand = false),
        (this.menuNodeAll = false),
        (this.form = {
          tenantId: undefined,
          processConfigJson: null,
        });
      this.resetForm("form");
    },
    /** 搜索按钮操作 */
    handleQuery() {
      this.queryParams.pageNum = 1;
      this.getList();
    },
    /** 重置按钮操作 */
    resetQuery() {
      this.dateRange = [];
      this.resetForm("queryForm");
      this.handleQuery();
    },
    // 多选框选中数据
    handleSelectionChange(selection) {
      this.ids = selection.map((item) => item.id);
      this.single = selection.length != 1;
      this.multiple = !selection.length;
    },
    // 树权限（展开/折叠）
    handleCheckedTreeExpand(value, type) {
      if (type == "menu") {
        let treeList = this.menuOptions;
        for (let i = 0; i < treeList.length; i++) {
          this.$refs.menu.store.nodesMap[treeList[i].id].expanded = value;
        }
      }
    },
    // 树权限（全选/全不选）
    handleCheckedTreeNodeAll(value, type) {
      if (type == "menu") {
        this.$refs.menu.setCheckedNodes(value ? this.menuOptions : []);
      }
    },
    /** 新增按钮操作 */
    handleAdd() {
      this.reset();
      this.getMenuTreeselect();
      this.open = true;
      this.title = "添加租户";
    },
    /** 修改按钮操作 */
    handleUpdate(row) {
      this.reset();
      this.getMenuTreeselect();
      const id = row.id || this.ids;
      getConfig(id).then((response) => {
        this.form = response.data;
        this.open = true;
        let roleMenu = this.loopSetData(
          JSON.parse(response.data.processConfigJson)
        );
        console.log(roleMenu);
        this.$nextTick(() => {
          roleMenu.forEach((v) => {
            this.$nextTick(() => {
              setTimeout(() => {
                this.$refs.menu.setChecked(v.id, true, false);
              }, 10);
            });
          });
        });
        this.title = "修改租户";
      });
    },
    // 将树形转换为一维数组
    loopSetData(data) {
      let arrData = [];
      if (data.length) {
        let loop = (arr) => {
          for (let item of arr) {
            if (item.childrenProcess) {
              loop(item.childrenProcess);
            }
            arrData.push(item);
          }
        };
        loop(data);
      }
      return arrData;
    },
    // 将获取的一维数组变为树形
    loopData(data) {
      let treeData = [];
      let newArr = [];
      if (data.length) {
        let loop = (tree, row) => {
          return tree.map((v) => {
            if (v.id == row.parentProcessId) {
              if (v.childrenProcess && v.childrenProcess.length) {
                v.childrenProcess.push(row);
              } else {
                v.childrenProcess = [];
                v.childrenProcess.push(row);
              }
            } else if (v.childrenProcess && v.childrenProcess.length) {
              v.childrenProcess = loop(v.childrenProcess, row);
            }
            return v;
          });
        };

        data.forEach((t) => {
          delete t.children
          t.childrenProcess = [];
          if (t.parentProcessId && t.parentProcessId == "0") {
            treeData.push(t);
          } else {
            newArr.push(t);
          }
        });
        newArr.forEach((v) => {
          treeData = loop(treeData, v);
        });
      }
      return treeData;
    },
    /** 提交按钮 */
    submitForm: function () {
      this.$refs["form"].validate((valid) => {
        if (valid) {
          let params = {
            tenantId: this.form.tenantId,
            processConfigJson: JSON.stringify(
              this.loopData(this.getMenuAllCheckedKeys())
            ),
          };
          if (this.form.id != undefined) {
            params.id = this.form.id;
            updateConfig(params).then((response) => {
              this.msgSuccess("修改成功");
              this.open = false;
              this.getList();
            });
          } else {
            addConfig(params).then((response) => {
              this.msgSuccess("新增成功");
              this.open = false;
              this.getList();
            });
          }
        }
      });
    },
    /** 删除按钮操作 */
    handleDelete(row) {
      const ids = row.id || this.ids;
      this.$confirm('是否确认删除租户?', "警告", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      })
        .then(function () {
          return delConfig(ids);
        })
        .then(() => {
          this.getList();
          this.msgSuccess("删除成功");
        });
    },
    /** 导出按钮操作 */
    handleExport() {
      const queryParams = this.queryParams;
      this.$confirm("是否确认导出所有租户数据项?", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      })
        .then(function () {
          return exportConfig(queryParams);
        })
        .then((response) => {
          this.download(response.msg);
        });
    },
  },
};
</script>
