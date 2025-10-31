<template>
  <!-- 弹窗直接加载抓拍图片 -->
  <div>
    <div
      v-if="!isShow"
      class="imgViewBtn flex-center"
      @click="onNodeView"
      v-loading="loading"
    >
      查看
    </div>
    <div v-else class="show-view-2">
      <template v-if="imagesArry && imagesArry.length > 0">
        <el-checkbox-group
          v-if="choose"
          v-model="checkList"
        >
          <el-checkbox v-for="(item, i) in imagesArry" :label="item" :key="i" @change="(e) => {boxChange(e, item)} ">
            <el-image
              class="checkbok_img"
              :src="item"
              :preview-src-list="imagesArry"
              :initial-index="i"
            />
          </el-checkbox>
        </el-checkbox-group>
        <template v-else>
          <el-image
            v-for="(item, i) in imagesArry"
            :key="i"
            class="image-array"
            :src="item"
            :preview-src-list="imagesArry"
            :initial-index="i"
          ></el-image>
        </template>
      </template>
      <template v-else>
        <div class="empt-div">暂无图片</div>
      </template>
    </div>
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
      isShow: false,
      imagesArry: [],
      loading: false,
      submitLoading: false,
      checkList: [],
    };
  },
  methods: {
    // 加载图片
    onNodeView() {
      this.imagesArry = [];
      this.checkList = [];
      this.submitLoading = false;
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
          this.isShow = true;
        });
    },
    boxChange(e, item) {
      if(e) {
        this.$emit("mergeImageList", {url: item, fileName: this.query.devName});
      } else {
        this.$emit("delImageList", item);
      }
    }
  },
};
</script>
<style scoped lang="scss">
.empt-div {
  color: red;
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
.image-array {
  width: 120px;
  height: 120px;
  margin-left: 8px;
  margin-bottom: 8px;
  border-radius: 0;
}

.checkbok_img {
  width: 102px;
  height: 102px;
  margin-right: 10px;
  margin-bottom: 10px;
  border-radius: 8px;
}

::v-deep .el-checkbox-group {
  display: flex;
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
