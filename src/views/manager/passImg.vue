<template>
  <div>
    <div class="imgViewBtn flex-center" @click="onNodeView">查看</div>
    <el-dialog
      ref="myEldialog_1029"
      title="抓拍图片"
      :visible.sync="open"
      width="900px"
      append-to-body
      :close-on-click-modal="false"
    >
      <div class="dialog-body" v-loading="loading">
        <template v-if="imagesArry && imagesArry.length > 0">
          <div class="img-div">
            <el-checkbox-group v-if="choose" v-model="checkList">
              <el-checkbox
                v-for="(item, i) in imagesArry"
                :label="item"
                :key="i"
              >
                <el-image
                  class="pof_list_right_img"
                  :src="item"
                  :preview-src-list="imagesArry"
                  :initial-index="i"
                />
              </el-checkbox>
            </el-checkbox-group>
            <div v-else>
              <el-image
                v-for="(item, i) in imagesArry"
                :label="item"
                :key="i"
                class="pof_list_right_img"
                :src="item"
                :preview-src-list="imagesArry"
                :initial-index="i"
              />
            </div>
          </div>
        </template>
        <template v-else>
          <div class="empt-div flex-center">暂无图片</div>
        </template>
      </div>
      <span slot="footer" class="dialog-footer" v-if="choose">
        <el-button @click="open = false">取 消</el-button>
        <el-button type="primary" @click="addUploadByUrl">确 定</el-button>
      </span>
    </el-dialog>
  </div>
</template>
<script>
import { carSnapShot } from "@/api/manager/getImgShow.js";
export default {
  props: {
    choose: {
      type: Boolean,
      default: false,
    },
    query: {
      type: Object,
      require: true,
    },
  },
  data() {
    return {
      open: false,
      imagesArry: [],
      loading: false,
      checkList: [],
    };
  },
  methods: {
    onNodeView() {
      this.imagesArry = [];
      this.open = true;
      this.loading = true;
      carSnapShot(this.query)
        .then((res) => {
          this.imagesArry =
            res.data && res.data.imagesArry
              ? res.data.imagesArry.split(",")
              : [];
        })
        .finally((err) => {
          this.loading = false;
        });
    },
    addUploadByUrl() {
      let list = []
      console.log(this.checkList)
      this.checkList.map(item => {
        let obj = {
          fileName: this.query.devName,
          url: item
        }
        console.log(obj)
        if (obj.url && this.query.devName) {
          console.log('可以push')
          list.push(obj)
        }
      })
      this.loading = true
      this.$emit('addUploadByUrl', list)
    },
    close() {
      this.imagesArry = [];
      this.open = false
    }
  },
};
</script>
<style scoped lang="scss">
.dialog-body {
  min-height: 200px;
  .img-div {
    width: 100%;
    min-height: 200px;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
  }
  .empt-div {
    width: 100%;
    min-height: 200px;
  }
}
.imgViewBtn {
  border-radius: 2px;
  border: 1px solid #01a2a8;
  width: 60px;
  height: 24px;
  font-weight: 400;
  font-size: 14px;
  color: #01a2a8;
  cursor: pointer;
}
.pof_list_right_img {
  width: 120px;
  height: 120px;
  margin-right: 20px;
  margin-bottom: 20px;
  border-radius: 10px;
}

.el-loading-mask {
  zindex: 10000;
}

::v-deep .el-dialog__wrapper {
  z-index: 2015;
}

::v-deep .el-checkbox {
  display: inline-flex;
}

::v-deep .el-checkbox__input {
  display: flex;
  align-items: center;
}
::v-deep .checkbox__input {
  display: inline-block;
}
::v-deep .el-checkbox__inner {
  width: 30px;
  height: 30px;
}

::v-deep .el-checkbox__inner::after {
  height: 9px;
  width: 9px;
  border: 3px solid #ffffff;
  border-top: none;
  border-left: none;
  left: 7px;
  top: 5px;
  transform: rotate(45deg) scaleY(2) !important;
}
</style>
