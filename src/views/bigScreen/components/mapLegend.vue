<template>
    <div class="map-legend flex-col" v-if="legendList">
        <div class="legendItem flex-items-center" :class="legendList.filtrateKey ? 'pointer' : ''"
            v-for="(item, index) in legendList.arr" @click="clickItem(item, index)" :key="index">
            <div class="imgWrapper flex-center">
                <div class="bg" :style="`background-image:url(${curIndex == index ? item.icon : item.inverseIcon})`">
                </div>
            </div>
            <span class="label" v-html="item.name">
            </span>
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
                        icon: require("@/assets/images/bigScreen/icon_goods.png"),
                        inverseIcon: require("@/assets/images/bigScreen/icon_goods_gray.png"),
                        name: "订单统计",
                        value: "1",
                    },
                    {
                        icon: require("@/assets/images/bigScreen/icon_com.png"),
                        inverseIcon: require("@/assets/images/bigScreen/icon_com_gray.png"),
                        name: "入驻企业",
                        value: "2",
                    },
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
.map-legend {
    position: absolute;
    left: 0;
    top: 60px;
    z-index: 99;
    width: 130px;

    .topTitle {
        font-size: 18px;
        color: #012c47;
        background: #37d0f1;
        width: 100%;
        height: 28px;
        line-height: 28px;
        text-align: center;
    }

    .pointer {
        cursor: pointer;
    }

    .legendItem {
        color: #fff;
        height: 62px;
        padding: 0 10px;
        width: 100%;
        box-sizing: border-box;
        background: url('~@/assets/images/bigScreen/legend_bg.png') center center / 100% 100% no-repeat;
        margin-bottom: 20px;

        .imgWrapper {
            flex: 1;
            margin-right: 5px;

            .bg {
                height: 46px;
                width: 46px;
                background-size: 100% 100%;
                background-position: no-repeat;
            }
        }

        .label {
            width: 150px;
            font-size: 14px;
        }
    }
}
</style>