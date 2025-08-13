<template>
  <div class="app-container">
    <el-form @submit.native.prevent :model="queryParams" ref="queryForm" :inline="true" v-show="showSearch" label-width="auto" class="app-form">
      <RowLayout>
        <ColLayout isDefaultSearchLayout>
          <el-form-item label="公告标题" prop="noticeTitle">
            <el-input v-model="queryParams.noticeTitle" placeholder="请输入公告标题" clearable size="small" @keyup.enter.native="handleQuery" />
          </el-form-item>
        </ColLayout>
        <ColLayout isDefaultSearchLayout>
          <el-form-item label="操作人员" prop="createBy">
            <el-input v-model="queryParams.createBy" placeholder="请输入操作人员" clearable size="small" @keyup.enter.native="handleQuery" />
          </el-form-item>
        </ColLayout>

        <ColLayout isDefaultSearchLayout noFlexJustifyCenter>
          <div class="search flex-items-center">
            <el-button type="primary" icon="el-icon-search" size="mini" @click="handleQuery">搜索</el-button>
            <el-button icon="el-icon-refresh" size="mini" @click="resetQuery">重置</el-button>
          </div>
        </ColLayout>
      </RowLayout>
    </el-form>
    <xTable v-bind="fetchList" v-loading="loading" @handleCurrentChange="handleCurrentChange" @handleSizeChange="handleSizeChange" @handleSelectionChange="handleSelectionChange" />
    <!-- 添加或修改公告对话框 -->
    <el-dialog :title="title" :visible.sync="open" width="1000px" append-to-body class="Pop-ups-form">
      <el-form @submit.native.prevent ref="form" :model="form" :rules="rules" label-width="80px" class="Pop-ups-form-data">
        <el-row>
          <el-col :span="24">
            <el-form-item label="公告标题" prop="noticeTitle">
              <el-input v-model="form.noticeTitle" placeholder="请输入公告标题" />
            </el-form-item>
          </el-col>

          <el-col :span="24">
            <el-form-item label="状态">
              <el-radio-group v-model="form.status">
                <el-radio v-for="dict in statusOptions" :key="dict.dictValue" :label="dict.dictValue">{{dict.dictLabel}}</el-radio>
              </el-radio-group>
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="内容">
              <editor v-model="form.noticeContent" :min-height="192" @editor-change="editorChange" />
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button type="primary" @click="submitForm" :loading="btnloading">确 定</el-button>
        <el-button @click="cancel">取 消</el-button>
      </div>
    </el-dialog>

    <viewForm ref="viewForm" />
  </div>
</template>

<script>
import { listNotice, getNotice, delNotice, addNotice, updateNotice, exportNotice } from "@/api/system/notice";
import Editor from '@/components/Editor';
import viewForm from './index-form-view'
import Pagination from "@/components/Pagination";
import rightToolbar from "@/components/RightToolbar";
import { parseTime } from '@/utils/ruoyi.js'
import RowLayout from "@/layout/components/Cell/Row.vue";
import ColLayout from "@/layout/components/Cell/Col.vue";
import xTable from "@/components/table/xTable"
export default {
  name: "Notice",
  components: {
    Editor, viewForm, Pagination, rightToolbar, RowLayout, ColLayout, xTable
  },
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
      // 弹出层标题
      title: "",
      // 是否显示弹出层
      open: false,
      // 类型数据字典
      statusOptions: [],
      // 状态数据字典
      typeOptions: [],
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        noticeTitle: undefined,
        noticeType: undefined,
        createBy: undefined,
        status: undefined
      },
      btnloading: false,
      // 表单参数
      form: {},
      // 表单校验
      rules: {
        noticeTitle: [
          { required: true, message: "公告标题不能为空", trigger: "blur" }
        ],
        noticeType: [
          { required: true, message: "公告类型不能为空", trigger: "change" }
        ]
      },
      fetchList: {
        rightTool: false,
        tableType: 'search',
        list: [],
        isMultiple: true,
        typeIndex: true,
        tableHeader: [
          /*  { label: '编号', name: 'noticeId', show: true }, */
          { label: '公告标题', name: 'noticeTitle', show: true },

          {
            label: '状态', name: 'status', show: true, formatter: (row, col) => {
              return this.getTableDic(this.statusOptions, row.status)
            }
          },
          { label: '创建时间', name: 'createTime', show: true },
        ],
        listQuery: {
          page: 1,
          pageSize: 10
        },
        total: 0,
        operates: {
          show: true,
          fixed: "right",
          width: '220px',
          list: [
            {
              label: '查看',
              type: 'text',
              icon: 'el-icon-view',
              size: 'mini',
              filter: (row) => {
                return true
              },
              // hasPermi: ['purchase:plan:edit'],
              method: (index, row) => {
                this.handleView(row)
              }
            }, {
              label: '修改',
              type: 'text',
              icon: 'el-icon-edit',
              size: 'mini',
              filter: (row) => {
                return true
              },
              hasPermi: ['system:notice:edit'],
              method: (index, row) => {
                this.handleUpdate(row);
              }
            }, {
              label: '删除',
              type: 'text',
              icon: 'el-icon-delete',
              size: 'mini',
              filter: (row) => {
                return true
              },
              hasPermi: ['system:notice:remove'],
              method: (index, row) => {
                this.handleDelete(row);
              }
            },
          ]
        },
        title: {
          show: true,
          list: [
            {
              show: true,
              label: "新增",
              icon: "el-icon-plus",
              size: "mini",
              hasPermi: ['system:notice:add'],
              method: () => {
                this.handleAdd();
              }
            },
            /*  {
                show: true,
                label: "修改",
                icon: "el-icon-edit",
                size: "mini",
                method: () => {
                  this.handleUpdate({});
                },
                hasPermi: ['system:notice:edit'],
              }, {
                show: true,
                label: "删除",
                icon: "el-icon-delete",
                size: "mini",
                method: () => {
                  this.handleDelete({});
                },
                hasPermi: ['system:notice:remove'],
              }, */
          ]
        }
      },
    };
  },
  created() {
    this.getList();
    this.getDicts("sys_notice_status").then(response => {
      this.statusOptions = response.data;
    });
    this.getDicts("sys_notice_type").then(response => {
      this.typeOptions = response.data;
    });
  },
  methods: {
    parseTime,
    /** 查询公告列表 */
    getList() {
      this.loading = true;
      let query = { ...this.queryParams };

      query.pageNum = this.fetchList.listQuery.page;
      query.pageSize = this.fetchList.listQuery.pageSize;
      listNotice(query).then(response => {
        this.fetchList.list = response.rows;
        this.fetchList.total = response.total;
        this.loading = false;
      });
    },
    // 公告状态字典翻译
    statusFormat(row, column) {
      return this.selectDictLabel(this.statusOptions, row.status);
    },
    // 公告状态字典翻译
    typeFormat(row, column) {
      return this.selectDictLabel(this.typeOptions, row.noticeType);
    },
    // 取消按钮
    cancel() {
      this.open = false;
      this.reset();
    },
    // 表单重置
    reset() {
      this.form = {
        noticeId: undefined,
        noticeTitle: undefined,
        noticeType: undefined,
        noticeContent: undefined,
        status: "0"
      };
      this.resetForm("form");
    },
    /** 搜索按钮操作 */
    handleQuery() {
      this.queryParams.pageNum = 1;
      this.getList();
    },
    /** 重置按钮操作 */
    resetQuery() {
      this.resetForm("queryForm");
      this.handleQuery();
    },
    // 每页数
    handleSizeChange(val) {
      this.fetchList.listQuery.pageSize = val
      this.fetchList.listQuery.page = 1
      this.getList()
    },
    // 当前页
    handleCurrentChange(val) {
      this.fetchList.listQuery.page = val
      this.getList()
    },
    // 多选框选中数据
    handleSelectionChange(selection) {
      this.ids = selection.map(item => item.noticeId)
      this.single = selection.length != 1
      this.multiple = !selection.length
    },
    /** 新增按钮操作 */
    handleAdd() {
      this.reset();
      this.open = true;
      this.title = "添加公告";
    },
    /** 修改按钮操作 */
    handleUpdate(row) {
      this.reset();
      const noticeId = row.noticeId || this.ids
      getNotice(noticeId).then(response => {
        this.form = response.data;
        this.open = true;
        this.title = "修改公告";
      });
    },
    handleView(row) {
      this.$refs.viewForm.init(row)
    },
    /** 提交按钮 */
    submitForm() {

      this.$refs.form.validate(valid => {
        if (valid) {
          this.btnloading = true
          if (this.form.noticeId != undefined) {
            updateNotice(this.form).then(response => {
              this.msgSuccess("修改成功");
              this.open = false;
              this.getList();
            }).finally(() => {
              this.btnloading = false
            })
          } else {
            addNotice(this.form).then(response => {
              this.msgSuccess("新增成功");
              this.open = false;
              this.getList();
            }).finally(() => {
              this.btnloading = false
            })
          }
        }
      });
    },
    /** 删除按钮操作 */
    handleDelete(row) {
      const noticeIds = row.noticeId || this.ids
      this.$confirm('是否确认删除公告编号为"' + noticeIds + '"的数据项?', "警告", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning"
      }).then(() => {
        delNotice(noticeIds)
          .then(() => {
            this.getList();
            this.msgSuccess("删除成功");
          })
      }).catch(() => {

      })
    },
    /**
  * 富文本变化 赋值
  * @param {html,text,quill,eventName,...arg} obj
   */
    editorChange({ html }) {
      this.form.noticeContent = html
    }
  }
};
</script>
