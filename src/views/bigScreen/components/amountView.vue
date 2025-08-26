    <!--
    功能：功能描述
    作者：yashon
    时间：2025年08月03日 16:15:29
    版本：v1.0
    修改记录：
    修改内容：
    修改人员：
    修改时间：
    -->
    <template>
        <div class="amount-view">
            <div class="amount-value" :class="viewType + 'Value'">{{ value }}</div>
            <div class="amount-png" :class="viewType">
                <div class="amount-label">{{ label }}</div>
            </div>
        </div>
    </template>

<script>
export default {
    name: 'demo',
    props: {
        value: {
            type: [String, Number],
            default: ''
        },
        viewType: {
            type: [String, Number],
            default: ''
        },
        label: {
            type: String,
            default: ''
        }
    },
    components: {},
    data () {
        return {}
    },
    watch: {},
    methods: {},
    created () {
    },
}
</script>

<style lang='scss' scoped>
.amount-view {
    width: 100%;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    line-height: 0.8;
}

.amount-value {
    font-family: "bigScreen";
    font-weight: 400;
    font-size: 24px;
    color: #EDFBFF;

}

.amount-label {
    font-family: Microsoft YaHei;
    font-weight: 400;
    font-size: 16px;
    color: #FFFFFF;
    line-height: 32px;
    position: relative;
    top: -2px;

}

.amount-png {
    width: 178px;
    height: 82px;
    text-align: center;
}

.totalOrderValue {
    // 文字渐变必须要加上下面的样式，否则不生效
    background: linear-gradient(180deg, #169EFF 0%, #FFFFFF 100%);
    -webkit-background-clip: text;
    background-clip: text;
    -webkit-text-fill-color: transparent;
}

.totalOrder {
    background: url("~@/assets/images/bigScreen/amount1.png") no-repeat;
    background-size: 100% 100%;
}

.totalWeightValue {

    background: linear-gradient(0deg, #39E1FF 0%, #FFFFFF 100%);
    -webkit-background-clip: text;
    background-clip: text;
    -webkit-text-fill-color: transparent;
}

.totalWeight {
    background: url("~@/assets/images/bigScreen/amount2.png") no-repeat;
    background-size: 100% 100%;
}

.transWeightValue {

    background: linear-gradient(0deg, #EF9609 0%, #FFFFFF 100%);
    -webkit-background-clip: text;
    background-clip: text;
    -webkit-text-fill-color: transparent;
}

.transWeight {
    background: url("~@/assets/images/bigScreen/amount3.png") no-repeat;
    background-size: 100% 100%;
}

.boxCountsValue {
    background: linear-gradient(0deg, #D9431F 0%, #FFFFFF 100%);
    -webkit-background-clip: text;
    background-clip: text;
    -webkit-text-fill-color: transparent;

}

.boxCounts {
    background: url("~@/assets/images/bigScreen/amount4.png") no-repeat;
    background-size: 100% 100%;
}
</style>
