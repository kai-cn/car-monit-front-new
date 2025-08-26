<template>
    <div class="order-legend flex-col" v-if="legendList">
        <div class="order-le" :class="legendList.filtrateKey ? 'pointer' : ''" v-for="(item, index) in legendList.arr"
            @click="clickItem(item, index)" :key="index">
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
                        icon: require("@/assets/images/bigScreen/order-in.png"),
                        inverseIcon: require("@/assets/images/bigScreen/icon_goods_gray.png"),
                        name: "流入订单",
                        value: "0",
                    },
                    {
                        icon: require("@/assets/images/bigScreen/order-out.png"),
                        inverseIcon: require("@/assets/images/bigScreen/icon_goods_gray.png"),
                        name: "流出订单",
                        value: "1",
                    },
                ],
            },
        };
    },
    props: {},
    watch: {
        // "selected.filtrateValues"() {
        //     this.$emit("changeSelectedFiltrate", this.selected);
        // },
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
.order-legend {
    background-color: #083856;
    border: 1px solid #1e476c;
    position: absolute;
    padding: 10px;
    width: 160px;
    top: 60px;
    z-index: 99;
    .order-le {
        display: flex;
        align-items: center;
        color: #fff;
        font-size: 14px;
        height: 40px;
        margin-bottom: 10px;

        img {
            width: 35px;
            margin-right: 10px;
        }

        &:last-child {
            margin-bottom: 0;
        }
    }

    &:after {
        content: "";
        width: 12px;
        height: 100%;
        position: absolute;
        top: 0;
        left: 0;
        background-image: linear-gradient(0deg,
                #1A8EA9 2px,
                transparent 2px,
                transparent calc(100% - 2px),
                #1A8EA9 calc(100% - 2px)),
            linear-gradient(0deg,
                #1A8EA9 10px,
                transparent 10px,
                transparent calc(100% - 10px),
                #1A8EA9 calc(100% - 10px));
        background-size: 100% 100%, 2px 100%;
        background-repeat: no-repeat;
    }

    &::before {
        content: "";
        width: 12px;
        height: 100%;
        position: absolute;
        top: 0;
        right: 0;
        background-image: linear-gradient(0deg,
                #1A8EA9 2px,
                transparent 2px,
                transparent calc(100% - 2px),
                #1A8EA9 calc(100% - 2px)),
            linear-gradient(0deg,
                #1A8EA9 10px,
                transparent 10px,
                transparent calc(100% - 10px),
                #1A8EA9 calc(100% - 10px));
        background-size: 100% 100%, 2px 100%;
        background-repeat: no-repeat;
        background-position: right;
    }
}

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
</style>