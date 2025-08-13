<template>
  <div class="app-container">
    <el-form @submit.native.prevent :model="queryParams" ref="queryForm" :inline="true" label-width="auto"
             class="app-form">
      <RowLayout>
        <ColLayout isDefaultSearchLayout>
          <el-form-item label="用户昵称" prop="nickName">
            <el-input v-model="queryParams.nickName" placeholder="请输入用户昵称" clearable size="small"
                      @keyup.enter.native="getList"/>
          </el-form-item>
        </ColLayout>
        <ColLayout isDefaultSearchLayout noFlexJustifyCenter>
          <div class="search flex-items-center">
            <el-button type="primary" icon="el-icon-search" size="mini" @click="getList">搜索</el-button>
            <el-button icon="el-icon-refresh" size="mini" @click="resetQuery">重置</el-button>
          </div>
        </ColLayout>
      </RowLayout>
    </el-form>
    <el-row :gutter="10" class="mb8 button-right">
      <el-col :span="1.5">
        <el-button type="primary" icon="el-icon-download" size="mini" @click="caDownload()">CA驱动下载</el-button>
      </el-col>
    </el-row>
    <xTable v-bind="fetchList" v-loading="loading" @handleCurrentChange="handleCurrentChange" @handleSizeChange="handleSizeChange" @handleSelectionChange="handleSelectionChange" />

  </div>
</template>

<script>
import { listMy, bindUky } from "@/api/system/user";
import { getFilesUrl, getNewCa } from '@/api/system/file.js'
import { doExport } from '@/utils'
import xTable from "@/components/table/xTable"
import RowLayout from "@/layout/components/Cell/Row.vue";
import ColLayout from "@/layout/components/Cell/Col.vue";
export default {
  name: "UserIndex",
  components: {
xTable,RowLayout,
    ColLayout,
  },
  data() {
    return {
      datFromDisabled: false, // 表单是否编辑
      // 遮罩层
      loading: true,
      // 选中数组
      ids: [],
      // 非单个禁用
      single: false,
      // 非多个禁用
      multiple: false,
      // 弹出层标题
      title: "",
      // 是否显示弹出层
      open: false,
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        deptId: null,
        userName: null,
        nickName: null,
        userType: null,
        email: null,
        phonenumber: null,
        sex: null,
        avatar: null,
        password: null,
        status: null,
        certEntityId: null,
        certId: null,
        bussId: null,
        bussName: null,
        epsName: null,
        loginIp: null,
        loginDate: null,
        tenantId: null
      },
      // 表单参数
      fetchList: {
        rightTool: false,
        list: [],
        isMultiple: true,
        typeIndex: true,
        tableHeader: [

          { label: '用户账号', name: 'userName', show: true },
          { label: '用户昵称', name: 'nickName', show: true },

          { label: '用户邮箱', name: 'email', show: true },
          { label: '手机号码', name: 'phonenumber', show: true },

          { label: '唯一实体标识', name: 'certEntityId', show: true },
          { label: '密码卡/USD-Key序列号', name: 'certId', show: true },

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
              label: '绑定',
              type: 'text',
              icon: 'el-icon-edit',
              size: 'mini',
              filter: (row) => {
                return true
              },
              method: (index, row) => {
                this.handleBind(row)
              }
            },
          ]
        },
        title: {
          show: false,
          list: [
          ]
        }
      },
    };
  },
  created() {
    this.getList();
  },
  methods: {
    /** 查询用户信息列表 */
    getList() {
      this.loading = true;
      let query = { ...this.queryParams }
      query.pageNum = this.fetchList.listQuery.page
      query.pageSize = this.fetchList.listQuery.pageSize
      listMy(query).then(response => {
        this.fetchList.list = response.rows;
        this.fetchList.total = response.total;
        this.loading = false;
      });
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
    /** 重置按钮操作 */
    resetQuery() {
      this.resetForm("queryForm");
      this.fetchList.listQuery.page = 1;
      this.getList();
    },
    // 多选框选中数据
    handleSelectionChange(selection) {
      this.ids = selection.map(item => item.id)
      this.single = selection.length !== 1
      this.multiple = !selection.length
    },

    // 接口请求成功回调
    resSuccess() {
      this.open = false
      // this.fetchList.listQuery.page = 1
      this.getList()
    },
    /** 用户绑定操作 */
    handleBind(row) {
      console.log(row);
      const userIds = row.userId || this.ids;

      let _this = this
      let certid = ''
      let certEntityId = ''
      GetUserList(function (res) {
        console.log(res.retVal);
        if (!res.retVal) {
          _this.msgError("请插入CA设备")
          return false
        }
        certid = res.retVal.split("||")[1].split('&&&')[0]
        GetSignCert(certid, function (r) {
          var objr = r.retVal
          GetCertEntity(objr, function (re) {
            certEntityId = re.retVal
            var UserObj = {
              userId: userIds,
              certId: certid,
              certEntityId: certEntityId
            }
            //console.log(UserObj)
            _this.doBing(UserObj)
          })
        })
      })
      // this.bindOpen = true
    },
    doBing(UserObj) {
      this.$confirm('此操作将绑定该员工, 是否继续?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        bindUky(UserObj).then(response => {
          if (response.code === 200) {
            this.getList();
            this.msgSuccess("绑定成功");
          }
        });
      }).catch(() => {
        this.$message({
          type: 'info',
          message: '已取消绑定操作'
        });
      });
    },
    caDownload() {
      this.loading1 = true
      getNewCa({ id: 3001 })
        .then(res => {

          let surl = '/system/file/' + res.data.bucketName + '/' + res.data.fileName
          let fileName = res.data.original
          doExport(surl, {}, fileName)

        }).finally(() => {
          this.loading1 = false
        })
    }
  }
};
</script>
