<template>
    <div class="container">
        <div class="container_title">
            <BoxTitle title="重点关注车辆统计" />
            <div class="container_title_gengduo" @click="roterInfo">更多>></div>
        </div>
        <div class="trans-amount__container">
            <div class="bigScreen_keyPoint_item_box" v-for="(item,i) in keyPointList" :key="item.id">
                <div class="bigScreen_keyPoint_item">
                </div>
                <div class="bigScreen_keyPoint_item_pos">
                    <div class="bigScreen_keyPoint_item_info">
                        <img class="keyPoint_img" :src="keyObj[i+1]" alt="" srcset="">
                        <span class="keyPoint_img_text">{{item.escapedTypeName}}</span>
                    </div>
                    <div class="bigScreen_keyPoint_item_info" style="margin-left: 30px;">
                        <span class="keyPoint_title">{{ item.number }}</span>
                        <span class="keyPoint_img_text" style="color: #fff;">车辆数</span>
                    </div>
                    <div class="bigScreen_keyPoint_item_info" style="margin-left: 30px;">
                        <span class="keyPoint_money">{{ item.escapedAmount }}</span>
                        <span class="keyPoint_img_text" style="color: #fff;">逃费金额</span>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
import BoxTitle from './boxTitle.vue';
import AmountView from './amountView.vue';
import { carStatistics } from '@/api/bigscreen/index.js';
export default {
    components: { BoxTitle, AmountView },
    data () {
        return {
            totalOrder: '',
            totalWeight: '',
            transWeight: '',
            boxCounts: '',
            keyObj:{
                1:require('@/assets/images/bigScreenBox/szt.png'),
                2:require('@/assets/images/bigScreenBox/pb.png'),
                3:require('@/assets/images/bigScreenBox/hckb.png'),
                4:require('@/assets/images/bigScreenBox/yrwc.png'),
                5:require('@/assets/images/bigScreenBox/lt.png'),
            },
            keyPointList:[ //重点关注车辆统计
                {
                    id:1,img:require('@/assets/images/bigScreenBox/szt.png'),imgName:'少轴',
                    num:'1360',numName:'车辆数',money:'50,113.00',moneyName:'逃费金额'
                },
                {
                    id:2,img:require('@/assets/images/bigScreenBox/pb.png'),imgName:'屏蔽',
                    num:'1360',numName:'车辆数',money:'50,113.00',moneyName:'逃费金额'
                },
                {
                    id:3,img:require('@/assets/images/bigScreenBox/hckb.png'),imgName:'货车客标',
                    num:'1360',numName:'车辆数',money:'50,113.00',moneyName:'逃费金额'
                },
                {
                    id:4,img:require('@/assets/images/bigScreenBox/yrwc.png'),imgName:'有入无出',
                    num:'1360',numName:'车辆数',money:'50,113.00',moneyName:'逃费金额'
                },
                {
                    id:5,img:require('@/assets/images/bigScreenBox/lt.png'),imgName:'绿通换挂',
                    num:'1360',numName:'车辆数',money:'50,113.00',moneyName:'逃费金额'
                },
            ],
        }
    },
    mounted(){
        carStatistics().then(res=>{
            if(res.code==200){
                console.log(res.data,'carStatistics')
                this.keyPointList =res.data 
            }
        })
    },
    methods: {
        initData (params) {
            // getTransAmountData(params).then(response => {
            //     let data = response.data;
            //     this.totalOrder = data.totalTransactionOrder;
            //     this.totalWeight = data.totalTransactionTonnage;
            //     this.transWeight = data.bulkCargoTradingTonnage;
            //     this.boxCounts = data.containersNum
            // })
        },
        roterInfo(){
            this.$router.push('/report/statistics')
        }
    }
}
</script>

<style lang="scss" scoped>
.container {
    width: 100%;
    height: 100%;
}
.container_title{
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-right: 20px;
  box-sizing: border-box;
}
.container_title_gengduo{
  width: 60px;
  font-size: 14px;
  color: #fff;
  cursor: pointer;
}
.bigScreen_keyPoint_item_box{
    height: 52px;
    margin: 4px;
    position: relative;
}
.bigScreen_keyPoint_item{
    height: 100%;
    width: 100%;
    background: linear-gradient(90deg, #1A9AEC 0%);
    opacity: 0.1;
}
.bigScreen_keyPoint_item_pos{
    position: absolute;
    top: 0;
    left: 0;
    // width: 100%;
    height: 100%;
    z-index: 99;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding:0 15px;
    box-sizing: border-box;
}
.bigScreen_keyPoint_item_info{
    text-align: center;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    
}
.keyPoint_img{
    width: 16px;
    height: 18px;
}
.keyPoint_img_text{
    font-family: Microsoft YaHei;
    font-weight: 400;
    font-size: 12px;
    color: #21B9D6;
    margin-top: 3px;
    width: 52px;
}
.keyPoint_title_text{
    font-family: Microsoft YaHei;
    font-weight: 400;
    font-size: 10px;
    color: #fff;
    margin-top: 3px;
}
.keyPoint_title{
    font-family: YouSheBiaoTiHei;
    font-weight: 400;
    font-size: 18px;
    color: #21B9D6;
}
.keyPoint_money{
    font-family: YouSheBiaoTiHei;
    font-weight: 400;
    font-size: 18px;
    color: #FF9915;
}
.trans-amount__container {
    display: flex;
    width: 100%;
    height: calc(100% - 39px);
    flex-direction: column;
}

.trans-amount__item {
    width: 50%;
    display: flex;
    justify-content: center;
    align-items: center
}
</style>