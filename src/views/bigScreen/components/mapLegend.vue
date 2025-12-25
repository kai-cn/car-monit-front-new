<template>
     <div class="map_legend">
      <div class="legend-item">
        <img class="map_legend_img" src="@/assets/car-popup.png" alt="" srcset="" />
         <span>重点车辆</span>
      </div>
      <div  class="legend-item top-20">
        <img class="map_legend_img" src="@/assets/car-server-popup.png" alt="" srcset="" />
         <span>服务区车辆</span>
      </div>
    </div>
</template>

<script>
export default {
    name: 'mapLegend',
    data() {
        return {
            curIndex: 0,
            selected: {
                filtrateKey: "",
                filtrateValues: [],
            },
            legendList: {
                title: "",
                filtrateKey: "orderType",
                arr: [
                    {
                        icon: require("@/assets/images/bigScreen/zdcl.png"),
                        inverseIcon: require("@/assets/images/bigScreen/zdcl.png"),
                        name: "重点车辆",
                        value: "1",
                    }
                ],
            },
        };
    },
    watch: {
    },
    computed: {
    },
    methods: {
        clickItem(item, index) {
            this.curIndex = index;
            this.$emit('change', item.value)
        },
        // hasArr(e) {
        //     //判断是否选中
        //     let has = this.selected.filtrateValues.includes(e.filtrateValue);
        //     return has;
        // },
        // clickItem(v, o) {
        //     if (!o.filtrateKey && !v.filtrateValue) return;
        //     if (!v.inverseIcon) return;
        //     try {
        //         this.selected.filtrateKey = o.filtrateKey;
        //         let index = this.selected.filtrateValues.findIndex(
        //             (value) => value == v.filtrateValue
        //         );
        //         if (index == -1) {
        //             this.selected.filtrateValues.push(v.filtrateValue);
        //         } else {
        //             this.selected.filtrateValues.splice(index, 1);
        //         }
        //     } catch (error) {
        //         console.log(error);
        //     }
        // },
    },
    created() { },
};
</script>

<style lang="scss" scoped>
// .map-legend {
//     position: absolute;
//     left: 0;
//     top: 60px;
//     z-index: 99;
//     width: 130px;

//     .topTitle {
//         font-size: 18px;
//         color: #012c47;
//         background: #37d0f1;
//         width: 100%;
//         height: 28px;
//         line-height: 28px;
//         text-align: center;
//     }

//     .pointer {
//         cursor: pointer;
//     }

//     .legendItem {
//         color: #fff;
//         height: 62px;
//         padding: 0 10px;
//         width: 100%;
//         box-sizing: border-box;
//         background: url('~@/assets/images/bigScreen/legend_bg.png') center center / 100% 100% no-repeat;
//         margin-bottom: 20px;

//         .imgWrapper {
//             flex: 1;
//             margin-right: 5px;

//             .bg {
//                 height: 27px;
//                 width: 20px;
//                 background-size: 100% 100%;
//                 background-position: no-repeat;
//             }
//         }

//         .label {
//             width: 150px;
//             font-size: 14px;
//         }
//     }
// }

.map_legend {
  position: absolute;
  right: 20px;
  top: 60px;
  z-index: 7;
  width: 160px;
  height: 98px;
  background: #FFFFFF;
  box-shadow: 0px 2px 10px 0px rgba(153,153,153,0.1);
  border-radius: 2px;
  font-size: 14px;
  color: #333;
  padding: 20px;
  box-sizing: border-box;
  .legend-item {
    display: flex;
    align-items: center;
  }
  .top-20 {
    margin-top: 20px;
  }
  .map_legend_img {
    width: 19px;
    height: 15px;
    margin-right: 4px;
  }
}

</style>