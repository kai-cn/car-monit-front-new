<template>
  <div>
    <div class="imgViewBtn flex-center" @click="onNodeView">查看</div>
    <el-dialog
      ref="myEldialog_1029"
      title="经过图片"
      :visible.sync="open"
      width="900px"
      append-to-body
      :close-on-click-modal="false"
    >
      <div class="dialog-body">
        <template v-if="imagesArry && imagesArry.length > 0">
            <div class="img-div">
            <img
              class="pof_list_right_img"
              v-for="(item, i) in imagesArry"
              :key="i"
              :src="item"
              alt=""
              srcset=""
            />
           </div>
        </template>
        <template v-else> 
          <div class="empt-div flex-center">
            暂无图片
          </div>
        </template>
      
      </div>
    </el-dialog>
  </div>
</template>
<script>
import { carSnapShot } from "@/api/manager/getImgShow.js";
export default {
  props: {
    query: {
      type: Object,
      require: true,
    },
  },
  data() {
    return {
      open: false,
      imagesArry: [],
    };
  },
  methods: {
    onNodeView() {
      this.open = true;
      let dialogElm = this.$refs.myEldialog_1029;
      // this.loading = this.$loading({
      //   text: "数据加载中,请稍候。。。",
      //   spinner: "el-icon-loading",
      //   target: dialogElm,
      // });
      carSnapShot(this.query)
        .then((res) => {
          console.log(res);
          this.imagesArry = res.row.imagesArry
            ? res.row.imagesArry.split(",")
            : [];
        })
        .finally((err) => {
          // this.loading.close();
        });
    },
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
  .empt-div{
    width: 100%;
    min-height: 200px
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
</style>
