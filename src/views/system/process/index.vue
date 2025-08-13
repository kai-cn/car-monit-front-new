<template>
  <div class="app-container">
    <el-form
      @submit.native.prevent
      :model="queryParams"
      ref="queryForm"
      :inline="true"
      v-show="showSearch"
      class="app-form"
    >
      <el-form-item label="功能流程名称" prop="processName">
        <el-input
          v-model="queryParams.processName"
          placeholder="请输入功能流程名称"
          clearable
          size="small"
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="排序" prop="processSort">
        <el-input
          v-model="queryParams.processSort"
          placeholder="请输入排序"
          clearable
          size="small"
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
          v-hasPermi="['system:menu:add']"
          >新增</el-button
        >
      </el-col>
      <right-toolbar
        :showSearch.sync="showSearch"
        @queryTable="getList"
      ></right-toolbar>
    </el-row>

    <el-table
      v-loading="loading"
      :data="menuList"
      row-key="id"
      :tree-props="{ children: 'childrenProcess', hasChildren: 'hasChildren' }"
      class="app-form"
      style="margin-bottom: 0; padding: 0"
    >
      <el-table-column
        prop="processName"
        label="功能流程名称"
        :show-overflow-tooltip="true"
      ></el-table-column>
      <el-table-column
        prop="processKey"
        label="功能流程key"
        :show-overflow-tooltip="true"
      ></el-table-column>
      <!-- <el-table-column prop="parentProcessId" label="父流程id" :show-overflow-tooltip="true" width="120"></el-table-column> -->

      <el-table-column
        prop="processSort"
        label="排序"
        width="120"
      ></el-table-column>
      <el-table-column
        prop="sendMessage"
        label="是否需要发送消息"
        width="160"
      >
      <template  slot-scope="scope">
        <span>{{getTableDic(whetherOptions, scope.row.sendMessage)}}</span>
      </template>
      </el-table-column>
      <el-table-column prop="remark" label="备注"></el-table-column>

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
            v-hasPermi="['system:menu:edit']"
            >修改</el-button
          >
          <el-button
            size="mini"
            type="text"
            icon="el-icon-plus"
            @click="handleAdd(scope.row)"
            v-hasPermi="['system:menu:add']"
            >新增</el-button
          >
          <el-button
            size="mini"
            type="text"
            icon="el-icon-delete"
            @click="handleDelete(scope.row)"
            v-hasPermi="['system:menu:remove']"
            >删除</el-button
          >
        </template>
      </el-table-column>
    </el-table>

    <!-- 添加或修改菜单对话框 -->
    <el-dialog
      :title="title"
      :visible.sync="open"
      width="700px"
      append-to-body
      class="Pop-ups-form"
    >
      <el-form
        @submit.native.prevent
        ref="form"
        :model="form"
        :rules="rules"
        label-width="130px"
        class="Pop-ups-form-data"
      >
        <el-row>
          <el-col :span="24">
            <el-form-item label="父流程">
              <treeselect
                v-model="form.parentProcessId"
                :options="menuOptions"
                :normalizer="normalizer"
                :show-count="true"
                placeholder="选择上级流程"
              />
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="功能流程名称" prop="processName">
              <el-input
                v-model="form.processName"
                placeholder="请输入菜单名称"
              />
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="功能流程key" prop="processKey">
              <el-input v-model="form.processKey" placeholder="请输入流程key" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="是否需要发送消息" prop="sendMessage">
              <el-select v-model="form.sendMessage" placeholder="请选择">
                <el-option v-for="item in whetherOptions" :key="item.dictValue" :label="item.dictLabel" :value="item.dictValue"></el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="显示排序" prop="processSort">
              <el-input-number
                v-model="form.processSort"
                controls-position="right"
                :min="0"
              />
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="备注" prop="remark">
              <el-input
                v-model="form.remark"
                type="textarea"
                :autosize="{ minRows: 2 }"
                placeholder="请输入备注"
              />
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button type="primary" @click="submitForm" v-debounce
          >确 定</el-button
        >
        <el-button @click="cancel">取 消</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import {
  treeProcess,
  getProcess,
  delProcess,
  addProcess,
  updateProcess,
} from "@/api/system/process";
import Treeselect from "@riophae/vue-treeselect";
import "@riophae/vue-treeselect/dist/vue-treeselect.css";
import IconSelect from "@/components/IconSelect";
import rightToolbar from "@/components/RightToolbar";
import { parseTime, handleTree } from "@/utils/ruoyi.js";

export default {
  name: "Menu",
  components: { Treeselect, IconSelect, rightToolbar },
  data() {
    return {
      // 遮罩层
      loading: true,
      // 显示搜索条件
      showSearch: true,
      // 菜单表格树数据
      menuList: [],
      // 菜单树选项
      menuOptions: [],
      // 弹出层标题
      title: "",
      // 是否显示弹出层å
      open: false,
      // 查询参数
      queryParams: {},
      // 表单参数
      form: {
        parentProcessId: 0,
        processName: undefined,
        processSort: undefined,
        sendMessage: "0",
      },
      // 表单校验
      rules: {
        processName: [
          { required: true, message: "功能流程名称不能为空", trigger: "blur" },
        ],
        processSort: [
          { required: true, message: "顺序不能为空", trigger: "blur" },
        ],
        processKey: [
          { required: true, message: "功能流程key不能为空", trigger: "blur" },
        ],
      },
      subLoading: false,
      whetherOptions:[]
    };
  },
  created() {
    this.getList();
    this.getDicts("whether").then((response) => {
        this.whetherOptions = response.data;
      });
  },
  methods: {
    parseTime,
    handleTree,
    // 选择图标
    selected(name) {
      this.form.icon = name;
    },
    /** 查询菜单列表 */
    getList() {
      this.loading = true;
      treeProcess(this.queryParams).then((response) => {
        this.menuList = this.handleTree(response.data, "id");
        this.loading = false;
      });
    },
    /** 转换菜单数据结构 */
    normalizer(node) {
      if (node.childrenProcess && !node.childrenProcess.length) {
        delete node.childrenProcess;
      }
      return {
        id: node.id,
        label: node.processName,
        children: node.childrenProcess,
        parentId: node.parentProcessId,
      };
    },
    /** 查询菜单下拉树结构 */
    getTreeselect() {
      treeProcess().then((response) => {
        this.menuOptions = [];
        const menu = { id: 0, processName: '主类目', childrenProcess: [] };
        menu.childrenProcess = this.handleTree(response.data, "id");
        this.menuOptions.push(menu);
      });
    },
    // 取消按钮
    cancel() {
      this.open = false;
      this.reset();
    },
    // 表单重置
    reset() {
      this.form = {
        id: undefined,
        parentProcessId: 0,
        processName: undefined,
        processSort: undefined,
        sendMessage: "0",
      };
      this.resetForm("form");
    },
    /** 搜索按钮操作 */
    handleQuery() {
      this.getList();
    },
    /** 重置按钮操作 */
    resetQuery() {
      this.resetForm("queryForm");
      this.handleQuery();
    },
    /** 新增按钮操作 */
    handleAdd(row) {
      this.reset();
      this.getTreeselect();
      if (row != null && row.id) {
        this.form.parentProcessId = row.id;
      } else {
        this.form.parentProcessId = "";
      }
      this.open = true;
      this.title = "添加菜单";
    },
    /** 修改按钮操作 */
    handleUpdate(row) {
      this.reset();
      this.getTreeselect();
      getProcess(row.id).then((response) => {
        this.form = response.data;
        this.open = true;
        this.title = "修改菜单";
      });
    },
    /** 提交按钮 */
    submitForm: function () {
      if (this.subLoading) return;
      this.subLoading = true;
      this.$refs["form"].validate((valid) => {
        if (valid) {
          if (this.form.id != undefined) {
            updateProcess(this.form).then((response) => {
              this.msgSuccess("修改成功");
              this.open = false;
              this.getList();
            });
          } else {
            addProcess(this.form).then((response) => {
              this.msgSuccess("新增成功");
              this.open = false;
              this.getList();
            });
          }
        }
        this.subLoading = false;
      });
    },
    /** 删除按钮操作 */
    handleDelete(row) {
      this.$confirm(
        '是否确认删除名称为"' + row.processName + '"的数据项?',
        "警告",
        {
          confirmButtonText: "确定",
          cancelButtonText: "取消",
          type: "warning",
        }
      )
        .then(function () {
          return delProcess(row.id);
        })
        .then(() => {
          this.getList();
          this.msgSuccess("删除成功");
        });
    },
  },
};
</script>
