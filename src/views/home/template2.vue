<template>
  <div class="template2">
    <header>
      <div class="headerbox" style="width: 85px">
        <nav>常用菜单</nav>
      </div>
      <div class="right-more">
        <i class="el-icon-s-operation"></i>
        <div @click="setting">设置</div>
        <!-- <i class="el-icon-d-arrow-right"></i> -->
      </div>
    </header>

    <main>
      <el-row class="first">
        <el-col :span="6" v-for="(item, index) in myLi" :key="index">
          <div class="icon-box" @click.stop="myAppRouterLinke(item)">
            <div class="del-btn" @click.stop="delMyApp(item.id, item.menuName)">
              <i class="el-icon-remove-outline"></i>
            </div>
            <div class="center-box">
              <div class="top-icon"></div>
              <el-tooltip effect="dark" :content="item.menuName" placement="top-end">
                <div class="bottom-text">{{ item.menuName }}</div>
              </el-tooltip>
            </div>
          </div>
        </el-col>
      </el-row>
    </main>

    <el-dialog title="设置常用菜单" custom-class="avue-dialog" append-to-body :visible.sync="settingDialog" width="80%">
      <el-form @submit.native.prevent :model="myAllApp" label-width="100px">
        <el-row :gutter="20">
          <el-col :span="6">
            <el-form-item label="上级菜单名称">
              <el-input v-model="myAllApp.menuName2"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="菜单名称">
              <el-input v-model="myAllApp.menuName"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-button type="primary" @click="getMyAllApp">查询</el-button>
            <el-button @click="restMyAllApp">重置</el-button>
          </el-col>
        </el-row>
      </el-form>
      <xTable v-bind="settingList" v-loading="settingLoading" @handleCurrentChange="handleCurrentChange" @handleSizeChange="handleSizeChange" @handleSelectionChange="handleSelectionChange" />
      <div slot="footer" class="dialog-footer">
        <el-button @click="settingDialog = false">取 消</el-button>
        <el-button type="primary" @click="save">保 存</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import {
  listIndexmenu,
  getMylist,
  addIndexmenu,
  delIndexmenu,
} from "@/api/system/indexmenu.js";
import xTable from "@/components/table/xTable";

export default {
  components: {
    xTable,
  },
  created() {
    this.getMylist();
  },
  mounted() { },
  computed: {
    myLi() {
      console.log(this.myList);
      if (this.myList.length > 8) {
        return this.myList.slice(0, 8);
      }
      return this.myList;
    },
  },
  data() {
    return {
      myList: [],
      settingDialog: false,
      settingLoading: false,
      myAllApp: {
        menuName2: "",
        menuName: "",
      },
      selectionArr: [],

      settingList: {
        list: [],
        // radio: 'id',
        // radioSelection: null,
        isMultiple: true,
        typeIndex: true,
        tableHeader: [
          { label: "上级菜单名称", name: "menuName2", width: 200 },
          { label: "菜单名称", name: "menuName" },
        ],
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
  methods: {
    // 获取我已经设置了的常用菜单
    getMylist() {
      getMylist().then((res) => {
        if (res.code === 200) {
          this.myList = res.data;
        }
      });
    },
    // 点击跳转
    myAppRouterLinke(item) {
      if (item.menuUrl) {
        this.$router.push({
          path: item.menuUrl,
        });
      }
    },
    // 点击设置按钮
    setting() {
      this.settingDialog = true;
      this.restMyAllApp();
    },
    restMyAllApp() {
      this.myAllApp.menuName = "";
      this.myAllApp.menuName2 = "";
      this.getMyAllApp();
    },
    getMyAllApp() {
      this.settingLoading = true;
      let params = Object.assign(this.myAllApp, {
        pageNum: this.settingList.listQuery.page,
        pageSize: this.settingList.listQuery.pageSize,
      });
      listIndexmenu(params)
        .then((res) => {
          this.settingLoading = false;
          if (res.code === 200) {
            this.settingList.list = res.rows;
            this.settingList.total = Number(res.total);
          }
        })
        .catch((err) => {
          this.settingLoading = false;
        });
    },
    // 新增常用菜单
    save() {
      let b = this.selectionArr;
      let menuIds = b.map((item) => {
        return item.menuId;
      });
      menuIds = menuIds.join();
      addIndexmenu({ menuIds }).then((res) => {
        if (res.code === 200) {
          this.msgSuccess("设置成功");
          this.getMylist();
          this.settingDialog = false;
        }
      });
    },
    // 我的应用删除
    delMyApp(id, menuNaem) {
      this.$confirm(`即将删除 “${menuNaem}” 快捷菜单，是否继续?`, "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      })
        .then(() => {
          delIndexmenu(id).then((res) => {
            if (res.code === 200) {
              this.getMylist();
              this.msgSuccess("删除成功");
            } else {
              this.msgError("删除失败");
            }
          });
        })
        .catch(() => { });
    },
    handleSizeChange(pageSize) {
      this.settingList.listQuery.pageSize = pageSize;
      this.getMyAllApp();
    },
    handleCurrentChange(page) {
      this.settingList.listQuery.page = page;
      this.getMyAllApp();
    },
    handleSelectionChange(val) {
      this.selectionArr = val;
    },
  },
};
</script>

<style lang='scss' scoped>
.template2 {
  height: 100%;
  header {
    padding: 0 15px 0 16px;
    background: #fff;
    height: 60px;
    border-bottom: 1px solid #e5e5e5;
    position: relative;
    .headerbox {
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-size: 14px;
      height: 100%;
      border-bottom: 3px solid #3379fb;
      position: absolute;
      width: 100%;
      bottom: 0;
      left: 22px;

      nav {
        padding-left: 5px;
        padding-right: 2px;
        white-space: nowrap;
        color: #3f71e4;
        font-weight: bold;
        font-size: 20px;
      }
    }
    .right-more {
      position: absolute;
      right: 19px;
      top: 0;
      height: 100%;
      line-height: 24px;
      color: #666;
      font-size: 16px;
      font-weight: 400;
      display: flex;
      white-space: nowrap;
      cursor: pointer;
      align-items: center;
      i {
        width: 12px;
        height: 12px;
        font-size: 12px;
        margin-left: 6px;
      }
    }
  }
  main {
    .first {
      @for $i from 1 through 8 {
        & > div:nth-child(#{$i}) {
          .top-icon {
            background-image: url(~@/assets/images/home/home-icon#{$i}.png);
          }
        }
      }
    }
    .icon-box {
      max-width: 107px;
      width: 100%;
      min-width: 60px;
      // border-right: 1px solid #e9e6e6;
      cursor: pointer;
      background: #fff;
      transition: all 0.3s;
      position: relative;

      .del-btn {
        display: none;
        width: 30px;
        height: 30px;
        position: absolute;
        right: 8px;
        top: 26px;
        background: #fff;
        border-radius: 50%;

        i {
          font-size: 30px;
          color: #f56c6c;
        }
      }
      &:hover {
        .del-btn {
          display: block;
        }
      }
      .title {
        font-size: 14px;
        font-weight: 400;
        color: #333333;
        text-align: center;
        margin-bottom: 10px;
      }
      .center-box {
        margin: 0 auto;
        padding-top: 49px;
        padding-bottom: 3px;
        .top-icon {
          width: 51px;
          height: 51px;
          // background: #f7d5bf;
          margin: 0 auto;
          background-repeat: no-repeat;
          background-position: center;
          background-size: 51px 51px;
        }
        .bottom-text {
          margin-top: 19px;
          height: 14px;
          font-size: 14px;
          font-weight: 400;
          color: #333333;
          line-height: 14px;
          text-align: center;
        }
      }
    }
   
  }
}
</style>
