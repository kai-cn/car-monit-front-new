<template>
    <div class="container">
        <div class="main-top-item">
            <div class="top-value">{{ enterpriseReceiptNum || 0 }}</div>
            <div class="top-label">入驻企业已发单数</div>
        </div>
        <div class="main-top-item">
            <div class="top-value">{{ platformReceiptNum || 0}}</div>
            <div class="top-label">平台已接单数</div>
        </div>
        <div class="main-top-item">
            <div class="top-value">{{ platformCompleteNum || 0}}</div>
            <div class="top-label">平台已完成数</div>
        </div>
        <div class="main-top-item">
            <div class="top-value">{{ unfinishedOrderNum || 0}}</div>
            <div class="top-label">订单未完成数</div>
        </div>
    </div>
</template>

<script>
import { centerStatistics } from '@/api/bigscreen/index.js';
export default {
    components: {},
    data() {
        return {
            enterpriseReceiptNum: '',
            platformReceiptNum: '',
            platformCompleteNum: '',
            unfinishedOrderNum: ''
        }
    },
    methods: {
        initData(params) {
            centerStatistics(params).then(response => {
                let data = response.data;
                this.enterpriseReceiptNum = data.enterpriseReceiptNum;
                this.platformReceiptNum = data.platformReceiptNum;
                this.platformCompleteNum = data.platformCompleteNum;
                this.unfinishedOrderNum = data.unfinishedOrderNum
            })
        }
    },
}
</script>

<style lang="scss" scoped>
// .container {
//     width: 100%;
//     height: 100%;
//     display: flex;
//     align-items: start;
//     justify-content: space-around;
//     background: url('~@/assets/images/bigScreen/top-bg.png') center 10px/100% no-repeat;
//     padding: 10px 100px 0;
//     box-sizing: border-box;

//     .top-value {
//         font-family: "bigScreen";
//         font-weight: bold;
//         font-size: 24px;
//         background: linear-gradient(0deg, #21B9D6 0%, #FFFFFF 100%);
//         -webkit-background-clip: text;
//         background-clip: text;
//         -webkit-text-fill-color: transparent;
//         line-height: 26px;
//         text-align: center;
//     }

//     .top-label {
//         font-family: Microsoft YaHei;
//         font-weight: 400;
//         font-size: 14px;
//         color: #FFFFFF;
//         line-height: 18px;
//     }
// }
</style>